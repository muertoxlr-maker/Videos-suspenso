// ===== Ryu (Street Fighter) y su gente: Ken, Gouken, Sagat, Akuma, Bison =====
// Usa el mismo sistema de marioneta que Snake (snake/src: rig.js, snake.js, secundarios.js, extras.js, poses.js):
// piernas con rodilla y tobillo (op.bend), poses, parpadeo (alive) y paralaje.
// Diseños propios hechos mirando a los personajes (nunca logos ni imágenes del juego).

// ---------- colores ----------
const GI_W = ['#f4f1ea', '#cfc8ba', '#ffffff'];   // gi blanco de Ryu: base, sombra, luz
const GI_K = ['#d8322a', '#a8201c', '#f06450'];   // gi rojo de Ken
const GI_G = ['#3e4656', '#2a303c', '#5c6678'];   // gi gris azulado oscuro de Gouken
const GI_A = ['#33303a', '#1f1d24', '#4c4856'];   // gi casi negro de Akuma
const RY_BELT = '#1c1a1e', RY_BELTH = '#3a383e';
const RY_RED = '#c8282a', RY_REDS = '#8e1a1c', RY_REDH = '#ee5a4c';
const SK_TAN = ['#e6b48c', '#c48c66', '#f4d0b0', '#9a6448'];   // = piel del rig
const SK_KEN = ['#f0c8a2', '#d2a078', '#fbe0c6', '#a8765a'];
const SK_AKU = ['#b8805a', '#94603e', '#cc9a76', '#6a3e26'];
const SK_SAG = ['#c68a5c', '#a06a40', '#dca47a', '#74482c'];

// ---------- pelo ----------
// pelo en picos (Ryu, Akuma): base que cubre la coronilla y picos hacia arriba/afuera
function spikyHair(c, n = 7, len = 34, wild = 0) {
  let s = '';
  const base = 'M 598 100 C 588 70 600 46 628 40 C 642 36 658 38 670 44 C 690 56 694 78 682 100 C 672 86 660 82 640 82 C 620 82 606 88 598 100 Z';
  for (let i = 0; i < n; i++) {
    const a = -150 + i * (120 / (n - 1)), r = a * Math.PI / 180, bx = 640 + Math.cos(r) * 30, by = 70 + Math.sin(r) * 26;
    const L = len * (0.8 + 0.4 * hsh(i, 3)) * (1 + wild * 0.5), tx = bx + Math.cos(r) * L, ty = by + Math.sin(r) * L - wild * 6;
    const w = 13, px = -Math.sin(r) * w, py = Math.cos(r) * w;
    s += o(`M ${(bx - px).toFixed(1)} ${(by - py).toFixed(1)} L ${tx.toFixed(1)} ${ty.toFixed(1)} L ${(bx + px).toFixed(1)} ${(by + py).toFixed(1)} Z`, i > n / 2 ? c[1] : c[0], 2.4);
  }
  s += o(base, c[0], SW) + clip(uid('sph'), base, f('M 660 30 C 698 50 700 92 690 106 L 720 106 L 720 30 Z', c[1], 'opacity=".7"') + ln('M 610 84 C 614 66 626 54 640 50 M 646 82 C 652 66 664 58 678 62', c[2], 2.2));
  return s;
}
// cinta roja en la frente con su nudo; las puntas van atrás (backHair) para no tapar nada
const BANDR = 'M 597 84 C 618 74 662 74 683 84 L 684 102 C 662 93 618 93 596 102 Z';
const redBand = () => o(BANDR, RY_RED, SW) + clip(uid('rb'), BANDR, f('M 648 66 L 690 66 L 690 108 L 648 108 Z', RY_REDS, 'opacity=".8"') + ln('M 602 88 C 620 81 640 80 660 81', RY_REDH, 2.2));
function redTails(kx, ky, op = {}) {
  const wnd = op.wind == null ? 0.55 : op.wind, T = op.T || 0, wv = (k) => Math.sin(T * 4 + k) * 7 * wnd;
  const t1 = `M ${kx} ${ky - 6} C ${kx + 50} ${ky - 8 + wv(0)} ${kx + 100} ${ky + wv(1)} ${kx + 160} ${ky - 6 + wv(2)} L ${kx + 162} ${ky + 6 + wv(2)} C ${kx + 100} ${ky + 12 + wv(1)} ${kx + 50} ${ky + 6 + wv(0)} ${kx} ${ky + 6} Z`;
  const t2 = `M ${kx} ${ky + 2} C ${kx + 44} ${ky + 10 + wv(3)} ${kx + 90} ${ky + 26 + wv(4)} ${kx + 140} ${ky + 30 + wv(5)} L ${kx + 138} ${ky + 42 + wv(5)} C ${kx + 86} ${ky + 40 + wv(4)} ${kx + 40} ${ky + 22 + wv(3)} ${kx} ${ky + 12} Z`;
  return g(`rotate(${((1 - wnd) * 70).toFixed(1)} ${kx} ${ky})`, o(t2, RY_REDS, 2.4) + o(t1, RY_RED, 2.4));
}


// ---------- cara de NIÑO (no la de adulto achicada): cara redonda, ojos grandes, nariz chiquita, cachetes rosados ----------
const FACE_KID = 'M 640 54 C 604 54 592 80 592 108 C 592 140 604 166 622 176 C 630 180 650 180 658 176 C 676 166 688 140 688 108 C 688 80 676 54 640 54 Z';
function kidHead(op = {}) {
  const ey = 116 + (op.gy || 0), gx = (op.gx || 0) * 0.9, bl = cl(op.blink || 0);
  let s = op.back ? op.back() : '';
  for (const sg of [-1, 1]) { const x0 = 640 + sg * 46; s += o(`M ${x0} 108 C ${x0 + sg * 11} 103 ${x0 + sg * 15} 116 ${x0 + sg * 13} 128 C ${x0 + sg * 11} 138 ${x0 + sg * 4} 140 ${x0} 136 Z`, sg < 0 ? SKN : SKNS, 2.4); }
  const fi = f('M 662 54 C 690 80 694 140 664 180 L 700 180 L 700 54 Z', SKNS, 'opacity=".55"') + ell(620, 84, 14, 7, SKNH, 0, OUT, 'opacity=".5"') +
    ell(612, 142, 11, 6.5, '#f0907a', 0, OUT, 'opacity=".45"') + ell(668, 142, 11, 6.5, '#f0907a', 0, OUT, 'opacity=".4"');
  s += o(FACE_KID, SKN, SW) + clip(uid('kf'), FACE_KID, fi);
  // cejas finas y cortas
  const bA = op.brow === 'angry' ? 4 : op.brow === 'soft' ? -2 : 0, BC = op.browC || '#2a1a10';
  s += ln(`M 608 ${ey - 17} C 614 ${ey - 21} 622 ${ey - 21} 630 ${ey - 16 + bA}`, BC, 3.4) + ln(`M 672 ${ey - 17} C 666 ${ey - 21} 658 ${ey - 21} 650 ${ey - 16 + bA}`, BC, 3.4);
  // ojos grandes y redondos con brillo
  const eye = (ex) => {
    const E = `M ${ex - 11} ${ey} C ${ex - 11} ${ey - 13} ${ex + 11} ${ey - 13} ${ex + 11} ${ey} C ${ex + 11} ${ey + 11} ${ex - 11} ${ey + 11} ${ex - 11} ${ey} Z`;
    let e = o(E, '#fbf8f2', 1.6) + clip(uid('ke'), E, circ(ex + gx, ey + 1, 8.2, op.eye || '#4a3424') + circ(ex + gx, ey + 1, 4.2, '#0c0806') + circ(ex + gx + 2.6, ey - 2.2, 2.4, '#fff') + circ(ex + gx - 2.4, ey + 3.4, 1.1, '#fff') +
      f(`M ${ex - 13} ${ey - 14} L ${ex + 13} ${ey - 14} L ${ex + 13} ${ey - 13 + bl * 25} L ${ex - 13} ${ey - 13 + bl * 25} Z`, SKN));
    return e + ln(`M ${ex - 11.5} ${ey - 1 + bl * 6} C ${ex - 8} ${ey - 13 + bl * 18} ${ex + 8} ${ey - 13 + bl * 18} ${ex + 11.5} ${ey - 1 + bl * 6}`, OUT, 3);
  };
  s += eye(619) + eye(661);
  s += ln('M 638 136 C 640 139 643 139 645 136', SKNL, 2);          // naricita
  const mo = op.mouth || 'flat';
  if (mo === 'smile') s += o('M 628 152 C 634 162 648 162 654 152 C 646 155 636 155 628 152 Z', '#7a2a24', 1.8);
  else if (mo === 'open') s += o('M 632 152 C 634 164 648 164 650 152 C 644 154 638 154 632 152 Z', '#7a2a24', 1.8);
  else if (mo === 'smirk') s += ln('M 630 156 C 638 157 646 155 652 150', '#7a3a2e', 2.6);
  else s += ln('M 632 155 C 637 157 645 157 650 155', '#7a3a2e', 2.6);
  return s;
}
// pelo de niño en picos (más cortos y suaves) y flequillo de Ken niño
// ---------- cabezas ----------
const RYU_HAIR = ['#3a2618', '#22160e', '#5e4230'];
function ryuHead(op = {}) {
  const kid = !!op.kid;
  if (kid) return kidHead(Object.assign({}, op, { hair: null, back: null })) + spikyHair(RYU_HAIR, 7, 18) + redBand();
  return headGen(Object.assign({ brow: 'angry', browC: '#20140c', eye: '#3a2a1e', mouth: 'flat',
    hair: () => spikyHair(RYU_HAIR, 7, kid ? 22 : 32) + (op.band === false ? '' : redBand()) }, op));
}
const KEN_HAIR = ['#f0c44a', '#c8962a', '#fbe08a'];
function kenHair() { // pelo rubio largo y suelto, con mechones a los lados
  const H = 'M 596 112 C 584 66 604 36 640 34 C 678 36 698 66 684 112 C 680 96 672 86 662 82 C 664 92 660 100 654 104 C 652 94 646 88 640 86 C 634 90 628 98 626 106 C 622 98 620 90 620 82 C 608 88 600 98 596 112 Z';
  return o(H, KEN_HAIR[0], SW) + clip(uid('kh'), H, f('M 660 28 C 700 50 702 96 692 116 L 720 116 L 720 28 Z', KEN_HAIR[1], 'opacity=".7"') + ln('M 606 92 C 608 70 620 52 640 44 M 626 82 C 632 64 646 54 664 52', KEN_HAIR[2], 2.4));
}
const kenBack = () => o('M 594 110 C 586 70 606 40 640 38 C 676 40 696 70 688 110 C 694 140 692 170 680 186 L 600 186 C 588 170 586 140 594 110 Z', KEN_HAIR[1], SW);
const kenHead = (op = {}) => op.kid ? kidHead(Object.assign({ eye: '#3a5a7a', browC: '#b8861e' }, op)) + kenHair() : headGen(Object.assign({ brow: 'soft', browC: '#b8861e', eye: '#3a5a7a', mouth: 'smirk', hair: kenHair }, op));
function goukenHead(op = {}) { // barba blanca enorme, pelo blanco revuelto, cejas tupidas
  return headGen(Object.assign({ wrinkles: true, brow: 'soft', browC: '#e8e4dc', eye: '#3a3a34', beard: 'full', beardC: '#e8e6e0', beardH: '#ffffff', mouth: 'smile',
    hair: () => spikyHair(['#e8e6e0', '#bdb8ae', '#ffffff'], 9, 24, 0.6) }, op));
}
function akumaHead(op = {}) { // pelo rojo en picos, ceño fruncido, ojos rojos
  return headGen(Object.assign({ brow: 'angry', browC: '#7a1a14', eye: '#e0322a', mouth: 'flat', beard: 'stubble', beardC: '#3a1a10',
    hair: () => spikyHair(['#a8261e', '#6e1410', '#d8483a'], 9, 40, 0.8) }, op));
}
function sagatHead(op = {}) { // calvo, parche en el ojo derecho
  return headGen(Object.assign({ patch: true, brow: 'angry', browC: '#3a2a1e', eye: '#4a3a2a', mouth: 'flat',
    hair: () => f('M 602 92 C 604 60 620 46 640 44 C 660 46 676 60 678 92 C 664 80 616 80 602 92 Z', '#ffffff', 'opacity=".12"') }, op));
}
function bisonHead(op = {}) { // gorra militar roja con calavera estilizada propia
  return headGen(Object.assign({ brow: 'angry', browC: '#1a1410', eye: '#e8e8f0', mouth: 'smirk',
    hair: () => { const C = 'M 590 94 C 590 60 610 36 640 34 C 670 36 690 60 690 94 Z';
      return o(C, '#b8222a', SW) + o('M 584 92 L 696 92 L 700 104 L 580 104 Z', '#1a1a1e', SW) + o('M 594 92 L 686 92 L 688 82 L 592 82 Z', '#8a1820', 2) +
        circ(640, 62, 11, '#e8d070', 2) + rect(634, 70, 12, 8, '#e8d070', 2, 1) + circ(636, 61, 2.4, '#8a1820') + circ(644, 61, 2.4, '#8a1820') +
        o('M 604 48 L 616 30 L 628 44 Z M 676 48 L 664 30 L 652 44 Z', '#e8d070', 1.8); } }, op));
}

// ---------- cuerpo de gi (karate): saco cruzado sin mangas, cinta negra con nudo, pantalón ancho ----------
function giTorso(c, op = {}) {
  const T = 'M 604 204 C 622 200 658 200 676 204 C 696 210 714 218 724 230 C 734 246 726 266 713 282 C 706 304 702 326 700 344 L 580 344 C 578 326 574 304 567 282 C 554 266 546 246 556 230 C 566 218 584 210 604 204 Z';
  const V = 'M 614 204 L 640 286 L 666 204 Z'; // pecho al descubierto
  let inner = f('M 664 200 C 712 222 716 300 700 350 L 760 350 L 760 200 Z', c[1]) + o(V, SKN, 2) +
    f('M 640 206 L 640 286 L 666 206 Z', SKNS, 'opacity=".55"') + ln('M 624 232 C 632 240 640 240 640 240 M 656 232 C 648 240 640 240 640 240', SKNL, 1.6, 'opacity=".6"');
  // solapas cruzadas
  inner += o('M 606 204 L 624 204 L 652 300 L 640 312 Z', c[0], 2.2) + o('M 674 204 L 656 204 L 628 300 L 640 312 Z', c[1], 2.2) + ln('M 616 214 L 644 300', c[2], 1.6, 'opacity=".8"');
  inner += ln('M 600 262 C 612 276 620 300 618 330 M 682 262 C 670 280 664 300 664 330', c[1], 2, 'opacity=".8"');
  let s = o(T, c[0], SW) + clip(uid('git'), T, inner);
  // cinta negra con nudo y puntas colgando
  s += o('M 578 316 C 610 322 670 322 702 316 L 703 338 C 670 344 610 344 577 338 Z', RY_BELT, SW) + ln('M 584 322 C 620 328 660 328 696 322', RY_BELTH, 1.6);
  s += o('M 652 320 C 662 316 674 320 676 330 C 674 340 662 344 652 340 Z', RY_BELT, 2.4) + g(`rotate(${(Math.sin((op.T || 0) * 3.1) * 5 + (op.sw || 0)).toFixed(2)} 662 338)`, o('M 660 338 L 672 392 L 660 396 L 652 342 Z', RY_BELT, 2.2) + o('M 668 336 L 690 384 L 680 390 L 662 342 Z', RY_BELT, 2.2));
  // cadera del pantalón (tapa el inicio de las piernas)
  const P = 'M 576 338 L 704 338 L 716 452 L 652 458 L 640 424 L 628 458 L 564 452 Z';
  s = o(P, c[0], SW) + clip(uid('gip'), P, f('M 646 330 L 720 330 L 720 460 L 652 460 Z', c[1], 'opacity=".7"')) + s;
  return s;
}
// brazo desnudo con la manga rota del gi en el hombro y guante corto (sin dedos) en la mano
function giArm(c, sk, glove) {
  return (A, o2) => {
    let s = linkArm(A, Object.assign({}, o2, { bare: true, skin: sk[0], shade: sk[1] }));
    if (o2.part !== 'fore') { // manga rota: tela con picos
      const a = A.uAng, p0 = offsetPt(A.sh, a, -30, -27), p1 = offsetPt(A.sh, a, -30, 27), p2 = offsetPt(A.sh, a, 52, 25), p3 = offsetPt(A.sh, a, 62, 10), p4 = offsetPt(A.sh, a, 50, 0), p5 = offsetPt(A.sh, a, 64, -12), p6 = offsetPt(A.sh, a, 52, -25);
      s += o(pth([p0, p1, p2, p3, p4, p5, p6]), c[0], 2.4) + ln(`M${P2(offsetPt(A.sh, a, -6, 14))} L${P2(offsetPt(A.sh, a, 46, 18))}`, c[1], 2, 'opacity=".8"');
    }
    if (glove && o2.part !== 'upper') { const g0 = offsetPt(A.el, A.fAng, A.fLen - 26, 0); s += limbN([g0, A.wr], [15.5, 14.5], glove[0], SW * 0.6); }
    return s;
  };
}
// puño limpio de frente: guante corto con nudillos marcados (sin “dedos de pie”)
function giFist(A, sk, glove, open = false) {
  const t = thumbSign(A), G = glove ? glove[0] : sk[0], GS = glove ? glove[1] : sk[1];
  let s = o('M -19 -4 C -22 10 -21 30 -17 40 C -10 48 10 48 17 40 C 21 30 22 10 19 -4 C 10 -12 -10 -12 -19 -4 Z', G, 2.4) + f(`M ${-t * 2} -4 L ${-t * 19} 4 L ${-t * 16} 40 L ${-t * 2} 46 Z`, GS, 'opacity=".45"');
  s += o('M -18 30 C -18 42 -10 50 0 50 C 10 50 18 42 18 30 C 10 36 -10 36 -18 30 Z', sk[0], 2) + ln('M -9 34 L -9 48 M 0 36 L 0 50 M 9 34 L 9 48', sk[1], 1.6);
  s += o(`M ${t * 6} 6 C ${t * 22} 4 ${t * 24} 18 ${t * 18} 28 C ${t * 12} 34 ${t * 4} 30 ${t * 4} 20 Z`, sk[0], 2);
  return g(`translate(${A.wr[0].toFixed(2)} ${A.wr[1].toFixed(2)}) rotate(${A.fAng})`, g('scale(.92)', s));
}
// pierna: piel (pie descalzo) + pantalón ancho del gi hasta el tobillo
function giLeg(c, sk) {
  return (side, deg, o2) => {
    const hip = side < 0 ? LK.hipL : LK.hipR, kx = hip[0] + (side < 0 ? -2 : 2);
    const P = `M ${hip[0] - 34} ${hip[1] - 8} L ${hip[0] + 34} ${hip[1] - 8} C ${kx + 34} 520 ${kx + 32} 600 ${kx + 28} 668 L ${kx - 28} 668 C ${kx - 32} 600 ${kx - 34} 520 ${hip[0] - 34} ${hip[1] - 8} Z`;
    const pant = o(P, c[0], SW) + clip(uid('gl'), P, f(`M ${kx + (side < 0 ? 4 : 0)} ${hip[1] - 10} L ${kx + 44} ${hip[1] - 10} L ${kx + 44} 672 L ${kx + 6} 672 Z`, c[1], 'opacity=".6"') +
      ln(`M ${kx - 18} 560 C ${kx - 8} 568 ${kx + 6} 568 ${kx + 16} 560 M ${kx - 24} 640 C ${kx - 10} 646 ${kx + 10} 646 ${kx + 24} 640`, c[1], 1.8));
    return skinAs(linkLeg(side, deg, { bare: true }), sk) + g(`rotate(${deg} ${hip[0]} ${hip[1]})`, pant);
  };
}
// figura con gi: cfg = { gi, sk, glove, head, back, headScale, bodySX }
function giFig(cfg, op = {}) {
  const sk = cfg.sk || SK_TAN, glove = cfg.glove;
  const base = Object.assign({
    headFn: cfg.head, backHair: cfg.back, torso: () => giTorso(cfg.gi, { T: op.T || 0, sw: op.beltSw || 0 }), legFn: giLeg(cfg.gi, sk), armFn: giArm(cfg.gi, sk, glove),
    noGlove: true, headScale: cfg.headScale || 0.94, bodySX: cfg.bodySX || 1,
    L: { u: 14, f: 10, hand: 'fist' }, R: { u: -14, f: -10, hand: 'fist' }, legs: [4, -4],
  }, op);
  // puños propios (los del rig se ven como dedos de pie)
  const fix = (h) => h && (h.hand === 'fist') ? Object.assign({}, h, { hand: 'none', _gf: true }) : h;
  const L = fix(base.L), R = fix(base.R), ex = base.extra;
  base.L = L; base.R = R;
  base.extra = (AL, AR) => (L && L._gf ? giFist(AL, sk, glove) : '') + (R && R._gf ? giFist(AR, sk, glove) : '') + (ex ? ex(AL, AR) : '');
  return skinAs(linkFigure(base), sk);
}
const RYU_GLOVE = ['#9a2a22', '#6e1c16'];
const ryu = (op = {}) => giFig({ gi: GI_W, glove: RYU_GLOVE, head: (h) => ryuHead(Object.assign({ kid: op.kid }, h)), bodySX: op.kid ? 0.86 : 1, back: () => (op.band === false ? '' : (op.kid ? g('translate(684 94) scale(.6) translate(-684 -94)', redTails(684, 94, op.head || {})) : redTails(684, 94, op.head || {}))), headScale: op.kid ? 1.22 : 0.94 }, op);
const ken = (op = {}) => giFig({ gi: GI_K, sk: SK_KEN, glove: ['#2a2a30', '#18181c'], head: (h) => kenHead(Object.assign({ kid: op.kid }, h)), back: kenBack, bodySX: op.kid ? 0.86 : 1, headScale: op.kid ? 1.22 : 0.94 }, op);
const gouken = (op = {}) => giFig({ gi: GI_G, head: goukenHead, back: () => o('M 592 110 C 580 64 606 34 640 32 C 676 34 700 64 688 110 C 696 140 694 160 684 170 L 596 170 C 586 160 584 140 592 110 Z', '#d8d4cc', SW), bodySX: 1.12, headScale: 0.96 }, op);
const akuma = (op = {}) => giFig({ gi: GI_A, sk: SK_AKU, glove: null, head: akumaHead, bodySX: 1.08 }, Object.assign({
  extra2: null }, op, { extra: (AL, AR) => prayerBeads() + (op.extra ? op.extra(AL, AR) : '') }));
// collar de cuentas grandes de Akuma
function prayerBeads() { let s = ''; for (let i = 0; i < 13; i++) { const a = (25 + i * 10.8) * Math.PI / 180; const x = 640 + Math.cos(a) * 62, y = 190 + Math.sin(a) * 74; s += circ(x.toFixed(1), y.toFixed(1), 9, '#6e4a2a', 2) + circ((x - 3).toFixed(1), (y - 3).toFixed(1), 2.4, '#a07a4e'); } return s; }

// ---------- Sagat: torso desnudo y musculoso, cicatriz en el pecho, short de Muay Thai, vendas en tobillos ----------
function sagatTorso(op = {}) {
  const T = 'M 600 202 C 622 196 658 196 680 202 C 704 210 722 220 732 234 C 740 252 732 272 718 288 C 710 308 706 328 704 346 L 576 346 C 574 328 570 308 562 288 C 548 272 540 252 548 234 C 558 220 576 210 600 202 Z';
  let inner = f('M 664 196 C 714 220 720 300 706 352 L 760 352 L 760 196 Z', SKNS) + ln('M 640 220 L 640 340', SKNL, 2) + ln('M 590 246 C 610 262 630 264 640 262 C 650 264 670 262 690 246', SKNL, 2) +
    [282, 304, 326].map((y) => ln(`M 616 ${y} L 636 ${y + 2} M 644 ${y + 2} L 664 ${y}`, SKNL, 1.6, 'opacity=".7"')).join('');
  if (op.scar !== false) inner += ln('M 600 222 L 676 300', '#8a3a2a', 5) + ln('M 600 222 L 676 300', '#d88a72', 2);
  let s = o(T, SKN, SW) + clip(uid('sgt'), T, inner);
  const P = 'M 570 330 L 710 330 L 718 430 L 652 436 L 640 410 L 628 436 L 562 430 Z';
  s += o(P, '#3a56a8', SW) + clip(uid('sgp'), P, f('M 646 322 L 720 322 L 720 440 L 652 440 Z', '#283e7e', 'opacity=".8"') + rect(560, 330, 160, 16, '#e8c440', 0) + ln('M 570 346 L 710 346', '#a88a20', 2));
  return s;
}
const sagat = (op = {}) => skinAs(linkFigure(Object.assign({ headFn: sagatHead, torso: () => sagatTorso(op), bare: true, noGlove: true, headScale: 0.86, bodySX: 1.16,
  legFn: (sd, d) => linkLeg(sd, d, { bare: true }) + g(`rotate(${d} ${(sd < 0 ? LK.hipL : LK.hipR)[0]} ${LK.hipL[1]})`, rect((sd < 0 ? LK.hipL : LK.hipR)[0] - 18, 640, 36, 26, '#f0ece2', 2, 4)),
  L: { u: 14, f: 10, hand: 'open' }, R: { u: -14, f: -10, hand: 'open' } }, op)), SK_SAG);

// ---------- M. Bison: uniforme rojo, hombreras, capa negra, botas ----------
function bisonTorso() {
  const T = 'M 600 202 C 622 196 658 196 680 202 C 704 210 722 220 732 234 C 740 252 732 272 718 288 C 710 308 706 328 704 346 L 576 346 C 574 328 570 308 562 288 C 548 272 540 252 548 234 C 558 220 576 210 600 202 Z';
  let s = o('M 560 214 L 720 214 L 760 640 L 520 640 Z', '#141418', SW); // capa por detrás
  s += o(T, '#b8222a', SW) + clip(uid('bt'), T, f('M 664 196 C 714 220 720 300 706 352 L 760 352 L 760 196 Z', '#8a1820') + ln('M 640 206 L 640 344', '#5a0e14', 3) + [228, 256, 284, 312].map((y) => circ(652, y, 4, '#e8d070', 1.4)).join(''));
  for (const sg of [-1, 1]) s += o(`M ${640 + sg * 56} 206 L ${640 + sg * 108} 214 L ${640 + sg * 112} 238 L ${640 + sg * 60} 232 Z`, '#e8d070', 2.2);
  s += o('M 576 318 L 704 318 L 704 340 L 576 340 Z', '#1a1a1e', 2.2) + rect(628, 316, 24, 26, '#e8d070', 2, 3);
  const P = 'M 576 338 L 704 338 L 712 452 L 652 456 L 640 420 L 628 456 L 568 452 Z';
  return o(P, '#8a1820', SW) + s;
}
const bison = (op = {}) => skinAs(linkFigure(Object.assign({ headFn: bisonHead, torso: bisonTorso, headScale: 0.9, bodySX: 1.1, noGlove: false, gloveC: ['#e8e4dc', '#bdb8ae'],
  armFn: (A, o2) => linkArm(A, Object.assign({}, o2, { bare: false, sleeve: '#b8222a', sleeveS: '#8a1820', glove: '#e8e4dc' })),
  legFn: (sd, d) => linkLeg(sd, d, { pant: '#b8222a', pantS: '#8a1820' }) }, op)), SK_KEN);

// ---------- bebé envuelto en una manta, en una canasta ----------
function basketBaby(x, y, k = 1, op = {}) {
  let s = op.noBasket ? '' : o(`M ${x - 150} ${y - 30} L ${x + 150} ${y - 30} L ${x + 126} ${y + 60} L ${x - 126} ${y + 60} Z`, '#b8864e', SW);
  if (!op.noBasket) for (let i = 0; i < 6; i++) s += ln(`M ${x - 146 + i * 4} ${y - 16 + i * 14} L ${x + 146 - i * 4} ${y - 16 + i * 14}`, '#8a5e30', 2.4);
  s += o(`M ${x - 120} ${y - 20} C ${x - 120} ${y - 70} ${x + 80} ${y - 76} ${x + 120} ${y - 40} C ${x + 130} ${y - 28} ${x + 120} ${y - 20} ${x + 100} ${y - 20} Z`, '#e8e2d4', SW) + ln(`M ${x - 20} ${y - 60} C ${x - 10} ${y - 40} ${x - 10} ${y - 30} ${x - 16} ${y - 20}`, '#c8bfae', 3);
  const hx = x - 70, hy = y - 56;
  s += o(`M ${hx} ${hy - 44} C ${hx - 40} ${hy - 44} ${hx - 52} ${hy - 12} ${hx - 48} ${hy + 10} C ${hx - 44} ${hy + 38} ${hx - 18} ${hy + 48} ${hx + 6} ${hy + 44} C ${hx + 36} ${hy + 38} ${hx + 50} ${hy + 14} ${hx + 46} ${hy - 12} C ${hx + 42} ${hy - 36} ${hx + 24} ${hy - 44} ${hx} ${hy - 44} Z`, '#f2c8a0', SW);
  s += ell(hx - 26, hy + 16, 8, 4.4, '#f09a80', 0, OUT, 'opacity=".5"') + ell(hx + 22, hy + 14, 8, 4.4, '#f09a80', 0, OUT, 'opacity=".5"');
  s += op.open ? circ(hx - 12, hy, 4.4, '#2a1a10') + circ(hx + 12, hy, 4.4, '#2a1a10') + circ(hx - 10, hy - 2, 1.4, '#fff') + circ(hx + 14, hy - 2, 1.4, '#fff') : ln(`M ${hx - 19} ${hy} C ${hx - 15} ${hy + 5} ${hx - 8} ${hy + 5} ${hx - 5} ${hy} M ${hx + 5} ${hy} C ${hx + 8} ${hy + 5} ${hx + 15} ${hy + 5} ${hx + 19} ${hy}`, '#3a2416', 2.4);
  s += ln(`M ${hx - 4} ${hy + 26} C ${hx} ${hy + 30} ${hx + 5} ${hy + 30} ${hx + 7} ${hy + 26}`, '#a0604a', 2.4) + o(`M ${hx - 8} ${hy - 44} C ${hx - 2} ${hy - 60} ${hx + 14} ${hy - 62} ${hx + 18} ${hy - 50} C ${hx + 8} ${hy - 54} ${hx + 2} ${hy - 50} ${hx} ${hy - 42} Z`, '#3a2618', 2.4);
  return k === 1 ? s : g(`translate(${x} ${y}) scale(${k}) translate(${-x} ${-y})`, s);
}

// ---------- energía: Hadoken (bola azul) y aura oscura ----------
function hadoken(x, y, r, T) {
  let s = circ(x, y, r * 1.5, '#7ac8ff', 0, OUT, 'opacity=".25"') + circ(x, y, r, '#4aa0f0', 4, '#1a4a8a');
  for (let i = 0; i < 5; i++) { const a = T * 6 + i * 1.26; s += ln(`M ${(x + Math.cos(a) * r * 0.3).toFixed(1)} ${(y + Math.sin(a) * r * 0.3).toFixed(1)} Q ${(x + Math.cos(a + 0.8) * r * 0.8).toFixed(1)} ${(y + Math.sin(a + 0.8) * r * 0.8).toFixed(1)} ${(x + Math.cos(a + 1.4) * r * 0.95).toFixed(1)} ${(y + Math.sin(a + 1.4) * r * 0.95).toFixed(1)}`, '#d8f0ff', 4); }
  return s + circ(x, y, r * 0.45, '#ffffff', 0, OUT, 'opacity=".85"');
}
function darkAura(cx, feetY, h, T, k = 1) {
  let s = '';
  for (let i = 0; i < 9; i++) { const x = cx + (i - 4) * h * 0.06, top = feetY - h * (0.7 + 0.35 * Math.abs(Math.sin(T * 3 + i))); s += o(`M ${x - 26} ${feetY} C ${x - 30} ${feetY - h * 0.4} ${x - 10} ${top + 40} ${x} ${top.toFixed(0)} C ${x + 10} ${top + 40} ${x + 30} ${feetY - h * 0.4} ${x + 26} ${feetY} Z`, i % 2 ? '#7a1aa8' : '#c0283a', 0, OUT, `opacity="${(0.35 * k).toFixed(2)}"`); }
  return s;
}

// ---------- fondos ----------
// nubes que se mueven despacio (capa lejana)
function clouds(T, y0, col = '#fff6ee', n = 4, sp = 14, op = 0.8) { let s = ''; for (let i = 0; i < n; i++) { const w = 120 + hsh(i, 41) * 90, x = ((hsh(i, 42) * 1400 + T * sp * (0.7 + hsh(i, 43) * 0.6)) % 1500) - 250, y = y0 + hsh(i, 44) * 220;
  s += g(`translate(${x.toFixed(1)} ${y.toFixed(1)})`, ell(0, 0, w, w * 0.28, col, 0, OUT, `opacity="${op}"`) + ell(-w * 0.35, -w * 0.12, w * 0.45, w * 0.3, col, 0, OUT, `opacity="${op}"`) + ell(w * 0.3, -w * 0.18, w * 0.4, w * 0.32, col, 0, OUT, `opacity="${op}"`)); } return s; }
// primer plano (va DELANTE de los personajes, solo en las esquinas de abajo, más abajo que los pies): pasto que se mece
function grassFG(T, col = '#4a7a3a', colD = '#2e5a2a') { let s = ''; for (const [x0, sgn] of [[0, 1], [1080, -1]]) for (let i = 0; i < 9; i++) { const x = x0 + sgn * (10 + i * 13), hgt = 60 + hsh(i, 51 + sgn) * 60, sw = Math.sin(T * 1.8 + i * 0.7) * 10;
  s += o(`M ${x - 7} 1925 Q ${x + sw * 0.5} ${1925 - hgt * 0.6} ${x + sw} ${1925 - hgt} Q ${x + 3 + sw * 0.4} ${1925 - hgt * 0.5} ${x + 7} 1925 Z`, i % 2 ? col : colD, 2); } return s; }
function stonesFG(col = '#6a6470') { return o('M -20 1925 C -10 1850 70 1840 120 1880 C 150 1900 150 1925 150 1925 Z', col, SW) + o('M 1100 1925 C 1090 1860 1010 1850 960 1885 C 935 1905 935 1925 935 1925 Z', col, SW); }
// polvo al pisar o caer (en el piso, detrás de nada: es suelo) y chispas en un golpe
function dust(T, at, x, y, k = 1) { const p = pr(T, at, 0.6); if (p <= 0 || p >= 1) return ''; let s = ''; for (const sg of [-1, 1]) for (let i = 0; i < 3; i++) s += circ((x + sg * (30 + p * 90 * k) * (1 + i * 0.4)).toFixed(1), (y - 10 - i * 12 * p).toFixed(1), (14 + p * 22) * k * (1 - i * 0.2), '#e8d8c0', 0, OUT, `opacity="${(0.55 * (1 - p)).toFixed(2)}"`); return s; }
function sparks(T, at, x, y, k = 1, col = '#ffe07a') { const p = pr(T, at, 0.3); if (p <= 0 || p >= 1) return ''; let s = circ(x, y, 26 * k * (1 - p) + 6, '#fff8d0', 0, OUT, `opacity="${(1 - p).toFixed(2)}"`); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 + 0.3, r0 = 20 * k + p * 30 * k, r1 = r0 + 30 * k * (1 - p); s += ln(`M ${(x + Math.cos(a) * r0).toFixed(1)} ${(y + Math.sin(a) * r0).toFixed(1)} L ${(x + Math.cos(a) * r1).toFixed(1)} ${(y + Math.sin(a) * r1).toFixed(1)}`, col, 5 * k); } return s; }
// dojo de madera en la montaña: cielo, montañas en capas, pinos, cerezo, piso de tablas
function bgDojo(T = 0, inside = false) {
  let s = sky3('#f2c89a', '#e8a07a', '#9a7aa8') + clouds(T, 220);
  s += f('M 0 900 L 160 640 L 300 820 L 470 560 L 640 800 L 820 600 L 1080 880 L 1080 1100 L 0 1100 Z', '#8a7aa0') + f('M 0 1000 L 220 780 L 420 960 L 620 760 L 860 980 L 1080 820 L 1080 1200 L 0 1200 Z', '#6a6088');
  s += f('M 470 560 L 520 620 L 500 640 L 470 610 L 440 640 L 420 620 Z', '#f4f0f8');
  for (let i = 0; i < 9; i++) { const x = 40 + i * 130, y = 1120 + (i % 2) * 20; s += o(`M ${x} ${y - 140} L ${x + 50} ${y} L ${x - 50} ${y} Z`, '#2e4a3a', 2.4) + o(`M ${x} ${y - 190} L ${x + 36} ${y - 90} L ${x - 36} ${y - 90} Z`, '#3a5a46', 2.4); }
  // el dojo: techo de dos aguas con tejas, vigas, puertas corredizas de papel
  s += o('M 214 1078 L 540 936 L 866 1078 Z', '#8a5a3c', SW) + ln('M 300 1042 L 780 1042 M 540 944 L 540 1076', '#5a3a26', 6) + ln('M 380 1006 L 380 1076 M 700 1006 L 700 1076', '#5a3a26', 4);
  s += o('M 150 1060 L 540 900 L 930 1060 L 890 1080 L 540 940 L 190 1080 Z', '#4a3a3a', SW) + o('M 220 1076 L 860 1076 L 860 1330 L 220 1330 Z', '#a8704a', SW);
  for (let i = 0; i < 5; i++) s += o(`M ${250 + i * 120} 1110 L ${340 + i * 120} 1110 L ${340 + i * 120} 1300 L ${250 + i * 120} 1300 Z`, '#f4ead4', 2.4) + ln(`M ${295 + i * 120} 1110 L ${295 + i * 120} 1300 M ${250 + i * 120} 1170 L ${340 + i * 120} 1170 M ${250 + i * 120} 1235 L ${340 + i * 120} 1235`, '#a8704a', 2);
  s += rect(500, 1030, 80, 40, '#f4ead4', 2.4, 2) + `<text x="540" y="1060" text-anchor="middle" font-family="Lilita" font-size="28" fill="#2a1a10">道場</text>`;
  // cerezo
  s += ln('M 980 1400 C 970 1300 990 1240 960 1180 M 972 1260 C 940 1240 920 1220 900 1180', '#4a2a20', 14);
  for (let i = 0; i < 14; i++) s += circ(880 + hsh(i, 9) * 160, 1120 + hsh(i, 8) * 120, 26 + hsh(i, 7) * 14, i % 2 ? '#f4a8c0' : '#f8c4d4', 2.2);
  // pétalos que caen (algo vivo en el fondo)
  for (let i = 0; i < 10; i++) { const x = (hsh(i, 11) * 1100 + T * 40) % 1100, y = (hsh(i, 12) * 900 + T * 70) % 900 + 600; s += ell(x.toFixed(0), y.toFixed(0), 6, 3.6, '#f8b8cc', 0, OUT, `transform="rotate(${(T * 90 + i * 40) % 360} ${x.toFixed(0)} ${y.toFixed(0)})"`); }
  // patio de tablas
  s += f('M 0 1330 L 1080 1330 L 1080 1920 L 0 1920 Z', '#c89a68') + ln('M 0 1330 L 1080 1330', OUT, 5);
  for (let i = 0; i < 9; i++) s += ln(`M 0 ${1380 + i * 64} L 1080 ${1380 + i * 64}`, '#a87a4e', 3);
  return s;
}
// estadio del torneo: luces, gente en sombra, ring
function bgArena(T = 0) {
  let s = sky3('#141a30', '#2a1a40', '#4a2a50');
  for (let i = 0; i < 4; i++) { const x = 140 + i * 270; s += g(`rotate(${(Math.sin(T * 0.7 + i * 1.7) * 9).toFixed(2)} ${x} 300)`, f(`M ${x - 20} 300 L ${x + 20} 300 L ${x + 200} 1400 L ${x - 200} 1400 Z`, '#fff4d0', 'opacity=".09"')) + circ(x, 300, 22, '#fff4d0', 3); }
  for (let r = 0; r < 4; r++) for (let i = 0; i < 16; i++) { const x = i * 72 + (r % 2) * 36, y = 1060 + r * 70, b = Math.sin(T * 6 + i + r) * 4; s += circ(x, y - 30 + b, 22, '#1a1424') + f(`M ${x - 32} ${y + 40} C ${x - 30} ${y - 10 + b} ${x + 30} ${y - 10 + b} ${x + 32} ${y + 40} Z`, '#1a1424'); }
  s += f('M 0 1360 L 1080 1360 L 1080 1920 L 0 1920 Z', '#5a4a6a') + o('M 60 1380 L 1020 1380 L 1080 1920 L 0 1920 Z', '#7a6a8a', SW) + ln('M 60 1380 L 0 1920 M 1020 1380 L 1080 1920', '#d8c8e8', 4);
  return s;
}
// templo en Tailandia al atardecer (escenario de Sagat): estupa dorada, palmeras
function bgTemple(T = 0) {
  let s = sky3('#f0b060', '#e07a4a', '#8a4a6a') + circ(820, 640, 110, '#ffe0a0', 0, OUT, 'opacity=".8"') + clouds(T, 260, '#ffd8b0', 4, 10, 0.7);
  s += o('M 380 1240 L 700 1240 L 660 1040 L 420 1040 Z', '#d8a838', SW) + o('M 440 1040 L 640 1040 L 600 880 L 480 880 Z', '#e8b840', SW) + o('M 500 880 L 580 880 L 540 640 Z', '#f0c850', SW) + ln('M 540 640 L 540 560', '#f0c850', 6);
  for (const y of [1080, 1140, 1200]) s += ln(`M 400 ${y} L 680 ${y}`, '#a87a20', 3);
  for (const x of [120, 960]) s += ln(`M ${x} 1400 C ${x + 10} 1200 ${x - 10} 1060 ${x + 20} 940`, '#5a3a20', 14) + [0, 60, 120, 180, 240].map((a) => g(`rotate(${a - 120 + Math.sin(T * 2) * 3} ${x + 20} 940)`, o(`M ${x + 20} 940 C ${x + 60} 920 ${x + 120} 930 ${x + 160} 960 C ${x + 110} 950 ${x + 60} 950 ${x + 20} 946 Z`, '#2e6a3a', 2.2))).join('');
  s += f('M 0 1380 L 1080 1380 L 1080 1920 L 0 1920 Z', '#b88a5a') + ln('M 0 1380 L 1080 1380', OUT, 5);
  for (let i = 0; i < 8; i++) s += ln(`M ${i * 150} 1380 L ${i * 150 - 80} 1920`, '#9a6e44', 3);
  return s;
}
// guarida de Shadaloo: metal oscuro, luces rojas, pantallas
function bgShadaloo(T = 0) {
  let s = sky3('#0c0c14', '#1a1020', '#2a1420');
  for (let i = 0; i < 6; i++) s += o(`M ${i * 190 - 20} 420 L ${i * 190 + 150} 420 L ${i * 190 + 150} 1380 L ${i * 190 - 20} 1380 Z`, '#24222c', 3) + rect(i * 190 + 10, 520, 110, 70, '#3a0e14', 2, 4) + circ(i * 190 + 65, 470, 10, (Math.floor(T * 2 + i) % 2) ? '#ff3a3a' : '#7a1a1a');
  { const a = Math.sin(T * 0.6) * 28; s += g(`rotate(${a.toFixed(2)} 540 300)`, f('M 520 300 L 560 300 L 760 1400 L 320 1400 Z', '#ff4a4a', 'opacity=".08"')) + circ(540, 300, 18, '#ff6a6a', 3); }
  s += f('M 0 1380 L 1080 1380 L 1080 1920 L 0 1920 Z', '#2a2832') + ln('M 0 1380 L 1080 1380', '#c8283a', 5);
  for (let i = 0; i < 7; i++) s += ln(`M ${i * 170} 1380 L ${i * 170 - 90} 1920`, '#3a3842', 3);
  return s;
}
// camino del viajero: campos y montañas, sendero que se aleja
function bgRoad(T = 0) {
  let s = sky3('#9ac8f0', '#c8e0f4', '#f4e8d0');
  for (let i = 0; i < 3; i++) { const x = ((i * 400 + T * 20) % 1500) - 200; s += ell(x, 300 + i * 90, 120, 34, '#ffffff', 0, OUT, 'opacity=".85"'); }
  s += f('M 0 1000 L 200 760 L 420 940 L 640 700 L 880 920 L 1080 780 L 1080 1200 L 0 1200 Z', '#7a9ab8') + f('M 0 1240 C 300 1140 700 1160 1080 1220 L 1080 1920 L 0 1920 Z', '#7ab060') + ln('M 0 1240 C 300 1140 700 1160 1080 1220', OUT, 4);
  s += f('M 500 1180 C 520 1180 560 1180 580 1180 L 900 1920 L 180 1920 Z', '#d8bc8a') + ln('M 500 1180 L 180 1920 M 580 1180 L 900 1920', '#a88a5a', 3);
  return s;
}

// ---------- presentación (diseño propio): pergamino colgante con «RYU» a pincel y tabla de madera con el juego ----------
function scrollName(T, at, x, y, name, sub) {
  const k = eback(pr(T, at, 0.45)); if (k <= 0) return '';
  const h = 300 * cl(pr(T, at, 0.5) * 1.3), w = 330;
  let s = rect(-w / 2 - 20, -14, w + 40, 26, '#6a4428', 3, 10) + o(`M ${-w / 2} 10 L ${w / 2} 10 L ${w / 2} ${10 + h} L ${-w / 2} ${10 + h} Z`, '#f2e6c8', 4);
  s += ln(`M 0 -60 L ${-w / 2 + 30} -14 M 0 -60 L ${w / 2 - 30} -14`, '#4a2e1a', 3) + circ(0, -60, 8, '#8a6a3a', 3);
  if (h > 200) s += `<text x="0" y="${10 + h * 0.6}" text-anchor="middle" font-family="Lilita" font-size="150" fill="#1a1210" transform="rotate(-3)">${name}</text>` +
    `<text x="0" y="${10 + h - 30}" text-anchor="middle" font-family="Nunito" font-weight="900" font-size="26" fill="#8a2a1e">${sub}</text>` + rect(w / 2 - 70, 10 + h - 96, 46, 46, '#c8282a', 0, 6) + `<text x="${w / 2 - 47}" y="${10 + h - 62}" text-anchor="middle" font-family="Lilita" font-size="30" fill="#fff">龍</text>`;
  s += rect(-w / 2 - 20, 10 + h - 6, w + 40, 26, '#6a4428', 3, 10);
  const sw = Math.sin(T * 1.6) * 1.5;
  return g(`translate(${x} ${y}) rotate(${sw.toFixed(2)}) scale(${cl(k * 1.2).toFixed(3)})`, s);
}
function woodSign(T, at, x, y, txt, size = 92) {
  const k = eback(pr(T, at, 0.4)); if (k <= 0) return '';
  const w = txt.length * size * 0.62 + 90;
  let s = o(`M ${-w / 2} -70 L ${w / 2} -70 L ${w / 2 + 16} 0 L ${w / 2} 70 L ${-w / 2} 70 L ${-w / 2 - 16} 0 Z`, '#8a5a32', 5);
  for (const yy of [-36, 0, 36]) s += ln(`M ${-w / 2 + 20} ${yy} C ${-w / 4} ${yy + 6} ${w / 4} ${yy - 6} ${w / 2 - 20} ${yy}`, '#6a4426', 2, 'opacity=".7"');
  s += `<text x="4" y="${size * 0.36 + 4}" text-anchor="middle" font-family="Lilita" font-size="${size}" fill="#3a220e">${txt}</text><text x="0" y="${size * 0.36}" text-anchor="middle" font-family="Lilita" font-size="${size}" fill="#f6e2b8" stroke="#2a1608" stroke-width="5" paint-order="stroke">${txt}</text>`;
  for (const sx of [-1, 1]) s += circ(sx * (w / 2 - 26), 0, 9, '#c8a060', 2.4);
  return g(`translate(${x} ${y}) scale(${k.toFixed(3)}) rotate(-2)`, s);
}

// ---------- fotos para aprobar ----------
const SH2 = (cx, y, w = 160) => ell(cx, y, w, 16, '#000', 0, OUT, 'opacity=".3"');
function stillHook(T = 2) {
  _uid = 0;
  let s = bgDojo(T) + SH2(600, 1640, 170) + place(ryu({ bend: BEND.guardia, L: { u: 30, f: 150, hand: 'fist' }, R: { u: -24, f: -140, hand: 'fist' }, head: alive(T, 0, { T, gx: -2 }) }), 600, 1640, 1060);
  s += scrollName(T, 0, 230, 260, 'RYU', 'EL GUERRERO ERRANTE') + woodSign(T, 0, 540, 1790, 'STREET FIGHTER', 76);
  return SVGW(s);
}
function stillBaby(T = 9) { _uid = 0; return SVGW(bgDojo(T) + basketBaby(540, 1480, 2.2, { open: true }) + chip2(T, 0, 540, 1780, 'TÚ', 'a los 0 años', 300)); }
function stillKids(T = 2) {
  _uid = 0;
  let s = bgDojo(T) + SH2(300, 1700) + place(gouken({ bend: BEND.abierto, L: { u: 14, f: 2, hand: 'open' }, R: { u: -60, f: -150, hand: 'open' }, head: alive(T, 2) }), 300, 1700, 1000);
  s += SH2(620, 1720, 110) + place(ryu({ kid: true, bend: BEND.guardia, L: { u: 22, f: 160, hand: 'fist' }, R: { u: -22, f: -160, hand: 'fist' }, head: alive(T, 0, { gx: 3 }) }), 620, 1720, 560);
  s += SH2(860, 1720, 110) + place(ken({ kid: true, bend: BEND.guardia, L: { u: 22, f: 160, hand: 'fist' }, R: { u: -22, f: -160, hand: 'fist' }, head: alive(T, 4, { gx: -3 }) }), 860, 1720, 560);
  return SVGW(s);
}
function stillHadoken(T = 2) {
  _uid = 0;
  const L = { u: -72, f: -80, hand: 'fist' }, R = { u: -80, f: -96, hand: 'fist' };
  let s = bgDojo(T) + SH2(330, 1700, 160) + place(ryu({ bend: BEND.apuntarBajo, L, R, head: alive(T, 0, { mouth: 'open', gx: 4 }) }), 330, 1700, 1000);
  const a = handPt(-1, L.u, L.f, 330, 1700, 1000, 40), b = handPt(1, R.u, R.f, 330, 1700, 1000, 40);
  s += hadoken(Math.max(a[0], b[0]) + 110, (a[1] + b[1]) / 2, 78, T);
  return SVGW(s);
}
function stillCast(T = 2) {
  _uid = 0;
  let s = bgPlain('#22202c', '#3a3446');
  const P = [[ryu, 'RYU', {}], [ken, 'KEN', {}], [gouken, 'GOUKEN', {}], [akuma, 'AKUMA', {}], [sagat, 'SAGAT', {}], [bison, 'BISON', { L: { u: 14, f: 8, hand: 'fist' }, R: { u: -14, f: -8, hand: 'fist' } }]];
  P.forEach(([fn, n, op], i) => { const x = 180 + (i % 3) * 360, y = i < 3 ? 900 : 1820; s += SH2(x, y, 120) + place(fn(Object.assign({ bend: BEND.firme }, op)), x, y, 720) + `<text x="${x}" y="${y - 760}" text-anchor="middle" font-family="Lilita" font-size="40" fill="#fff">${n}</text>`; });
  return SVGW(s);
}
const flipX = (p, cx) => [2 * cx - p[0], p[1]];
Object.assign(window, { stillHook, stillBaby, stillKids, stillHadoken, stillCast });
