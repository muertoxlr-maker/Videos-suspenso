// ===== Video de Chun-Li (Street Fighter): personajes y fondos nuevos. Usa ryu.js (Bison, fondos) y ken_vid.js (suitFig, bgCity…) =====
// Nombres globales con prefijo CL_ / cl* para no chocar con los de otros videos.

// ---------- colores ----------
const CL_BLUE = ['#2c5cb0', '#1e4288', '#4a7ad0'];   // qipao azul
const CL_GOLD = ['#e8c04a', '#b88a1e'];
const CL_HAIR = ['#3a2418', '#22140c', '#5a3a28'];
const CL_TIGHT = ['#8a5a3a', '#6a4228'];             // medias café
const SK_CL = ['#f2cdaa', '#d4a47e', '#fbe2c8', '#a87456'];

// ---------- cabeza: pelo café oscuro con fleco y dos chongos con fundas blancas y listones ----------
function clBuns(op = {}) {
  const w = Math.sin((op.T || 0) * 3) * 4 * (op.wind || 0.5);
  let s = '';
  for (const sg of [-1, 1]) { const x = 640 + sg * 54, y = 58;
    s += o(`M ${x + sg * 2} ${y + 14} C ${x + sg * 14 + w} ${y + 40} ${x + sg * 10 + w} ${y + 66} ${x + sg * 22 + w} ${y + 118} L ${x + sg * 6 + w} ${y + 120} C ${x + sg * 2} ${y + 62} ${x - sg * 2} ${y + 40} ${x - sg * 6} ${y + 18} Z`, '#ffffff', 2);   // listón
    s += circ(x, y, 31, CL_HAIR[0], SW) + o(`M ${x - 33} ${y + 4} C ${x - 33} ${y - 40} ${x + 33} ${y - 40} ${x + 33} ${y + 4} C ${x + 24} ${y + 16} ${x - 24} ${y + 16} ${x - 33} ${y + 4} Z`, '#fbfaf4', 2.4) +
      ln(`M ${x - 20} ${y - 8} C ${x - 6} ${y - 2} ${x + 6} ${y - 2} ${x + 20} ${y - 8}`, '#d8d4c8', 2) + rect(x - 8, y + 6, 16, 10, '#e8c04a', 1.6, 3);
  }
  return s;
}
function clHair() {
  const H = 'M 598 112 C 588 68 608 40 640 38 C 672 40 692 68 682 112 C 680 98 674 88 664 82 C 660 92 650 98 640 98 C 630 98 620 92 616 82 C 606 88 600 98 598 112 Z';
  return o(H, CL_HAIR[0], SW) + clip(uid('clh'), H, f('M 660 30 C 700 56 700 100 690 116 L 720 116 L 720 30 Z', CL_HAIR[1], 'opacity=".7"') + ln('M 610 84 C 616 62 630 50 648 46', CL_HAIR[2], 2.2)) +
    o('M 598 104 C 592 122 594 140 600 150 C 604 136 606 122 608 110 Z M 682 104 C 688 122 686 140 680 150 C 676 136 674 122 672 110 Z', CL_HAIR[0], 1.8);
}
const chunliHead = (op = {}) => (op.kid ? kidHead(Object.assign({ eye: '#3a2418', browC: '#22140c', back: () => clBuns(op) }, op)) + g('translate(640 112) scale(.92) translate(-640 -112)', clHair())
  : headGen(Object.assign({ fem: true, face: FACE_F, browC: '#140a06', eye: '#4a2a18', lips: '#c84a52', brow: 'angry', mouth: 'smirk', back: () => clBuns(op), hair: clHair }, op)));

// ---------- cuerpo: qipao azul con orillas doradas, panel al frente, mangas abombadas, medias café, botas blancas, brazaletes con picos ----------
function clTorso(op = {}) {
  let s = o('M 604 204 C 622 200 658 200 676 204 C 696 210 712 218 718 232 L 562 232 C 568 218 584 210 604 204 Z', CL_BLUE[0], SW);
  const TT = 'M 588 214 C 604 208 620 206 640 206 C 660 206 676 208 692 214 C 700 250 694 284 686 306 C 690 320 692 334 694 346 L 586 346 C 588 334 590 320 594 306 C 586 284 580 250 588 214 Z';
  s += o(TT, CL_BLUE[0], SW) + clip(uid('clt'), TT, f('M 664 200 C 712 230 710 300 700 350 L 760 350 L 760 200 Z', CL_BLUE[1]) + ln('M 640 222 C 662 226 676 240 684 262', CL_GOLD[0], 5) + ln('M 640 222 C 662 226 676 240 684 262', CL_GOLD[1], 1.4) + [[612, 262], [668, 290], [618, 304]].map(([x, y]) => o(`M ${x} ${y - 12} C ${x + 14} ${y - 12} ${x + 14} ${y + 4} ${x} ${y + 4} C ${x - 8} ${y + 4} ${x - 8} ${y - 6} ${x} ${y - 6}`, 'none', 3, CL_GOLD[0]) + circ(x, y - 4, 3, CL_GOLD[0])).join(''));
  s += o('M 620 198 L 660 198 L 662 216 C 650 222 630 222 618 216 Z', CL_BLUE[2], 2.2) + ln('M 618 216 C 630 222 650 222 662 216', CL_GOLD[0], 3);     // cuello alto
  // faja y panel del frente (con orilla dorada), abierto a los lados
  s += o('M 582 330 C 620 340 660 340 698 330 L 699 354 C 660 362 620 362 581 354 Z', '#fbfaf4', 2.4) + ln('M 590 344 C 624 350 656 350 690 344', '#d8d4c8', 1.6);
  const PF = 'M 604 352 L 676 352 L 684 540 C 660 548 620 548 596 540 Z';
  if (!op.bird) s += o(PF, CL_BLUE[0], SW) + clip(uid('clp'), PF, f('M 648 350 L 700 350 L 700 560 L 652 560 Z', CL_BLUE[1]) + ln('M 600 532 C 624 540 656 540 680 532', CL_GOLD[0], 7) + ln('M 606 352 L 598 536 M 674 352 L 682 536', CL_GOLD[0], 4));
  // cadera de las medias (tapa el inicio de las piernas)
  const P = 'M 584 350 L 696 350 L 704 452 L 652 456 L 640 420 L 628 456 L 576 452 Z';
  return o(P, CL_TIGHT[0], SW) + clip(uid('clm'), P, f('M 646 340 L 720 340 L 720 460 L 652 460 Z', CL_TIGHT[1], 'opacity=".7"')) + s;
}
function clArm(op = {}) {
  return (A, o2) => {
    let s = linkArm(A, Object.assign({}, o2, { bare: true }));
    if (o2.part !== 'fore') { // manga abombada: el bulto se queda en el hombro (gira poco); solo la orilla dorada sigue al brazo
      const a = A.uAng, base = Math.PI / 2, d = Math.atan2(Math.sin(a - base), Math.cos(a - base)), ar = base + 0.3 * d, c = offsetPt(A.sh, a, 8, 0), e = offsetPt(A.sh, a, 38, 0), D = (x) => (x * 180 / Math.PI).toFixed(1);
      s += g(`rotate(${D(a)} ${e[0].toFixed(1)} ${e[1].toFixed(1)})`, ell(e[0].toFixed(1), e[1].toFixed(1), 9, 30, CL_GOLD[0], 2.2));
      s += g(`rotate(${D(ar)} ${c[0].toFixed(1)} ${c[1].toFixed(1)})`, ell(c[0].toFixed(1), c[1].toFixed(1), 44, 40, CL_BLUE[0], 2.4) + o(`M ${(c[0] - 8).toFixed(1)} ${(c[1] - 12).toFixed(1)} C ${(c[0] + 8).toFixed(1)} ${(c[1] - 14).toFixed(1)} ${(c[0] + 10).toFixed(1)} ${(c[1] + 4).toFixed(1)} ${(c[0] - 2).toFixed(1)} ${(c[1] + 6).toFixed(1)}`, 'none', 3, CL_GOLD[0])); }
    if (o2.part !== 'upper' && !op.kid) { const b0 = offsetPt(A.el, A.fAng, A.fLen - 34, 0), b1 = offsetPt(A.el, A.fAng, A.fLen - 10, 0); // brazalete con picos
      s += limbN([b0, b1], [19, 19], '#2a2a30', 2.4);
      for (const t of [-0.6, 0, 0.6]) { const p = offsetPt(A.el, A.fAng, A.fLen - 22 + t * 12, 0), q = offsetPt(A.el, A.fAng, A.fLen - 22 + t * 12, 30), r = offsetPt(A.el, A.fAng, A.fLen - 22 + t * 12, -30);
        s += o(`M ${P2(offsetPt(A.el, A.fAng, A.fLen - 26 + t * 12, 17))} L ${P2(q)} L ${P2(offsetPt(A.el, A.fAng, A.fLen - 18 + t * 12, 17))} Z M ${P2(offsetPt(A.el, A.fAng, A.fLen - 26 + t * 12, -17))} L ${P2(r)} L ${P2(offsetPt(A.el, A.fAng, A.fLen - 18 + t * 12, -17))} Z`, '#c8ccd4', 1.6); } }
    return s;
  };
}
function clLegX(sd, d) {
  const hx = sd < 0 ? 606 : 674, sg = sd < 0 ? -1 : 1;
  const TH = `M ${hx - 40} 396 C ${hx - 52} 440 ${hx - 46} 500 ${hx - 26} 560 L ${hx + 26} 560 C ${hx + 42} 500 ${hx + 46} 440 ${hx + 38} 396 Z`;
  let o2 = o(TH, CL_TIGHT[0], SW) + clip(uid('clth'), TH, f(`M ${hx + 6} 390 L ${hx + 60} 390 L ${hx + 60} 570 L ${hx + 6} 570 Z`, CL_TIGHT[1], 'opacity=".55"') + ln(`M ${hx - 30} 470 C ${hx - 20} 500 ${hx - 10} 520 ${hx - 4} 540`, CL_TIGHT[1], 2, 'opacity=".7"'));
  o2 += ln(`M ${hx - 20} 560 C ${hx - 8} 568 ${hx + 8} 568 ${hx + 20} 560`, CL_TIGHT[1], 2);
  // botas: puño ancho arriba y agujetas cruzadas
  const ax = hx + sg * 2;
  o2 += o(`M ${ax - 26} 566 L ${ax + 26} 566 L ${ax + 24} 594 L ${ax - 24} 594 Z`, '#ffffff', 2.4);
  for (let y = 604; y < 672; y += 16) o2 += ln(`M ${ax - 10} ${y} L ${ax + 10} ${y + 10} M ${ax + 10} ${y} L ${ax - 10} ${y + 10}`, '#9a948a', 2);
  return g(`rotate(${d} ${hx} 404)`, o2);
}
const CL_BOOTS = (s) => s.replace(/#24262a/g, '#f6f4ee').replace(/#141518/g, '#c8c4ba').replace(/#3a3d44/g, '#ffffff');
const chunli = (op = {}) => skinAs(linkFigure(Object.assign({ headFn: (h) => chunliHead(Object.assign({ kid: op.kid, T: op.T }, h)), torso: () => clTorso(op), headScale: op.kid ? 1.22 : 0.9, bodySX: op.kid ? 0.82 : 0.9, noGlove: true, bare: false,
  armFn: clArm(op), legFn: (sd, d) => CL_BOOTS(linkLeg(sd, d, { pant: CL_TIGHT[0], pantS: CL_TIGHT[1], boot: '#f6f4ee', bootS: '#c8c4ba' })) + clLegX(sd, d),
  L: { u: 12, f: 8, hand: 'fist' }, R: { u: -12, f: -8, hand: 'fist' } }, op)), SK_CL);

// ---------- Dorai (papá): detective, saco verde oscuro, bigote negro ----------
const doraiHead = (op = {}) => headGen(Object.assign({ brow: 'soft', browC: '#1a1410', eye: '#2a1a10', mouth: 'smile', wrinkles: true, hair: () => hairSwept(['#22160e', '#120c08', '#3a2a1e']) }, op)) + mustache('#1a1410');
const dorai = (op = {}) => suitFig({ c: ['#3e4a36', '#2c3626', '#56644a'], shirt: '#f4f2ee', tie: '#7a2a22', tieS: '#5a1a14', head: doraiHead, sk: SK_CL }, op);

// ---------- Li-Fen: niña con dos coletas, chamarra roja ----------
const lifenHair = () => { const H = 'M 594 110 C 586 64 608 36 640 34 C 672 36 694 64 686 110 C 680 92 670 80 654 76 C 642 86 626 88 610 86 C 602 92 596 100 594 110 Z';
  let s = o(H, '#1a1410', SW) + clip(uid('lfh'), H, ln('M 612 70 C 620 54 636 46 652 44', '#3a2e26', 2.2));
  for (const sg of [-1, 1]) s += o(`M ${640 + sg * 44} 96 C ${640 + sg * 70} 110 ${640 + sg * 76} 150 ${640 + sg * 64} 178 C ${640 + sg * 58} 160 ${640 + sg * 52} 130 ${640 + sg * 40} 112 Z`, '#1a1410', 2.2) + circ(640 + sg * 46, 100, 7, '#e8403a', 1.8);
  return s; };
const lifen = (op = {}) => suitFig({ c: ['#d8402e', '#a82a1e', '#f06a50'], shirt: '#f4f2ee', tie: null, head: (h) => kidHead(Object.assign({ eye: '#2a1a10', browC: '#1a1410' }, h)) + lifenHair(), headScale: 1.22, bodySX: 0.82, sk: SK_CL,
  legFn: (sd, d) => linkLeg(sd, d, { pant: '#3a3a44', pantS: '#26262e' }) }, op);

// ---------- objetos ----------
// poste de madera para patear (con brazos de madera)
function woodPost(x, y, k = 1, hit = 0) {
  const sh = hit * 6;
  let s = o(`M ${x - 30 * k + sh} ${y - 520 * k} L ${x + 30 * k + sh} ${y - 520 * k} L ${x + 32 * k} ${y} L ${x - 32 * k} ${y} Z`, '#8a5a32', SW);
  for (const yy of [-470, -330, -190]) s += ln(`M ${x - 26 * k + sh} ${y + yy * k} L ${x + 26 * k + sh} ${y + yy * k}`, '#6a4226', 3);
  s += o(`M ${x + 26 * k + sh} ${y - 380 * k} L ${x + 110 * k + sh} ${y - 400 * k} L ${x + 112 * k + sh} ${y - 384 * k} L ${x + 28 * k + sh} ${y - 360 * k} Z`, '#9a6a3e', 3);
  s += o(`M ${x - 26 * k + sh} ${y - 300 * k} L ${x - 110 * k + sh} ${y - 320 * k} L ${x - 112 * k + sh} ${y - 304 * k} L ${x - 28 * k + sh} ${y - 280 * k} Z`, '#9a6a3e', 3);
  return s + rect(x - 70 * k, y - 10 * k, 140 * k, 24 * k, '#6a4226', 3, 4);
}
// Kikoken: esfera azul clara (más chica y suave que el Hadoken)
function kikoken(x, y, r, T) { return circ(x, y, r * 1.4, '#a8e8ff', 0, OUT, 'opacity=".3"') + circ(x, y, r, '#6ad0f8', 4, '#1a6a9a') + circ(x, y, r * 0.55, '#e8faff', 0, OUT, `opacity="${(0.7 + 0.3 * Math.sin(T * 12)).toFixed(2)}"`); }

// ---------- fondos ----------
// patio de casa china: techo curvo con tejas rojas, columnas rojas, faroles, piso de piedra; amanecer (k: 0 noche → 1 día)
function bgCourtyard(T = 0, dawn = 1) {
  let s = sky3(dawn > 0.5 ? '#f6b88a' : '#2a2a4a', dawn > 0.5 ? '#f8d4a8' : '#4a3a5a', dawn > 0.5 ? '#fdeccc' : '#8a5a6a') + circ(540, 980, 120, '#ffd88a', 0, OUT, `opacity="${(0.8 * dawn).toFixed(2)}"`) + clouds(T, 300, '#fff0e0', 3, 8, 0.6);
  s += o('M 0 760 C 120 700 220 720 300 680 L 300 1000 L 0 1000 Z M 1080 760 C 960 700 860 720 780 680 L 780 1000 L 1080 1000 Z', '#4a6a4a', 2.4);
  s += o('M 60 820 C 300 780 780 780 1020 820 C 1000 850 980 860 960 870 L 120 870 C 100 860 80 850 60 820 Z', '#b8302a', SW);
  for (let i = 0; i < 14; i++) s += ln(`M ${130 + i * 60} 812 L ${130 + i * 60} 866`, '#8a201c', 4);
  s += o('M 120 870 L 960 870 L 960 1100 L 120 1100 Z', '#e8d8b8', SW);
  for (const x of [150, 380, 700, 930]) s += o(`M ${x - 18} 870 L ${x + 18} 870 L ${x + 18} 1100 L ${x - 18} 1100 Z`, '#c8282a', 3);
  for (const x of [460, 620]) s += o(`M ${x - 50} 920 L ${x + 50} 920 L ${x + 50} 1100 L ${x - 50} 1100 Z`, '#8a4a2a', 3) + ln(`M ${x} 920 L ${x} 1100 M ${x - 50} 980 L ${x + 50} 980 M ${x - 50} 1040 L ${x + 50} 1040`, '#6a3420', 2);
  for (const x of [265, 815]) { const sw = Math.sin(T * 1.8 + x) * 4; s += g(`rotate(${sw.toFixed(1)} ${x} 880)`, ln(`M ${x} 880 L ${x} 910`, '#3a2a1a', 3) + ell(x, 950, 34, 42, '#e83a2a', 3) + rect(x - 22, 904, 44, 10, CL_GOLD[0], 2, 2) + rect(x - 22, 986, 44, 10, CL_GOLD[0], 2, 2) + ln(`M ${x} 996 L ${x} 1020`, CL_GOLD[0], 3)); }
  s += f('M 0 1100 L 1080 1100 L 1080 1920 L 0 1920 Z', '#b8a890') + ln('M 0 1100 L 1080 1100', OUT, 4);
  for (let r = 0; r < 7; r++) for (let c = 0; c < 6; c++) { const y = 1140 + r * 110, x = c * 200 - (r % 2) * 100; s += rect(x + 6, y, 188, 104, r % 2 ? '#c2b49c' : '#bcae94', 2, 6); }
  if (dawn < 1) s += rect(0, 0, 1080, 1920, '#1a1a40', 0, 0, `opacity="${(0.4 * (1 - dawn)).toFixed(2)}"`);
  return s;
}
// oficina de la Interpol: escritorio, pizarra con pistas e hilo rojo, ventana con la ciudad
function bgOffice(T = 0) {
  let s = f('M 0 0 L 1080 0 L 1080 1300 L 0 1300 Z', '#5a6a7a');
  s += o('M 620 200 L 1000 200 L 1000 760 L 620 760 Z', '#2a3a5a', SW);
  for (let i = 0; i < 6; i++) { const x = 640 + i * 60, h = 200 + hsh(i, 3) * 260; s += rect(x, 760 - h, 50, h, '#1e2a40', 0) + rect(x + 12, 780 - h, 10, 14, '#f4d88a', 0, 1, 'opacity=".7"'); }
  s += ln('M 810 200 L 810 760 M 620 480 L 1000 480', '#8a9aaa', 8);
  s += o('M 80 240 L 540 240 L 540 760 L 80 760 Z', '#c8a46a', SW);
  const pins = [[160, 330], [420, 320], [300, 480], [170, 640], [450, 620]];
  for (const [a, b] of [[0, 2], [1, 2], [2, 3], [2, 4]]) s += ln(`M ${pins[a][0]} ${pins[a][1]} L ${pins[b][0]} ${pins[b][1]}`, '#c8282a', 3);
  pins.forEach(([x, y], i) => { s += rect(x - 44, y - 34, 88, 68, '#f4f0e4', 2.4, 2) + ln(`M ${x - 30} ${y - 10} L ${x + 30} ${y - 10} M ${x - 30} ${y + 8} L ${x + 20} ${y + 8}`, '#9a968c', 3) + circ(x, y - 34, 7, '#e8403a', 1.6); });
  s += rect(250, 440, 100, 80, '#3a3a44', 2.4, 2) + `<text x="300" y="492" text-anchor="middle" font-family="Lilita" font-size="40" fill="#e8403a">?</text>`;
  s += f('M 0 1300 L 1080 1300 L 1080 1920 L 0 1920 Z', '#4a4e58') + ln('M 0 1300 L 1080 1300', OUT, 4);
  s += o('M 560 1180 L 1060 1180 L 1060 1220 L 560 1220 Z', '#7a5a3a', SW) + o('M 580 1220 L 620 1220 L 620 1500 L 580 1500 Z M 1000 1220 L 1040 1220 L 1040 1500 L 1000 1500 Z', '#6a4a2e', 3);
  s += rect(860, 1100, 120, 80, '#2a2a30', 3, 4) + rect(870, 1108, 100, 62, '#6ab0e8', 0, 2) + rect(640, 1150, 140, 30, '#f4f0e4', 2, 2) + o('M 800 1170 L 830 1170 L 826 1140 L 804 1140 Z', '#e8e4dc', 2);
  return s;
}

// ---------- presentación (diseño propio): placa de detective con su nombre y placa de metal con el juego ----------
function detBadge(T, at, x, y, name, sub) {
  const k = eback(pr(T, at, 0.45)); if (k <= 0) return '';
  let s = '';
  for (let i = 0; i < 6; i++) { const a = -Math.PI / 2 + i * Math.PI / 3, a2 = a + Math.PI / 6; s += `${i ? 'L' : 'M'} ${(Math.cos(a) * 220).toFixed(1)} ${(Math.sin(a) * 220).toFixed(1)} L ${(Math.cos(a2) * 150).toFixed(1)} ${(Math.sin(a2) * 150).toFixed(1)} `; }
  let b = o(s + 'Z', CL_GOLD[0], 5) + circ(0, 0, 140, CL_GOLD[1], 4) + circ(0, 0, 118, '#2c5cb0', 3);
  b += `<text x="0" y="24" text-anchor="middle" font-family="Lilita" font-size="70" fill="#ffffff" stroke="#0e2244" stroke-width="5" paint-order="stroke">${name}</text>`;
  b += `<text x="0" y="74" text-anchor="middle" font-family="Nunito" font-weight="900" font-size="22" fill="#fbe48a">${sub}</text>`;
  for (let i = 0; i < 6; i++) { const a = -Math.PI / 2 + i * Math.PI / 3; b += circ((Math.cos(a) * 204).toFixed(1), (Math.sin(a) * 204).toFixed(1), 12, CL_GOLD[1], 2); }
  b += circ((Math.cos(T * 2) * 100).toFixed(0), -70, 5, '#ffffff', 0, OUT, `opacity="${(0.5 + 0.5 * Math.sin(T * 5)).toFixed(2)}"`);
  return g(`translate(${x} ${y}) scale(${(cl(k * 1.1) * 0.95).toFixed(3)}) rotate(${(Math.sin(T * 1.4) * 2).toFixed(2)})`, b);
}

// ---------- fotos para aprobar ----------
const CL_KICK = { L: { h: 6, k: -10 }, R: { h: 88, k: 0 } };
function clHook(T = 2) {
  _uid = 0;
  let s = bgCourtyard(T) + SH2(540, 1680, 160) + place(chunli({ T, bend: BEND.guardia, L: { u: 40, f: 120, hand: 'open' }, R: { u: -30, f: -150, hand: 'fist' }, head: alive(T, 0, { T, mouth: 'smirk', brow: 'angry' }) }), 540, 1680, 1000);
  s += detBadge(T, 0, 540, 360, 'CHUN-LI', 'DETECTIVE · INTERPOL') + metalPlate(T, 0, 540, 1810, 'STREET FIGHTER', 64);
  return SVGW(s);
}
function clKid(T = 2) {
  _uid = 0;
  let s = bgCourtyard(T, 0.6) + SH2(300, 1700, 150) + place(dorai({ bend: BEND.firme, L: Object.assign({}, POSE_ARMS.cruzados.L), R: Object.assign({}, POSE_ARMS.cruzados.R), head: alive(T, 1, { gx: 3, mouth: 'smile' }) }), 300, 1700, 1040);
  s += woodPost(860, 1730, 1) + SH2(660, 1730, 110) + place(chunli({ kid: true, T, bend: CL_KICK, L: { u: 30, f: 150, hand: 'fist' }, R: { u: -30, f: -150, hand: 'fist' }, head: alive(T, 0, { gx: 3, brow: 'angry', mouth: 'open' }) }), 640, 1730, 600);
  return SVGW(s);
}
function clOffice(T = 2) {
  _uid = 0;
  let s = bgOffice(T) + SH2(380, 1700, 150) + place(chunli({ T, bend: BEND.firme, L: { u: 12, f: 8, hand: 'fist' }, R: { u: -60, f: -150, hand: 'open' }, head: alive(T, 0, { gx: -3, brow: 'angry' }) }), 380, 1700, 980);
  return SVGW(s);
}
function clBird(T = 2) { // Spinning Bird Kick: de cabeza con las piernas abiertas
  _uid = 0;
  const fig = chunli({ T, bend: { L: { h: -80 }, R: { h: -80 } }, bird: true, L: { u: 96, f: 96, hand: 'fist' }, R: { u: -96, f: -96, hand: 'fist' }, head: alive(T, 0, { brow: 'angry', mouth: 'open' }) });
  let s = bgArena(T) + SH2(540, 1740, 200) + g(`rotate(180 540 1100)`, place(fig, 540, 1700, 1000));
  return SVGW(s);
}
function clCast(T = 2) {
  _uid = 0;
  let s = bgPlain('#22202c', '#3a3446');
  const P = [[chunli, 'CHUN-LI', {}], [dorai, 'DORAI', {}], [bison, 'BISON', { L: { u: 14, f: 8, hand: 'fist' }, R: { u: -14, f: -8, hand: 'fist' } }], [chunli, 'CHUN-LI NIÑA', { kid: true, s: 0.62 }], [lifen, 'LI-FEN', { s: 0.6 }], [chunli, 'CHUN-LI EN GUARDIA', { bend: BEND.guardia, L: { u: 40, f: 120, hand: 'open' }, R: { u: -30, f: -150, hand: 'fist' } }]];
  P.forEach(([fn, n, op], i) => { const x = 180 + (i % 3) * 360, y = i < 3 ? 900 : 1820, h = 720 * (op.s || 1);
    s += SH2(x, y, 120) + place(fn(Object.assign({ bend: BEND.firme, T }, op)), x, y, h) + `<text x="${x}" y="${y - 760}" text-anchor="middle" font-family="Lilita" font-size="36" fill="#fff">${n}</text>`; });
  return SVGW(s);
}
Object.assign(window, { clHook, clKid, clOffice, clBird, clCast });
