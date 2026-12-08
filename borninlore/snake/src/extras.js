// ===== Extras del video de Solid Snake: personajes que salen poco (Campbell, Ocelot, Raiden, Liquid Ocelot, Gray Fox de MG2, David niño)
// y objetos/fondos de las tomas (Metal Gear que camina, caja de cartón, códec, encendedor y aerosol, perros de trineo, barco, Big Shell…).
// Se carga después de snake.js y secundarios.js. Diseños propios (nunca logos ni imágenes del juego).

// ---------- cabezas ----------
function hairSwept(c, long = 0) { // pelo peinado hacia atrás; long > 0 lo deja caer hasta la nuca
  const H = 'M 598 108 C 588 66 606 38 640 36 C 674 38 694 66 682 108 C 678 92 668 80 654 76 C 642 74 628 76 616 82 C 606 88 600 98 598 108 Z';
  let s = o(H, c[0], SW) + clip(uid('hs'), H, f('M 660 30 C 700 56 700 96 690 112 L 720 112 L 720 30 Z', c[1], 'opacity=".7"') + ln('M 606 94 C 612 66 630 50 652 46 M 622 84 C 632 64 650 56 672 62 M 640 78 C 652 66 668 66 682 76', c[2], 2.2));
  if (long) s += o(`M 600 104 C 594 ${130 + long} 598 ${160 + long} 606 ${180 + long} L 616 ${170 + long} C 610 150 608 128 608 108 Z M 680 104 C 686 ${130 + long} 682 ${160 + long} 674 ${180 + long} L 664 ${170 + long} C 670 150 672 128 672 108 Z`, c[0], 2);
  return s;
}
const mustache = (c) => o('M 622 149 C 630 142 636 144 640 147 C 644 144 650 142 658 149 C 662 156 666 162 668 166 C 660 160 652 154 640 153 C 628 154 620 160 612 166 C 614 162 618 156 622 149 Z', c, 1.8);
const campbellHead = (op = {}) => headGen(Object.assign({ wrinkles: true, brow: 'soft', browC: '#9a968e', hair: () => o('M 600 104 C 594 70 610 44 640 42 C 670 44 686 70 680 104 C 674 88 664 80 640 78 C 616 80 606 88 600 104 Z', '#c8c4bc', SW) + ln('M 612 80 C 624 64 656 62 670 76', '#ecebe6', 2) }, op));
const ocelotHead = (op = {}) => headGen(Object.assign({ wrinkles: true, brow: 'angry', browC: '#b8b4ac', mouth: 'smirk', eye: '#6a7060', hair: () => hairSwept(['#cfcbc2', '#a29e96', '#f0eee8'], 14) }, op)) + mustache('#cfcbc2');
const lOcelotHead = (op = {}) => headGen(Object.assign({ wrinkles: true, brow: 'angry', browC: '#a8a49c', mouth: 'smirk', eye: '#7a5a3a', hair: () => hairSwept(['#bdb8ae', '#8e8a82', '#e2ded6'], 40) }, op)) + mustache('#a8a49c');
const raidenHead = (op = {}) => headGen(Object.assign({ face: FACE_F, brow: 'soft', browC: '#b8bcc4', eye: '#5a7a9a', mouth: 'flat', hair: () => hairSwept(['#e4e8ee', '#b4bac4', '#ffffff'], 24) + o('M 610 60 C 630 70 640 90 636 112 C 626 96 614 84 604 80 Z', '#e4e8ee', 2) }, op));
const foxHumanHead = (op = {}) => headGen(Object.assign({ brow: 'angry', browC: '#6a5030', beard: 'stubble', beardC: '#6a5030', hair: () => hairSwept(['#b89060', '#8a6a40', '#dcb888']) }, op));

// ---------- cuerpos ----------
// abrigo largo (mismo corte que el de Big Boss viejo) en otros colores
const coatTorso = (c) => () => bbOldTorso().split('#2e3034').join(c.shirt).split('#1a1c1e').join(c.shirtS).split('#3a3d44').join(c.pant).split('#22242a').join(c.coat).split('#16181c').join(c.coatS).split('#3a3e46').join(c.line);
const coatFig = (headFn, c, op = {}) => skinAs(linkFigure(Object.assign({ headFn, torso: coatTorso(c), noGlove: false, gloveC: ['#1e1c1a', '#121010'], headScale: 0.93,
  armFn: (A, o2) => linkArm(A, Object.assign({}, o2, { bare: false, sleeve: c.coat, sleeveS: c.coatS, glove: '#1e1c1a' })),
  legFn: (sd, d) => linkLeg(sd, d, { pant: c.pant, pantS: c.pantS }),
  L: { u: 10, f: 6, hand: 'fist' }, R: { u: -10, f: -6, hand: 'fist' }, legs: [5, -5] }, op)), SK_BB);
const OCE_C = { shirt: '#3a2e26', shirtS: '#241c16', pant: '#4a3a2c', pantS: '#2e241a', coat: '#b8925c', coatS: '#8a6a3e', line: '#d8b480' };
const LOC_C = { shirt: '#2a2a2c', shirtS: '#18181a', pant: '#2e2c2a', pantS: '#1c1a18', coat: '#5a4a36', coatS: '#3a3024', line: '#7a6a52' };
// revólver en la mano (de perfil, cañón hacia afuera)
function revolverLocal() {
  return o('M -6 -10 L 70 -10 L 70 0 L -6 4 Z', '#4a4e56', 2.4) + o('M 6 -14 L 34 -14 L 34 8 L 6 8 Z', '#3a3e46', 2.4) + ln('M 10 -3 L 30 -3', '#6a707a', 2) + o('M -8 0 L 6 2 L 0 34 L -14 30 Z', '#6a4a2e', 2.4);
}
const ocelot = (op = {}) => coatFig(ocelotHead, OCE_C, op);
const liquidOcelot = (op = {}) => coatFig(lOcelotHead, LOC_C, op);
const RAIDEN_SUIT = ['#3e434c', '#2a2e35', '#5c636e', '#1a1d22', '#3e434c', '#2a2e35'];
const raiden = (op = {}) => skinAs(snake(Object.assign({ gun: false, suit: RAIDEN_SUIT, headFn: (h) => raidenHead(h), backHair: () => '' }, op)), SK_CLARA);
const FOX_SUIT = ['#5a6248', '#40472f', '#7a8466', '#2a2f1e', '#4e5640', '#383e2c'];
const foxHuman = (op = {}) => snake(Object.assign({ gun: false, suit: FOX_SUIT, headFn: (h) => foxHumanHead(h), backHair: () => '' }, op));
// David de niño (kid de la skill, siempre con brazos y zapatos): playera verde olivo, pelo castaño
const kidPantsD = (cx, legs = [0, 0]) => {
  let r = '';
  for (const [sx, deg] of [[-32, legs[0] || 0], [32, legs[1] || 0]]) r += g(`rotate(${deg.toFixed(2)} ${cx + sx} 1420)`, o(`M ${cx + sx - 34} 1380 L ${cx + sx + 34} 1380 L ${cx + sx + 28} 1612 L ${cx + sx - 28} 1612 Z`, '#3a4a64', 4));
  return r + f(`M ${cx - 64} 1330 L ${cx + 64} 1330 L ${cx + 62} 1436 L ${cx - 62} 1436 Z`, '#3a4a64') + ln(`M ${cx - 64} 1330 L ${cx - 62} 1430 M ${cx + 64} 1330 L ${cx + 62} 1430`, OUT, 4) + o(`M ${cx - 66} 1324 L ${cx + 66} 1324 L ${cx + 66} 1344 L ${cx - 66} 1344 Z`, '#4a3a2a', 3);
};
const kidDavid = (cx, op = {}) => kid(kidArms(cx, Object.assign({ cx, tun: '#5e6a44', tunS: '#454f30', boot: '#2a2a30' }, op))) + kidPantsD(cx, op.legs) + kidShoes(cx, op.legs, '#2a2a30');

// ---------- objetos ----------
// Metal Gear: tanque bípedo propio (cabina con luz roja, cañón, lanzamisiles y piernas con rodilla hacia atrás). Suelo en y=0.
function metalGear(T = 0, step = 0, op = {}) {
  const M = '#7a828c', MS = '#545b64', MH = '#a4acb6', D = '#2e3238';
  let s = '';
  const leg = (sg, ph) => {
    const lift = Math.max(0, Math.sin(ph)) * 60, fwd = Math.cos(ph) * 50;
    const H = [sg * 130, -520], K = [sg * 210 + fwd * 0.3, -300 - lift * 0.5], F = [sg * 120 + fwd, -lift];
    let r = ln(`M ${H[0]} ${H[1]} L ${K[0]} ${K[1]}`, D, 96) + ln(`M ${H[0]} ${H[1]} L ${K[0]} ${K[1]}`, sg < 0 ? M : MS, 84);
    r += ln(`M ${K[0]} ${K[1]} L ${F[0]} ${F[1] - 40}`, D, 80) + ln(`M ${K[0]} ${K[1]} L ${F[0]} ${F[1] - 40}`, sg < 0 ? MH : M, 68);
    r += circ(K[0], K[1], 44, MS, 5, D) + circ(K[0], K[1], 18, D, 0) + ln(`M ${H[0] + sg * 20} ${H[1] + 40} L ${K[0] - sg * 10} ${K[1] - 30}`, '#3a3e44', 10);
    r += o(`M ${F[0] - 90} ${F[1]} L ${F[0] + 90} ${F[1]} L ${F[0] + 70} ${F[1] - 50} L ${F[0] - 60} ${F[1] - 56} Z`, MS, 5, D) + ln(`M ${F[0] - 80} ${F[1] - 14} L ${F[0] + 80} ${F[1] - 14}`, D, 4);
    return r;
  };
  s += leg(1, step + Math.PI) + leg(-1, step);
  const by = -Math.abs(Math.sin(step)) * 14;
  let b = '';
  b += o('M -200 -560 L 200 -560 L 230 -650 L 180 -760 L -180 -760 L -230 -650 Z', M, 6, D) + f('M 0 -760 L 180 -760 L 230 -650 L 200 -560 L 0 -560 Z', MS, 'opacity=".7"');
  b += ln('M -200 -640 L 200 -640 M -120 -760 L -140 -560 M 120 -760 L 140 -560', D, 4);
  b += o('M -110 -760 L 110 -760 L 90 -840 L -90 -840 Z', MH, 6, D) + o('M -70 -800 L 70 -800 L 60 -826 L -60 -826 Z', '#1a1e24', 3) + circ(0, -812, 11, '#ff3a30', 0) + circ(0, -812, 26, '#ff3a30', 0, OUT, `opacity="${(0.25 + 0.15 * Math.sin(T * 6)).toFixed(2)}"`);
  b += o('M 200 -700 L 420 -720 L 420 -690 L 200 -660 Z', MS, 5, D) + o('M 380 -730 L 440 -730 L 440 -680 L 380 -680 Z', D, 3); // cañón
  b += o('M -250 -720 L -190 -720 L -190 -600 L -250 -600 Z', MS, 5, D) + [0, 1, 2].map((i) => circ(-220, -700 + i * 36, 12, '#1a1e24', 2)).join(''); // misiles
  b += [...Array(6)].map((_, i) => circ(-170 + i * 68, -580, 7, '#3a3e44', 0)).join('');
  s += g(`translate(0 ${(by + 40).toFixed(1)}) translate(0 -560) scale(1.35) translate(0 560)`, b);
  return op.wreck ? s.replace(/#ff3a30/g, '#3a1a18') : s;
}
// caja de cartón (con cinta, solapas y un hoyito por donde se asoman los ojos)
function cardBox(w = 260, h = 200, peek = 0) {
  let s = o(`M ${-w / 2} ${-h} L ${w / 2} ${-h} L ${w / 2} 0 L ${-w / 2} 0 Z`, '#c8a06a', 5) + f(`M ${w * 0.15} ${-h} L ${w / 2} ${-h} L ${w / 2} 0 L ${w * 0.15} 0 Z`, '#a88250', 'opacity=".6"');
  s += o(`M ${-w / 2 - 6} ${-h - 2} L ${w / 2 + 6} ${-h - 2} L ${w / 2 + 6} ${-h + 22} L ${-w / 2 - 6} ${-h + 22} Z`, '#d8b07a', 4) + rect(-22, -h - 2, 44, h + 2, '#e8d2a8', 0, 0, 'opacity=".6"');
  s += ln(`M ${-w / 2 + 20} ${-h * 0.4} L ${-w / 2 + 70} ${-h * 0.4} M ${-w / 2 + 20} ${-h * 0.32} L ${-w / 2 + 56} ${-h * 0.32}`, '#7a5a30', 4) + o(`M ${w * 0.2} ${-h * 0.52} l 18 -14 l 18 14 l -12 0 l 0 16 l -12 0 l 0 -16 Z`, '#7a5a30', 0);
  s += o(`M -50 ${-h * 0.62} L 50 ${-h * 0.62} L 50 ${-h * 0.5} L -50 ${-h * 0.5} Z`, '#1a120c', 3);
  if (peek > 0) s += circ(-18, -h * 0.56, 6, '#f4eee4', 0) + circ(18, -h * 0.56, 6, '#f4eee4', 0) + circ(-16, -h * 0.56, 3, '#141a20', 0) + circ(20, -h * 0.56, 3, '#141a20', 0);
  return s;
}
// pantalla del códec: marco verde con rayas, la cara del que llama y su nombre
function codec(T, at, x, y, face, name, w = 420, h = 440) {
  return popIn(T, at, x, y, (() => {
    let s = o(`M ${-w / 2} ${-h / 2} L ${w / 2} ${-h / 2} L ${w / 2} ${h / 2} L ${-w / 2} ${h / 2} Z`, '#0a1a10', 8, '#1a2a1c');
    s += clip(uid('cd'), `M ${-w / 2 + 16} ${-h / 2 + 16} L ${w / 2 - 16} ${-h / 2 + 16} L ${w / 2 - 16} ${h / 2 - 70} L ${-w / 2 + 16} ${h / 2 - 70} Z`,
      rect(-w / 2, -h / 2, w, h, '#2a6a3a') + g(`translate(0 ${h * 0.02}) scale(${(w / 150).toFixed(2)}) translate(-640 -118)`, face) +
      `<g opacity=".35">${[...Array(40)].map((_, i) => rect(-w / 2, -h / 2 + i * 10 + ((T * 40) % 10), w, 4, '#0a2a14')).join('')}</g>` + rect(-w / 2, -h / 2, w, h, '#4af08a', 0, 0, 'opacity=".16"'));
    s += rect(-w / 2 + 16, h / 2 - 60, w - 32, 46, '#0e2a18', 2, 4, 'stroke="#4af08a"') + `<text x="0" y="${h / 2 - 26}" text-anchor="middle" font-family="Lilita,sans-serif" font-size="32" fill="#7af0a4">${name}</text>`;
    return s;
  })());
}
// encendedor y aerosol con la flama improvisada (dirección +x)
const lighterLocal = () => o('M -14 -36 L 14 -36 L 14 14 L -14 14 Z', '#b8bcc4', 3) + o('M -14 -36 L 4 -36 L 4 -50 L -14 -50 Z', '#7a7e86', 3) + ell(-4, -60, 7, 12, '#ffb040', 0);
const sprayLocal = () => o('M -20 -60 L 20 -60 L 20 50 L -20 50 Z', '#d84a3a', 3) + rect(-20, -20, 40, 30, '#f4eee4', 0) + o('M -10 -60 L 10 -60 L 8 -78 L -8 -78 Z', '#e4e4e4', 3) + o('M 4 -76 L 16 -76 L 16 -70 L 4 -70 Z', '#3a3e46', 2);
function flameCone(x, y, len, T, dir = 1) {
  let s = '';
  for (let i = 0; i < 3; i++) { const k = 1 - i * 0.28, j = Math.sin(T * 30 + i) * 10; s += o(`M ${x} ${y} C ${x + dir * len * 0.3 * k} ${y - 50 * k + j} ${x + dir * len * k} ${y - 70 * k} ${x + dir * len * k} ${y + j} C ${x + dir * len * k} ${y + 70 * k} ${x + dir * len * 0.3 * k} ${y + 50 * k - j} ${x} ${y} Z`, ['#e8402a', '#ff9a30', '#ffe07a'][i], 0); }
  return s;
}
// perro de trineo de lado (mira a +x); run 0…1 mueve las patas
function sledDog(T, run = 1, col = ['#5a5a62', '#f0ece4']) {
  const p = Math.sin(T * 14) * 22 * run;
  let s = '';
  for (const [x, a] of [[-50, p], [-30, -p], [44, -p], [62, p]]) s += g(`rotate(${a.toFixed(1)} ${x} -40)`, o(`M ${x - 7} -40 L ${x + 7} -40 L ${x + 6} 0 L ${x - 6} 0 Z`, x < 0 ? col[0] : col[1], 3));
  s += o('M -80 -50 C -100 -80 -90 -100 -70 -96 C -60 -80 -64 -66 -70 -58 Z', col[0], 3); // cola enroscada
  s += o('M -70 -80 C -40 -100 40 -100 70 -80 C 80 -60 70 -36 50 -34 L -54 -34 C -72 -40 -78 -60 -70 -80 Z', col[0], 3) + f('M -60 -50 C -20 -40 30 -40 60 -48 L 52 -34 L -54 -34 Z', col[1]);
  s += o('M 60 -86 C 70 -110 100 -116 118 -100 C 128 -92 132 -84 126 -78 C 114 -74 100 -74 88 -68 C 74 -66 62 -72 60 -86 Z', col[0], 3) + f('M 96 -96 C 110 -100 122 -92 126 -80 C 114 -76 100 -78 92 -84 Z', col[1]);
  s += o('M 72 -104 L 76 -128 L 88 -108 Z M 86 -108 L 94 -130 L 100 -108 Z', col[0], 2.4) + circ(104, -96, 3.4, '#141a20', 0) + circ(128, -82, 4, '#141a20', 0);
  return s;
}
// buque tanque en el mar (proa a la derecha)
function tanker(T) {
  const r = Math.sin(T * 1.6) * 2.5;
  let s = o('M -420 0 L 420 0 L 470 -110 L -440 -110 Z', '#3a2a2a', 6) + rect(-430, -110, 900, 26, '#8a2a24', 0) + ln('M -440 -84 L 466 -84', OUT, 4);
  s += o('M -400 -110 L -230 -110 L -230 -300 L -400 -300 Z', '#d8d4cc', 5) + [...Array(4)].map((_, i) => rect(-386 + i * 40, -280, 26, 20, '#3a4a5a', 2)).join('') + [...Array(3)].map((_, i) => rect(-386 + i * 52, -230, 36, 20, '#3a4a5a', 2)).join('');
  s += o('M -300 -300 L -260 -300 L -260 -380 L -300 -380 Z', '#2a2a2e', 4) + [...Array(5)].map((_, i) => o(`M ${-180 + i * 120} -110 L ${-110 + i * 120} -110 L ${-120 + i * 120} -140 L ${-170 + i * 120} -140 Z`, '#5a5048', 3)).join('');
  return g(`rotate(${r.toFixed(2)})`, s);
}
function waves(T, y, col = '#1e3a52', amp = 18, sp = 1) {
  let p = `M 0 1920 L 0 ${y}`; for (let x = 0; x <= 1080; x += 40) p += ` L ${x} ${(y + Math.sin(x * 0.02 + T * 2 * sp) * amp).toFixed(1)}`;
  return f(p + ' L 1080 1920 Z', col);
}
// Big Shell: plataforma en el mar con patas y tanques redondos
function bigShell() {
  let s = '';
  for (const x of [-300, -120, 120, 300]) s += o(`M ${x - 26} 0 L ${x + 26} 0 L ${x + 26} 320 L ${x - 26} 320 Z`, '#5a6068', 5);
  s += o('M -380 -20 L 380 -20 L 380 30 L -380 30 Z', '#6a7078', 5) + ln('M -300 300 L 300 30 M 300 300 L -300 30', '#4a5058', 10);
  for (const [x, w, h] of [[-250, 150, 180], [-40, 120, 260], [200, 170, 150]]) s += o(`M ${x - w / 2} -20 L ${x + w / 2} -20 L ${x + w / 2} ${-20 - h} L ${x - w / 2} ${-20 - h} Z`, '#8a9098', 5) + ell(x, -20 - h, w / 2, 18, '#9aa0a8', 4) + [...Array(3)].map((_, i) => rect(x - w / 2 + 14, -40 - h + 40 + i * 44, w - 28, 8, '#6a7078', 0)).join('');
  s += ln('M -40 -280 L -40 -360', '#6a7078', 8) + circ(-40, -362, 8, '#ff4040', 0);
  return s;
}
// arma nuclear (ícono de tarjeta)
const nukeIcon = () => o('M -40 -90 C -40 -130 40 -130 40 -90 L 40 60 L -40 60 Z', '#7a828c', 5) + o('M -40 60 L -70 110 L -40 100 Z M 40 60 L 70 110 L 40 100 Z', '#545b64', 4) + circ(0, -20, 26, '#f0c830', 3) + f('M 0 -20 L -14 -44 L 14 -44 Z M 0 -20 L -26 -8 L -12 4 Z M 0 -20 L 26 -8 L 12 4 Z', '#1a1a1a') + circ(0, -20, 6, '#f0c830', 2);
// jeringa (FOXDIE)
const syringe = () => o('M -110 -14 L 60 -14 L 60 14 L -110 14 Z', '#e8f4f8', 4) + rect(-100, -8, 120, 16, '#6ad06a', 0, 0, 'opacity=".8"') + o('M 60 -22 L 76 -22 L 76 22 L 60 22 Z', '#9aa2ac', 4) + o('M 76 -6 L 150 -6 L 150 6 L 76 6 Z', '#c4cad2', 3) + ln('M 150 0 L 190 0', '#c4cad2', 3) + o('M -140 -26 L -110 -26 L -110 26 L -140 26 Z', '#9aa2ac', 4) + ln('M -80 -14 L -80 0 M -50 -14 L -50 0 M -20 -14 L -20 0 M 10 -14 L 10 0', '#3a4a52', 2.4);
// máquina de Ocelot: marco de metal con correas y chispas (sin daño visible)
function tortureFrame(cx, feetY, T, on = 0) {
  let s = o(`M ${cx - 230} ${feetY} L ${cx - 200} ${feetY} L ${cx - 200} ${feetY - 1120} L ${cx - 230} ${feetY - 1120} Z M ${cx + 200} ${feetY} L ${cx + 230} ${feetY} L ${cx + 230} ${feetY - 1120} L ${cx + 200} ${feetY - 1120} Z`, '#4a5058', 5);
  s += o(`M ${cx - 250} ${feetY - 1160} L ${cx + 250} ${feetY - 1160} L ${cx + 250} ${feetY - 1110} L ${cx - 250} ${feetY - 1110} Z`, '#5a6068', 5) + o(`M ${cx - 70} ${feetY - 1240} L ${cx + 70} ${feetY - 1240} L ${cx + 70} ${feetY - 1160} L ${cx - 70} ${feetY - 1160} Z`, '#3a3e44', 4) + circ(cx, feetY - 1200, 14, on > 0 ? '#ff4030' : '#5a2020', 2);
  if (on > 0) for (let i = 0; i < 5; i++) { const x = cx + (hh2(i + Math.floor(T * 12), 3) - 0.5) * 400, y = feetY - 1100 + hh2(i + Math.floor(T * 12), 7) * 900; s += ln(`M ${x.toFixed(0)} ${y.toFixed(0)} l 20 30 l -16 10 l 24 34`, '#fff27a', 5, `opacity="${(0.9 * on).toFixed(2)}"`); }
  return s;
}
// casitas (familias adoptivas)
function house(x, y, w, col, roof) {
  return o(`M ${x - w / 2} ${y} L ${x + w / 2} ${y} L ${x + w / 2} ${y - w * 0.7} L ${x - w / 2} ${y - w * 0.7} Z`, col, 5) + o(`M ${x - w / 2 - 30} ${y - w * 0.7} L ${x} ${y - w * 1.15} L ${x + w / 2 + 30} ${y - w * 0.7} Z`, roof, 5) +
    o(`M ${x - w * 0.12} ${y} L ${x + w * 0.12} ${y} L ${x + w * 0.12} ${y - w * 0.36} L ${x - w * 0.12} ${y - w * 0.36} Z`, '#6a4a2e', 4) + rect(x - w * 0.4, y - w * 0.56, w * 0.18, w * 0.16, '#ffe9a0', 3) + rect(x + w * 0.22, y - w * 0.56, w * 0.18, w * 0.16, '#ffe9a0', 3);
}
// ---------- fondos ----------
function bgSuburb(T, k = 0) { // k cambia de casa (0,1,2)
  let s = sky3('#7ab0d8', '#a8cce4', '#e4eef4') + ell(((T * 14) % 1400 - 200).toFixed(0), 300, 200, 40, '#ffffff', 0, OUT, 'opacity=".7"');
  s += f('M 0 1400 L 1080 1400 L 1080 1920 L 0 1920 Z', '#7aa85a') + rect(0, 1560, 1080, 110, '#9a9a94') + ln('M 0 1615 L 1080 1615', '#e8e4d8', 6, 'stroke-dasharray="60 40"');
  const C = [['#e8d8b8', '#a84a3a'], ['#c8dce8', '#4a5a7a'], ['#f0e4c8', '#5a7a4a']];
  s += house(300, 1400, 360, C[k % 3][0], C[k % 3][1]) + house(860, 1400, 300, C[(k + 1) % 3][0], C[(k + 1) % 3][1]);
  return s;
}
function bgJungle(T) { // Outer Heaven en la selva africana: muro de concreto, reja y palmeras
  let s = sky3('#3a2a3a', '#a85a3a', '#f0a050') + circ(780, 640, 90, '#ffd890', 0, OUT, 'opacity=".8"');
  s += f('M 0 1000 C 200 940 400 980 600 940 C 800 900 950 950 1080 930 L 1080 1300 L 0 1300 Z', '#2a3a22');
  s += o('M 160 1300 L 160 900 L 920 900 L 920 1300 Z', '#6a6a62', 5) + [...Array(5)].map((_, i) => rect(200 + i * 150, 960, 70, 40, '#2a2a28', 2)).join('') + o('M 120 900 L 960 900 L 960 870 L 120 870 Z', '#8a8a80', 4);
  s += o('M 470 1300 L 610 1300 L 610 1100 L 470 1100 Z', '#3a3a36', 4) + ln('M 540 1100 L 540 1300', OUT, 3);
  for (const [x, sg] of [[60, 1], [1010, -1], [240, -1]]) { s += ln(`M ${x} 1500 C ${x + sg * 20} 1300 ${x + sg * 10} 1150 ${x + sg * 40} 1000`, '#4a3a22', 22); for (let i = 0; i < 5; i++) { const a = -150 + i * 60 + Math.sin(T + i) * 4; s += g(`translate(${x + sg * 40} 1000) rotate(${a})`, o('M 0 0 C 60 -30 140 -20 200 20 C 140 0 60 10 0 0 Z', '#2e5a2a', 3)); } }
  s += f('M 0 1300 L 1080 1300 L 1080 1920 L 0 1920 Z', '#5a4a30') + [...Array(10)].map((_, i) => ell((i * 131) % 1080, 1360 + (i * 71) % 500, 90, 14, '#4a3e28', 0)).join('');
  return s;
}
function bgZanzibar(T) { // fortaleza en el desierto con edificios de concreto
  let s = sky3('#2a2440', '#6a4a5a', '#c88a6a');
  s += f('M 0 1100 L 1080 1100 L 1080 1300 L 0 1300 Z', '#8a6a4a');
  for (const [x, w, h] of [[120, 200, 420], [360, 160, 560], [600, 220, 380], [880, 200, 500]]) s += o(`M ${x - w / 2} 1300 L ${x + w / 2} 1300 L ${x + w / 2} ${1300 - h} L ${x - w / 2} ${1300 - h} Z`, '#7a7268', 5) + [...Array(Math.floor(h / 90))].map((_, i) => rect(x - w / 2 + 24, 1300 - h + 30 + i * 90, w - 48, 24, '#3a342e', 0)).join('');
  s += f('M 0 1300 L 1080 1300 L 1080 1920 L 0 1920 Z', '#b8946a') + [...Array(8)].map((_, i) => ln(`M ${(i * 151) % 1080} ${1380 + i * 60} l 120 0`, '#a08058', 4)).join('');
  return s;
}
function bgAlaska(T) {
  let s = sky3('#6a8ab0', '#a8c0d8', '#e8eef4');
  s += f('M 0 1000 L 200 760 L 360 900 L 560 680 L 760 880 L 920 740 L 1080 900 L 1080 1200 L 0 1200 Z', '#8aa0b8') + f('M 200 760 L 250 820 L 150 820 Z M 560 680 L 620 760 L 500 760 Z M 920 740 L 970 800 L 870 800 Z', '#ffffff');
  for (let i = 0; i < 9; i++) { const x = i * 130 + 20; s += o(`M ${x} 1260 L ${x + 40} 1100 L ${x + 80} 1260 Z`, '#2a4a3a', 3) + f(`M ${x + 30} 1140 L ${x + 40} 1100 L ${x + 50} 1140 Z`, '#ffffff'); }
  s += o('M 680 1300 L 1000 1300 L 1000 1120 L 680 1120 Z', '#7a5a3a', 5) + o('M 650 1120 L 840 1000 L 1030 1120 Z', '#e8eef4', 5) + rect(760, 1180, 70, 60, '#ffe9a0', 3) + o('M 900 1300 L 960 1300 L 960 1200 L 900 1200 Z', '#4a3a28', 3) + ln('M 960 1020 L 960 980', '#5a5a5a', 14);
  s += f('M 0 1300 L 1080 1300 L 1080 1920 L 0 1920 Z', '#eef4f8') + [...Array(6)].map((_, i) => ell((i * 210 + 60) % 1080, 1400 + i * 80, 130, 14, '#d0dce6', 0)).join('');
  return s;
}
function bgStorm(T) { // mar de noche con lluvia para el buque tanque
  let s = sky3('#0a1220', '#1a2638', '#2a3a50');
  if ((T * 0.7) % 3 < 0.08) s += rect(0, 0, 1080, 1920, '#ffffff', 0, 0, 'opacity=".25"');
  return s;
}
const rain = (T, n = 60) => [...Array(n)].map((_, i) => { const x = (hh2(i, 2) * 1200 + T * 200) % 1200 - 60, y = (hh2(i, 3) * 1920 + T * 1400 * (0.8 + hh2(i, 4) * 0.4)) % 1920; return ln(`M ${x.toFixed(0)} ${y.toFixed(0)} l -14 50`, '#9ab0cc', 2.4, 'opacity=".5"'); }).join('');
