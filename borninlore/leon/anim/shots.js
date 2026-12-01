// «¿Y si nacieras como Leon?» — 23 tomas sincronizadas con audio/words_final.json (voz apretada: 132.66 s).
// Cada toma: shot(inicio, fin, (T, t) => svg). Reusa los dibujos aprobados de ../src/leon.js.
const DUR = 133.6;
const svgIn = (f) => { const m = f().match(/<svg[^>]*>([\s\S]*)<\/svg>/); return m ? m[1] : ''; };
const push = (s, t, d, cy = 1000, a = 1.0, b = 1.06) => cam(s, a + (b - a) * eio(cl(t / d)), 540, cy);

// ---------- caras para tarjetas (mismo sistema de cabeza que Leon) ----------
function genHead(op) {
  const sk = op.skin || '#f0cdb0', ss = op.shade || '#d2a68a', hc = op.hairC || '#3a2a20', hs = op.hairS || '#22180f';
  let s = '';
  if (op.hair === 'pony') s += o('M 676 96 C 700 110 708 140 696 176 C 688 156 680 138 668 124 Z', hs, 2.4);
  if (op.hair !== 'bald') s += o('M 594 112 C 584 72 606 40 640 40 C 674 40 696 72 686 112 C 688 126 686 140 680 148 L 600 148 C 594 140 592 126 594 112 Z', hs, SW);
  s += o(FACE_LE, sk, SW) + clip(uid('gh'), FACE_LE, f('M 650 56 C 688 72 690 126 668 182 L 720 182 L 720 56 Z', ss, 'opacity=".4"'));
  for (const ex of [621, 659]) s += o(`M ${ex - 10} 113 C ${ex - 5} 108 ${ex + 5} 108 ${ex + 10} 112 C ${ex + 5} 117 ${ex - 5} 117 ${ex - 10} 113 Z`, '#fbf8f2', 1) + circ(ex, 112.6, 3.6, op.eyeC || '#4a3020') + circ(ex, 112.6, 1.7, '#0e0806') + circ(ex + 1.1, 111.4, 0.9, '#fff') + ln(`M ${ex - 11} 113 C ${ex - 5} 106.5 ${ex + 5} 106.5 ${ex + 11} 112`, OUT, 2.4);
  const bA = op.brow === 'angry' ? 4 : op.brow === 'sad' ? -3 : 1;
  s += ln(`M 608 ${101} C 616 ${97} 625 ${97 + bA * 0.5} 632 ${101 + bA}`, hc, 3.2) + ln(`M 672 101 C 664 97 655 ${97 + bA * 0.5} 648 ${101 + bA}`, hc, 3.2);
  s += ln('M 642 118 C 645 128 646 133 641 136', ss, 1.8);
  if (op.beard) s += o('M 612 140 C 620 172 660 172 668 140 C 664 160 652 168 640 168 C 628 168 616 160 612 140 Z', op.beard, 1.6) + o('M 626 144 C 634 140 646 140 654 144 L 652 148 C 644 145 636 145 628 148 Z', op.beard, 1);
  s += op.mouth === 'open' ? o('M 630 148 C 633 158 647 158 650 148 Z', '#6a1e1a', 1.6) : ln('M 631 150 C 637 151 644 151 650 149', op.lip || '#a8785e', 2);
  if (op.hair === 'buzz' || op.hair === 'short') s += o('M 598 110 C 590 72 610 48 640 48 C 670 48 690 72 682 110 C 676 92 662 82 640 80 C 618 82 604 92 598 110 Z', hc, SW);
  if (op.hair === 'pony' || op.hair === 'long' || op.hair === 'bob') s += o('M 600 112 C 592 74 610 46 640 46 C 670 46 688 74 680 112 C 674 96 662 84 644 80 C 630 86 612 96 600 112 Z', hc, SW) + (op.hair !== 'pony' ? o('M 600 104 C 594 128 596 156 606 172 C 610 152 612 128 610 106 Z M 680 104 C 686 128 684 156 674 172 C 670 152 668 128 670 106 Z', hc, 2) : '');
  if (op.hair === 'swept') s += o('M 598 112 C 588 74 606 44 640 42 C 672 42 692 70 684 110 C 676 90 660 78 640 76 C 624 76 610 90 598 112 Z', hc, SW) + o('M 600 92 C 620 70 650 60 680 66 C 660 66 630 76 612 96 Z', op.hairH || hc, 1.4);
  if (op.extra) s += op.extra;
  return s;
}
const HF = {
  claire: { hair: 'pony', hairC: '#8a3a22', hairS: '#6a2a16', eyeC: '#5a7aa0' },
  sherry: { hair: 'bob', hairC: '#e0c070', hairS: '#b89a48', eyeC: '#4a7ab8', brow: 'sad' },
  birkin: { hair: 'swept', hairC: '#d0b880', hairS: '#a89058', skin: '#c8b8a8', shade: '#a89888', mouth: 'open', extra: circ(676, 96, 22, '#e8e0c8', 3) + circ(676, 96, 9, '#c83a2a') + circ(676, 96, 4, '#1a0a08') },
  ashley: { hair: 'bob', hairC: '#e8c878', hairS: '#c8a050', eyeC: '#4a7ab8', mouth: 'open' },
  luis: { hair: 'long', hairC: '#3a2a1e', hairS: '#24180f', skin: '#e0b090', shade: '#c09070', beard: '#3a2a1e' },
  krauser: { hair: 'buzz', hairC: '#c8a868', hairS: '#a08048', skin: '#e8c0a0', brow: 'angry', extra: ln('M 612 124 L 632 150', '#b05a48', 3) },
  saddler: { hair: 'long', hairC: '#4a4a4e', hairS: '#2a2a2e', skin: '#d8c4b0', beard: '#4a4a4e', brow: 'angry' },
  benford: { hair: 'short', hairC: '#9a9a9a', hairS: '#6a6a6a', skin: '#f0d0b4' },
  benfordZ: { hair: 'short', hairC: '#7a7a7a', hairS: '#5a5a5a', skin: '#9aa88a', shade: '#7a8a6c', mouth: 'open', eyeC: '#e8e4d0' },
};
const face = (k, sc = 1.55) => g(`translate(0 30) scale(${sc}) translate(-640 -112)`, genHead(HF[k]));

// ---------- pequeñas piezas nuevas ----------
function clock(x, y, r, T) { // reloj de pared con manecillas que corren
  const a = T * 360 * 1.3, b = T * 30;
  return g(`translate(${x} ${y})`, circ(0, 0, r + 14, '#5a3a24', 5) + circ(0, 0, r, '#fbf6ec', 4) + [...Array(12)].map((_, i) => { const q = i * Math.PI / 6; return ln(`M ${Math.sin(q) * r * 0.82} ${-Math.cos(q) * r * 0.82} L ${Math.sin(q) * r * 0.94} ${-Math.cos(q) * r * 0.94}`, OUT, 5); }).join('') +
    g(`rotate(${b})`, ln(`M 0 0 L 0 ${-r * 0.5}`, OUT, 10)) + g(`rotate(${a})`, ln(`M 0 0 L 0 ${-r * 0.78}`, '#d8312a', 6)) + circ(0, 0, 9, OUT));
}
function giant(x, y, k = 1) { // el gigante de gabardina y sombrero, en silueta
  return g(`translate(${x} ${y}) scale(${k})`, o('M -120 0 L -90 -520 C -80 -580 80 -580 90 -520 L 120 0 Z', '#2a2a30', 5) + o('M -60 -560 C -60 -640 60 -640 60 -560 Z', '#8a8a88', 4) +
    o('M -110 -640 L 110 -640 L 96 -620 L -96 -620 Z', '#1a1a1e', 4) + o('M -64 -720 L 64 -720 L 70 -630 L -70 -630 Z', '#1a1a1e', 4) + ln('M -24 -592 L -8 -590 M 8 -590 L 24 -592', '#f0e0a0', 5) +
    o('M -150 -480 L -100 -500 L -120 -200 L -160 -210 Z', '#2a2a30', 4) + o('M 150 -480 L 100 -500 L 120 -200 L 160 -210 Z', '#2a2a30', 4) + circ(-140, -190, 30, '#8a8a88', 4) + circ(140, -190, 30, '#8a8a88', 4));
}
function train(x, y) {
  return g(`translate(${x} ${y})`, o('M 0 0 L 620 0 L 620 -200 L 40 -200 C 10 -200 0 -180 0 -150 Z', '#6a7a8a', 5) + [60, 200, 340, 480].map(xx => o(`M ${xx} -170 L ${xx + 100} -170 L ${xx + 100} -100 L ${xx} -100 Z`, '#f0c870', 3)).join('') +
    o('M 0 -40 L 620 -40 L 620 -20 L 0 -20 Z', '#3a4450', 3) + [80, 200, 420, 540].map(xx => circ(xx, 6, 24, '#1a1a1e', 4)).join(''));
}
function jetski(x, y, T) {
  const b = Math.sin(T * 9) * 6;
  return g(`translate(${x} ${y + b})`, o('M -200 0 C -180 40 160 40 220 -10 L 160 -50 L -160 -50 Z', '#e8e4dc', 5) + o('M -160 -50 L 160 -50 L 120 -80 L -120 -80 Z', '#2a5aa8', 4) + o('M 40 -80 L 70 -140 L 90 -136 L 64 -80 Z', '#2a2a30', 3) + o('M -240 10 C -160 30 120 40 260 0 C 160 50 -120 50 -240 10 Z', '#ffffff', 3, OUT, 'opacity=".85"'));
}
function boom(x, y, T, at, k = 1) {
  const q = pr(T, at, 1.2); if (q <= 0) return '';
  const r = 120 * k * (0.4 + eo(q));
  return g(`translate(${x} ${y})`, circ(0, 0, r * 1.3, '#f6c040', 0, OUT, `opacity="${(1 - q) * 0.6}"`) + circ(0, 0, r, '#f08030', 5) + circ(-r * 0.3, -r * 0.2, r * 0.6, '#ffe080', 0) + [...Array(8)].map((_, i) => circ(Math.cos(i) * r * 1.1, Math.sin(i * 1.7) * r * 0.8 - r * 0.6 * q, r * 0.35, '#5a4a50', 3, OUT, `opacity="${1 - q}"`)).join(''));
}
function water() {
  let s = sky3('#3e3e54', '#c07060', '#f0a868') + f('M 0 1100 L 1080 1100 L 1080 1920 L 0 1920 Z', '#2a5a80');
  for (let i = 0; i < 14; i++) s += ln(`M ${(i * 173) % 1080} ${1150 + (i * 59) % 700} l 80 0`, '#6a9ac0', 4);
  return s;
}
function smallTown() { // pueblo tranquilo de Estados Unidos, de día
  let s = sky3('#7fb4e2', '#c4dcec', '#e8f0d8');
  s += house(-200, 1360, 380, 240, '#e8e0d0', '#c8bca8', '#f6f2e6', '#3a5a8a', { doorX: 0.6, winX: 0.15 }) + house(240, 1380, 520, 270, '#f0d8b8', '#cdb490', '#f6f2e6', '#8a3a2a', { doorX: 0.14, winX: 0.6 }) + house(880, 1360, 380, 240, '#d0dcc8', '#aebca4', '#f6f2e6', '#4a5a3a', { doorX: 0.1, winX: 0.45 });
  s += f('M 0 1380 L 1080 1380 L 1080 1920 L 0 1920 Z', '#8ab05a') + o('M -10 1560 L 1090 1560 L 1090 1630 L -10 1630 Z', '#cfc6b8', 4) + f('M 0 1648 L 1080 1648 L 1080 1920 L 0 1920 Z', '#6e6866');
  for (const x of [120, 960]) s += o(`M ${x - 12} 1560 L ${x + 12} 1560 L ${x + 8} 1300 L ${x - 8} 1300 Z`, '#7a5a3a', 3) + circ(x, 1240, 110, '#5a9a3a', 4) + circ(x - 60, 1290, 70, '#4a8a30', 4) + circ(x + 60, 1290, 70, '#6aaa48', 4);
  return s;
}
const LKID = { '#e2a77e': '#f0cdb0', '#c48660': '#d2a68a', '#f2c29c': '#fae2cf' };
function kidShorts(cx) { // shorts de mezclilla encima de la túnica, para que no parezca vestido
  return o(`M ${cx - 62} 1330 L ${cx + 62} 1330 L ${cx + 66} 1452 L ${cx + 8} 1456 L ${cx} 1408 L ${cx - 8} 1456 L ${cx - 66} 1452 Z`, '#4068a6', 4) + ln(`M ${cx} 1340 L ${cx} 1404`, '#2e4e84', 2) + o(`M ${cx - 64} 1326 L ${cx + 64} 1326 L ${cx + 64} 1344 L ${cx - 64} 1344 Z`, '#2e4e84', 3);
}
function kidShoes(cx, legs = [0, 0], col = '#3a2a20') {
  let r = '';
  for (const [sx, deg] of [[-26, legs[0]], [26, legs[1]]]) {
    const d = dirA(deg), ft = [cx + sx + d[0] * 210, 1420 + d[1] * 210], sg = Math.sign(sx), X = (v) => (ft[0] + sg * v).toFixed(1), y = ft[1];
    r += o(`M ${X(-17)} ${y - 6} C ${X(-21)} ${y + 16} ${X(-12)} ${y + 30} ${X(6)} ${y + 30} L ${X(30)} ${y + 30} C ${X(42)} ${y + 28} ${X(40)} ${y + 12} ${X(24)} ${y + 6} L ${X(15)} ${y - 6} Z`, col, 4) + ln(`M ${X(-14)} ${y + 24} L ${X(36)} ${y + 24}`, '#1a120c', 3);
  }
  return r;
}
// brazos por defecto (el dibujo original no pone brazos si no se piden); se balancean con las piernas al caminar
function kidArms(cx, op) {
  const sw = op.legs ? (op.legs[0] || 0) * 1.6 : 0;
  return Object.assign({ armL: { p: [[cx - 66, 1222], [cx - 86 - sw * 0.3, 1310], [cx - 82 - sw, 1398]] }, armR: { p: [[cx + 66, 1222], [cx + 86 - sw * 0.3, 1310], [cx + 82 - sw, 1398]] } }, op);
}
function kidLeon(cx, op = {}) {
  op = kidArms(cx, op);
  return kidShorts0(cx, op) + kidShoes(cx, op.legs, '#3a3a40');
}
function kidShorts0(cx, op) {
  return kid(Object.assign({ cx, tun: '#3a6ab8', tunS: '#2a4e8a', boot: '#3a3a40' }, op)).replace(/#(e2a77e|c48660|f2c29c)/gi, (m) => LKID[m.toLowerCase()]).replace(/#2b1a12/gi, '#c09a62').replace(/#4a3022/gi, '#dcbc86') + kidShorts(cx);
}


// ---------- nombre en listón rojo (en vez del cuadrito) y título propio del juego (no es el logo oficial) ----------
function nameBanner(T, at, x, y, name, w = 560) {
  const k = popS(T, at, 0.32); if (k <= 0.001) return '';
  const h = 120, n = 46;
  let b = o(`M ${-w / 2 - 70} ${-h / 2 + 22} L ${-w / 2 + 10} ${-h / 2 + 22} L ${-w / 2 + 10} ${h / 2 + 22} L ${-w / 2 - 70} ${h / 2 + 22} L ${-w / 2 - 40} 22 Z`, '#8e1c1a', 5) +
    o(`M ${w / 2 + 70} ${-h / 2 + 22} L ${w / 2 - 10} ${-h / 2 + 22} L ${w / 2 - 10} ${h / 2 + 22} L ${w / 2 + 70} ${h / 2 + 22} L ${w / 2 + 40} 22 Z`, '#8e1c1a', 5);
  b += f(`M ${-w / 2 + 10} ${h / 2 + 22} L ${-w / 2 + 10} ${h / 2} L ${-w / 2 + 30} ${h / 2} Z M ${w / 2 - 10} ${h / 2 + 22} L ${w / 2 - 10} ${h / 2} L ${w / 2 - 30} ${h / 2} Z`, '#5a1010');
  b += o(`M ${-w / 2} ${-h / 2} L ${w / 2} ${-h / 2} L ${w / 2} ${h / 2} L ${-w / 2} ${h / 2} Z`, '#d8312a', 6) + f(`M ${-w / 2 + 6} ${-h / 2 + 6} L ${w / 2 - 6} ${-h / 2 + 6} L ${w / 2 - 6} ${-h / 2 + 22} L ${-w / 2 + 6} ${-h / 2 + 22} Z`, '#f05a4a', 'opacity=".6"');
  b += ln(`M ${-w / 2 + 16} ${-h / 2 + 12} L ${w / 2 - 16} ${-h / 2 + 12} M ${-w / 2 + 16} ${h / 2 - 12} L ${w / 2 - 16} ${h / 2 - 12}`, '#fbf0dc', 3, 'stroke-dasharray="14 10" opacity=".8"');
  b += `<text x="0" y="${n * 0.72}" text-anchor="middle" font-family="Lilita,sans-serif" font-size="${n * 2}" fill="#fbf6ec" stroke="#3a0c0a" stroke-width="12" stroke-linejoin="round" paint-order="stroke" letter-spacing="6">${name}</text>`;
  return `<g transform="translate(${x} ${y}) rotate(-3) scale(${k.toFixed(3)})" opacity="${cl(k * 1.4).toFixed(2)}">${b}</g>`;
}
function gameTitle(T, at, x, y) {
  const k = popS(T, at, 0.3); if (k <= 0.001) return '';
  const q = pr(T, at + 0.2, 1.2); // las gotas escurren poco a poco
  const word = (txt, yy, size) => `<text x="0" y="${yy}" text-anchor="middle" font-family="Lilita,sans-serif" font-size="${size}" fill="#c81e1e" stroke="#120808" stroke-width="16" stroke-linejoin="round" paint-order="stroke" letter-spacing="4">${txt}</text>` +
    `<text x="0" y="${yy}" text-anchor="middle" font-family="Lilita,sans-serif" font-size="${size}" fill="none" stroke="#f06050" stroke-width="2" letter-spacing="4" opacity=".6">${txt}</text>`;
  let d = '';
  for (const [dx, dy, L] of [[-176, -8, 26], [-38, -8, 38], [104, -8, 22], [214, -8, 32], [-58, 104, 30], [46, 104, 22]])
    d += o(`M ${dx - 7} ${dy} L ${dx + 7} ${dy} L ${dx + 6} ${dy + L * q} C ${dx + 9} ${dy + L * q + 12} ${dx - 9} ${dy + L * q + 12} ${dx - 6} ${dy + L * q} Z`, '#c81e1e', 3, '#120808');
  return `<g transform="translate(${x} ${y}) scale(${k.toFixed(3)})" opacity="${cl(k * 1.4).toFixed(2)}">${d}${word('RESIDENT', 0, 120)}${word('EVIL', 112, 120)}</g>`;
}

// ======================= TOMAS =======================
// 1 · gancho: Leon de RE4
shot(0, 4.46, (T, t) => {
  let s = bgVillage() + ell(540, 1634, 160, 16, '#000', 0, OUT, 'opacity=".3"') + place(breathe(leonFigure({ head: { brow: "det" } }), T), 540, 1660, INTRO_V ? 960 : 1080);
  s += INTROS[INTRO_V] ? INTROS[INTRO_V](T) : nameBanner(T, 2.0, 540, 200, 'LEON') + gameTitle(T, 2.9, 540, 390);
  const [dx, dy] = INTRO_V === 'E' ? shake(T, 2.12, 16, 0.4) : [0, 0];
  return cam(s, 1.0 + 0.06 * eio(cl(t / 4.46)), 540, 1000, dx, dy);
});
// 2 · bebé con la lista
shot(4.46, 10.54, (T, t) => {
  let s = bgNursery() + babyCradle(T + 4).replace(/#(f2c29c|e2a77e|c48660)/gi, (m) => LBABY[m.toLowerCase()]).replace(/<path d="[^"]*" fill="#5a3420" *\/>/g, '').replace(/fill="#d4a24a"/g, 'fill="#4a7cc0"').replace(/fill="#3a2214"/g, 'fill="#b0804e"');
  s += ln('M 405 1180 L 432 1188 M 475 1188 L 502 1180', '#86592f', 6);
  s += chip2(T, 4.8, 440, 1000, 'TÚ', 'a los 0 años', 220);
  s += checklist(T, 300, 330, 'LO QUE TIENES', [{ t: 'PLACA', at: 6.3, strike: 6.95 }, { t: 'PISTOLA', at: 7.3, strike: 8.1 }, { t: 'LO QUE VIENE', at: 8.6, strike: 9.9 }]);
  return push(s, t, 6, 1100, 1.02, 1.06);
});
// 3 · 1977, pueblo tranquilo
shot(10.54, 15.34, (T, t) => {
  let s = smallTown() + kidLeon(540, { legs: [4, -4] });
  s += popIn(T, 11.0, 540, 420, title(0, 0, 150, '1977', '#fbf0dc', 16)) + chip2(T, 13.0, 540, 600, 'TÚ', 'en un pueblo tranquilo', 340) + badge(T, 13.2, 'ESTADOS UNIDOS');
  return push(s, t, 4.8, 1200);
});
// 4 · juegas a ser policía y defiendes al más chico
shot(15.34, 21.46, (T, t) => {
  let s = smallTown() + kidLeon(380, { legs: [4, -6] }) + g('translate(700 1500) scale(0.8) translate(-700 -1500)', kid(kidArms(700, { cx: 700, tun: '#e0a040', tunS: '#b88030' })) + kidShoes(700, [0, 0], '#7a4a2c'));
  s += sheriffStar(410, 1270, 0.55); // estrella de sheriff de juguete en el pecho
  s += chip(T, 16.6, 380, 900, 'TÚ', 'juegas a ser policía') + chip(T, 19.6, 720, 1060, 'EL MÁS CHICO', 'del salón');
  return push(s, t, 6, 1200);
});
// 5 · siempre llegas tarde
shot(21.46, 28.86, (T, t) => {
  let s = rect(0, 0, 1080, 1920, '#e9dcc0') + [...Array(12)].map((_, i) => rect(i * 90, 0, 30, 1920, '#dccfb0')).join('');
  s += clock(540, 760, 260, T);
  s += popIn(T, 23.0, 540, 1220, title(0, 0, 96, 'SIEMPRE LLEGAS', '#fbf0dc', 14) + title(0, 110, 120, 'TARDE', '#FE482B', 16));
  s += chip(T, 24.44, 250, 1560, 'LA ESCUELA', '') + chip(T, 25.52, 830, 1560, 'LAS FIESTAS', '') + chip(T, 26.7, 540, 1700, 'A TODO', '');
  s += stamp(T, 27.2, 540, 360, 'GUARDA ESE DATO', '#d8312a', -6, 64);
  const [dx, dy] = shake(T, 27.2, 8);
  return cam(s, 1.0 + 0.05 * eio(cl(t / 7.4)), 540, 960, dx, dy);
});
// 6 · eres policía
shot(28.86, 31.58, (T, t) => {
  let s = bgHall() + ell(540, 1700, 150, 14, '#000', 0, OUT, 'opacity=".35"') + place(leonRPD({ head: { brow: 'det', mouth: 'smile' } }), 540, 1700, 1000);
  s += stamp(T, 30.46, 540, 520, 'ERES POLICÍA', '#2a5ab8', -6, 76);
  return push(s, t, 2.7, 1100);
});
// 7 · primer día en Raccoon City… llegas tarde
shot(31.58, 38.80, (T, t) => {
  let s = bgRaccoon() + o('M 700 1600 L 716 1600 L 716 1150 L 700 1150 Z', '#6a6a70', 3) + o('M 560 1040 L 860 1040 L 860 1160 L 560 1160 Z', '#2a7a4a', 5) + `<text x="710" y="1092" text-anchor="middle" font-family="Lilita,sans-serif" font-size="44" fill="#fff">RACCOON</text><text x="710" y="1140" text-anchor="middle" font-family="Lilita,sans-serif" font-size="44" fill="#fff">CITY</text>`;
  s += ell(380, 1700, 140, 14, '#000', 0, OUT, 'opacity=".35"') + place(leonRPD(), 380, 1700, 960);
  s += popIn(T, 33.6, 540, 420, title(0, 0, 150, '1998', '#f6d08a', 16)) + chip2(T, 32.0, 540, 600, 'TU PRIMER DÍA', 'de trabajo', 340);
  s += clock(860, 760, 110, T) + stamp(T, 37.7, 540, 300, 'LLEGAS TARDE', '#d8312a', -8, 74);
  return push(s, t, 7.2, 1100);
});
// 8 · la ciudad llena de zombis; Umbrella
shot(38.80, 44.44, (T, t) => {
  let s = svgIn(() => stillRaccoon(T)).replace(/<g transform="translate\(540 300\)">[\s\S]*?<\/g>/, '');
  s += chip2(T, 42.3, 540, 520, 'UMBRELLA', 'la empresa del virus', 360);
  return push(s, t, 5.6, 1100);
});
// 9 · Claire en la gasolinera
shot(44.44, 48.54, (T, t) => {
  let s = bgRaccoon() + o('M 120 1290 L 120 1000 L 960 1000 L 960 1290', 'none', 0) + o('M 100 980 L 980 980 L 960 1040 L 120 1040 Z', '#c83a2a', 5) + [200, 520, 840].map(x => o(`M ${x} 1040 L ${x + 30} 1040 L ${x + 30} 1290 L ${x} 1290 Z`, '#b8b8c0', 3)).join('') + o('M 420 1290 L 420 1140 L 500 1140 L 500 1290 Z', '#e8e4dc', 4) + o('M 440 1160 L 480 1160 L 480 1200 L 440 1200 Z', '#2a2a30', 2);
  s += card(T, 44.7, 540, 700, -3, face('claire'), 'CLAIRE REDFIELD', 'la chica de la moto', 380, 380);
  s += stamp(T, 47.62, 540, 1150, 'SE SEPARAN', '#d8312a', 6, 70);
  return push(s, t, 4.1, 900);
});
// 10 · comisaría vacía; el gigante te persigue
shot(48.54, 54.42, (T, t) => {
  let s = bgHall();
  const g1 = pr(T, 50.9, 0.6);
  if (g1 > 0) s += `<g opacity="${cl(g1 * 1.5).toFixed(2)}">${giant(760, 1620, 1.25)}</g>`;
  s += ell(360, 1700, 140, 14, '#000', 0, OUT, 'opacity=".35"') + place(leonRPD({ head: { brow: 'det', gx: 3 } }), 360, 1700, 940);
  s += stamp(T, 49.6, 540, 360, 'NADIE VIVO', '#d8312a', -7, 70) + chip2(T, 51.2, 760, 760, 'UN GIGANTE', 'te persigue', 280);
  const [dx, dy] = shake(T, 50.9, 10, 0.5);
  return cam(s, 1.0 + 0.05 * eio(cl(t / 5.9)), 540, 1100, dx, dy);
});
// 11 · Ada Wong: dice que es del FBI. Miente. Recuérdalo.
shot(54.42, 62.20, (T, t) => {
  let s = bgHall() + ell(560, 1700, 120, 12, '#000', 0, OUT, 'opacity=".35"') + place(ada(), 560, 1700, 1000);
  s += chip(T, 57.3, 560, 520, 'ADA WONG', 'la mujer del vestido rojo') + bubble(T, 58.9, 800, 760, '¡SOY DEL FBI!', -110, 80, 40);
  s += stamp(T, 60.38, 250, 1500, 'MIENTE', '#d8312a', -9, 74) + stamp(T, 61.28, 740, 1830, 'RECUÉRDALO', '#d8312a', 6, 56);
  return push(s, t, 7.8, 1100);
});
// 12 · Sherry y su papá, William Birkin
shot(62.20, 69.88, (T, t) => {
  let s = bgHall() + rect(0, 0, 1080, 1920, '#000', 0, 0, 'opacity=".35"');
  s += card(T, 62.4, 300, 700, -5, face('sherry'), 'SHERRY', 'una niña sola', 340, 340);
  s += card(T, 64.6, 760, 1180, 4, face('birkin'), 'WILLIAM BIRKIN', 'su papá', 360, 360);
  s += stamp(T, 68.6, 760, 1500, 'UN MONSTRUO', '#d8312a', -6, 64);
  return push(s, t, 7.7, 1000);
});
// 13 · Ada cae, escapas en tren, el misil borra la ciudad
shot(69.88, 75.82, (T, t) => {
  let s = bgRaccoon() + o('M -10 1620 L 1090 1620 L 1090 1640 L -10 1640 Z', '#5a5a60', 3) + [...Array(14)].map((_, i) => o(`M ${i * 80} 1640 L ${i * 80 + 40} 1640 L ${i * 80 + 46} 1660 L ${i * 80 - 6} 1660 Z`, '#4a3a2e', 2)).join('') + train(T < 72.7 ? 1100 - (T - 71.5) * 600 : 1100 - 1.2 * 600 - (T - 72.7) * 300, 1600);
  s += card(T, 69.9, 540, 600, -4, g('translate(0 40) scale(0.9) translate(-640 -380)', ada()), 'ADA', 'cae al vacío', 320, 360) + stamp(T, 70.4, 820, 560, 'CAE', '#d8312a', -8, 80);
  s += boom(540, 1100, T, 73.2, 2.6) + flash(T, 73.2, 0.5);
  const [dx, dy] = shake(T, 73.2, 14, 0.8);
  return cam(s, 1.02 + 0.04 * eio(cl(t / 5.9)), 540, 1000, dx, dy);
});
// 14 · tu primer día de trabajo… fue el último día de Raccoon City
shot(75.82, 79.86, (T, t) => {
  let s = rect(0, 0, 1080, 1920, '#1a1218') + f('M 0 1300 C 300 1200 780 1200 1080 1300 L 1080 1920 L 0 1920 Z', '#3a2a28') + fireBank(1300, 0, 1080, 160, 5) + circ(540, 1250, 240, '#f08030', 0, OUT, 'opacity=".25"');
  s += popIn(T, 75.9, 540, 600, title(0, 0, 80, 'TU PRIMER DÍA', '#fbf0dc', 12));
  s += popIn(T, 77.3, 540, 820, title(0, 0, 80, 'FUE EL ÚLTIMO DÍA DE', '#fbf0dc', 12) + title(0, 130, 120, 'RACCOON CITY', '#FE482B', 16));
  return push(s, t, 4, 900);
});
// 15 · agente especial; seis años después
shot(79.86, 84.48, (T, t) => {
  let s = bgHall() + rect(0, 0, 1080, 1920, '#203040', 0, 0, 'opacity=".35"') + ell(540, 1700, 160, 16, '#000', 0, OUT, 'opacity=".35"') + place(leonFigure({ head: { brow: 'det' } }), 540, 1700, 1060);
  s += stamp(T, 80.6, 540, 560, 'AGENTE ESPECIAL', '#2a5ab8', -6, 70) + popIn(T, 82.2, 540, 380, title(0, 0, 90, '6 AÑOS DESPUÉS', '#fbf0dc', 14));
  return push(s, t, 4.6, 1100);
});
// 16 · rescatar a Ashley en un pueblo de España
shot(84.48, 89.62, (T, t) => {
  let s = bgVillage() + rect(0, 0, 1080, 1920, '#000', 0, 0, 'opacity=".25"');
  s += card(T, 84.6, 540, 760, -3, face('ashley'), 'ASHLEY', 'la hija del presidente', 400, 400) + badge(T, 87.4, 'ESPAÑA') + stamp(T, 87.4, 540, 1180, 'SECUESTRADA', '#d8312a', 6, 70);
  return push(s, t, 5.1, 900);
});
// 17 · aldeanos con hachas y motosierras; el parásito
shot(89.62, 95.84, (T, t) => {
  let s = bgVillage();
  const vil = (c, cs, tt) => zombie(c, cs, tt).replace(/#9aa88a/g, '#e0b896').replace(/#7a8a6c/g, '#c09878').replace(/#b4c0a2/g, '#f0d0b0').replace(/#4e5a44/g, '#8a6048');
  s += place(vil('#6a5a3a', '#4a3e28', T), 860, 1560, 640, true) + place(vil('#5a4a4a', '#3e3232', T + 1), 220, 1580, 660);
  s += g('translate(700 1230) rotate(-30)', o('M -6 0 L 6 0 L 6 200 L -6 200 Z', '#7a5a3a', 3) + o('M -40 -10 L 20 -10 L 20 40 L -40 30 Z', '#b8bcc4', 3)); // hacha
  s += ell(540, 1720, 150, 14, '#000', 0, OUT, 'opacity=".35"') + place(leonFigure({ head: { brow: 'angry' } }), 540, 1720, 1000);
  s += chip2(T, 89.8, 540, 520, 'LOS ALDEANOS', 'con hachas y motosierras', 380) + stamp(T, 92.82, 540, 360, 'PARÁSITO', '#7a3ab8', -6, 76) + stamp(T, 94.6, 540, 1860, 'A TI TAMBIÉN', '#d8312a', 5, 60);
  return push(s, t, 6.2, 1100);
});
// 18 · Luis te ayuda y muere; Krauser te traiciona
shot(95.84, 101.50, (T, t) => {
  let s = bgVillage() + rect(0, 0, 1080, 1920, '#000', 0, 0, 'opacity=".4"');
  s += card(T, 95.9, 300, 760, -4, face('luis'), 'LUIS', 'un científico que te ayuda', 340, 340) + bigX(T, 97.8, 300, 760, 110);
  s += card(T, 98.7, 770, 1240, 4, face('krauser'), 'KRAUSER', 'tu antiguo compañero', 340, 340) + stamp(T, 100.3, 770, 1560, 'TE TRAICIONA', '#d8312a', -6, 64);
  return push(s, t, 5.7, 1000);
});
// 19 · una mujer de rojo… Ada. Otra vez.
shot(101.50, 106.04, (T, t) => {
  let s = bgVillage() + rect(0, 0, 1080, 1920, '#000', 0, 0, 'opacity=".2"');
  const a = pr(T, 102.8, 0.6);
  if (a > 0) s += `<g opacity="${a.toFixed(2)}">${ell(560, 1700, 120, 12, '#000', 0, OUT, 'opacity=".35"') + place(ada(), 560, 1700, 1000)}</g>`;
  s += chip(T, 104.2, 560, 520, 'ADA', 'la mujer del vestido rojo') + stamp(T, 105.3, 540, 360, 'OTRA VEZ', '#d8312a', -7, 80);
  return push(s, t, 4.5, 1100);
});
// 20 · te sacas el parásito; vences al líder; Ashley grita tu nombre
shot(106.04, 112.44, (T, t) => {
  let s = bgVillage() + ell(400, 1700, 150, 14, '#000', 0, OUT, 'opacity=".35"') + place(leonFigure({ head: { brow: 'det' } }), 400, 1700, 980);
  const l = pr(T, 106.6, 0.5); if (l > 0 && T < 108) s += ln(`M 1080 300 L ${1080 - 700 * l} ${300 + 600 * l}`, '#ff3030', 10) + ln(`M 1080 300 L ${1080 - 700 * l} ${300 + 600 * l}`, '#ffd0d0', 3);
  s += stamp(T, 106.6, 540, 300, 'ADIÓS PARÁSITO', '#7a3ab8', -6, 62);
  s += card(T, 108.3, 800, 760, 4, face('saddler'), 'SADDLER', 'el líder de la secta', 320, 320) + bigX(T, 108.9, 800, 760, 100);
  s += bubble(T, 109.7, 760, 1200, '¡LEON, AYÚDAME!', 120, 80, 44);
  return push(s, t, 6.4, 1100);
});
// 21 · escapan en moto acuática; la isla explota
shot(112.44, 116.30, (T, t) => {
  let s = water() + o('M 600 1110 C 680 960 900 940 1080 1000 L 1080 1110 Z', '#4a3a30', 4) + boom(860, 980, T, 113.8, 2.2) + boom(980, 1020, T, 114.4, 1.6) + flash(T, 113.8, 0.4);
  s += jetski(380 + (T - 112.44) * 30, 1500, T) + g(`translate(${380 + (T - 112.44) * 30} 1440)`, place(leonFigure({ head: { brow: 'det' } }), -20, 0, 380) + place(genHeadFig(), 70, 10, 330));
  const [dx, dy] = shake(T, 113.8, 10, 0.6);
  return cam(s, 1.0 + 0.04 * eio(cl(t / 3.9)), 540, 1100, dx, dy);
});
function genHeadFig() { return g('translate(640 0)', '') + linkFigure({ headFn: () => genHead(HF.ashley), torso: () => o('M 590 210 C 620 200 660 200 690 210 L 700 344 L 580 344 Z', '#e8a83a', SW) + o('M 576 340 L 704 340 L 712 440 L 568 440 Z', '#6a4a3a', SW), armFn: (A, op) => linkArm(A, Object.assign({}, op, { bare: false, sleeve: '#e8a83a', sleeveS: '#c08a28', glove: false })), noGlove: true, bodySX: 0.86 }); }
// 22 · el presidente Benford, tu amigo… se convierte en zombi; tienes que dispararle tú
shot(116.30, 125.92, (T, t) => {
  let s = rect(0, 0, 1080, 1920, '#2a2430') + f('M 0 1300 L 1080 1300 L 1080 1920 L 0 1920 Z', '#3a3440') + o('M 140 300 L 940 300 L 940 1200 L 140 1200 Z', '#4a3e48', 5) + f('M 160 320 L 920 320 L 920 1180 L 160 1180 Z', '#2e2834');
  const z = T >= 121.9;
  s += card(T, 116.4, 540, 760, -2, face(z ? 'benfordZ' : 'benford'), 'BENFORD', z ? 'ya no es tu amigo' : 'el presidente, tu amigo', 420, 420);
  s += chip2(T, 118.2, 540, 1200, 'LA VERDAD', 'de Raccoon City', 300) + stamp(T, 122.4, 540, 380, 'ZOMBI', '#4a8a3a', -8, 90);
  s += flash(T, 124.9, 0.3);
  const [dx, dy] = shake(T, 124.9, 12, 0.4);
  return cam(s, 1.0 + 0.05 * eio(cl(t / 9.6)), 540, 960, dx, dy);
});
// 23 · cierre: nada mal para un bebé sin placa
shot(125.92, DUR, (T, t) => {
  let s = bgVillage() + rect(0, 0, 1080, 1920, '#000', 0, 0, 'opacity=".25"') + ell(540, 1760, 150, 14, '#000', 0, OUT, 'opacity=".35"') + place(leonFigure({ head: { brow: 'det', mouth: 'smile' } }), 540, 1760, 900);
  s += popIn(T, 126.0, 540, 300, title(0, 0, 76, 'NADA MAL PARA', '#fbf0dc', 12) + title(0, 90, 76, 'UN BEBÉ SIN PLACA', '#FE482B', 12));
  s += checkOK(T, 540, 560, '', [{ t: 'SOBREVIVISTE A RACCOON CITY', at: 128.1 }, { t: 'SALVASTE A LA HIJA DEL PRESIDENTE', at: 129.9 }, { t: 'SIGUES DE PIE', at: 131.8 }], 900);
  s += blackOut(T, 133.0, 0.6);
  return push(s, t, 7.7, 1100);
});
