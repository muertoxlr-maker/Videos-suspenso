// ===== Video de Ken (Street Fighter): personajes y fondos nuevos. Usa todo lo de ryu/src/ryu.js (Ken, Ryu, Gouken, Bison) =====
// Nombres globales con prefijo KV_ / kv para no chocar con los de los otros videos.

// ---------- colores ----------
const KV_SUIT = ['#2a3446', '#1c2432', '#3e4a60'];      // traje azul marino del papá
const KV_GOLD = ['#e8c04a', '#b88a1e', '#fbe48a'];
const KV_PSY = '#a83ae8';                              // poder psíquico de Bison (morado)

// ---------- Señor Masters (papá): traje, corbata roja, pelo rubio canoso peinado hacia atrás, bigote ----------
const mastersHead = (op = {}) => headGen(Object.assign({ wrinkles: true, brow: 'angry', browC: '#a88a5a', eye: '#3a5a7a', mouth: 'flat',
  hair: () => hairSwept(['#d8c48a', '#a89060', '#f0e2b0']) }, op)) + mustache('#c8ae74');
function mastersTorso(c = KV_SUIT, shirt = '#f4f2ee', tie = '#b8222a', tieS = '#8a1820') {
  const T = 'M 600 202 C 622 196 658 196 680 202 C 704 210 722 220 732 234 C 740 252 732 272 718 288 C 710 308 706 328 704 352 L 576 352 C 574 328 570 308 562 288 C 548 272 540 252 548 234 C 558 220 576 210 600 202 Z';
  let s = o(T, c[0], SW) + clip(uid('kvt'), T, f('M 664 196 C 714 220 720 300 706 356 L 760 356 L 760 196 Z', c[1]));
  s += o('M 612 202 L 640 300 L 668 202 Z', shirt, 2.2);                                   // camisa
  if (tie) s += o('M 634 214 L 646 214 L 650 280 L 640 296 L 630 280 Z', tie, 2) + o('M 632 204 L 648 204 L 646 216 L 634 216 Z', tieS, 1.8); // corbata
  s += o('M 606 202 L 624 202 L 640 300 L 628 300 Z', c[2], 2) + o('M 674 202 L 656 202 L 640 300 L 652 300 Z', c[1], 2);   // solapas
  s += circ(640, 316, 4, '#d8d4cc', 1.4) + circ(640, 336, 4, '#d8d4cc', 1.4) + o('M 676 250 L 700 250 L 700 258 L 676 258 Z', '#f4f2ee', 1.4); // botones y pañuelo
  const P = 'M 576 346 L 704 346 L 712 452 L 652 456 L 640 420 L 628 456 L 568 452 Z';
  return o(P, c[0], SW) + s;
}
function suitFig(cfg, op) {
  const c = cfg.c || KV_SUIT, sk = cfg.sk || SK_KEN;
  return skinAs(linkFigure(Object.assign({ headFn: cfg.head, backHair: cfg.back, torso: () => mastersTorso(c, cfg.shirt || '#f4f2ee', cfg.tie === undefined ? '#b8222a' : cfg.tie, cfg.tieS || '#8a1820'), headScale: cfg.headScale || 0.92, bodySX: cfg.bodySX || 1.06, noGlove: true,
    armFn: (A, o2) => linkArm(A, Object.assign({}, o2, { bare: false, sleeve: c[0], sleeveS: c[1], glove: false })),
    legFn: cfg.legFn || ((sd, d) => linkLeg(sd, d, { pant: c[0], pantS: c[1] })),
    L: { u: 12, f: 6, hand: 'open' }, R: { u: -12, f: -6, hand: 'open' } }, op)), sk);
}
const masters = (op = {}) => suitFig({ head: mastersHead }, op);
// Ken de traje negro (boda) y Ken fugitivo: chamarra gris oscuro con capucha sobre camiseta roja, barba de días
const kenTux = (op = {}) => suitFig({ c: ['#1e1e24', '#121216', '#34343e'], tie: '#1e1e24', tieS: '#121216', head: (h) => kenHead(Object.assign({ mouth: 'smile', brow: 'soft' }, h)), back: kenBack, headScale: 0.94, bodySX: 1 }, op);

// ---------- Eliza: pelo rubio largo, vestido (lila de diario o blanco de novia) ----------
const ELIZA_HAIR = ['#f2cc6a', '#c89a3a', '#fbe6a4'];
function elizaHair() {
  const T = 'M 598 112 C 588 70 606 40 640 38 C 676 40 694 70 682 112 C 678 96 670 84 656 78 C 644 90 622 96 604 100 C 600 104 598 108 598 112 Z';
  return o(T, ELIZA_HAIR[0], SW) + clip(uid('elh'), T, f('M 660 30 C 700 56 700 100 690 116 L 720 116 L 720 30 Z', ELIZA_HAIR[1], 'opacity=".7"') + ln('M 612 86 C 620 64 636 50 656 46', ELIZA_HAIR[2], 2.4));
}
const elizaBack = () => o('M 592 108 C 582 66 606 34 640 34 C 674 34 698 66 688 108 C 698 160 700 210 690 246 C 676 252 664 246 660 236 L 620 236 C 616 246 604 252 590 246 C 580 210 582 160 592 108 Z', ELIZA_HAIR[1], SW);
const elizaHead = (op = {}) => headGen(Object.assign({ fem: true, face: FACE_F, browC: '#b88a3a', eye: '#4a7aa8', lips: '#d0707a', mouth: 'smile', brow: 'soft', hair: elizaHair }, op));
function elizaTorso(op = {}) {
  const c = op.bride ? ['#fbfaf6', '#dedad0', '#ffffff'] : ['#b89ad8', '#8e72b4', '#d4c0ea'];
  let s = o('M 604 204 C 622 200 658 200 676 204 C 696 210 712 218 718 232 L 562 232 C 568 218 584 210 604 204 Z', SKN, SW);
  const TT = 'M 588 222 C 604 216 618 214 626 216 C 630 228 634 236 640 236 C 646 236 650 228 654 216 C 662 214 676 216 692 222 C 698 252 692 284 684 306 C 688 320 690 334 692 344 L 588 344 C 590 334 592 320 596 306 C 588 284 582 252 588 222 Z';
  s += o(TT, c[0], SW) + clip(uid('elt'), TT, f('M 664 200 C 712 230 710 300 700 350 L 760 350 L 760 200 Z', c[1]));
  const SK = 'M 588 340 L 692 340 C 716 420 736 500 748 560 C 700 572 580 572 532 560 C 544 500 564 420 588 340 Z';   // falda amplia
  s += o(SK, c[0], SW) + clip(uid('els'), SK, f('M 660 330 L 760 330 L 760 580 L 676 580 Z', c[1], 'opacity=".8"') + ln('M 600 400 C 590 460 576 520 566 560 M 680 400 C 690 460 704 520 714 560', c[1], 2.2));
  s += o('M 588 336 C 620 344 660 344 692 336 L 692 350 C 660 356 620 356 588 350 Z', c[2], 2);
  if (op.bride) s += circ(640, 344, 10, '#f4a8c0', 2);
  return s;
}
const eliza = (op = {}) => skinAs(linkFigure(Object.assign({ headFn: elizaHead, backHair: elizaBack, torso: () => elizaTorso(op), bodySX: 0.86, headScale: 0.9, noGlove: true, bare: false,
  armFn: (A, o2) => linkArm(A, Object.assign({}, o2, { bare: true })),
  legFn: (sd, d) => linkLeg(sd, d, { bare: true }),
  L: { u: 10, f: 6, hand: 'open' }, R: { u: -10, f: -6, hand: 'open' }, legs: [3, -3] }, op)), SK_CLARA);

// ---------- Mel (hijo): niño con gi rojo como su papá, pelo castaño claro en picos cortos ----------
const MEL_HAIR = ['#c89a4a', '#9a7030', '#e8c070'];
const mel = (op = {}) => giFig({ gi: GI_K, sk: SK_KEN, glove: null, head: (h) => kidHead(Object.assign({ eye: '#3a5a7a', browC: '#9a7030' }, h)) + spikyHair(MEL_HAIR, 7, 16), bodySX: 0.86, headScale: 1.22 }, op);

// ---------- Ken controlado por Bison: ojos morados que brillan, ceño, aura psíquica ----------
const kenPsy = (op = {}) => ken(Object.assign({}, op, { head: Object.assign({ eye: '#d070ff', brow: 'angry', mouth: 'flat' }, op.head || {}) }));
function psyAura(cx, feetY, h, T, k = 1) {
  let s = '';
  for (let i = 0; i < 9; i++) { const x = cx + (i - 4) * h * 0.06, top = feetY - h * (0.72 + 0.3 * Math.abs(Math.sin(T * 3 + i))); s += o(`M ${x - 26} ${feetY} C ${x - 30} ${feetY - h * 0.4} ${x - 10} ${top + 40} ${x} ${top.toFixed(0)} C ${x + 10} ${top + 40} ${x + 30} ${feetY - h * 0.4} ${x + 26} ${feetY} Z`, i % 2 ? '#6a1ab8' : KV_PSY, 0, OUT, `opacity="${(0.32 * k).toFixed(2)}"`); }
  return s;
}
// ---------- Ken fugitivo (ya mayor): barba de varios días, mismo gi rojo pero gastado ----------
const kenOldHead = (h = {}) => kenHead(Object.assign({ beard: 'stubble', beardC: '#3a2a0a', brow: 'angry', mouth: 'flat', wrinkles: true }, h)) + f('M 604 138 C 606 162 622 182 640 183 C 658 182 674 162 676 138 C 668 156 660 164 650 168 C 646 162 634 162 630 168 C 620 164 612 156 604 138 Z', '#8a6a2a', 'opacity=".35"');
const kenOld = (op = {}) => suitFig({ c: ['#3a3e46', '#2a2d34', '#50545e'], shirt: '#c8282a', tie: null, head: kenOldHead, back: kenBack, headScale: 0.94, bodySX: 1,
  legFn: (sd, d) => linkLeg(sd, d, { pant: '#2e3a52', pantS: '#222a3c' }) }, op);

// ---------- Shoryuken de fuego: llamas alrededor del puño ----------
function fireFist(x, y, T, k = 1) {
  if (k <= 0) return '';
  let s = '';
  for (let i = 0; i < 7; i++) { const a = -Math.PI / 2 + (i - 3) * 0.42, l = (70 + 40 * Math.abs(Math.sin(T * 9 + i * 1.7))) * k, w = 22 * k;
    const tx = x + Math.cos(a) * l, ty = y + Math.sin(a) * l, nx = -Math.sin(a) * w, ny = Math.cos(a) * w;
    s += o(`M ${(x + nx).toFixed(1)} ${(y + ny).toFixed(1)} Q ${(x + Math.cos(a) * l * 0.5 + nx * 1.2).toFixed(1)} ${(y + Math.sin(a) * l * 0.5 + ny * 1.2).toFixed(1)} ${tx.toFixed(1)} ${ty.toFixed(1)} Q ${(x + Math.cos(a) * l * 0.5 - nx * 1.2).toFixed(1)} ${(y + Math.sin(a) * l * 0.5 - ny * 1.2).toFixed(1)} ${(x - nx).toFixed(1)} ${(y - ny).toFixed(1)} Z`, i % 2 ? '#ff8a1e' : '#ffc23a', 2, '#a83a0e'); }
  return s + circ(x, y - 10 * k, 30 * k, '#fff0a0', 0, OUT, 'opacity=".7"');
}

// ---------- fondos ----------
// mansión: casa blanca enorme con columnas, jardín, fuente y auto deportivo
function bgMansion(T = 0) {
  let s = sky3('#a8d4f4', '#cfe6f8', '#eef6fc') + clouds(T, 230, '#ffffff', 4, 12, 0.9);
  for (let i = 0; i < 8; i++) { const x = 30 + i * 150, y = 1150; s += o(`M ${x} ${y - 160} C ${x - 70} ${y - 150} ${x - 70} ${y - 30} ${x} ${y} C ${x + 70} ${y - 30} ${x + 70} ${y - 150} ${x} ${y - 160} Z`, i % 2 ? '#4a8a4a' : '#5a9a52', 2.4); }
  s += o('M 120 820 L 960 820 L 960 1180 L 120 1180 Z', '#f6f2ea', SW) + o('M 90 830 L 540 640 L 990 830 Z', '#c8bfae', SW) + o('M 200 806 L 540 668 L 880 806 Z', '#e8e2d6', 3);
  s += circ(540, 750, 34, '#f6f2ea', 3) + circ(540, 750, 18, '#a8d4f4', 2.4);
  for (let i = 0; i < 6; i++) { const x = 200 + i * 136; s += o(`M ${x - 16} 840 L ${x + 16} 840 L ${x + 16} 1180 L ${x - 16} 1180 Z`, '#ffffff', 3) + ln(`M ${x - 6} 850 L ${x - 6} 1172 M ${x + 6} 850 L ${x + 6} 1172`, '#d8d2c6', 2) + rect(x - 24, 828, 48, 14, '#e8e2d6', 2.4, 2); }
  for (let i = 0; i < 5; i++) { const x = 250 + i * 136 + (i > 1 ? 0 : 0); if (i === 2) continue; s += rect(x, 880, 52, 84, '#7aa8d0', 2.4, 2) + ln(`M ${x + 26} 880 L ${x + 26} 964 M ${x} 922 L ${x + 52} 922`, '#f6f2ea', 3) + rect(x, 1040, 52, 84, '#7aa8d0', 2.4, 2) + ln(`M ${x + 26} 1040 L ${x + 26} 1124 M ${x} 1082 L ${x + 52} 1082`, '#f6f2ea', 3); }
  s += o('M 504 1040 L 576 1040 L 576 1180 L 504 1180 Z', '#6a4428', 3) + circ(566, 1112, 4, KV_GOLD[0], 1.4);
  s += o('M 80 1180 L 1000 1180 L 1040 1210 L 40 1210 Z', '#e0dace', 3);
  s += f('M 0 1210 L 1080 1210 L 1080 1920 L 0 1920 Z', '#6aaa4e') + ln('M 0 1210 L 1080 1210', OUT, 4) + f('M 470 1210 L 610 1210 L 760 1920 L 320 1920 Z', '#e8dcc4');
  for (let i = 0; i < 10; i++) { const x = (i * 131) % 1080, y = 1260 + (i * 97) % 600; s += ln(`M ${x} ${y} l 6 -16 M ${x + 10} ${y} l -2 -18 M ${x + 18} ${y} l -6 -14`, '#4a8a3a', 3); }
  // fuente con agua que cae (algo vivo)
  s += ell(860, 1330, 120, 30, '#d8d2c6', 3) + ell(860, 1324, 100, 20, '#7ac0e8', 0) + o('M 846 1324 L 874 1324 L 868 1230 L 852 1230 Z', '#e8e2d6', 3) + ell(860, 1228, 46, 12, '#d8d2c6', 3);
  for (let i = 0; i < 4; i++) { const p = ((T * 1.2 + i / 4) % 1); s += circ(860 + (i % 2 ? 1 : -1) * (20 + 40 * p), 1222 + 100 * p * p, 5, '#bde4f8', 0, OUT, `opacity="${(1 - p).toFixed(2)}"`); }
  // auto deportivo rojo
  s += o('M 100 1420 C 110 1380 150 1366 200 1362 L 250 1330 C 280 1320 340 1320 370 1330 L 410 1362 C 450 1366 470 1380 474 1420 Z', '#d0282a', SW) + o('M 262 1338 L 360 1338 L 390 1362 L 236 1362 Z', '#9ac8e8', 2.4) + circ(170, 1424, 30, '#1e1e22', 3) + circ(170, 1424, 12, '#c8c8d0', 2) + circ(400, 1424, 30, '#1e1e22', 3) + circ(400, 1424, 12, '#c8c8d0', 2) + ln('M 110 1390 L 470 1390', '#8a1a1c', 2.4);
  return s;
}
// cuarto del bebé en la mansión: cuna con dosel, cortinas, candelabro
function bgNursery(T = 0) {
  let s = f('M 0 0 L 1080 0 L 1080 1400 L 0 1400 Z', '#e8dcc8');
  for (let i = 0; i < 12; i++) s += ln(`M ${i * 96 + 20} 0 L ${i * 96 + 20} 1400`, '#dccfb8', 10);
  s += o('M 360 300 L 720 300 L 720 900 L 360 900 Z', '#9ac8e8', SW) + ln('M 540 300 L 540 900 M 360 600 L 720 600', '#f6f2ea', 10);
  for (const sg of [-1, 1]) s += o(`M ${540 + sg * 200} 260 C ${540 + sg * 160} 500 ${540 + sg * 230} 760 ${540 + sg * 180} 960 L ${540 + sg * 260} 960 C ${540 + sg * 270} 700 ${540 + sg * 270} 460 ${540 + sg * 260} 260 Z`, '#a82a3a', SW);
  s += rect(320, 240, 440, 34, KV_GOLD[1], 3, 8);
  const sw = Math.sin(T * 1.3) * 2; s += g(`rotate(${sw.toFixed(2)} 540 0)`, ln('M 540 0 L 540 120', KV_GOLD[1], 5) + o('M 480 120 L 600 120 L 580 170 L 500 170 Z', KV_GOLD[0], 3) + [470, 510, 570, 610].map((x) => circ(x, 180, 10, '#fff4c8', 2.4)).join(''));
  s += f('M 0 1400 L 1080 1400 L 1080 1920 L 0 1920 Z', '#b07848') + ln('M 0 1400 L 1080 1400', OUT, 5) + o('M 140 1560 L 940 1560 L 1000 1900 L 80 1900 Z', '#a8303e', 3) + o('M 180 1590 L 900 1590 L 950 1870 L 130 1870 Z', '#c8505a', 0, OUT, 'opacity=".5"');
  return s;
}
// cuna de lujo con dosel (el bebé va adentro)
function luxCrib(x, y, k = 1, T = 0, op = {}) {
  let s = o(`M ${x - 170 * k} ${y - 60 * k} L ${x + 170 * k} ${y - 60 * k} L ${x + 150 * k} ${y + 70 * k} L ${x - 150 * k} ${y + 70 * k} Z`, '#f6f2ea', SW);
  for (let i = 0; i < 9; i++) { const xx = x - 140 * k + i * 35 * k; s += ln(`M ${xx} ${y - 50 * k} L ${xx + (i - 4) * 1.5 * k} ${y + 62 * k}`, '#d8d0c0', 4); }
  s += rect(x - 180 * k, y - 76 * k, 360 * k, 22 * k, KV_GOLD[0], 3, 8) + ln(`M ${x - 150 * k} ${y + 70 * k} L ${x - 160 * k} ${y + 120 * k} M ${x + 150 * k} ${y + 70 * k} L ${x + 160 * k} ${y + 120 * k}`, KV_GOLD[1], 8);
  return s;
}
// jardín de bodas: arco de flores, sillas, pétalos detrás
function bgWedding(T = 0) {
  let s = sky3('#f8c8a8', '#fadcc4', '#fdf0e4') + clouds(T, 260, '#ffffff', 4, 10, 0.8);
  for (let i = 0; i < 8; i++) { const x = 40 + i * 150; s += o(`M ${x} 1040 C ${x - 80} 1030 ${x - 80} 880 ${x} 860 C ${x + 80} 880 ${x + 80} 1030 ${x} 1040 Z`, i % 2 ? '#6a9a5a' : '#7aaa62', 2.4); }
  s += f('M 0 1040 L 1080 1040 L 1080 1920 L 0 1920 Z', '#8ac06a') + ln('M 0 1040 L 1080 1040', OUT, 4) + f('M 440 1040 L 640 1040 L 820 1920 L 260 1920 Z', '#f4eee4');
  s += o('M 290 1300 L 290 700 C 290 520 790 520 790 700 L 790 1300 L 760 1300 L 760 700 C 760 560 320 560 320 700 L 320 1300 Z', '#f6f2ea', SW);
  for (let i = 0; i < 26; i++) { const a = Math.PI + (i / 25) * Math.PI, rx = 250, ry = 150; const x = 540 + Math.cos(a) * rx, y = 700 + Math.sin(a) * ry; s += circ(x.toFixed(0), y.toFixed(0), 22 + (i % 3) * 4, ['#f4a8c0', '#ffffff', '#f8d070'][i % 3], 2.2); }
  for (let i = 0; i < 6; i++) { s += circ(305, 760 + i * 90, 20, ['#f4a8c0', '#ffffff'][i % 2], 2) + circ(775, 760 + i * 90, 20, ['#ffffff', '#f4a8c0'][i % 2], 2); }
  for (const sx of [120, 200, 880, 960]) for (const y of [1180, 1300]) s += rect(sx - 30, y - 70, 60, 90, '#ffffff', 3, 6) + ln(`M ${sx - 26} ${y + 20} L ${sx - 26} ${y + 70} M ${sx + 26} ${y + 20} L ${sx + 26} ${y + 70}`, '#d8d0c0', 4);
  for (let i = 0; i < 10; i++) { const x = (hsh(i, 21) * 1100 + T * 30) % 1100, y = (hsh(i, 22) * 700 + T * 60) % 700 + 300; s += ell(x.toFixed(0), y.toFixed(0), 7, 4, '#f8b8cc', 0, OUT, `transform="rotate(${(T * 80 + i * 40) % 360} ${x.toFixed(0)} ${y.toFixed(0)})"`); }
  return s;
}
// ciudad de noche con lluvia: callejón, letreros, charcos (Ken fugitivo)
function bgCity(T = 0) {
  let s = sky3('#0e1220', '#1a2034', '#2a2e44');
  for (let i = 0; i < 7; i++) { const x = i * 170 - 20, h = 500 + hsh(i, 5) * 400; s += o(`M ${x} ${1300 - h} L ${x + 150} ${1300 - h} L ${x + 150} 1300 L ${x} 1300 Z`, '#1e2436', 3); for (let r = 0; r < 8; r++) for (let c = 0; c < 3; c++) if (hsh(i * 30 + r * 3 + c, 7) > 0.5) s += rect(x + 18 + c * 44, 1300 - h + 40 + r * 70, 26, 36, '#f4d88a', 0, 2, 'opacity=".7"'); }
  s += o('M 0 820 L 230 820 L 230 1320 L 0 1320 Z', '#2a2230', SW) + o('M 850 760 L 1080 760 L 1080 1320 L 850 1320 Z', '#2a2230', SW);
  const fl = 0.75 + 0.25 * Math.sin(T * 2.1);
  s += rect(870, 820, 180, 70, '#1a1420', 3, 8) + `<text x="960" y="868" text-anchor="middle" font-family="Lilita" font-size="44" fill="#ff5a8a" opacity="${fl.toFixed(2)}">RAMEN</text>`;
  s += f('M 0 1320 L 1080 1320 L 1080 1920 L 0 1920 Z', '#22222c') + ln('M 0 1320 L 1080 1320', OUT, 4) + ell(300, 1700, 160, 20, '#3a4a6a', 0, OUT, 'opacity=".6"') + ell(820, 1580, 110, 14, '#3a4a6a', 0, OUT, 'opacity=".6"');
  s += o('M 120 1300 L 200 1300 L 196 1420 L 124 1420 Z', '#3a4a3a', 3) + o('M 112 1290 L 208 1290 L 208 1306 L 112 1306 Z', '#4a5a4a', 3);   // bote de basura
  for (let i = 0; i < 40; i++) { const x = (hsh(i, 31) * 1200 + T * 120) % 1200 - 60, y = (hsh(i, 32) * 1900 + T * 1400) % 1900; s += ln(`M ${x.toFixed(0)} ${y.toFixed(0)} l -8 40`, '#8aa0c8', 2, 'opacity=".45"'); }
  return s;
}

// ---------- presentación (diseño propio): cinturón de campeón dorado con «KEN» y placa de metal con el juego ----------
function champBelt(T, at, x, y, name, sub) {
  const k = eback(pr(T, at, 0.45)); if (k <= 0) return '';
  let s = o('M -470 -40 L 470 -40 L 470 40 L -470 40 Z', '#1e1a1a', 4) + ln('M -460 -28 L 460 -28 M -460 28 L 460 28', '#3a3434', 3);
  for (const sx of [-1, 1]) s += o(`M ${sx * 200} -76 L ${sx * 330} -60 L ${sx * 330} 60 L ${sx * 200} 76 Z`, KV_GOLD[0], 4) + circ(sx * 266, 0, 26, '#c8282a', 3) + circ(sx * 266, 0, 10, KV_GOLD[2], 2);
  s += o('M -200 -130 C -120 -160 120 -160 200 -130 L 210 0 L 200 130 C 120 160 -120 160 -200 130 L -210 0 Z', KV_GOLD[0], 5) + o('M -170 -104 C -100 -128 100 -128 170 -104 L 178 0 L 170 104 C 100 128 -100 128 -170 104 L -178 0 Z', KV_GOLD[1], 3);
  s += `<text x="0" y="40" text-anchor="middle" font-family="Lilita" font-size="130" fill="#fff4c8" stroke="#6a3a0a" stroke-width="7" paint-order="stroke">${name}</text>`;
  s += `<text x="0" y="96" text-anchor="middle" font-family="Nunito" font-weight="900" font-size="24" fill="#3a1a04">${sub}</text>`;
  for (let i = 0; i < 2; i++) { const a = T * 2 + i * 3; s += circ((Math.cos(a) * 150).toFixed(0), (-90 + Math.sin(a) * 10).toFixed(0), 6, '#ffffff', 0, OUT, `opacity="${(0.5 + 0.5 * Math.sin(T * 5 + i)).toFixed(2)}"`); }
  return g(`translate(${x} ${y}) scale(${cl(k * 1.1).toFixed(3) * 0.95})`, s);
}
function metalPlate(T, at, x, y, txt, size = 70) {
  const k = eback(pr(T, at, 0.4)); if (k <= 0) return '';
  const w = txt.length * size * 0.6 + 90;
  let s = rect(-w / 2, -60, w, 120, '#8a929e', 5, 14) + rect(-w / 2 + 12, -48, w - 24, 96, '#b8c0ca', 2, 10);
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) s += circ(sx * (w / 2 - 26), sy * 34, 7, '#6a727e', 2);
  s += `<text x="0" y="${size * 0.36}" text-anchor="middle" font-family="Lilita" font-size="${size}" fill="#c8282a" stroke="#2a1010" stroke-width="4" paint-order="stroke">${txt}</text>`;
  return g(`translate(${x} ${y}) scale(${k.toFixed(3)}) rotate(1.5)`, s);
}

// ---------- fotos para aprobar ----------
function kvHook(T = 2) {
  _uid = 0;
  const R = { u: -170, f: -176, hand: 'fist' };
  let s = bgMansion(T) + SH2(540, 1660, 170) + place(ken({ bend: BEND.firme, L: { u: 24, f: 140, hand: 'fist' }, R, head: alive(T, 0, { T, mouth: 'open', brow: 'angry' }) }), 540, 1660, 1040);
  const hp = handPt(1, R.u, R.f, 540, 1660, 1040, 40);
  s += fireFist(hp[0], hp[1] - 10, T, 1);
  s += champBelt(T, 0, 540, 300, 'KEN', 'EL CAMPEÓN DE FUEGO') + metalPlate(T, 0, 540, 1800, 'STREET FIGHTER', 64);
  return SVGW(s);
}
function kvBaby(T = 9) { _uid = 0; return SVGW(bgNursery(T) + luxCrib(540, 1460, 1.6, T) + basketBaby(540, 1380, 1.5, { open: true, noBasket: true }) + o('M 300 1384 L 780 1384 L 760 1430 L 320 1430 Z', '#f6f2ea', SW) + chip2(T, 0, 540, 1780, 'TÚ', 'a los 0 años', 300)); }
function kvDad(T = 2) {
  _uid = 0;
  let s = bgMansion(T) + SH2(330, 1720, 150) + place(masters({ bend: BEND.firme, L: { u: 12, f: 6, hand: 'open' }, R: { u: -90, f: -96, hand: 'open' }, head: alive(T, 1, { gx: 3 }) }), 330, 1720, 1060);
  s += SH2(760, 1730, 110) + place(ken({ kid: true, bend: BEND.apoyoIzq, L: Object.assign({}, POSE_ARMS.cruzados.L), R: Object.assign({}, POSE_ARMS.cruzados.R), head: alive(T, 3, { gx: -3, brow: 'angry', mouth: 'flat' }) }), 760, 1730, 600);
  s += rect(850, 1620, 120, 96, '#8a4a2a', 3, 10) + rect(890, 1600, 40, 24, '#5a2e1a', 3, 6) + ln('M 850 1668 L 970 1668', '#5a2e1a', 3);   // maleta
  return SVGW(s);
}
function kvCast(T = 2) {
  _uid = 0;
  let s = bgPlain('#22202c', '#3a3446');
  const P = [[ken, 'KEN', {}], [masters, 'SR. MASTERS', {}], [eliza, 'ELIZA', {}], [kenPsy, 'KEN CONTROLADO', {}], [mel, 'MEL', { s: 0.6 }], [kenOld, 'KEN FUGITIVO', {}], ];
  P.forEach(([fn, n, op], i) => { const x = 180 + (i % 3) * 360, y = i < 3 ? 900 : 1820, h = 720 * (op.s || 1);
    if (fn === kenPsy) s += psyAura(x, y, h, T, 1);
    s += SH2(x, y, 120) + place(fn({ bend: BEND.firme }), x, y, h) + `<text x="${x}" y="${y - 760}" text-anchor="middle" font-family="Lilita" font-size="38" fill="#fff">${n}</text>`; });
  return SVGW(s);
}
function kvWedding(T = 2) {
  _uid = 0;
  const xE = 370, xK = 720, mp = [548, 1150];
  const eR = reach(1, mp, xE, 1640, 960, 1, 'open'), kL = reach(-1, [mp[0] + 26, mp[1] + 4], xK, 1650, 1040, 1, 'open');
  let s = bgWedding(T) + SH2(xE, 1640, 130) + place(eliza({ bride: true, bend: BEND.firme, L: { u: 12, f: 6, hand: 'open' }, R: eR, head: alive(T, 2, { gx: 4 }) }), xE, 1640, 960);
  s += SH2(xK, 1650, 140) + place(kenTux({ bend: BEND.firme, L: kL, R: { u: -12, f: -6, hand: 'open' }, head: alive(T, 0, { gx: -4 }) }), xK, 1650, 1040);
  return SVGW(s);
}
Object.assign(window, { kvHook, kvBaby, kvDad, kvCast, kvWedding });
