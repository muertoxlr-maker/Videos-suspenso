// «¿Y si nacieras como Ryu?» — 23 tomas CON movimiento. Los tiempos salen de la voz con A('frase', n) (ver ../../comun/comun.js).
// Cada toma: shot(S0('frase con que empieza'), S0('frase de la siguiente'), (T, t) => svg).
const DUR = 126.1; // voz apretada (125.3 s) + 0.8 s
cargarPalabras('/ryu/audio/words_final.json');

// ---------- ayudantes (mismos que Snake: paralaje, poses que se mezclan, brazos que nunca se congelan) ----------
const BG = (b) => '<!--B-->' + b + '<!--/B-->';
const parBG = (s, e, cy) => s.replace(/<!--B-->([\s\S]*?)<!--\/B-->/g, (m, b) => `<g transform="translate(${(-16 * e).toFixed(1)} 0) translate(540 ${cy}) scale(${(1.02 - 0.03 * e).toFixed(4)}) translate(-540 ${-cy})">${b}</g>`);
const pushP = (s, t, d, cy = 1000, a = 1.0, b = 1.06) => { const e = eio(cl(t / d)); return cam(parBG(s, e, cy), a + (b - a) * e, 540, cy); };
const camP = (s, t, z, cx = 540, cy = 1000, dx = 0, dy = 0) => cam(parBG(s, eio(cl(t / 4)), cy), z, cx, cy, dx, dy);
const mixB = (a, b, k) => { const r = {}; for (const sd of ['L', 'R']) { r[sd] = {}; for (const q of ['h', 'k', 'lift', 'dy']) r[sd][q] = lerp((a[sd] || {})[q] || 0, (b[sd] || {})[q] || 0, k); } return r; };
const mixA = (a, b, k) => ({ u: lerp(a.u, b.u, k), f: lerp(a.f, b.f, k), hand: k < 0.5 ? a.hand : b.hand, front: k < 0.5 ? a.front : b.front });
const sway = (a, T, sd = 0, amp = 1) => Object.assign({}, a, { u: a.u + amp * 2.2 * Math.sin(T * 1.7 + sd), f: a.f + amp * 3 * Math.sin(T * 1.3 + sd * 2) });
const PA = POSE_ARMS, SH = SH2;
const tint = (col, k) => rect(0, 0, 1080, 1920, col, 0, 0, `opacity="${k.toFixed(2)}"`);
const greyIf = (k, inner) => `<g style="filter:grayscale(${cl(k).toFixed(2)})">${inner}</g>`;
const headCard = (fn, op = {}, k = 1.5) => g(`translate(0 30) scale(${k}) translate(-640 -112)`, fn(op));
const hd = (T, sd, h = {}) => alive(T, sd, h);
const IDL = { u: 12, f: 8, hand: 'fist' }, IDR = { u: -12, f: -8, hand: 'fist' };
// Ryu y los demás con vida (parpadeo, mirada, cinta que se mueve)
const RY = (T, op = {}) => ryu(Object.assign({}, op, { head: Object.assign({ T, wind: 0.6 }, alive(T, 0), op.head || {}) }));
const KE = (T, op = {}) => ken(Object.assign({}, op, { head: Object.assign(alive(T, 4), op.head || {}) }));
const GO = (T, op = {}) => gouken(Object.assign({}, op, { head: Object.assign(alive(T, 2), op.head || {}) }));
const AK = (T, op = {}) => akuma(Object.assign({}, op, { head: Object.assign(alive(T, 6), op.head || {}) }));
const SG = (T, op = {}) => sagat(Object.assign({}, op, { head: Object.assign(alive(T, 8), op.head || {}) }));
const BI = (T, op = {}) => bison(Object.assign({}, op, { head: Object.assign(alive(T, 9), op.head || {}) }));
const PL = (fig, T, x, y, h, flip = false, ph = 0) => SH(x, y, 160 * h / 960) + place(breathe(fig, T, 640, 708, 0.006, ph || x), x, y, h, flip);
// salto (Shoryuken): sube y baja en arco; la sombra se queda en el piso y se achica
const jumpY = (T, at, d = 0.8, hgt = 320) => { const k = pr(T, at, d); return k > 0 && k < 1 ? -hgt * Math.sin(Math.PI * k) : 0; };
// puño que golpea al ritmo (kata): 0 → 1 → 0
const punch = (T, sp = 2.2, ph = 0) => Math.max(0, Math.sin(T * sp * Math.PI + ph)) ** 2;
// mochila de viaje (detrás del hombro) y su correa
const backpack = (x, y, k = 1) => g(`translate(${x} ${y}) scale(${k})`, o('M -46 -70 C -46 -96 46 -96 46 -70 L 50 70 C 50 84 -50 84 -50 70 Z', '#7a5a34', SW) + o('M -40 -10 L 40 -10 L 42 40 L -42 40 Z', '#9a7444', 2.4) + ln('M -30 -60 L 30 -60', '#5a3e20', 4));
// energía oscura que sube alrededor (Akuma / Ryu tentado)
const aura = (T, x, y, h, k) => k > 0 ? g('', darkAura(x, y, h, T, k)) : '';
// pétalos/polvo NO van encima de la imagen (regla del proyecto): todo efecto va detrás de los personajes.

// 1 · gancho: Ryu en guardia frente al dojo; pergamino con su nombre y tabla de madera con el juego
shot(0, S0('Naces'), (T, t) => {
  const up = eio(pr(T, 0.1, 0.7));
  let s = BG(bgDojo(T)) + PL(RY(T, { bend: BEND.guardia, L: mixA(IDL, { u: 30, f: 150, hand: 'fist' }, up), R: mixA(IDR, { u: -24, f: -140, hand: 'fist' }, up), head: { wind: 0.9 } }), T, 600, 1640, 1060);
  s += scrollName(T, A('Ryu') - 0.2, 230, 260, 'RYU', 'EL GUERRERO ERRANTE') + woodSign(T, A('Street') - 0.15, 540, 1790, 'STREET FIGHTER', 76);
  return pushP(s, t, 3.6, 1100);
});
// 2 · naces en Japón sin conocer a tus padres: bebé en una canasta en el camino de la montaña
shot(S0('Naces'), S0('Un día'), (T, t) => {
  const bob = Math.sin(T * 3) * 4;
  let s = BG(bgDojo(T)) + tint('#2a1a40', 0.25) + g(`translate(0 ${bob.toFixed(1)})`, basketBaby(540, 1480, 2.2, { open: true }));
  s += badge(T, A('Japón') - 0.2, 'JAPÓN') + chip2(T, A('Naces') + 0.1, 540, 1780, 'TÚ', 'a los 0 años', 300);
  s += stamp(T, A('padres') - 0.1, 540, 560, 'SIN PADRES', '#d8312a', -6, 90);
  return pushP(s, t, 3.2, 1300, 1.0, 1.05);
});
// 3 · el maestro Gouken te encuentra solo y decide criarte
shot(S0('Un día'), S0('No tienes'), (T, t) => {
  const tg = A('maestro') - 0.3, bend = eio(pr(T, A('encuentra') - 0.2, 0.7)), reachK = eio(pr(T, A('encuentra') + 0.2, 0.6));
  let s = BG(bgDojo(T)) + tint('#2a1a40', 0.15) + basketBaby(300, 1560, 1.5, { open: true });
  s += fadeIn(T, tg, PL(GO(T, { bend: mixB(BEND.firme, BEND.agachado, 0.45 * bend), L: mixA(sway({ u: 13, f: 4, hand: 'open' }, T), { u: 34, f: 52, hand: 'open' }, reachK), R: sway({ u: -13, f: -4, hand: 'open' }, T, 1), head: { gx: -3, gy: 2 * bend, mouth: 'smile', brow: 'soft' } }), T, 780, 1720, 1020), 0.6);
  s += chip2(T, A('Gouken') - 0.1, 780, 520, 'GOUKEN', 'maestro de artes marciales', 380);
  s += popIn(T, A('criarte') - 0.2, 540, 340, title(0, 0, 62, 'TE CRÍA COMO A UN HIJO', '#fbf0dc', 12));
  return pushP(s, t, 6.4, 1200);
});
// 4 · no tienes familia, ni dinero, ni casa en la ciudad (la lista se tacha)
shot(S0('No tienes'), S0('Lo único'), (T, t) => {
  let s = BG(bgDojo(T)) + PL(RY(T, { kid: true, bend: BEND.firme, L: sway(IDL, T), R: sway(IDR, T, 1), head: { brow: 'soft', gy: 2 } }), T, 540, 1740, 620);
  s += checklist(T, 540, 330, 'LO QUE TIENES', [{ t: 'FAMILIA', at: A('No tienes') - 0.4, strike: A('familia') + 0.2 }, { t: 'DINERO', at: A('No tienes') - 0.3, strike: A('dinero') + 0.2 }, { t: 'CASA EN LA CIUDAD', at: A('No tienes') - 0.2, strike: A('ciudad') + 0.2 }]);
  return pushP(s, t, 3.6, 1300);
});
// 5 · lo único que tienes: el dojo en la montaña y tu maestro (lo miras hacia arriba)
shot(S0('Lo único'), S0('A los pocos'), (T, t) => {
  const look = eio(pr(T, A('maestro', 2) - 0.4, 0.5));
  let s = BG(bgDojo(T)) + PL(GO(T, { bend: BEND.abierto, L: sway({ u: 13, f: 4, hand: 'open' }, T), R: sway({ u: -13, f: -4, hand: 'open' }, T, 1), head: { gx: 3, gy: 2, mouth: 'smile' } }), T, 330, 1720, 1020);
  s += PL(RY(T, { kid: true, bend: BEND.firme, L: sway(IDL, T), R: sway(IDR, T, 1), head: { gx: -3 * look, gy: -3 * look, mouth: look > 0.5 ? 'smile' : 'flat' } }), T, 760, 1740, 600);
  s += chip2(T, A('dojo') - 0.1, 540, 420, 'UN DOJO', 'en la montaña', 300) + chip2(T, A('maestro', 2) - 0.1, 330, 560, 'TU MAESTRO', '', 300);
  return pushP(s, t, 4, 1150);
});
// 6 · llega al dojo un niño rubio de Estados Unidos: Ken
shot(S0('A los pocos'), S0('Su papá'), (T, t) => {
  let s = BG(bgDojo(T)) + PL(GO(T, { bend: BEND.abierto, L: sway({ u: 13, f: 4, hand: 'open' }, T), R: sway({ u: -13, f: -4, hand: 'open' }, T, 1), head: { gx: 3 } }), T, 220, 1720, 980);
  s += PL(RY(T, { kid: true, bend: BEND.firme, L: sway(IDL, T), R: sway(IDR, T, 1), head: { gx: 3, brow: 'angry' } }), T, 560, 1740, 600);
  s += fadeIn(T, A('llega') - 0.3, PL(KE(T, { kid: true, bend: BEND.apoyoIzq, L: sway(IDL, T, 2), R: sway(IDR, T, 3), head: { gx: -3, mouth: 'smirk' } }), T, 860, 1740, 600), 0.6);
  s += badge(T, A('Estados') - 0.3, 'ESTADOS UNIDOS') + chip2(T, A('Ken') - 0.1, 860, 980, 'KEN', 'un niño rubio', 260);
  return pushP(s, t, 4.4, 1200);
});
// 7 · su papá millonario lo manda a entrenar con Gouken para que aprenda disciplina
shot(S0('Su papá'), S0('Al principio'), (T, t) => {
  const nod = Math.sin(pr(T, A('disciplina') - 0.1, 0.6) * Math.PI) * 3;
  let s = BG(bgDojo(T)) + PL(GO(T, { bend: BEND.abierto, L: sway({ u: 13, f: 4, hand: 'open' }, T), R: sway({ u: -13, f: -4, hand: 'open' }, T, 1), head: { gx: 3, gy: nod } }), T, 260, 1720, 1000);
  s += PL(KE(T, { kid: true, bend: BEND.firme, L: sway(IDL, T, 2), R: sway(IDR, T, 3), head: { gx: -2 } }), T, 760, 1740, 640);
  const money = g('translate(0 -10)', `<text x="0" y="50" text-anchor="middle" font-family="Lilita" font-size="190" fill="#2a8a4a" stroke="#123a20" stroke-width="8" paint-order="stroke">$</text>`);
  s += card(T, A('papá') - 0.1, 780, 640, 5, money, 'SU PAPÁ', 'un millonario', 280, 280);
  s += stamp(T, A('disciplina') - 0.1, 400, 420, 'DISCIPLINA', '#2a64a8', -6, 80);
  return pushP(s, t, 4.8, 1150);
});
// 8 · al principio no se soportan… pero Ken se vuelve tu mejor amigo
shot(S0('Al principio'), S0('Entrenan'), (T, t) => {
  const f = eio(pr(T, A('amigo') - 0.6, 0.6));
  const arms = (sd) => f < 0.5 ? { L: sway(PA.cruzados.L, T, sd, 0.4), R: sway(PA.cruzados.R, T, sd + 1, 0.4) } : { L: sway({ u: 24, f: 160, hand: 'fist' }, T, sd), R: sway(IDR, T, sd + 1) };
  let s = BG(bgDojo(T)) + PL(RY(T, Object.assign({ kid: true, bend: BEND.apoyoIzq, head: { gx: 3, brow: f < 0.5 ? 'angry' : 'soft', mouth: f < 0.5 ? 'flat' : 'smile' } }, arms(0))), T, 330, 1740, 620);
  s += PL(KE(T, Object.assign({ kid: true, bend: BEND.apoyoIzq, head: { gx: -3, brow: f < 0.5 ? 'angry' : 'soft', mouth: f < 0.5 ? 'flat' : 'smile' } }, arms(2))), T, 750, 1740, 620, true);
  s += stamp(T, A('soportan') - 0.1, 540, 420, 'NO SE SOPORTAN', '#d8312a', -6, 76);
  s += popIn(T, A('amigo') - 0.2, 540, 620, title(0, 0, 70, 'TU MEJOR AMIGO', '#fbf0dc', 12)) + chip2(T, A('hermano') - 0.1, 540, 760, 'HERMANO', 'de entrenamiento', 300);
  return pushP(s, t, 5, 1200);
});
// 9 · entrenan juntos todos los días: golpes al ritmo, Gouken los mira
shot(S0('Entrenan'), S0('Aprendes a'), (T, t) => {
  const p1 = punch(T, 2.2), p2 = punch(T, 2.2, Math.PI);
  let s = BG(bgDojo(T)) + PL(GO(T, { bend: BEND.abierto, L: sway(PA.cruzados.L, T, 0, 0.4), R: sway(PA.cruzados.R, T, 1, 0.4), head: { gx: 2, mouth: 'smile' } }), T, 540, 1440, 640);
  s += PL(RY(T, { bend: BEND.guardia, L: mixA({ u: 24, f: 150, hand: 'fist' }, { u: 88, f: 90, hand: 'fist' }, p1), R: sway({ u: -22, f: -156, hand: 'fist' }, T), head: { brow: 'angry' } }), T, 250, 1740, 860);
  s += PL(KE(T, { bend: BEND.guardia, L: sway({ u: 22, f: 156, hand: 'fist' }, T, 1), R: mixA({ u: -24, f: -150, hand: 'fist' }, { u: -88, f: -90, hand: 'fist' }, p1), head: { brow: 'angry' } }), T, 830, 1740, 860);
  s += stamp(T, A('todos') - 0.2, 540, 380, 'TODOS LOS DÍAS', '#2a64a8', -5, 74);
  return pushP(s, t, 2.4, 1150);
});
// 10 · aprendes a lanzar energía con las manos: el Hadoken (se carga entre las manos y sale disparado)
shot(S0('Aprendes a'), S0('Aprendes un'), (T, t) => {
  const tc = A('energía') - 0.2, tt = A('Hadoken') - 0.35, th = eio(pr(T, tt, 0.25));
  const L = mixA({ u: 18, f: -60, hand: 'fist' }, { u: -72, f: -80, hand: 'fist' }, th), R = mixA({ u: -20, f: -96, hand: 'fist' }, { u: -80, f: -96, hand: 'fist' }, th);
  let s = BG(bgDojo(T)) + PL(RY(T, { bend: BEND.apuntarBajo, L, R, head: { mouth: T > tt ? 'open' : 'flat', brow: 'angry', gx: 3 } }), T, 300, 1720, 1000);
  const a = handPt(-1, L.u, L.f, 300, 1720, 1000, 40), b = handPt(1, R.u, R.f, 300, 1720, 1000, 40), m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const charge = pr(T, tc, 1.0), fly = pr(T, tt + 0.2, 0.9);
  if (charge > 0 && fly < 1) s += hadoken(T < tt + 0.2 ? m[0] + 40 * th : lerp(Math.max(a[0], b[0]) + 90, 1250, fly), T < tt + 0.2 ? m[1] : (a[1] + b[1]) / 2, lerp(20, T < tt ? 46 : 74, charge), T);
  s += chip2(T, A('Hadoken') - 0.1, 540, 420, 'HADOKEN', 'energía con las manos', 340);
  return pushP(s, t, 3.4, 1150);
});
// 11 · Shoryuken (golpe que sube como dragón) y Tatsumaki (patada giratoria)
shot(S0('Aprendes un'), S0('Pero llega'), (T, t) => {
  const ts = A('Shoryuken') - 0.25, tk = A('patada') - 0.1, jy = jumpY(T, ts, 0.8, 300), up = T > ts && T < ts + 0.8 ? 1 : 0;
  const spin = pr(T, tk, 1.6), spinning = spin > 0 && spin < 1, ang = spin * Math.PI * 6;
  const R = up ? { u: -168, f: -178, hand: 'fist' } : spinning ? { u: -40, f: -60, hand: 'fist' } : sway({ u: -24, f: -150, hand: 'fist' }, T);
  const L = up ? { u: 30, f: 120, hand: 'fist' } : spinning ? { u: 40, f: 60, hand: 'fist' } : sway({ u: 24, f: 150, hand: 'fist' }, T, 1);
  const kick = Math.sin(Math.PI * cl(spin * 1.0)), fig = RY(T, { bend: up ? BEND.firme : spinning ? { L: { h: 6, k: -10 }, R: { h: 82 * kick, k: -6 } } : BEND.guardia, L, R, head: { brow: 'angry', mouth: up || spinning ? 'open' : 'flat', wind: 1 } });
  let s = BG(bgDojo(T)) + SH(540, 1720, 160 * (1 - 0.4 * Math.abs(jy) / 300));
  const sx = 1;
  s += g(`translate(0 ${jy.toFixed(1)}) translate(540 0) scale(${(Math.abs(sx) < 0.08 ? 0.08 * Math.sign(sx || 1) : sx).toFixed(3)} 1) translate(-540 0)`, place(fig, 540, 1720, 1000));
  if (up) s += ln(`M 600 ${1000 + jy} L 600 ${1300 + jy}`, '#ffe8a0', 8, 'opacity=".55"');
  if (spinning) for (let i = 0; i < 3; i++) s += ell(560, 1380 + i * 46, 330 - i * 40, 30, 'none', 5, '#ffffff', `opacity="${(0.55 * kick).toFixed(2)}"`);
  s += chip2(T, A('Shoryuken') - 0.1, 540, 360, 'SHORYUKEN', 'golpe que sube como dragón', 400) + chip2(T, A('Tatsumaki') - 0.1, 540, 500, 'TATSUMAKI', 'patada giratoria', 320);
  return pushP(s, t, 6, 1150);
});
// 12 · mala noticia: Akuma, el hermano de tu maestro, ataca el dojo (de noche)
shot(S0('Pero llega'), S0('Akuma usa'), (T, t) => {
  const ta = A('Akuma') - 0.4, hit = A('ataca') - 0.1, [dx, dy] = shake(T, hit, 14);
  let s = BG(bgDojo(T)) + tint('#0a0a2a', 0.5) + PL(GO(T, { bend: BEND.guardia, L: sway({ u: 18, f: 162, hand: 'open' }, T), R: sway({ u: -18, f: -162, hand: 'open' }, T, 1), head: { gx: 3, brow: 'angry', mouth: 'flat' } }), T, 210, 1720, 960);
  s += fadeIn(T, ta, aura(T, 870, 1720, 980, 0.6 * pr(T, ta, 1)) + PL(AK(T, { bend: BEND.abierto, L: sway({ u: 18, f: 164, hand: 'fist' }, T), R: sway({ u: -18, f: -164, hand: 'fist' }, T, 1), head: { gx: -3 } }), T, 870, 1720, 980), 0.6);
  s += stamp(T, A('mala') - 0.1, 540, 380, 'MALA NOTICIA', '#d8312a', -6, 74) + chip2(T, A('Akuma') - 0.1, 820, 560, 'AKUMA', 'el hermano de tu maestro', 380);
  s += flash(T, hit, 0.3, '#ff6a4a') + stamp(T, hit + 0.1, 540, 1820, 'ATACA EL DOJO', '#d8312a', -5, 74);
  return camP(s, t, 1.0 + 0.05 * eio(cl(t / 4)), 540, 1150, dx, dy);
});
// 13 · el poder oscuro de Akuma se alimenta de las ganas de matar
shot(S0('Akuma usa'), S0('Cuando vuelves'), (T, t) => {
  const k = 0.5 + 0.5 * pr(T, A('poder') - 0.2, 1.2) + 0.2 * Math.sin(T * 5);
  let s = BG(bgDojo(T)) + tint('#1a0a14', 0.6) + aura(T, 540, 1720, 1060, k) + PL(AK(T, { bend: BEND.guardia, L: sway({ u: 34, f: 130, hand: 'fist' }, T), R: sway({ u: -34, f: -130, hand: 'fist' }, T, 1), head: { mouth: 'open' } }), T, 540, 1720, 1060);
  s += popIn(T, A('poder') - 0.2, 540, 360, title(0, 0, 76, 'PODER OSCURO', '#ff8a7a', 12)) + chip2(T, A('ganas') - 0.2, 540, 500, 'SE ALIMENTA', 'de las ganas de matar', 360);
  return pushP(s, t, 3.8, 1150, 1.0, 1.08);
});
// 14 · cuando vuelves, Gouken ya no está (su foto se vuelve gris)
shot(S0('Cuando vuelves'), S0('Ya de'), (T, t) => {
  const gy = pr(T, A('ya') - 0.1, 0.8), sad = eio(pr(T, A('ya') + 0.2, 0.6));
  let s = BG(bgDojo(T)) + tint('#0a0a2a', 0.45) + fadeIn(T, SHOTS[13].a, PL(RY(T, { bend: mixB(BEND.firme, BEND.cansado, sad), L: sway(IDL, T), R: sway(IDR, T, 1), head: { brow: 'soft', gy: 3 * sad } }), T, 360, 1720, 980), 0.5);
  s += card(T, A('Gouken', 3) - 0.2, 780, 820, 5, greyIf(gy, headCard(goukenHead)), 'GOUKEN', 'tu maestro', 300, 320) + stamp(T, A('está') - 0.1, 780, 1140, 'YA NO ESTÁ', '#5a5a6a', -6, 64);
  return pushP(s, t, 2.6, 1150);
});
// 15 · de joven entras a tu primer torneo mundial
shot(S0('Ya de'), S0('En la final'), (T, t) => {
  let s = BG(bgArena(T)) + PL(RY(T, { bend: BEND.guardia, L: sway({ u: 24, f: 150, hand: 'fist' }, T), R: sway({ u: -24, f: -150, hand: 'fist' }, T, 1), head: { brow: 'angry' } }), T, 540, 1740, 1060);
  s += chip2(T, A('joven') - 0.1, 540, 560, 'TÚ', 'de joven', 240) + stamp(T, A('torneo') - 0.2, 540, 380, 'PRIMER TORNEO MUNDIAL', '#d8312a', -5, 60);
  return pushP(s, t, 3, 1150);
});
// 16 · la final contra Sagat; le ganas con un Shoryuken que le deja la cicatriz
shot(S0('En la final'), S0('Descubres que el'), (T, t) => {
  const ts = A('Shoryuken', 2) - 0.25, jy = jumpY(T, ts, 0.8, 300), up = T > ts && T < ts + 0.8, hit = ts + 0.4, down = eio(pr(T, hit + 0.2, 0.7));
  const R = up ? { u: -168, f: -178, hand: 'fist' } : sway({ u: -24, f: -150, hand: 'fist' }, T), L = up ? { u: 30, f: 120, hand: 'fist' } : sway({ u: 24, f: 150, hand: 'fist' }, T, 1);
  let s = BG(bgTemple(T)) + SH(220, 1720, 150 * (1 - 0.4 * Math.abs(jy) / 300)) + g(`translate(0 ${jy.toFixed(1)})`, place(RY(T, { bend: up ? BEND.firme : BEND.guardia, L, R, head: { brow: 'angry', mouth: up ? 'open' : 'flat', wind: 1 } }), 220, 1720, 900));
  s += fadeIn(T, A('Sagat') - 0.4, PL(SG(T, { scar: T > hit, bend: mixB(BEND.guardia, BEND.agachado, down), L: mixA(sway({ u: 18, f: 166, hand: 'open' }, T), { u: 14, f: 4, hand: 'open' }, down), R: mixA(sway({ u: -18, f: -166, hand: 'open' }, T, 1), { u: -14, f: -4, hand: 'open' }, down), head: { gx: -3 } }), T, 890, 1740, 1100), 0.6);
  s += chip2(T, A('Sagat') - 0.1, 840, 480, 'SAGAT', 'el rey del Muay Thai', 340) + flash(T, hit, 0.3);
  s += stamp(T, A('cicatriz') - 0.1, 540, 330, 'CICATRIZ PARA SIEMPRE', '#d8312a', -5, 58) + stamp(T, hit + 0.3, 540, 1830, 'GANASTE', '#2a8a4a', -5, 80);
  return pushP(s, t, 7.6, 1150);
});
// 17 · el poder oscuro también vive dentro de ti: cada pelea te tienta
shot(S0('Descubres que el'), S0('Una organización'), (T, t) => {
  const k = pr(T, A('vive') - 0.3, 1.0), pulse = A('tienta') < T ? 0.25 * Math.sin(T * 7) : 0, red = k > 0.5;
  let s = BG(bgArena(T)) + tint('#1a0a20', 0.5 * k) + aura(T, 540, 1740, 1060, k * 0.8 + pulse);
  s += PL(RY(T, { bend: BEND.guardia, L: sway({ u: 30, f: 150, hand: 'fist' }, T), R: sway({ u: -30, f: -150, hand: 'fist' }, T, 1), head: { brow: 'angry', eye: red ? '#e0322a' : undefined, mouth: red ? 'open' : 'flat' } }), T, 540, 1740, 1060);
  s += popIn(T, A('vive') - 0.2, 540, 360, title(0, 0, 64, 'TAMBIÉN VIVE EN TI', '#ff8a7a', 12)) + stamp(T, A('tienta') - 0.1, 540, 540, 'TE TIENTA', '#7a1aa8', -6, 70);
  return pushP(s, t, 6, 1150, 1.0, 1.08);
});
// 18 · Shadaloo y su líder, Bison, te persiguen para usar ese poder
shot(S0('Una organización'), S0('Peleas contra', 2), (T, t) => {
  let s = BG(bgShadaloo(T)) + PL(RY(T, { bend: BEND.guardia, L: sway({ u: 20, f: 158, hand: 'fist' }, T), R: sway({ u: -20, f: -158, hand: 'fist' }, T, 1), head: { brow: 'angry', gx: 3 } }), T, 220, 1740, 880);
  s += fadeIn(T, A('Bison') - 0.4, PL(BI(T, { bend: BEND.abierto, L: sway({ u: 13, f: 4, hand: 'fist' }, T), R: sway({ u: -13, f: -4, hand: 'fist' }, T, 1), head: { gx: -3 } }), T, 840, 1740, 1060), 0.6);
  s += badge(T, A('Shadaloo') - 0.3, 'SHADALOO · ORGANIZACIÓN CRIMINAL') + chip2(T, A('Bison') - 0.1, 840, 540, 'BISON', 'su líder', 240);
  s += stamp(T, A('persiguen') - 0.1, 540, 1830, 'TE PERSIGUEN', '#d8312a', -5, 70);
  return pushP(s, t, 6.4, 1150);
});
// 19 · peleas contra ellos una y otra vez: Hadokens que Bison detiene con un destello
shot(S0('Peleas contra', 2), S0('Al final'), (T, t) => {
  const throws = [A('una y') - 0.3, A('otra') - 0.3, A('rendirte') - 0.4];
  const lastT = Math.max(...throws.filter((a) => a <= T), -99), th = lastT > 0 ? Math.max(0, 1 - pr(T, lastT + 0.35, 0.3)) * eio(pr(T, lastT, 0.15)) : 0;
  const L = mixA(sway({ u: 24, f: 150, hand: 'fist' }, T), { u: -72, f: -80, hand: 'fist' }, th), R = mixA(sway({ u: -24, f: -150, hand: 'fist' }, T, 1), { u: -80, f: -96, hand: 'fist' }, th);
  let s = BG(bgShadaloo(T)) + PL(RY(T, { bend: th > 0.3 ? BEND.apuntarBajo : BEND.guardia, L, R, head: { brow: 'angry', mouth: th > 0.3 ? 'open' : 'flat' } }), T, 230, 1740, 900);
  s += PL(BI(T, { bend: BEND.guardia, L: sway({ u: 18, f: 164, hand: 'fist' }, T), R: sway({ u: -18, f: -164, hand: 'fist' }, T, 1), head: { gx: -3, brow: 'angry' } }), T, 900, 1740, 1000);
  for (const a of throws) { const k = pr(T, a + 0.15, 0.5); if (k > 0 && k < 1) s += hadoken(lerp(470, 600, k), 1260, 52, T); const pf = pr(T, a + 0.65, 0.25); if (pf > 0 && pf < 1) s += circ(610, 1260, 90 * pf + 30, 'none', 8 * (1 - pf) + 1, '#bfe6ff', `opacity="${(1 - pf).toFixed(2)}"`); }
  s += stamp(T, A('una y') - 0.1, 540, 380, 'UNA Y OTRA VEZ', '#d8312a', -5, 70) + stamp(T, A('rendirte') - 0.1, 540, 560, 'SIN RENDIRTE', '#2a8a4a', -5, 70);
  return pushP(s, t, 3.6, 1150);
});
// 20 · aprendes a controlar la oscuridad; tu maestro seguía vivo: la fuerza está en la calma
shot(S0('Al final'), S0('Dejas'), (T, t) => {
  const calm = eio(pr(T, A('controlar') - 0.2, 1.2)), tg = A('seguía') - 0.4;
  let s = BG(bgDojo(T)) + aura(T, 380, 1740, 1000, 0.7 * (1 - calm));
  s += PL(RY(T, { bend: mixB(BEND.guardia, BEND.firme, calm), L: mixA({ u: 30, f: 150, hand: 'fist' }, sway({ u: 10, f: 6, hand: 'fist' }, T), calm), R: mixA({ u: -30, f: -150, hand: 'fist' }, sway({ u: -10, f: -6, hand: 'fist' }, T, 1), calm), head: { brow: calm > 0.5 ? 'soft' : 'angry', eye: calm < 0.5 ? '#e0322a' : undefined, gx: T > tg ? 3 : 0, mouth: T > A('calma') ? 'smile' : 'flat' } }), T, 380, 1740, 1000);
  s += fadeIn(T, tg, PL(GO(T, { bend: BEND.abierto, L: sway({ u: 13, f: 4, hand: 'open' }, T), R: sway({ u: -13, f: -4, hand: 'open' }, T, 1), head: { gx: -3, mouth: 'smile' } }), T, 820, 1740, 1040), 0.7);
  s += chip2(T, A('controlar') - 0.1, 380, 560, 'CONTROLAS', 'la oscuridad', 300) + chip2(T, A('vivo') - 0.1, 820, 560, 'GOUKEN', '¡seguía vivo!', 280);
  s += popIn(T, A('fuerza') - 0.2, 540, 340, title(0, 0, 56, 'LA FUERZA ESTÁ EN LA CALMA', '#fbf0dc', 12));
  return pushP(s, t, 8.6, 1150);
});
// 21 · dejas de pelear por ganar: viajas por el mundo con tu cinta roja y una mochila
shot(S0('Dejas'), S0('Hoy sigues'), (T, t) => {
  const bp = f2s([716, 300], 540, 1740, 1040);
  let s = BG(bgRoad(T)) + SH(540, 1740, 170) + backpack(bp[0], bp[1], 1.4);
  s += place(breathe(RY(T, { bend: BEND.apoyoIzq, L: sway(IDL, T), R: sway({ u: -14, f: -60, hand: 'fist' }, T, 1), head: { wind: 1, gx: gazeAt(T, 3, 3), mouth: 'smile', brow: 'soft' } }), T), 540, 1740, 1040);
  s += stamp(T, A('Viajas') - 0.1, 540, 360, 'POR TODO EL MUNDO', '#2a64a8', -5, 66) + chip2(T, A('cinta') - 0.1, 760, 560, 'TU CINTA ROJA', '', 300) + chip2(T, A('mochila') - 0.1, 300, 700, 'UNA MOCHILA', '', 280);
  s += chip2(T, A('rivales') - 0.1, 540, 1830, 'RIVALES FUERTES', 'solo para mejorar', 360);
  return pushP(s, t, 7.8, 1150);
});
// 22 · hoy sigues en el camino: entrenas al atardecer para ser más fuerte que ayer
shot(S0('Hoy sigues'), S0('Nada mal'), (T, t) => {
  const p1 = punch(T, 1.6), p2 = punch(T, 1.6, Math.PI);
  let s = BG(bgRoad(T)) + tint('#e07a3a', 0.25) + PL(RY(T, { bend: BEND.guardia, L: mixA({ u: 24, f: 150, hand: 'fist' }, { u: 88, f: 90, hand: 'fist' }, p1), R: mixA({ u: -24, f: -150, hand: 'fist' }, { u: -88, f: -90, hand: 'fist' }, p2), head: { brow: 'angry', wind: 1 } }), T, 540, 1740, 1040);
  s += stamp(T, A('títulos') - 0.2, 540, 380, 'NI TÍTULOS NI FAMA', '#5a5a6a', -5, 64) + popIn(T, A('fuerte') - 0.3, 540, 560, title(0, 0, 60, 'MÁS FUERTE QUE AYER', '#fbf0dc', 12));
  return pushP(s, t, 7, 1150);
});
// 23 · cierre: un huérfano sin nada se volvió el peleador más respetado; lista final ✓
shot(S0('Nada mal'), DUR, (T, t) => {
  let s = BG(bgDojo(T)) + tint('#000', 0.3) + PL(RY(T, { bend: BEND.guardia, L: sway({ u: 30, f: 150, hand: 'fist' }, T), R: sway({ u: -24, f: -140, hand: 'fist' }, T, 1), head: { wind: 0.9 } }), T, 540, 1820, 860);
  s += popIn(T, A('Nada') + 0.1, 540, 300, title(0, 0, 66, 'NADA MAL PARA UN HUÉRFANO', '#fbf0dc', 12) + title(0, 86, 66, 'SIN NADA', '#c8b878', 12));
  s += checkOK(T, 540, 560, '', [{ t: 'UN MAESTRO QUE TE CRIÓ', at: A('Tuviste') }, { t: 'UN MEJOR AMIGO PARA SIEMPRE', at: A('amigo', 2) }, { t: 'VENCISTE A TU OSCURIDAD', at: A('venciste') }], 900);
  s += blackOut(T, DUR - 0.8, 0.6);
  return pushP(s, t, 12, 1100);
});
