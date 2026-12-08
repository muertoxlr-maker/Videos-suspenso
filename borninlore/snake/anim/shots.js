// «¿Y si nacieras como Solid Snake?» — 31 tomas CON movimiento. Los tiempos salen de la voz con A('frase', n) (ver ../../comun/comun.js).
// Cada toma: shot(S0('frase con que empieza'), S0('frase de la siguiente'), (T, t) => svg).
const DUR = 134.9; // voz apretada (134.1 s) + 0.8 s
cargarPalabras('/snake/audio/words_final.json');

// ---------- ayudantes de este video ----------
const SH = (cx, feetY, w = 160) => ell(cx, feetY, w, 16, '#000', 0, OUT, 'opacity=".3"');
const AIM = { u: 72, f: 80, hand: 'fist' };                     // brazo con la pistola apuntando de lado
const IDLE_R = { u: -12, f: -6, hand: 'fist' }, IDLE_L = { u: 12, f: 6, hand: 'fist' };
const sn = (T, op = {}) => snake(Object.assign({}, op, { head: Object.assign({ T, wind: 0.6 }, op.head || {}) }));
const snWalk = (T, legs, op = {}) => sn(T, Object.assign({ gun: false, holster: true, legs, L: { u: 12 - legs[0] * 0.8, f: 6 - legs[0], hand: 'fist' }, R: { u: -12 - legs[0] * 0.8, f: -6 - legs[0], hand: 'fist' } }, op));
const flipX = (p, cx) => [2 * cx - p[0], p[1]];
const headCard = (fn, op = {}, k = 1.5) => g(`translate(0 30) scale(${k}) translate(-640 -112)`, fn(op));
const greyIf = (k, inner) => `<g style="filter:grayscale(${cl(k).toFixed(2)})">${inner}</g>`;
const tint = (col, k) => rect(0, 0, 1080, 1920, col, 0, 0, `opacity="${k.toFixed(2)}"`);
const walkX = (T, t0, t1, x0, x1, sp = 9, amp = 16) => ({ x: kf(T, [[t0, x0], [t1, x1]]), w: walk(T, T > t0 && T < t1, sp, amp) });

// 1 · gancho: Snake en Shadow Moses levanta la pistola; placa con su nombre y título de esténcil
shot(0, S0('Serías'), (T, t) => {
  const up = eio(pr(T, 0.1, 0.8)), L = { u: lerp(20, 72, up), f: lerp(30, 80, up), hand: 'fist' };
  let s = bgMoses(T) + snow(T, 30) + SH(650, 1690, 170) + place(breathe(sn(T, { head: { wind: 0.9, gx: -2 * up }, L, mid: (AL) => snakeGun(AL, 0) }), T), 650, 1690, 1060);
  s += dogTag(T, A('Solid') - 0.15, 540, 330, 'SOLID SNAKE', 'NOMBRE CLAVE · FOXHOUND') + stencilTitle(T, A('Metal') - 0.1, 540, 560, 'METAL GEAR', 104);
  return push(s, t, 3.6, 1050);
});
// 2 · bebé en el laboratorio secreto; LO QUE TIENES se tacha (bandana, pistola, caja de cartón)
shot(S0('Serías'), S0('No tienes'), (T, t) => {
  const bob = Math.sin(T * 3) * 4;
  let s = bgLab(T) + incubator(540, 1300, 1.5, g(`translate(0 ${(bob / 1.5).toFixed(1)})`, labBaby(560, 1302, 0.9, { open: true, tag: 'N.º 1' })));
  s += badge(T, A('laboratorio') - 0.2, 'LABORATORIO SECRETO') + chip2(T, A('bebé') - 0.1, 540, 1780, 'TÚ', 'a los 0 años', 220);
  s += checklist(T, 540, 300, 'LO QUE TIENES', [{ t: 'BANDANA', at: A('Sin') - 0.6, strike: A('bandana') + 0.1 }, { t: 'PISTOLA', at: A('Sin') - 0.5, strike: A('pistola') + 0.1 }, { t: 'CAJA DE CARTÓN', at: A('Sin') - 0.4, strike: A('cartón') + 0.1 }]);
  return push(s, t, 6, 1200, 1.0, 1.05);
});
// 3 · sin mamá ni papá: eres un clon de Big Boss (su foto en el monitor y una cadena de ADN hacia ti)
shot(S0('No tienes'), S0('Y en la'), (T, t) => {
  const tc = A('clon') - 0.2;
  let s = bgLab(T) + incubator(300, 1420, 1.0, labBaby(320, 1422, 0.9, { open: true, tag: 'N.º 1' }));
  s += stamp(T, A('mamá') - 0.1, 300, 900, 'SIN PAPÁS', '#d8312a', -6, 70);
  s += card(T, tc, 760, 820, 4, headCard(bigBossHead, { patch: false, old: false }), 'BIG BOSS', 'el mejor soldado del siglo', 340, 360);
  const dna = pr(T, tc + 0.4, 0.8);
  if (dna > 0) { let p = ''; for (let i = 0; i <= 20 * dna; i++) { const k = i / 20, x = lerp(680, 380, k), y = lerp(1060, 1270, k), w = Math.sin(k * 12 + T * 3) * 26; p += ln(`M ${(x - w).toFixed(0)} ${(y - 10).toFixed(0)} L ${(x + w).toFixed(0)} ${(y + 10).toFixed(0)}`, i % 2 ? '#e8604a' : '#4a9ae8', 5); } s += p; }
  s += stamp(T, A('clon') + 0.2, 540, 380, 'CLON', '#2a64a8', -6, 110);
  return push(s, t, 6, 1050);
});
// 4 · la incubadora de al lado: otro bebé idéntico, tu gemelo. «Recuérdalo»
shot(S0('Y en la'), S0('Te llaman'), (T, t) => {
  const t0 = SHOTS[3].a, pan = eio(pr(T, A('otro') - 0.6, 1.2));
  let s = bgLab(T) + incubator(290, 1280, 1.18, labBaby(310, 1282, 0.9, { open: true, tag: 'N.º 1' })) + incubator(810, 1280, 1.18, labBaby(830, 1282, 0.9, { tag: 'N.º 2', open: T > A('idéntico'), blanket: '#f0e8e0', blanketS: '#c8b8ac' }));
  s += chip2(T, t0 + 0.2, 290, 1760, 'TÚ', 'a los 0 años', 220) + chip2(T, A('idéntico') - 0.1, 810, 1760, '¿?', 'idéntico a ti', 300);
  s += popIn(T, A('gemelo') - 0.2, 540, 820, title(0, 0, 76, 'TU HERMANO GEMELO', '#fbf0dc', 12)) + stamp(T, A('Recuérdalo'), 540, 420, 'RECUÉRDALO', '#d8312a', -7, 84);
  return cam(s, 1.0 + 0.06 * eio(cl(t / 5)), lerp(420, 660, pan), 1150);
});
// 5 · te llaman David; creces con familias adoptivas (la casa de atrás cambia)
shot(S0('Te llaman'), S0('y entras'), (T, t) => {
  const tf = A('familias') - 0.3, k = T < tf ? 0 : 1 + Math.min(1, Math.floor((T - tf) / 0.9));
  const { x, w } = walkX(T, SHOTS[4].a, SHOTS[4].a + 2.4, -120, 540, 10, 16);
  let s = bgSuburb(T, k) + flash(T, tf, 0.25) + flash(T, tf + 0.9, 0.25) + g(`translate(0 ${(w.bob + 60).toFixed(1)})`, kidDavid(x, { legs: w.legs }));
  s += chip2(T, A('David') - 0.1, 540, 500, 'DAVID', 'tu nombre de verdad', 320) + stamp(T, tf + 0.2, 540, 700, 'FAMILIAS ADOPTIVAS', '#2a64a8', -5, 56);
  return push(s, t, 4.8, 1150);
});
// 6 · entras a FOXHOUND, la unidad de élite de Big Boss (él te espera en la base)
shot(S0('y entras'), S0('Él mismo'), (T, t) => {
  const t0 = SHOTS[5].a, { x, w } = walkX(T, t0, t0 + 1.8, 1240, 720);
  let s = bgBase(T) + SH(300, 1700) + place(breathe(bigBoss({ L: IDLE_L, R: IDLE_R }), T), 300, 1700, 960);
  s += SH(x, 1700) + place(snWalk(T, w.legs), x, 1700 + w.bob, 960);
  s += chip2(T, A('FOXHOUND') - 0.1, 720, 560, 'FOXHOUND', 'unidad de élite', 300) + chip2(T, A('Boss', 2) - 0.2, 300, 680, 'BIG BOSS', 'el jefe', 240);
  return push(s, t, 4.4, 1100);
});
// 7 · Big Boss te entrena: señala el blanco y tú disparas; recibes tu nombre clave
shot(S0('Él mismo'), S0('En tu primera'), (T, t) => {
  const ts = A('Solid', 2) - 0.2;
  let s = bgBase(T) + o('M 1028 1100 L 1052 1100 L 1052 1640 L 1028 1640 Z', '#4a3a28', 4) + circ(1040, 1060, 50, '#f4eee4', 5) + circ(1040, 1060, 34, '#d8312a', 0) + circ(1040, 1060, 19, '#f4eee4', 0) + circ(1040, 1060, 7, '#d8312a', 0);
  const pt = eio(pr(T, SHOTS[6].a + 0.2, 0.5));
  s += SH(60, 1700) + place(breathe(bigBoss({ R: IDLE_R, L: { u: lerp(12, 22, pt), f: lerp(6, 165, pt), hand: 'open' } }), T), 60, 1700, 860);
  // Snake apunta a la derecha (figura volteada); retroceso en cada disparo
  const shots = [0.9, 1.7, 2.5].map((d) => SHOTS[6].a + d), rec = Math.max(...shots.map((a) => (T >= a ? 1 - pr(T, a, 0.18) : 0)));
  const L = { u: 72 + rec * 6, f: 80 + rec * 10, hand: 'fist' };
  s += SH(440, 1700) + place(sn(T, { L, mid: (AL) => snakeGun(AL, 0) }), 440, 1700, 860, true);
  for (const a of shots) { const k = pr(T, a, 0.12); if (k > 0 && k < 1) { const hp0 = flipX(handPt(-1, 72, 80, 440, 1700, 860, 140), 440), hp = [hp0[0], hp0[1] - 82]; s += circ(hp[0].toFixed(0), hp[1].toFixed(0), 30 * (1 - k), '#ffe07a', 0) + circ(hp[0].toFixed(0), hp[1].toFixed(0), 14, '#fff', 0, OUT, `opacity="${(1 - k).toFixed(2)}"`); } if (T > a + 0.1) s += circ(1040 + (a * 37 % 20) - 10, 1060 + (a * 53 % 30) - 15, 7, '#1a1a1a', 0); }
  s += dogTag(T, ts, 540, 380, 'SOLID SNAKE', 'TU NOMBRE CLAVE') + flash(T, ts + 0.1, 0.25);
  return push(s, t, 5.6, 1150);
});
// 8 · primera misión: entras solo a Outer Heaven, en África, a rescatar a Gray Fox
shot(S0('En tu primera'), S0('Descubres'), (T, t) => {
  const t0 = SHOTS[7].a, { x, w } = walkX(T, t0, A('rescatar') - 0.2, -150, 420, 8, 12);
  let s = bgJungle(T) + SH(x, 1720) + place(sn(T, { legs: w.legs, L: { u: 24 + w.legs[0] * 0.4, f: 40, hand: 'fist' } }), x, 1720 + w.bob, 900);
  s += badge(T, A('Outer') - 0.2, 'OUTER HEAVEN · ÁFRICA') + stamp(T, A('solo') - 0.1, 420, 820, 'SOLO', '#d8312a', -6, 80);
  s += card(T, A('rescatar') - 0.1, 820, 820, 5, headCard(foxHumanHead), 'GRAY FOX', 'lo vas a rescatar', 300, 320);
  return push(s, t, 5.6, 1150);
});
// 9 · descubres Metal Gear: un tanque gigante que camina (la tierra tiembla a cada paso)
shot(S0('Descubres'), S0('Y el líder'), (T, t) => {
  const t0 = SHOTS[8].a, mx = kf(T, [[t0, 1500], [t0 + 2.6, 760]]), walking = T < t0 + 2.6, st = walking ? (T - t0) * 3.2 : 0;
  let s = bgJungle(T) + tint('#000', 0.3) + g(`translate(${mx.toFixed(0)} 1700) scale(1.05)`, metalGear(T, st));
  const look = eio(pr(T, t0 + 0.4, 0.6));
  s += SH(220, 1720, 120) + place(sn(T, { head: { gy: -3 * look, gx: 3 * look }, L: { u: 24, f: 40, hand: 'fist' } }), 220, 1720, 620);
  s += chip2(T, A('Metal', 2) - 0.1, 540, 420, 'METAL GEAR', 'un tanque gigante que camina', 440);
  const stepPh = (st / Math.PI) % 1, [dx, dy] = walking ? [0, Math.max(0, 1 - stepPh * 6) * 10 * Math.sin(T * 60)] : [0, 0];
  return cam(s, 1.0 + 0.05 * eio(cl(t / 3.6)), 540, 1150, dx, dy);
});
// 10 · el líder de la fortaleza es Big Boss, tu propio comandante. Lo derrotas.
shot(S0('Y el líder'), S0('Cuatro'), (T, t) => {
  const td = A('derrotas') - 0.1, fall = eio(pr(T, td + 0.2, 0.7));
  let s = bgJungle(T) + tint('#3a0a0a', 0.35);
  s += SH(880, 1700) + rotAt(880, 1700, 70 * fall, place(breathe(bigBoss({ L: IDLE_L, R: { u: lerp(-30, -60, fall), f: lerp(-60, -40, fall), hand: 'open' } }), T), 880, 1700, 960));
  s += SH(200, 1700) + place(sn(T, { L: AIM, mid: (AL) => snakeGun(AL, 0), head: { brow: 'angry' } }), 200, 1700, 960, true);
  s += chip2(T, A('Boss', 3) - 0.2, 820, 600, 'BIG BOSS', 'el líder de la fortaleza', 380) + stamp(T, A('comandante') - 0.1, 540, 400, 'TU COMANDANTE', '#d8312a', -6, 70);
  s += flash(T, td + 0.2, 0.3) + stamp(T, td + 0.3, 540, 1820, 'LO DERROTAS', '#2a8a4a', -5, 80);
  const [dx, dy] = shake(T, td + 0.6, 12);
  return cam(s, 1.0 + 0.05 * eio(cl(t / 4.4)), 540, 1100, dx, dy);
});
// 11 · cuatro años después, en Zanzíbar Land, Big Boss regresa
shot(S0('Cuatro'), S0('Peleas'), (T, t) => {
  const tr = SHOTS[10].a + 0.6, { x, w } = walkX(T, tr, tr + 2.2, 1250, 760);
  let s = bgZanzibar(T) + badge(T, A('Cuatro') - 0.1, '4 AÑOS DESPUÉS') + chip2(T, A('Zanzíbar') - 0.1, 540, 480, 'ZANZÍBAR LAND', 'otra fortaleza', 340);
  s += SH(x, 1700) + place(bigBoss({ legs: w.legs, L: { u: 10 - w.legs[0] * 0.6, f: 6, hand: 'fist' }, R: { u: -10 - w.legs[0] * 0.6, f: -6, hand: 'fist' } }), x, 1700 + w.bob, 960);
  s += stamp(T, A('regresa') + 0.2, 540, 800, 'REGRESA', '#d8312a', -6, 90);
  return push(s, t, 4, 1100);
});
// 12 · peleas a puño limpio contra Gray Fox, tu amigo, ahora del lado de Big Boss
shot(S0('Peleas'), S0('A Big Boss'), (T, t) => {
  const t0 = SHOTS[11].a, ph = (T - t0) * 2.2, hitS = Math.max(0, Math.sin(ph * Math.PI)), hitF = Math.max(0, Math.sin(ph * Math.PI + Math.PI));
  let s = bgZanzibar(T) + tint('#000', 0.2);
  const R = { u: lerp(-30, -88, hitS), f: lerp(-150, -92, hitS), hand: 'fist' }, L = { u: 20, f: 160, hand: 'fist' };
  const FL = { u: lerp(30, 88, hitF), f: lerp(150, 92, hitF), hand: 'fist' }, FR = { u: -20, f: -160, hand: 'fist' };
  s += SH(210, 1700) + rotAt(210, 1700, 3 + 4 * hitS - 5 * hitF, place(sn(T, { gun: false, holster: true, legs: [14, -10], L, R, head: { brow: 'angry', gx: 3 } }), 210, 1700, 960));
  s += SH(870, 1700) + rotAt(870, 1700, -3 - 4 * hitF + 5 * hitS, place(foxHuman({ legs: [12, -14], L: FL, R: FR, head: { brow: 'angry', gx: -3 } }), 870, 1700, 960));
  s += stamp(T, A('puño') - 0.1, 540, 400, 'A PUÑO LIMPIO', '#d8312a', -6, 70) + chip2(T, A('amigo') - 0.2, 720, 600, 'GRAY FOX', 'tu amigo, ahora de su lado', 380);
  const [dx, dy] = shake(T, t0 + (Math.floor(ph) + 0.5) / 2.2, 6, 0.15);
  return cam(s, 1.04, 540, 1150, dx, dy);
});
// 13 · a Big Boss lo vences con un encendedor y un aerosol (lanzallamas improvisado)
shot(S0('A Big Boss'), S0('Te retiras'), (T, t) => {
  const tl = A('encendedor') - 0.3, ta = A('aerosol') - 0.2, fire = pr(T, ta + 0.2, 0.3), fall = eio(pr(T, ta + 0.9, 0.7));
  let s = bgZanzibar(T) + tint('#1a0a00', 0.3);
  s += SH(880, 1700) + rotAt(880, 1700, 60 * fall, place(bigBoss({ L: { u: lerp(10, 60, fire), f: lerp(6, 120, fire), hand: 'open' }, R: { u: lerp(-10, -60, fire), f: lerp(-6, -120, fire), hand: 'open' } }), 880, 1700, 960));
  const R = { u: -84, f: -90, hand: 'fist' }, hp = handPt(1, R.u, R.f, 200, 1700, 960, 20);
  const up = eio(pr(T, tl, 0.4)), L = up > 0 ? reach(-1, [lerp(110, hp[0] + 10, up), lerp(1260, hp[1] + 40, up)], 200, 1700, 960, 1, 'fist') : IDLE_L;
  s += SH(260, 1700) + place(sn(T, { gun: false, holster: true, L, R: eio(pr(T, ta - 0.3, 0.4)) > 0 ? R : IDLE_R, head: { brow: 'angry' } }), 200, 1700, 960);
  if (T > ta - 0.3) s += g(`translate(${hp[0].toFixed(0)} ${(hp[1] - 4).toFixed(0)}) rotate(90)`, sprayLocal());
  if (up > 0.9) { s += g(`translate(${(hp[0] + 16).toFixed(0)} ${(hp[1] + 60).toFixed(0)})`, lighterLocal()); }
  if (fire > 0 && fall < 1) s += flameCone(hp[0] + 90, hp[1] - 4, 360 * fire, T);
  s += card(T, tl, 230, 470, -5, g('scale(2)', lighterLocal()), 'ENCENDEDOR', '', 240, 260) + card(T, ta, 850, 470, 5, g('scale(1.6)', sprayLocal()), 'AEROSOL', '', 240, 260);
  s += flash(T, ta + 0.9, 0.3, '#ffe0a0') + stamp(T, ta + 1.1, 540, 1820, 'LO VENCES', '#2a8a4a', -5, 80);
  return cam(s, 1.02, 540, 1100, ...shake(T, ta + 0.9, 10));
});
// 14 · te retiras a Alaska con perros de trineo
shot(S0('Te retiras'), S0('Pero el'), (T, t) => {
  let s = bgAlaska(T) + snow(T, 30);
  s += SH(400, 1720) + place(breathe(sn(T, { gun: false, L: IDLE_L, R: IDLE_R, head: { mouth: 'smile', wind: 0.3 } }), T), 400, 1720, 900);
  for (let i = 0; i < 3; i++) { const x = ((T * 260 + i * 300) % 1500) - 200; s += g(`translate(${x.toFixed(0)} ${1800 + i * 30}) scale(1.3)`, sledDog(T + i, 1, i === 1 ? ['#7a5a3a', '#f0ece4'] : ['#5a5a62', '#f0ece4'])); }
  s += badge(T, A('Alaska') - 0.2, 'ALASKA') + stamp(T, A('retiras') - 0.1, 540, 420, 'RETIRADO', '#2a64a8', -6, 84);
  return push(s, t, 3, 1100);
});
// 15 · el coronel Campbell te llama por el códec y te saca del retiro
shot(S0('Pero el'), S0('terroristas'), (T, t) => {
  const ring = eio(pr(T, SHOTS[14].a + 0.2, 0.4));
  let s = bgAlaska(T) + tint('#0a1a2a', 0.35) + snow(T, 30);
  const ear = f2s([684, 126], 400, 1720, 1000); // puño enguantado pegado al oído, con el codo hacia afuera (como en el códec)
  const R = ring > 0 ? reach(1, [lerp(560, ear[0] + 64, ring), lerp(1240, ear[1] + 45, ring)], 400, 1720, 1000, 1, 'fist') : IDLE_R;
  s += SH(400, 1720) + place(sn(T, { gun: false, R: ring > 0 ? R : IDLE_R, L: IDLE_L, head: { gx: 3 } }), 400, 1720, 1000);
  s += codec(T, A('coronel') - 0.3, 840, 520, campbellHead({ mouth: (T * 8 % 2) < 1 ? 'open' : 'flat' }), 'CORONEL CAMPBELL', 380, 420);
  s += stamp(T, A('retiro') - 0.2, 540, 1840, 'DE VUELTA', '#d8312a', -5, 74);
  return push(s, t, 2.8, 1100);
});
// 16 · terroristas tomaron Shadow Moses, una isla con armas nucleares (llegas escondido en tu caja de cartón)
shot(S0('terroristas'), S0('Ahí conoces'), (T, t) => {
  const t0 = SHOTS[15].a, moving = Math.floor((T - t0) * 2) % 2 === 0, bx = kf(T, [[t0, -150], [t0 + 3.4, 560]]);
  let s = bgMoses(T) + snow(T, 40) + SH(bx, 1700, 150) + g(`translate(${bx.toFixed(0)} ${(1700 - (moving ? Math.abs(Math.sin(T * 12)) * 6 : 0)).toFixed(0)})`, cardBox(280, 210, T > t0 + 3.4 ? 1 : 0));
  s += stamp(T, A('terroristas') - 0.1, 540, 420, 'TERRORISTAS', '#d8312a', -6, 80) + badge(T, A('Shadow') - 0.2, 'SHADOW MOSES · ALASKA');
  s += card(T, A('nucleares') - 0.4, 800, 860, 5, g('scale(1.3)', nukeIcon()), 'ARMAS NUCLEARES', '', 300, 320);
  return push(s, t, 4.4, 1100);
});
// 17 · conoces a Meryl, sobrina del coronel
shot(S0('Ahí conoces'), S0('y a Otacon'), (T, t) => {
  const t0 = SHOTS[16].a, { x, w } = walkX(T, t0, t0 + 1.6, 1250, 760);
  let s = bgMoses(T) + snow(T, 30) + SH(300, 1700) + place(breathe(sn(T, { head: { gx: 3 } }), T), 300, 1700, 960);
  s += SH(x, 1700) + place(meryl({ legs: w.legs }), x, 1700 + w.bob, 900) + chip2(T, A('Meryl') - 0.1, 760, 640, 'MERYL', 'sobrina del coronel', 320);
  return push(s, t, 2.8, 1100);
});
// 18 · y a Otacon, creador de Metal Gear REX, que se vuelve tu mejor amigo
shot(S0('y a Otacon'), S0('Revolver'), (T, t) => {
  const tm = A('mejor') - 0.3, near = eio(pr(T, tm, 0.6)), sh = Math.sin(T * 30) * 3 * (1 - near);
  let s = bgLab(T) + tint('#0a1420', 0.45) + g('translate(860 1200) scale(0.55)', metalGear(T, 0)) + SH(300, 1700) + place(breathe(sn(T), T), 300, 1700, 960);
  s += SH(lerp(720, 620, near), 1700) + place(otacon({ R: { u: -12, f: -6, hand: 'fist' }, L: { u: lerp(40, 12, near), f: lerp(120, 6, near), hand: 'open' } }), lerp(720, 620, near) + sh, 1700, 900);
  s += chip2(T, A('Otacon') - 0.2, 700, 560, 'OTACON', 'creador de Metal Gear REX', 400) + stamp(T, tm + 0.3, 540, 380, 'TU MEJOR AMIGO', '#2a8a4a', -6, 70);
  return push(s, t, 4.6, 1100);
});
// 19 · Revolver Ocelot te tortura (la máquina se enciende; sin mostrar daño)
shot(S0('Revolver'), S0('Y Gray Fox'), (T, t) => {
  const on = pr(T, A('tortura') - 0.1, 0.3);
  let s = rect(0, 0, 1080, 1920, '#1a1a22') + f('M 0 1500 L 1080 1500 L 1080 1920 L 0 1920 Z', '#2a2a30') + tint('#ff2020', 0.12 * on);
  s += tortureFrame(330, 1700, T, on) + place(sn(T, { gun: false, L: { u: 150, f: 170, hand: 'fist' }, R: { u: -150, f: -170, hand: 'fist' }, head: { brow: 'angry', mouth: on > 0 ? 'open' : 'flat' } }), 330 + (on ? Math.sin(T * 50) * 3 : 0), 1700, 900);
  const R = { u: -22, f: -160, hand: 'fist' }, hp = handPt(1, R.u, R.f, 760, 1700, 940, 10);
  s += SH(760, 1700) + place(breathe(ocelot({ R }), T), 760, 1700, 940) + g(`translate(${hp[0].toFixed(0)} ${hp[1].toFixed(0)}) rotate(${(T * 900 % 360).toFixed(0)})`, revolverLocal());
  s += chip2(T, A('Revolver') - 0.1, 800, 600, 'REVOLVER OCELOT', 'el pistolero', 360) + stamp(T, A('tortura'), 540, 380, 'TORTURA', '#d8312a', -6, 90);
  return push(s, t, 1.8, 1100);
});
// 20 · Gray Fox regresa como ninja cibernético… y da su vida por ti
shot(S0('Y Gray Fox'), S0('Su líder'), (T, t) => {
  const t0 = SHOTS[19].a, land = eio(pr(T, t0 + 0.1, 0.6)), tv = A('vida') - 0.3, gone = pr(T, tv + 0.5, 0.8);
  let s = bgMoses(T) + tint('#000', 0.3) + snow(T, 30) + g('translate(1000 1640) scale(0.85)', metalGear(T, 0));
  s += SH(220, 1700, 120) + place(sn(T, { head: { gx: 3, brow: 'soft' } }), 220, 1700, 860);
  const fy = 1700 - (1 - land) * 700, R = { u: lerp(-40, -110, pr(T, tv, 0.4)), f: lerp(-60, -150, pr(T, tv, 0.4)), hand: 'none' };
  s += `<g opacity="${(1 - gone).toFixed(2)}">` + SH(560, 1700, 130) + place(grayFox({ T, R, legs: [10, -10] }), 560, fy, 900) + '</g>';
  s += chip2(T, A('ninja') - 0.2, 560, 560, 'GRAY FOX', 'ahora ninja cibernético', 380);
  s += greyIf(pr(T, tv + 0.3, 0.6), card(T, tv - 0.2, 560, 380, -4, headCard(foxHead, { T }, 1.3), 'GRAY FOX', 'da su vida por ti', 280, 300));
  s += flash(T, tv + 0.4, 0.4);
  return push(s, t, 5, 1100);
});
// 21 · su líder es Liquid Snake: tu gemelo, el de la incubadora
shot(S0('Su líder'), S0('derrotas sobre'), (T, t) => {
  const t0 = SHOTS[20].a, { x, w } = walkX(T, t0, t0 + 1.4, 1250, 700);
  let s = bgMoses(T) + snow(T, 40) + tint('#2a0a0a', 0.2) + SH(x, 1700) + place(breathe(liquid({ legs: w.legs, head: { mouth: 'smirk' } }), T), x, 1700 + w.bob, 980);
  s += chip2(T, A('Liquid') - 0.2, 700, 560, 'LIQUID SNAKE', 'su líder', 320);
  s += card(T, A('incubadora', 2) - 0.4, 260, 900, -5, g('translate(-10 40) scale(0.5) translate(-810 -1280)', incubator(810, 1280, 1.18, labBaby(830, 1282, 0.9, { tag: 'N.º 2', open: true }))), 'N.º 2', 'el de la incubadora', 300, 300);
  s += stamp(T, A('gemelo', 2) - 0.1, 540, 360, 'TU GEMELO', '#d8312a', -6, 90);
  return push(s, t, 4.5, 1100);
});
// 22 · lo derrotas sobre Metal Gear; cae frente a ti por FOXDIE
shot(S0('derrotas sobre'), S0('un virus'), (T, t) => {
  const t0 = SHOTS[21].a, tc = A('cae') - 0.2, fall = eio(pr(T, tc, 0.9)), ph = (T - t0) * 2.4, hit = T < tc ? Math.max(0, Math.sin(ph * Math.PI)) : 0;
  let s = bgMoses(T) + tint('#000', 0.25) + g('translate(540 1560) scale(0.9)', metalGear(T, 0, { wreck: true })) + rect(0, 1500, 1080, 420, '#1c2430');
  s += SH(240, 1700) + place(sn(T, { gun: false, holster: true, legs: [14, -10], R: { u: lerp(-20, -88, hit), f: lerp(-150, -92, hit), hand: 'fist' }, L: { u: 20, f: 160, hand: 'fist' }, head: { brow: 'angry' } }), 240, 1700, 940);
  s += SH(840, 1700) + rotAt(840, 1700, 84 * fall, `<g style="filter:grayscale(${fall.toFixed(2)})">` + place(liquid({ L: { u: 20 - 10 * fall, f: 160 - 150 * fall, hand: 'fist' }, R: { u: -20, f: -160, hand: 'fist' } }), 840 + hit * 16, 1700, 940) + '</g>');
  s += chip2(T, A('FOXDIE') - 0.1, 540, 440, 'FOXDIE', 'un virus', 260) + stamp(T, A('derrotas', 2) + 0.2, 540, 620, 'LO DERROTAS', '#2a8a4a', -5, 64);
  return cam(s, 1.03, 540, 1150, ...shake(T, t0 + (Math.floor(ph) + 0.5) / 2.4, 6, 0.15));
});
// 23 · un virus que te inyectaron sin decirte (te miras la mano)
shot(S0('un virus'), S0('Con Otacon'), (T, t) => {
  const up = eio(pr(T, SHOTS[22].a + 0.1, 0.5)), L = { u: lerp(12, 40, up), f: lerp(6, 150, up), hand: 'fist' };
  let s = bgLab(T) + tint('#0a1420', 0.55) + SH(540, 1700) + place(breathe(sn(T, { gun: false, L, head: { gx: -3 * up, gy: 2 * up, brow: 'soft' } }), T), 540, 1700, 1000);
  s += card(T, A('inyectaron') - 0.3, 790, 470, 6, g('scale(1.1)', syringe()), 'FOXDIE', 'te lo inyectaron', 320, 240) + stamp(T, A('decirte') - 0.2, 360, 300, 'SIN DECIRTE', '#d8312a', -6, 80);
  return push(s, t, 2.4, 1100);
});
// 24 · con Otacon formas un grupo para destruir cada Metal Gear
shot(S0('Con Otacon'), S0('En un buque'), (T, t) => {
  const w = walk(T, true, 8, 12);
  let s = bgBase(T) + SH(320, 1700) + place(snWalk(T, w.legs), 320, 1700 + w.bob, 900) + SH(760, 1700) + place(otacon({ legs: w.legs }), 760, 1700 + w.bob, 860);
  s += chip2(T, A('formas') - 0.2, 540, 300, 'UN GRUPO', 'tú y Otacon', 280);
  const tm = A('destruir') - 0.2;
  for (let i = 0; i < 3; i++) { const x = 220 + i * 320; s += popIn(T, tm + i * 0.25, x, 640, rect(-120, -150, 240, 230, '#f4eee4', 5, 10) + g('translate(0 60) scale(0.24)', metalGear(0, 0))) + bigX(T, tm + 0.5 + i * 0.25, x, 610, 90); }
  return push(s, t, 3.4, 1100);
});
// 25 · en un buque tanque te dan por muerto
shot(S0('En un buque'), S0('y en Big Shell'), (T, t) => {
  let s = bgStorm(T) + waves(T, 1280, '#14283c', 14, 0.7) + g('translate(540 1300) scale(1.0)', tanker(T)) + waves(T, 1330, '#1e3a52', 22) + rain(T);
  s += badge(T, SHOTS[24].a + 0.1, 'BUQUE TANQUE') + stamp(T, A('muerto') - 0.2, 540, 620, 'DADO POR MUERTO', '#d8312a', -6, 70);
  return push(s, t, 2.2, 1100);
});
// 26 · en Big Shell ayudas a un novato: Raiden
shot(S0('y en Big Shell'), S0('Pero tu cuerpo'), (T, t) => {
  const tr = A('Raiden') - 0.9, { x, w } = walkX(T, tr, tr + 1.2, 1250, 860);
  let s = sky3('#1a2a44', '#4a6a8a', '#a8c0d4') + waves(T, 1080, '#1e3a52', 10) + g('translate(540 1080) scale(1.1)', bigShell()) + f('M 0 1500 L 1080 1500 L 1080 1920 L 0 1920 Z', '#5a6068') + ln('M 0 1500 L 1080 1500', OUT, 5);
  const nod = Math.sin(pr(T, A('ayudas') - 0.1, 0.6) * Math.PI) * 3;
  s += SH(240, 1720) + place(sn(T, { gun: false, holster: true, R: IDLE_R, head: { gy: nod, gx: 3 } }), 240, 1720, 960);
  s += SH(x, 1720) + place(raiden({ legs: w.legs }), x, 1720 + w.bob, 940);
  s += badge(T, A('Shell') - 0.3, 'BIG SHELL') + chip2(T, A('Raiden') - 0.1, 840, 600, 'RAIDEN', 'un novato', 260);
  return push(s, t, 4, 1100);
});
// 27 · tu cuerpo de clon envejece rápido: a los 42 ya eres Old Snake
shot(S0('Pero tu cuerpo'), S0('Aun así'), (T, t) => {
  const ta = A('cuarenta') - 0.2, k = eio(pr(T, ta, 1.6)), y = 1720 - 1000 + 1000 * (1 - k);
  let s = bgBase(T) + tint('#000', 0.3) + SH(540, 1720);
  const P = (fg) => place(breathe(fg, T), 540, 1720, 1000), young = sn(T, { gun: false }), old = oldSnake({ gun: false, head: { T } });
  s += k <= 0 ? P(young) : k >= 1 ? P(old) : `<clipPath id="agT"><rect x="0" y="${y.toFixed(0)}" width="1080" height="1920"/></clipPath><clipPath id="agB"><rect x="0" y="0" width="1080" height="${y.toFixed(0)}"/></clipPath><g clip-path="url(#agB)">${P(young)}</g><g clip-path="url(#agT)">${P(old)}</g>` + rect(240, (y - 3).toFixed(0), 600, 6, '#e8e8e8', 0, 0, 'opacity=".7"');
  s += stamp(T, A('caducidad') - 0.2, 540, 380, 'FECHA DE CADUCIDAD', '#d8312a', -6, 60) + chip2(T, A('Old') - 0.1, 540, 560, 'OLD SNAKE', 'a los 42 años', 300);
  return push(s, t, 6, 1100);
});
// 28 · en una última misión detienes a Liquid Ocelot
shot(S0('Aun así'), S0('En un cementerio'), (T, t) => {
  const td = A('detienes') - 0.1, down = eio(pr(T, td + 0.3, 0.6));
  let s = bgZanzibar(T) + tint('#1a0a20', 0.3);
  s += SH(840, 1700) + g('', place(liquidOcelot({ L: { u: lerp(10, 60, down), f: lerp(6, 150, down), hand: 'open' }, R: { u: lerp(-10, -60, down), f: lerp(-6, -150, down), hand: 'open' } }), 840, 1700, 960));
  s += SH(200, 1700) + place(breathe(oldSnake({ head: { T }, L: AIM, mid: (AL) => snakeGun(AL, 0) }), T), 200, 1700, 960, true);
  s += stamp(T, A('última') - 0.1, 540, 380, 'ÚLTIMA MISIÓN', '#d8312a', -6, 70) + chip2(T, A('Liquid', 2) - 0.2, 800, 580, 'LIQUID OCELOT', 'tu último enemigo', 340);
  s += stamp(T, td + 0.4, 540, 1820, 'DETENIDO', '#2a8a4a', -5, 80);
  return push(s, t, 4.8, 1100);
});
// 29 · en un cementerio aparece Big Boss, vivo. Ya no viene a pelear.
shot(S0('En un cementerio'), S0('Te habla'), (T, t) => {
  const t0 = SHOTS[28].a, { x, w } = walkX(T, A('aparece') - 0.2, A('vivo') - 0.1, 1250, 720, 7, 12);
  let s = bgCemetery(T) + SH(330, 1700) + place(breathe(oldSnake({ gun: false, head: { T, gx: 3 }, L: IDLE_L, R: IDLE_R }), T), 330, 1700, 960);
  s += SH(x, 1700) + place(bigBoss({ old: true, legs: w.legs, L: { u: 16, f: 20, hand: 'open' }, R: { u: -16, f: -20, hand: 'open' } }), x, 1700 + w.bob, 960);
  s += stamp(T, A('vivo') - 0.1, 720, 520, 'VIVO', '#d8312a', -6, 100) + popIn(T, A('pelear') - 0.3, 540, 380, title(0, 0, 60, 'YA NO VIENE A PELEAR', '#fbf0dc', 12));
  return push(s, t, 3.6, 1100);
});
// 30 · te habla como un padre (mano en tu hombro): «vive como hombre, no como soldado»… y muere en paz
shot(S0('Te habla'), S0('Nada mal'), (T, t) => {
  const t0 = SHOTS[29].a, hand = eio(pr(T, t0 + 0.3, 0.8)) * (1 - eio(pr(T, A('muere') - 0.6, 0.5))), down = eio(pr(T, A('muere') - 0.1, 1.4));
  let s = bgCemetery(T) + tint('#f0d8a0', 0.12);
  const shoulder = f2s([700, 232], 420, 1700, 960);
  const R = hand > 0 ? reach(-1, [lerp(620, shoulder[0] + 10, hand), lerp(1330, shoulder[1] + 10, hand)], 700, 1700, 960, 1, 'open') : { u: 16, f: 20, hand: 'open' };
  s += SH(420, 1700) + place(breathe(oldSnake({ gun: false, head: { T, gx: 3, brow: 'soft', gy: 2 * down }, L: IDLE_L, R: IDLE_R }), T), 420, 1700, 960);
  s += `<g opacity="${(1 - down).toFixed(2)}">` + SH(700, 1700) + place(breathe(bigBoss({ old: true, L: R, R: { u: -16, f: -20, hand: 'open' }, head: { mouth: 'smile', blink: cl(down * 2) } }), T), 700, 1700, 960) + '</g>' + ell(700, 1100, 260, 520, '#fff2c8', 0, OUT, `opacity="${(0.35 * Math.sin(down * Math.PI)).toFixed(2)}"`);
  s += bubble(T, A('hombre') - 0.8, 700, 520, 'VIVE COMO HOMBRE', -60, 140, 44) + stamp(T, A('paz') - 0.1, 540, 360, 'EN PAZ', '#2a8a4a', -5, 90);
  return push(s, t, 6.4, 1100);
});
// 31 · cierre: nada mal para un bebé hecho en un laboratorio; lista final ✓
shot(S0('Nada mal'), DUR, (T, t) => {
  let s = bgMoses(T) + snow(T, 30) + tint('#000', 0.3) + SH(540, 1800);
  s += place(breathe(sn(T, { head: { wind: 0.9 }, L: { u: 16, f: 30, hand: 'fist' } }), T), 540, 1800, 860);
  s += popIn(T, A('Nada') + 0.1, 540, 300, title(0, 0, 70, 'NADA MAL PARA UN BEBÉ', '#fbf0dc', 12) + title(0, 90, 70, 'DE LABORATORIO', '#c8b878', 12));
  s += checkOK(T, 540, 560, '', [{ t: 'VENCISTE A BIG BOSS 2 VECES', at: A('Venciste') }, { t: 'DETUVISTE A TU GEMELO', at: A('detuviste') }, { t: 'HICISTE LAS PACES CON TU PADRE', at: A('paces') }], 900);
  s += blackOut(T, DUR - 0.8, 0.6);
  return push(s, t, 9, 1100);
});
