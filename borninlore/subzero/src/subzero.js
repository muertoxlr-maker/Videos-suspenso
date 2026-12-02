// ===== Sub-Zero / Kuai Liang (Mortal Kombat) · se carga después de base_ninja.js (diseño de ninja de Scorpion) y comun.js =====
// Sub-Zero: el ninja en azul (toBlue). Cyber Sub-Zero: el mismo cuerpo en metal con visor rojo. Noob Saibot: ninja negro
// con aura de sombra y ojos blancos. Frost: alumna, pelo blanco en picos y traje azul claro. Kuai Liang humano: pelo negro.

// ---------- variantes del ninja ----------
const sinCuerda = (s) => s.replace(/stroke="#8a7a5a"/g, 'stroke="none"'); // la cuerda enrollada en la cadera es de Scorpion
const subZero = (op = {}) => sinCuerda(subZeroFig(op));
// hielo en la mano: cristal que gira y brilla
function iceCrystal(x, y, r, T = 0) {
  return circ(x.toFixed(0), y.toFixed(0), (r * 1.7).toFixed(0), '#bce8ff', 0, OUT, 'opacity=".35"') +
    g(`translate(${x.toFixed(0)} ${y.toFixed(0)}) rotate(${(T * 60).toFixed(0)})`, o(`M 0 ${-r} L ${r * 0.3} 0 L 0 ${r} L ${-r * 0.3} 0 Z M ${-r} 0 L 0 ${r * 0.3} L ${r} 0 L 0 ${-r * 0.3} Z`, '#e8f8ff', 3, '#6aa8d0'));
}
// cyborg: cabeza de metal con visor rojo
function cyberHead() {
  let s = o('M 640 30 C 600 30 586 62 588 100 C 590 140 596 170 606 196 L 674 196 C 684 170 690 140 692 100 C 694 62 680 30 640 30 Z', '#9aa4b0', SW);
  s += clip(uid('cy'), 'M 640 30 C 600 30 586 62 588 100 C 590 140 596 170 606 196 L 674 196 C 684 170 690 140 692 100 C 694 62 680 30 640 30 Z',
    f('M 650 26 C 700 50 700 140 680 200 L 720 200 L 720 26 Z', '#6a7480', 'opacity=".7"') + ln('M 604 70 C 612 50 626 40 640 38', '#d8e0e8', 3) + ln('M 600 150 L 680 150 M 610 170 L 670 170', '#5a6470', 2.4));
  s += o('M 604 100 C 620 94 660 94 676 100 L 674 122 C 658 118 622 118 606 122 Z', '#2a2a32', 2.4) + o('M 610 104 L 670 104 L 668 116 L 612 116 Z', '#ff3030', 1.6) + ln('M 614 110 L 666 110', '#ffd0d0', 2);
  s += o('M 612 132 L 668 132 L 660 176 L 620 176 Z', '#7a8490', 2.4) + ln('M 626 140 L 626 170 M 640 140 L 640 172 M 654 140 L 654 170', '#4a5460', 2);
  return s;
}
const toMetal = (s) => s.replace(/#3a8ad8/gi, '#b8c2cc').replace(/#2a64a8/gi, '#7a8490').replace(/#8ac8f8/gi, '#e8eef4').replace(/#1e1c20/gi, '#4a525c').replace(/#121014/gi, '#343a42').replace(/#2a282e/gi, '#5a626c');
const cyberSubZero = (op = {}) => sinCuerda(toMetal(subZeroFig(Object.assign({ headFn: cyberHead, head: {} }, op))));
// Noob Saibot: todo negro con brillo frío y ojos blancos
const toShadow = (s) => s.replace(/#f0b818/gi, '#22202a').replace(/#c48a14/gi, '#121018').replace(/#fcd860/gi, '#3a3848').replace(/#1e1c20/gi, '#141218').replace(/#2a282e/gi, '#141218');
const noob = (op = {}) => sinCuerda(toShadow(scorpionFig0(Object.assign({ mid: () => '' }, op)).replace(/#eec8a4/gi, '#141218').replace(/#cfa282/gi, '#0c0a10').replace(/#3a2a22/gi, '#0c0a10')));
function shadowAura(x, y, T, k = 1) { let s = ''; for (let i = 0; i < 9; i++) { const a = i * 0.7 + T * 0.8, r = (150 + 30 * Math.sin(T * 2 + i)) * k; s += ell((x + Math.cos(a) * r * 0.6).toFixed(0), (y + Math.sin(a) * r).toFixed(0), (60 * k).toFixed(0), (90 * k).toFixed(0), '#1a0a24', 0, OUT, 'opacity=".35"'); } return s; }
// Frost: alumna, pelo blanco en picos, traje azul claro
function frostHead() {
  let s = o('M 596 112 C 586 72 606 40 640 40 C 674 40 694 72 684 112 L 676 150 L 604 150 Z', '#e8f4fc', SW);
  s += o(FACE_LE, SKN, SW) + clip(uid('fr'), FACE_LE, f('M 650 56 C 688 72 690 126 668 182 L 720 182 L 720 56 Z', SKNS, 'opacity=".4"'));
  for (const ex of [621, 659]) s += o(`M ${ex - 10} 113 C ${ex - 4} 108 ${ex + 5} 108 ${ex + 11} 110 C ${ex + 5} 116 ${ex - 4} 116 ${ex - 10} 113 Z`, '#fbf8f2', 1) + circ(ex, 112.6, 3.4, '#3a6ab8') + ln(`M ${ex - 11} 113 C ${ex - 4} 107 ${ex + 5} 107 ${ex + 12} 109`, OUT, 2.8) + ln(`M ${ex - 9} 101 L ${ex + 9} ${ex < 640 ? 104 : 98}`, '#a8c8e0', 2.6);
  s += o('M 612 132 C 626 128 654 128 668 132 C 670 150 664 168 652 178 C 646 182 634 182 628 178 C 616 168 610 150 612 132 Z', '#3a8ad8', 2.4); // máscara
  s += o('M 600 108 L 590 40 L 616 74 L 626 24 L 640 66 L 656 22 L 664 72 L 690 38 L 680 108 C 670 90 656 80 640 80 C 624 80 610 90 600 108 Z', '#f4faff', SW); // pelo en picos
  return s;
}
const frost = (op = {}) => toBlue(scorpionFig0(Object.assign({ headFn: frostHead, head: {}, mid: () => '', bodySX: 0.86 }, op))).replace(/#3a8ad8/gi, '#7ac0f0').replace(/#2a64a8/gi, '#4a90c8').replace(/#eec8a4/gi, '#2a282e');
// Kuai Liang humano (Gran Maestro): pelo negro corto, cicatriz en el ojo, gi azul
function kuaiHead(op = {}) { return genHeadSc({ hair: 'short', hairC: '#16141a', hairS: '#0c0a0e', brow: op.brow || 'det', mouth: op.mouth }) + ln('M 652 96 L 668 132', '#c86a5a', 3.4); }
const kuaiHuman = (op = {}) => toBlue(hanzoFig(Object.assign({ headFn: kuaiHead }, op)).replace(/#f0b818/gi, '#3a8ad8'));
// niños del Lin Kuei (kid de la skill, SIEMPRE con brazos y zapatos completos)
const kidLK = (cx, op = {}) => kid(kidArms(cx, Object.assign({ cx, tun: '#2a4e84', tunS: '#1e3a64', boot: '#2a2a30' }, op))).replace(/#(e2a77e|c48660|f2c29c)/gi, (m) => ({ '#e2a77e': '#eec8a4', '#c48660': '#cfa282', '#f2c29c': '#f8dcc0' })[m.toLowerCase()]).replace(/#2b1a12/gi, '#16141a').replace(/#4a3022/gi, '#2a2830') + kidPants(cx) + kidShoes(cx, op.legs, '#2a2a30');
// pantalón de ninja encima de la túnica, para que no parezca vestido
const kidPants = (cx) => o(`M ${cx - 64} 1330 L ${cx + 64} 1330 L ${cx + 60} 1612 L ${cx + 8} 1612 L ${cx} 1424 L ${cx - 8} 1612 L ${cx - 60} 1612 Z`, '#1e2a40', 4) + o(`M ${cx - 66} 1324 L ${cx + 66} 1324 L ${cx + 66} 1344 L ${cx - 66} 1344 Z`, '#e8e0d0', 3);

// ---------- fondos ----------
function bgIce() {
  let s = sky3('#0e1a2e', '#2a4a6e', '#8ab8d8');
  for (let i = 0; i < 9; i++) s += o(`M ${i * 130 - 30} 1400 L ${i * 130 + 30} ${900 + (i % 3) * 120} L ${i * 130 + 90} 1400 Z`, i % 2 ? '#9ad0f0' : '#bce4f8', 4);
  s += f('M 0 1400 L 1080 1400 L 1080 1920 L 0 1920 Z', '#d8eef8') + [...Array(10)].map((_, i) => ln(`M ${(i * 117) % 1080} ${1450 + (i * 61) % 420} l 90 -10`, '#a8d0e8', 4)).join('');
  return s;
}
// templo del Lin Kuei en la montaña nevada: muros de piedra, techos con nieve, linternas
function bgLinKuei() {
  let s = sky3('#1a2a44', '#4a6a8e', '#c8dcec');
  s += f('M 0 980 L 180 700 L 320 880 L 520 600 L 720 860 L 880 680 L 1080 900 L 1080 1300 L 0 1300 Z', '#7a92ac') + f('M 160 730 L 180 700 L 210 745 Z M 500 630 L 520 600 L 545 640 Z M 862 708 L 880 680 L 904 715 Z', '#f4faff');
  s += g('translate(540 1300)', o('M -380 0 L 380 0 L 380 -260 L -380 -260 Z', '#8a8e96', 5) + [...Array(5)].map((_, i) => o(`M ${-330 + i * 150} -230 L ${-250 + i * 150} -230 L ${-250 + i * 150} -40 L ${-330 + i * 150} -40 Z`, '#3a2a2a', 3)).join('') +
    o('M -460 -260 C -230 -300 230 -300 460 -260 L 400 -360 C 200 -390 -200 -390 -400 -360 Z', '#2a3a5a', 5) + o('M -420 -300 C -220 -336 220 -336 420 -300 L 400 -320 C 200 -352 -200 -352 -400 -320 Z', '#f4faff', 3) +
    o('M -260 -360 L 0 -520 L 260 -360 Z', '#2a3a5a', 5) + o('M -200 -390 L 0 -500 L 200 -390 L 180 -400 L 0 -488 L -180 -400 Z', '#f4faff', 2.5) +
    g('translate(0 -420) scale(0.9)', circ(0, 0, 32, '#e8f4fc', 3) + iceCrystal(0, 0, 22)));
  for (const x of [180, 900]) s += o(`M ${x - 6} 1300 L ${x + 6} 1300 L ${x + 6} 1120 L ${x - 6} 1120 Z`, '#3a2a2a', 3) + o(`M ${x - 30} 1120 L ${x + 30} 1120 L ${x + 24} 1050 L ${x - 24} 1050 Z`, '#c8302a', 3) + rect(x - 18, 1066, 36, 40, '#ffd070', 2);
  s += f('M 0 1300 L 1080 1300 L 1080 1920 L 0 1920 Z', '#e8f2f8') + [...Array(12)].map((_, i) => ell((i * 131) % 1080, 1380 + (i * 61) % 480, 60, 10, '#c8dce8', 0, OUT, 'opacity=".8"')).join('');
  return s;
}
function bgChinaRoom() {
  let s = bgJapanRoom().replace(/#f4ecd8/g, '#f4e4d0');
  for (const x of [200, 880]) s += ln(`M ${x} 0 L ${x} 120`, '#3a2a2a', 3) + ell(x, 170, 48, 56, '#d8302a', 4) + rect(x - 30, 110, 60, 12, '#e8b040', 2) + rect(x - 30, 222, 60, 12, '#e8b040', 2) + ln(`M ${x} 234 L ${x} 270`, '#e8b040', 4);
  return s.replace(scorpionIcon('#2a1a14'), g('scale(1.6)', iceCrystal(0, 0, 34)));
}

// ---------- fotos para aprobar ----------
const SVG = (s) => `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="0 0 1080 1920">${s}</svg>`;
function stillHook(T = 30) {
  _uid = 0;
  let s = bgLinKuei() + snow(T) + ell(540, 1680, 160, 16, '#000', 0, OUT, 'opacity=".3"');
  const R = { u: -100, f: -165, hand: 'open' };
  s += place(subZero({ L: { u: 20, f: 30, hand: 'fist' }, R }), 540, 1680, 980);
  const hp = handPt(1, R.u, R.f, 540, 1680, 980, 40); s += iceCrystal(hp[0], hp[1] - 40, 46, T);
  s += nameBanner(T, 0, 540, 200, 'SUB-ZERO', 640) + gameTitle2(T, 0, 540, 400, 'MORTAL', 'KOMBAT').replace(/#c81e1e/g, '#2a78d0').replace(/#f06050/g, '#a8e0ff');
  return SVG(s);
}
function stillBaby(T = 9.2) {
  _uid = 0;
  let s = bgChinaRoom();
  s += babyCradle(T).replace(/#(f2c29c|e2a77e|c48660)/gi, (m) => SBABY[m.toLowerCase()]).replace(/<path d="[^"]*" fill="#5a3420" *\/>/g, '').replace(/fill="#d4a24a"/g, 'fill="#3a8ad8"').replace(/fill="#3a2214"/g, 'fill="#16141a"');
  s += ln('M 405 1180 L 432 1188 M 475 1188 L 502 1180', '#16141a', 6) + chip2(T, 3.7, 440, 1000, 'TÚ', 'a los 0 años', 220) + badge(T, 3.5, 'CHINA');
  s += checklist(T, 300, 330, 'LO QUE TIENES', [{ t: 'MÁSCARA', at: 5.0, strike: 5.55 }, { t: 'HIELO', at: 6.15, strike: 6.75 }, { t: 'UN NOMBRE', at: 7.4, strike: 8.5 }]);
  return SVG(s);
}
function stillKids(T = 30) {
  _uid = 0;
  let s = bgLinKuei() + snow(T);
  s += g('translate(330 1500) scale(1.12) translate(-330 -1500)', kidLK(330)); // Bi-Han, el mayor
  // Kuai Liang: brazos al frente y un cristal de hielo entre las manos
  s += kidLK(720, { armL: { p: [[654, 1222], [640, 1290], [690, 1250]] }, armR: { p: [[786, 1222], [800, 1290], [750, 1250]] } }) + iceCrystal(720, 1230, 30, T);
  s += chip(T, 0, 330, 900, 'BI-HAN', 'tu hermano mayor') + chip(T, 0, 720, 960, 'TÚ', 'Kuai Liang') + stamp(T, 0, 540, 420, 'LEVÁNTATE', '#2a64a8', -6, 80);
  return SVG(s);
}
function stillCyborg(T = 30) {
  _uid = 0;
  let s = rect(0, 0, 1080, 1920, '#1a1e26') + [...Array(7)].map((_, i) => rect(i * 160, 0, 8, 1500, '#2a3040')).join('') + f('M 0 1500 L 1080 1500 L 1080 1920 L 0 1920 Z', '#2a2e36') + `<ellipse cx="540" cy="900" rx="420" ry="700" fill="#ff3030" opacity=".08"/>`;
  s += ell(540, 1700, 160, 16, '#000', 0, OUT, 'opacity=".4"') + place(cyberSubZero({ L: { u: 20, f: 30, hand: 'fist' }, R: { u: -20, f: -30, hand: 'fist' } }), 540, 1700, 1000);
  s += chip(T, 0, 540, 560, 'CYBER SUB-ZERO', 'sin alma, solo órdenes') + stamp(T, 0, 540, 380, 'MÁQUINA', '#d8312a', -7, 90);
  return SVG(s);
}
function stillNoob(T = 30) {
  _uid = 0;
  let s = rect(0, 0, 1080, 1920, '#120a1a') + f('M 0 1450 L 1080 1450 L 1080 1920 L 0 1920 Z', '#2a2434');
  s += shadowAura(850, 1180, T, 1.2) + ell(850, 1700, 130, 12, '#000', 0, OUT, 'opacity=".5"') + place(noob({ L: { u: 30, f: 60, hand: 'fist' }, R: { u: -30, f: -60, hand: 'fist' } }), 850, 1700, 900);
  const R = { u: -82, f: -88, hand: 'open' };
  s += ell(230, 1700, 130, 12, '#000', 0, OUT, 'opacity=".4"') + place(subZero({ R }), 230, 1700, 900);
  const hp = handPt(1, R.u, R.f, 230, 1700, 900, 30); s += iceCrystal(hp[0] + 50, hp[1], 40, T);
  s += chip(T, 0, 850, 600, 'NOOB SAIBOT', 'una sombra que regresa') + stamp(T, 0, 540, 380, 'ES TU HERMANO', '#d8312a', -6, 76);
  return SVG(s);
}
function stillCover() {
  _uid = 0;
  let s = bgLinKuei() + rect(0, 0, 1080, 900, '#000', 0, 0, 'opacity=".3"') + snow(5);
  const R = { u: -100, f: -165, hand: 'open' };
  s += ell(540, 1700, 170, 16, '#000', 0, OUT, 'opacity=".35"') + place(subZero({ L: { u: 20, f: 30, hand: 'fist' }, R }), 540, 1700, 1000);
  const hp = handPt(1, R.u, R.f, 540, 1700, 1000, 40); s += iceCrystal(hp[0], hp[1] - 40, 50, 1);
  s += title(540, 200, 112, '¿Y SI NACIERAS', '#fbf0dc', 16) + title(540, 320, 112, 'COMO', '#fbf0dc', 16) + title(540, 500, 190, 'SUB-ZERO?', '#5ab8f8', 18);
  s += g('translate(540 1810) rotate(-3)', rect(-330, -50, 660, 100, '#fbf6ec', 5, 50) + `<text x="0" y="18" text-anchor="middle" font-family="Lilita,sans-serif" font-size="50" fill="#1c1816">PERDIÓ A SU <tspan fill="#2a64a8">HERMANO</tspan> 2 VECES</text>`);
  return SVG(s);
}
