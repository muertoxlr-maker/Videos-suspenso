// «¿Qué pasaría si nacieras como Ken?» — tomas CON movimiento. Los tiempos salen de la voz con A('frase', n) (ver ../../comun/comun.js).
// Cada toma: shot(S0('frase con que empieza'), S0('frase de la siguiente'), (T, t) => svg).
const DUR = 114.0; // voz apretada (113.2 s) + 0.8 s
cargarPalabras('/ken/audio/words_final.json');

// ---------- ayudantes (mismos que Snake: paralaje, poses que se mezclan, brazos que nunca se congelan) ----------
let _FG = '';
const BG = (b, fg = '') => { _FG = fg; return '<!--B-->' + b + '<!--/B-->'; };
const fgLayer = (e, cy) => _FG ? `<g transform="translate(${(26 * e).toFixed(1)} 0) translate(540 ${cy}) scale(${(1.0 + 0.1 * e).toFixed(4)}) translate(-540 ${-cy})">${_FG}</g>` : '';
const parBG = (s, e, cy) => s.replace(/<!--B-->([\s\S]*?)<!--\/B-->/g, (m, b) => `<g transform="translate(${(-16 * e).toFixed(1)} 0) translate(540 ${cy}) scale(${(1.02 - 0.03 * e).toFixed(4)}) translate(-540 ${-cy})">${b}</g>`);
const pushP = (s, t, d, cy = 1000, a = 1.0, b = 1.06) => { const e = eio(cl(t / d)); return cam(parBG(s, e, cy) + fgLayer(e, 1920), a + (b - a) * e, 540 + 14 * Math.sin(t * 0.35), cy); };
const camP = (s, t, z, cx = 540, cy = 1000, dx = 0, dy = 0) => cam(parBG(s, eio(cl(t / 4)), cy) + fgLayer(eio(cl(t / 4)), 1920), z, cx, cy, dx, dy);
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
const RY = (T, op = {}) => ryu(Object.assign({ T }, op, { head: Object.assign({ T, wind: 0.6 }, alive(T, 0), op.head || {}) }));
const KE = (T, op = {}) => ken(Object.assign({ T }, op, { head: Object.assign(alive(T, 4), op.head || {}) }));
const GO = (T, op = {}) => gouken(Object.assign({ T }, op, { head: Object.assign(alive(T, 2), op.head || {}) }));
const AK = (T, op = {}) => akuma(Object.assign({ T }, op, { head: Object.assign(alive(T, 6), op.head || {}) }));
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

// ---------- caminata de lado con pies que PISAN (no patinan) ----------
// Paso lateral: el pie de adelante sale, el otro lo alcanza. El pie de apoyo se queda clavado en el piso (la cadera se inclina
// con IK mientras el cuerpo avanza); el que va en el aire dobla la rodilla y sube. Brazos contrarios a la pierna que se mueve.
const LEG_L = 278;
function walkSide(T, t0, t1, x0, x1, h, steps = 6) {
  const FU = h / FIG_H_OFF, dist = (x1 - x0) / FU, dir = Math.sign(dist) || 1, D = 2 * Math.abs(dist) / steps, p = cl((T - t0) / (t1 - t0));
  if (p <= 0 || p >= 1) return { cx: p <= 0 ? x0 : x1, moving: false, dir };
  const ph = p * steps, k = Math.min(steps - 1, Math.floor(ph)), u = ph - k, e = eio(u);
  const lead = dir > 0 ? 'R' : 'L', trail = lead === 'R' ? 'L' : 'R', nat = { L: -34, R: 34 };
  const n = { [lead]: Math.ceil(k / 2), [trail]: Math.floor(k / 2) }, pos = { L: nat.L + dir * D * n.L, R: nat.R + dir * D * n.R };
  const sw = k % 2 === 0 ? lead : trail; pos[sw] += dir * D * e;
  const body = (pos.L + pos.R) / 2, bend = {}, up = Math.sin(Math.PI * u);
  for (const sd of ['L', 'R']) {
    const hh = -Math.asin(cl((pos[sd] - (body + nat[sd])) / LEG_L, -0.9, 0.9)) * 180 / Math.PI, h0 = sd === 'L' ? hh : -hh;
    bend[sd] = sd === sw ? { h: h0, k: -16 * up, lift: 40 * up } : { h: h0 };
  }
  const a = up * (sw === 'R' ? 1 : -1);
  return { cx: x0 + body * FU, moving: true, dir, bend, arms: { L: { u: 12 - 10 * a, f: 10 - 14 * a }, R: { u: -12 - 10 * a, f: -10 - 14 * a } }, step: k };
}
// personaje que ENTRA caminando desde fuera de cuadro y al llegar toma su pose (rest) en 0.35 s
function walkerFig(figFn, T, t0, t1, x0, x1, feetY, h, rest, steps = 6) {
  const w = walkSide(T, t0, t1, x0, x1, h, steps), RL = rest.L || IDL, RR = rest.R || IDR;
  let op;
  if (w.moving) op = Object.assign({}, rest, { bend: w.bend, L: Object.assign({ hand: RL.hand }, w.arms.L), R: Object.assign({ hand: RR.hand }, w.arms.R), beltSw: -6 * w.dir,
    head: Object.assign({}, rest.head || {}, { gx: 3 * w.dir, wind: 1 }) });
  else { const k = T < t0 ? 0 : eio(pr(T, t1, 0.35)); op = Object.assign({}, rest, { bend: mixB(BEND.firme, rest.bend || BEND.firme, k), L: mixA({ u: 12, f: 10, hand: RL.hand }, RL, k), R: mixA({ u: -12, f: -10, hand: RR.hand }, RR, k) }); }
  return PL(figFn(op), T, w.cx, feetY, h, false, 7);
}
// mano ABIERTA empujando hacia adelante (Hadoken): dedos hacia arriba (up=1) o hacia abajo (up=-1), con la venda en la muñeca
function pushPalm(A, up, sk, glove) {
  const F = (x, len, w) => o(`M ${x - w} 0 L ${x - w} ${-len} C ${x - w} ${-len - w * 1.3} ${x + w} ${-len - w * 1.3} ${x + w} ${-len} L ${x + w} 0 Z`, sk[0], 2.2);
  let h = F(-15, 44, 6.2) + F(-4, 50, 6.4) + F(7, 47, 6.2) + F(17, 38, 5.6);
  h += o('M -22 -6 C -24 18 -18 34 0 36 C 18 34 26 18 24 -6 Z', sk[0], 2.4) + f('M 6 -4 L 24 -4 C 24 18 18 32 4 35 Z', sk[1], 'opacity=".45"');
  h += o('M -20 14 C -36 8 -44 -6 -40 -14 C -34 -16 -26 -6 -16 0 Z', sk[0], 2.2);                       // pulgar
  if (glove) h += o('M -22 30 L 24 30 L 22 52 L -20 52 Z', glove[0], 2.2);
  return g(`translate(${A.wr[0].toFixed(1)} ${A.wr[1].toFixed(1)}) rotate(${up > 0 ? -8 : 172}) translate(0 -41)`, h);
}
// pétalos/polvo NO van encima de la imagen (regla del proyecto): todo efecto va detrás de los personajes.

// ---------- personajes del video de Ken, con vida ----------
const MA = (T, op = {}) => masters(Object.assign({}, op, { head: Object.assign(alive(T, 1), op.head || {}) }));
const EL = (T, op = {}) => eliza(Object.assign({}, op, { head: Object.assign(alive(T, 3), op.head || {}) }));
const ME = (T, op = {}) => mel(Object.assign({ T }, op, { head: Object.assign(alive(T, 5), op.head || {}) }));
const KVPSY = (T, op = {}) => kenPsy(Object.assign({ T }, op, { head: Object.assign(alive(T, 4), { eye: '#d070ff', brow: 'angry' }, op.head || {}) }));
const KO = (T, op = {}) => kenOld(Object.assign({}, op, { head: Object.assign(alive(T, 4), op.head || {}) }));
const KT = (T, op = {}) => kenTux(Object.assign({}, op, { head: Object.assign(alive(T, 4), op.head || {}) }));
const GUARD = (T, sd = 0) => ({ L: sway({ u: 24, f: 150, hand: 'fist' }, T, sd), R: sway({ u: -24, f: -150, hand: 'fist' }, T, sd + 1) });
const OPEN2 = (T, sd = 0) => ({ L: sway({ u: 12, f: 6, hand: 'open' }, T, sd), R: sway({ u: -12, f: -6, hand: 'open' }, T, sd + 1) });
// periódico con el titular (la trampa)
const paper = () => rect(-120, -110, 240, 220, '#f4f0e4', 3, 4) + `<text x="0" y="-62" text-anchor="middle" font-family="Lilita" font-size="34" fill="#1a1a1a">DIARIO</text>` + ln('M -100 -46 L 100 -46', '#1a1a1a', 3) +
  `<text x="0" y="-8" text-anchor="middle" font-family="Lilita" font-size="30" fill="#b8222a">¡KEN MASTERS</text><text x="0" y="28" text-anchor="middle" font-family="Lilita" font-size="30" fill="#b8222a">CULPABLE!</text>` +
  [52, 70, 88].map((y) => ln(`M -100 ${y} L 100 ${y}`, '#9a968c', 4)).join('');
// Shoryuken con salto: devuelve brazos, salto y punto del puño (para el fuego)
function shoryu(T, ts, X, FY, H, fire = 0) {
  const jy = jumpY(T, ts, 0.8, 300), up = T > ts && T < ts + 0.8;
  const R = up ? { u: -168, f: -178, hand: 'fist' } : sway({ u: -24, f: -150, hand: 'fist' }, T), L = up ? { u: 30, f: 120, hand: 'fist' } : sway({ u: 24, f: 150, hand: 'fist' }, T, 1);
  const hp = handPt(1, R.u, R.f, X, FY, H, 40);
  return { jy, up, L, R, fx: hp[0], fy: hp[1] + jy };
}

// 1 · gancho: Ken frente a la mansión levanta el puño y se prende en fuego; cinturón de campeón y placa con el juego
shot(0, S0('Naces'), (T, t) => {
  const up = eio(pr(T, 0.2, 0.7)), R = mixA(sway(IDR, T), { u: -170, f: -176, hand: 'fist' }, up);
  let s = BG(bgMansion(T), grassFG(T)) + PL(KE(T, { bend: BEND.firme, L: mixA(IDL, { u: 24, f: 140, hand: 'fist' }, up), R, head: { mouth: up > 0.8 ? 'open' : 'smirk', brow: 'angry' } }), T, 540, 1660, 1040);
  const hp = handPt(1, R.u, R.f, 540, 1660, 1040, 40); s += fireFist(hp[0], hp[1] - 10, T, eio(pr(T, 0.8, 0.4)));
  s += champBelt(T, A('Ken') - 0.2, 540, 300, 'KEN', 'EL CAMPEÓN DE FUEGO') + metalPlate(T, A('Street') - 0.15, 540, 1800, 'STREET FIGHTER', 64);
  return pushP(s, t, 3.6, 1100);
});
// 2 · naces en Estados Unidos, en una familia riquísima: cuna de lujo
shot(S0('Naces'), S0('Tienes'), (T, t) => {
  const bob = Math.sin(T * 3) * 3;
  let s = BG(bgNursery(T)) + luxCrib(540, 1460, 1.6, T) + g(`translate(0 ${bob.toFixed(1)})`, basketBaby(540, 1380, 1.5, { open: true, noBasket: true })) + o('M 300 1384 L 780 1384 L 760 1430 L 320 1430 Z', '#f6f2ea', SW);
  s += badge(T, A('Estados') - 0.2, 'ESTADOS UNIDOS') + chip2(T, A('Naces') + 0.1, 540, 1780, 'TÚ', 'a los 0 años', 300);
  s += stamp(T, A('ricas') - 0.1, 540, 560, 'FAMILIA MILLONARIA', '#c8961e', -6, 70);
  return pushP(s, t, 4.6, 1300, 1.0, 1.05);
});
// 3 · tienes una mansión, mucho dinero y todo lo que pides (lista con ✓)
shot(S0('Tienes'), S0('Pero eres'), (T, t) => {
  let s = BG(bgMansion(T), grassFG(T)) + PL(KE(T, { kid: true, bend: BEND.apoyoIzq, L: sway(PA.cintura ? PA.cintura.L : IDL, T, 0, 0.4), R: sway(IDR, T, 1), head: { mouth: 'smile', gx: 2 } }), T, 540, 1740, 620);
  s += checkOK(T, 540, 330, 'LO TIENES TODO', [{ t: 'MANSIÓN', at: A('mansión') }, { t: 'DINERO', at: A('dinero') }, { t: 'TODO LO QUE PIDES', at: A('pides') }], 640);
  return pushP(s, t, 4.2, 1300);
});
// 4 · niño mimado y peleonero: cruza los brazos enojado y luego tira golpes al aire
shot(S0('Pero eres'), S0('Tu papá'), (T, t) => {
  const fight = T > A('peleonero') - 0.2, p1 = fight ? punch(T, 2.4) : 0, p2 = fight ? punch(T, 2.4, Math.PI) : 0;
  const L = fight ? mixA({ u: 24, f: 150, hand: 'fist' }, { u: 88, f: 90, hand: 'fist' }, p1) : sway(PA.cruzados.L, T, 0, 0.4), R = fight ? mixA({ u: -24, f: -150, hand: 'fist' }, { u: -88, f: -90, hand: 'fist' }, p2) : sway(PA.cruzados.R, T, 1, 0.4);
  let s = BG(bgMansion(T), grassFG(T)) + PL(KE(T, { kid: true, bend: fight ? BEND.guardia : BEND.apoyoIzq, L, R, head: { brow: 'angry', mouth: fight ? 'open' : 'flat', gx: 2 } }), T, 540, 1740, 640);
  s += stamp(T, A('mimado') - 0.1, 540, 420, 'MIMADO', '#c8961e', -6, 80) + stamp(T, A('peleonero') - 0.1, 540, 580, 'PELEONERO', '#d8312a', 5, 80);
  return pushP(s, t, 2.4, 1300);
});
// 5 · tu papá se cansa y te manda a Japón: entra caminando, señala el camino; tú, de brazos cruzados con tu maleta
shot(S0('Tu papá'), S0('a un dojo'), (T, t) => {
  const tp = A('manda') - 0.2, point = eio(pr(T, tp, 0.4));
  let s = BG(bgMansion(T), grassFG(T)) + PL(KE(T, { kid: true, bend: BEND.apoyoIzq, L: sway(PA.cruzados.L, T, 0, 0.4), R: sway(PA.cruzados.R, T, 1, 0.4), head: { brow: 'angry', mouth: 'flat', gx: 3 } }), T, 300, 1740, 600);
  s += rect(380, 1640, 120, 96, '#8a4a2a', 3, 10) + rect(420, 1620, 40, 24, '#5a2e1a', 3, 6) + ln('M 380 1688 L 500 1688', '#5a2e1a', 3);
  s += walkerFig((op) => MA(T, op), T, SHOTS[4].a + 0.1, tp - 0.3, 1340, 790, 1720, 1060, { bend: BEND.firme, L: mixA(sway({ u: 12, f: 6, hand: 'open' }, T), { u: 90, f: 96, hand: 'open' }, point), R: sway({ u: -12, f: -6, hand: 'open' }, T, 1), head: { gx: -3, brow: 'angry', mouth: T > A('cansa') - 0.2 && T < tp ? 'open' : 'flat' } }, 6);
  s += chip2(T, A('papá') - 0.1, 790, 520, 'TU PAPÁ', 'el señor Masters', 320) + badge(T, A('Japón') - 0.2, 'A JAPÓN');
  return pushP(s, t, 3.6, 1200);
});
// 6 · llegas al dojo de la montaña con el maestro Gouken: entras caminando con tu maleta… para aprender disciplina
shot(S0('a un dojo'), S0('Ahí conoces'), (T, t) => {
  const ta = A('Gouken') - 0.4, nod = Math.sin(pr(T, A('disciplina') - 0.1, 0.6) * Math.PI) * 3;
  let s = BG(bgDojo(T), grassFG(T)) + PL(GO(T, { bend: BEND.abierto, L: sway({ u: 13, f: 4, hand: 'open' }, T), R: sway({ u: -13, f: -4, hand: 'open' }, T, 1), head: { gx: 3, gy: nod, mouth: 'smile' } }), T, 300, 1720, 1020);
  s += walkerFig((op) => KE(T, op), T, SHOTS[5].a, ta, 1260, 780, 1740, 600, { kid: true, bend: BEND.firme, L: sway(IDL, T), R: sway(IDR, T, 1), head: { gx: -3, brow: 'angry', mouth: 'flat' } }, 8);
  s += chip2(T, A('dojo') - 0.1, 540, 420, 'UN DOJO', 'en la montaña', 300) + chip2(T, A('Gouken') - 0.1, 300, 560, 'GOUKEN', 'tu maestro', 280);
  s += stamp(T, A('disciplina') - 0.1, 600, 260, 'DISCIPLINA', '#2a64a8', -6, 76);
  return pushP(s, t, 5.2, 1200);
});
// 7 · ahí conoces a Ryu, un huérfano criado por el maestro
shot(S0('Ahí conoces'), S0('Al principio'), (T, t) => {
  let s = BG(bgDojo(T), grassFG(T)) + PL(GO(T, { bend: BEND.abierto, L: sway({ u: 13, f: 4, hand: 'open' }, T), R: sway({ u: -13, f: -4, hand: 'open' }, T, 1), head: { gx: -2, mouth: 'smile' } }), T, 540, 1500, 700);
  s += PL(RY(T, { kid: true, bend: BEND.firme, L: sway(IDL, T), R: sway(IDR, T, 1), head: { gx: 3 } }), T, 300, 1740, 620);
  s += PL(KE(T, { kid: true, bend: BEND.apoyoIzq, L: sway(PA.cruzados.L, T, 0, 0.4), R: sway(PA.cruzados.R, T, 1, 0.4), head: { gx: -3, brow: 'angry' } }), T, 780, 1740, 620);
  s += chip2(T, A('Ryu') - 0.1, 300, 900, 'RYU', 'un niño huérfano', 280) + popIn(T, A('crió') - 0.2, 540, 380, title(0, 0, 54, 'CRIADO POR EL MAESTRO', '#fbf0dc', 12));
  return pushP(s, t, 4.3, 1200);
});
// 8 · no se soportan… pero se vuelven hermanos de entrenamiento y mejores amigos: chocan los puños
shot(S0('Al principio'), S0('Aprendes a'), (T, t) => {
  const f = eio(pr(T, A('amigos') - 0.7, 0.5)), bump = eio(pr(T, A('amigos') - 0.3, 0.35)), hit = A('amigos') + 0.05;
  const xR = 330, xK = 750, H = 640, FY = 1740, my = f2s([640, 300], 540, FY, H)[1];
  const rR = mixA(sway(PA.cruzados.R, T, 1, 0.4), reach(1, [526, my], xR, FY, H, 1, 'fist'), f < 0.5 ? 0 : bump), rL = f < 0.5 ? sway(PA.cruzados.L, T, 0, 0.4) : sway(IDL, T);
  const kL = mixA(sway(PA.cruzados.L, T, 2, 0.4), reach(-1, [554, my], xK, FY, H, -1, 'fist'), f < 0.5 ? 0 : bump), kR = f < 0.5 ? sway(PA.cruzados.R, T, 3, 0.4) : sway(IDR, T, 3);
  const mad = T < A('pero', 2) - 0.2 + 0 * f, face = (sd) => ({ gx: mad ? -3 * sd : 3 * sd, brow: mad ? 'angry' : 'soft', mouth: mad ? 'flat' : T > hit ? 'smile' : 'open' });
  let s = BG(bgDojo(T), grassFG(T)) + PL(RY(T, { kid: true, bend: BEND.apoyoIzq, L: rL, R: rR, head: face(1) }), T, xR, FY, H);
  s += PL(KE(T, { kid: true, bend: BEND.apoyoIzq, L: kL, R: kR, head: face(-1) }), T, xK, FY, H);
  s += sparks(T, hit, 540, my + 10, 0.8);
  s += stamp(T, A('soportan') - 0.1, 540, 420, 'NO SE SOPORTAN', '#d8312a', -6, 76);
  s += chip2(T, A('hermanos') - 0.1, 540, 620, 'HERMANOS', 'de entrenamiento', 300) + popIn(T, A('amigos') - 0.2, 540, 760, title(0, 0, 66, 'MEJORES AMIGOS', '#fbf0dc', 12));
  return pushP(s, t, 7, 1200);
});
// 9 · el Hadoken: Ken a tres cuartos empuja con las dos palmas abiertas
shot(S0('Aprendes a'), S0('y una patada'), (T, t) => {
  const tc = A('energía') - 0.2, tt = A('Hadoken') - 0.35, th = eio(pr(T, tt, 0.22)), charge = pr(T, tc, 1.0), fly = pr(T, tt + 0.2, 0.9);
  const X = 300, FY = 1720, H = 1000, turn = eio(pr(T, SHOTS[8].a, 0.5));
  const back = [[570, 400], [588, 424]], front = [[772, 262], [910, 262]];
  const wp = (i) => [lerp(back[i][0], front[i][0], th), lerp(back[i][1], front[i][1], th)];
  const L = Object.assign(arm(-1, wp(0), -1), { hand: 'none' }), R = Object.assign(arm(1, wp(1), 1), { hand: 'none' });
  const GK = ['#2a2a30', '#18181c'], palms = (AL, AR) => pushPalm(AL, 1, SK_KEN, GK) + pushPalm(AR, 1, SK_KEN, GK);
  const fig = KE(T, { T, bend: BEND.apuntarBajo, L, R, extra: palms, head: { mouth: T > tt ? 'open' : 'flat', brow: 'angry', gx: 5 * turn }, beltSw: -8 * th });
  let s = BG(bgDojo(T), grassFG(T)) + SH(X, FY, 160) + place(breathe(g(`translate(640 0) scale(${(1 - 0.14 * turn).toFixed(3)} 1) translate(-640 0)`, fig), T), X, FY, H);
  const mid = f2s([wp(1)[0] * (1 - 0.14 * turn) + 640 * 0.14 * turn + 30, wp(1)[1] - 40], X, FY, H);
  if (charge > 0 && fly < 1) s += hadoken(T < tt + 0.2 ? mid[0] + 70 * th : lerp(mid[0] + 70, 1250, fly), mid[1], lerp(18, T < tt ? 40 : 70, charge), T);
  s += dust(T, tt, X, FY, 0.8) + chip2(T, A('Hadoken') - 0.1, 540, 420, 'HADOKEN', 'energía con las manos', 340);
  return pushP(s, t, 3.4, 1150);
});
// 10 · Tatsumaki: dobla la rodilla, estira la pierna de lado y patea dos veces con un saltito
shot(S0('y una patada'), S0('Pero tu golpe'), (T, t) => {
  const tk = A('patada') - 0.1, kp = pr(T, tk, 1.8), kicking = kp > 0 && kp < 1, c = (kp * 2) % 1;
  const ext = kicking ? (c < 0.3 ? 0 : c < 0.65 ? eio((c - 0.3) / 0.35) : 1 - eio((c - 0.65) / 0.35)) : 0, cham = kicking ? Math.sin(Math.PI * Math.min(1, c / 0.65)) : 0;
  const R = kicking ? { u: -50 - 20 * ext, f: -70 - 20 * ext, hand: 'fist' } : sway({ u: -24, f: -150, hand: 'fist' }, T);
  const L = kicking ? { u: 70 + 20 * ext, f: 100, hand: 'fist' } : sway({ u: 24, f: 150, hand: 'fist' }, T, 1);
  const bend = kicking ? { L: { h: 8, k: -18 }, R: { h: 84 * ext, k: -70 * cham * (1 - ext), lift: 50 * cham * (1 - ext) } } : BEND.guardia;
  const hop = kicking ? -26 * Math.sin(Math.PI * c) : 0, lean = kicking ? -10 * ext : 0;
  let s = BG(bgDojo(T), grassFG(T)) + SH(540, 1720, 160) + g(`translate(0 ${hop.toFixed(1)}) rotate(${lean.toFixed(2)} 540 1300)`, place(KE(T, { T, bend, L, R, head: { brow: 'angry', mouth: ext > 0.5 ? 'open' : 'flat' }, beltSw: -10 * ext }), 540, 1720, 1000));
  s += dust(T, tk + 0.9, 540, 1720, 0.7) + dust(T, tk + 1.8, 540, 1720, 0.7) + chip2(T, A('Tatsumaki') - 0.1, 540, 420, 'TATSUMAKI', 'patada giratoria', 320);
  return pushP(s, t, 3, 1150);
});
// 11 · tu golpe favorito, el Shoryuken: con el tiempo tu puño sale envuelto en fuego
shot(S0('Pero tu golpe'), S0('Ya de joven'), (T, t) => {
  const t1 = A('Shoryuken') - 0.25, t2 = A('fuego') - 0.4, ts = T < t2 - 0.1 ? t1 : t2, X = 540, FY = 1720, H = 1000;
  const sh = shoryu(T, ts, X, FY, H), fire = ts === t2 && sh.up ? 1 : 0;
  let s = BG(bgDojo(T), grassFG(T)) + (ts === t2 ? tint('#3a1a0a', 0.25 * eio(pr(T, t2 - 0.4, 0.4))) : '') + SH(X, FY, 160 * (1 - 0.4 * Math.abs(sh.jy) / 300));
  s += g(`translate(0 ${sh.jy.toFixed(1)})`, place(KE(T, { T, bend: sh.up ? BEND.firme : BEND.guardia, L: sh.L, R: sh.R, head: { brow: 'angry', mouth: sh.up ? 'open' : 'flat' }, beltSw: sh.up ? 10 : 0 }), X, FY, H));
  s += fireFist(sh.fx, sh.fy - 10, T, fire * eio(pr(T, t2, 0.15))) + dust(T, t1 + 0.8, X, FY) + dust(T, t2 + 0.8, X, FY);
  s += chip2(T, A('Shoryuken') - 0.1, 250, 760, 'SHORYUKEN', 'tu golpe favorito', 340) + popIn(T, A('fuego') - 0.1, 540, 520, title(0, 0, 70, 'PUÑO DE FUEGO', '#ffb04a', 12));
  return pushP(s, t, 7.2, 1150);
});
// 12 · ya de joven regresas a Estados Unidos: entras caminando a la mansión
shot(S0('Ya de joven'), S0('Entras'), (T, t) => {
  let s = BG(bgMansion(T), grassFG(T)) + walkerFig((op) => KE(T, op), T, SHOTS[11].a, SHOTS[11].b - 0.4, -260, 540, 1720, 1020, { bend: BEND.firme, L: sway(IDL, T), R: sway(IDR, T, 1), head: { mouth: 'smile' } }, 6);
  s += chip2(T, A('joven') - 0.1, 540, 520, 'TÚ', 'de joven', 240) + badge(T, A('Estados', 2) - 0.2, 'DE REGRESO A ESTADOS UNIDOS');
  return pushP(s, t, 2.5, 1150);
});
// 13 · campeonato nacional: lo ganas con un Shoryuken; ahora eres famoso (flashes de cámara)
shot(S0('Entras'), S0('Conoces', 2), (T, t) => {
  const ts = A('ganas') - 0.5, sh = shoryu(T, ts, 540, 1740, 1040);
  let s = BG(bgArena(T), stonesFG('#3a3046')) + SH(540, 1740, 170) + g(`translate(0 ${sh.jy.toFixed(1)})`, place(KE(T, { T, bend: sh.up ? BEND.firme : BEND.guardia, L: sh.L, R: sh.R, head: { brow: T > ts + 0.9 ? 'soft' : 'angry', mouth: sh.up ? 'open' : T > ts + 0.9 ? 'smile' : 'flat' } }), 540, 1740, 1040));
  s += fireFist(sh.fx, sh.fy - 10, T, sh.up ? 1 : 0) + dust(T, ts + 0.8, 540, 1740);
  s += stamp(T, A('campeonato') - 0.1, 540, 340, 'CAMPEONATO NACIONAL', '#2a64a8', -5, 60) + champBelt(T, ts + 0.9, 540, 560, 'CAMPEÓN', 'DE ESTADOS UNIDOS');
  for (let i = 0; i < 6; i++) { const k = pr(T, A('famoso') - 0.2 + i * 0.18, 0.15); if (k > 0 && k < 1) s += circ(120 + (i * 173) % 860, 1200 + (i * 97) % 300, 30 + 30 * k, '#ffffff', 0, OUT, `opacity="${(0.9 * (1 - k)).toFixed(2)}"`); }
  s += popIn(T, A('famoso') - 0.1, 540, 1830, title(0, 0, 76, '¡FAMOSO!', '#ffe07a', 12));
  return pushP(s, t, 5, 1150);
});
// 14 · conoces a Eliza, que no se impresiona con tu dinero
shot(S0('Conoces', 2), S0('y te casas'), (T, t) => {
  let s = BG(bgWedding(T), grassFG(T)) + PL(KE(T, { bend: BEND.firme, L: sway(IDL, T), R: sway({ u: -12, f: -6, hand: 'open' }, T, 1), head: { gx: 3, mouth: 'smirk' } }), T, 300, 1720, 1020);
  s += walkerFig((op) => EL(T, op), T, SHOTS[13].a, A('Eliza') - 0.1, 1300, 760, 1710, 960, { bend: BEND.firme, L: sway(PA.cruzados.L, T, 0, 0.4), R: sway(PA.cruzados.R, T, 1, 0.4), head: { gx: -3, mouth: T > A('impresiona') ? 'flat' : 'smile', brow: T > A('impresiona') ? 'up' : 'soft' } }, 6);
  s += chip2(T, A('Eliza') - 0.1, 760, 560, 'ELIZA', '', 240) + stamp(T, A('impresiona') - 0.1, 540, 360, 'NO LE IMPORTA TU DINERO', '#c8961e', -5, 52);
  return pushP(s, t, 3.6, 1150);
});
// 15 · y te casas con ella: tomados de la mano bajo el arco de flores
shot(S0('y te casas'), S0('Pero una'), (T, t) => {
  const xE = 370, xK = 720, mp = [548, 1150];
  const eR = reach(1, mp, xE, 1640, 960, 1, 'open'), kL = reach(-1, [mp[0] + 26, mp[1] + 4], xK, 1650, 1040, 1, 'open');
  let s = BG(bgWedding(T)) + PL(eliza({ bride: true, bend: BEND.firme, L: sway({ u: 12, f: 6, hand: 'open' }, T), R: eR, head: alive(T, 3, { gx: 4, mouth: 'smile' }) }), T, xE, 1640, 960);
  s += PL(KT(T, { bend: BEND.firme, L: kL, R: sway({ u: -12, f: -6, hand: 'open' }, T, 1), head: { gx: -4, mouth: 'smile' } }), T, xK, 1650, 1040);
  s += popIn(T, A('casas') - 0.1, 540, 300, title(0, 0, 80, 'TE CASAS', '#fbf0dc', 12));
  return pushP(s, t, 5.4, 1150);
});
// 16 · Shadaloo te secuestra: de noche en su base, el reflector te encuentra
shot(S0('Pero una'), S0('Su líder'), (T, t) => {
  const hit = A('secuestra') - 0.1, [dx, dy] = shake(T, hit, 14);
  let s = BG(bgShadaloo(T), stonesFG('#1e1c24')) + PL(KE(T, { T, bend: BEND.guardia, ...GUARD(T), head: { brow: T > hit ? 'up' : 'angry', mouth: T > hit ? 'open' : 'flat' } }), T, 540, 1740, 1000);
  s += badge(T, A('Shadaloo') - 0.3, 'SHADALOO · ORGANIZACIÓN CRIMINAL') + flash(T, hit, 0.3, '#a83ae8') + stamp(T, hit + 0.1, 540, 420, 'TE SECUESTRA', '#d8312a', -5, 80);
  return camP(s, t, 1.0 + 0.05 * eio(cl(t / 4)), 540, 1150, dx, dy);
});
// 17 · Bison te lava el cerebro con su poder psíquico: el aura morada te envuelve y tus ojos brillan
shot(S0('Su líder'), S0('y te obliga'), (T, t) => {
  const tb = A('Bison') - 0.1, k = eio(pr(T, A('cerebro') - 0.3, 1.0));
  let s = BG(bgShadaloo(T), stonesFG('#1e1c24')) + tint('#2a0a40', 0.35 * k) + psyAura(300, 1740, 980, T, k);
  const fig = k > 0.5 ? KVPSY(T, { bend: mixB(BEND.guardia, BEND.firme, k), L: sway(IDL, T), R: sway(IDR, T, 1), head: { gy: -2 } }) : KE(T, { T, bend: BEND.guardia, ...GUARD(T), head: { brow: 'up', mouth: 'open' } });
  s += PL(fig, T, 300, 1740, 980);
  s += walkerFig((op) => BI(T, op), T, SHOTS[16].a, tb, 1360, 820, 1740, 1060, { bend: BEND.abierto, L: mixA(sway({ u: 13, f: 4, hand: 'fist' }, T), { u: 80, f: 90, hand: 'open' }, k), R: sway({ u: -13, f: -4, hand: 'fist' }, T, 1), head: { gx: -3, mouth: 'smirk' } }, 6);
  if (k > 0) { const hp = handPt(-1, 80, 90, 820, 1740, 1060, 40); s += circ(hp[0], hp[1], 40 + 10 * Math.sin(T * 8), KV_PSY, 0, OUT, `opacity="${(0.45 * k).toFixed(2)}"`); }
  s += chip2(T, A('Bison') - 0.1, 820, 540, 'BISON', 'su líder', 240) + popIn(T, A('cerebro') - 0.1, 540, 360, title(0, 0, 60, 'TE LAVA EL CEREBRO', '#d8a0ff', 12));
  return pushP(s, t, 3.8, 1150);
});
// 18 · te obliga a pelear contra tu mejor amigo: tú (controlado) atacas, Ryu se cubre
shot(S0('y te obliga'), S0('Ryu no'), (T, t) => {
  const p = punch(T, 2.0), xK = 300, xR = 790, FY = 1740, H = 980, my = f2s([640, 290], 540, FY, H)[1];
  const fist = mixA({ u: -24, f: -150, hand: 'fist' }, reach(1, [610, my], xK, FY, H, 1, 'fist'), p);
  let s = BG(bgShadaloo(T), stonesFG('#1e1c24')) + tint('#2a0a40', 0.3) + psyAura(xK, FY, H, T, 0.9);
  s += PL(KVPSY(T, { bend: BEND.guardia, L: sway({ u: 22, f: 156, hand: 'fist' }, T, 1), R: fist, head: { mouth: p > 0.6 ? 'open' : 'flat', gx: 3 } }), T, xK, FY, H);
  s += PL(RY(T, { bend: BEND.guardia, L: reach(-1, [700, my - 20], xR, FY, H, -1, 'fist'), R: sway({ u: -40, f: -150, hand: 'fist' }, T, 1), head: { brow: 'up', mouth: 'open', gx: -3 } }), T, xR, FY, H);
  for (let k = 0; k < 6; k++) { const at = SHOTS[17].a + (0.25 + k) / 1.0; s += sparks(T, at, 680, my - 10, 0.6, '#d8a0ff'); }
  s += stamp(T, A('pelear') - 0.1, 540, 380, 'CONTRA TU MEJOR AMIGO', '#7a1aa8', -5, 56);
  return pushP(s, t, 3.6, 1150);
});
// 19 · Ryu no se rinde, te hace reaccionar (el aura se apaga) y juntos escapan
shot(S0('Ryu no'), S0('Pasan'), (T, t) => {
  const tr = A('reaccionar') - 0.2, k = 1 - eio(pr(T, tr, 0.8)), go = A('escapan') - 0.4;
  let s = BG(bgShadaloo(T), stonesFG('#1e1c24')) + tint('#2a0a40', 0.3 * k) + psyAura(330, 1740, 980, T, k);
  const kf = k > 0.5 ? KVPSY(T, { bend: BEND.firme, L: sway(IDL, T), R: sway(IDR, T, 1) }) : KE(T, { T, bend: BEND.firme, L: sway(IDL, T), R: sway(IDR, T, 1), head: { brow: 'up', mouth: T > tr + 1 ? 'smile' : 'open', gx: 3 } });
  s += T < go ? PL(kf, T, 330, 1740, 980) : walkerFig((op) => KE(T, op), T, go, go + 1.6, 330, 1500, 1740, 980, { bend: BEND.firme, L: IDL, R: IDR, head: { mouth: 'smile' } }, 6);
  s += T < go ? PL(RY(T, { bend: BEND.firme, L: sway(IDL, T), R: sway({ u: -40, f: -60, hand: 'open' }, T, 1), head: { gx: -3, mouth: T > tr ? 'smile' : 'open', brow: 'soft' } }), T, 760, 1740, 980) : walkerFig((op) => RY(T, op), T, go, go + 1.6, 760, 1930, 1740, 980, { bend: BEND.firme, L: IDL, R: IDR, head: { mouth: 'smile' } }, 6);
  s += stamp(T, A('rinde') - 0.1, 540, 380, 'RYU NO SE RINDE', '#2a8a4a', -5, 66) + stamp(T, A('escapan') - 0.1, 540, 560, 'JUNTOS ESCAPAN', '#2a64a8', 4, 66);
  return pushP(s, t, 3.8, 1150);
});
// 20 · pasan los años y nace tu hijo, Mel: Eliza y tú junto a la cuna
shot(S0('Pasan'), S0('Le enseñas'), (T, t) => {
  let s = BG(bgNursery(T)) + PL(EL(T, { bend: BEND.firme, L: sway({ u: 12, f: 6, hand: 'open' }, T), R: sway({ u: -12, f: -6, hand: 'open' }, T, 1), head: { gx: 4, gy: 2, mouth: 'smile' } }), T, 200, 1700, 960);
  s += luxCrib(540, 1540, 1.3, T) + basketBaby(540, 1476, 1.2, { open: true, noBasket: true }) + o('M 345 1486 L 735 1486 L 720 1520 L 360 1520 Z', '#f6f2ea', SW);
  s += PL(KE(T, { T, bend: BEND.firme, L: sway({ u: 12, f: 6, hand: 'open' }, T), R: sway({ u: -12, f: -6, hand: 'open' }, T, 1), head: { gx: -4, gy: 2, mouth: 'smile', brow: 'soft' } }), T, 880, 1700, 1020);
  s += stamp(T, A('Pasan') - 0.1, 540, 360, 'PASAN LOS AÑOS', '#5a5a6a', -5, 66) + chip2(T, A('Mel') - 0.1, 540, 1200, 'MEL', 'tu hijo', 220);
  return pushP(s, t, 2.6, 1200);
});
// 21 · le enseñas a pelear como tu maestro te enseñó a ti: los dos lanzan golpes juntos
shot(S0('Le enseñas'), S0('Hasta que'), (T, t) => {
  const p1 = punch(T, 1.8), p2 = punch(T, 1.8, Math.PI);
  const arms = (sd) => ({ L: mixA({ u: 24, f: 150, hand: 'fist' }, { u: 88, f: 90, hand: 'fist' }, p1), R: mixA({ u: -24, f: -150, hand: 'fist' }, { u: -88, f: -90, hand: 'fist' }, p2) });
  let s = BG(bgMansion(T), grassFG(T)) + PL(KE(T, { T, bend: BEND.guardia, ...arms(0), head: { brow: 'soft', mouth: 'smile', gx: 3 } }), T, 330, 1720, 1020);
  s += PL(ME(T, { bend: BEND.guardia, ...arms(1), head: { brow: 'angry', mouth: p1 > 0.6 ? 'open' : 'flat', gx: -2 } }), T, 790, 1740, 600);
  s += popIn(T, A('maestro', 3) - 0.2, 540, 360, title(0, 0, 54, 'COMO TU MAESTRO A TI', '#fbf0dc', 12));
  return pushP(s, t, 3.2, 1150);
});
// 22 · alguien te tiende una trampa: el periódico te acusa de un ataque que no hiciste
shot(S0('Hasta que'), S0('Pierdes'), (T, t) => {
  const tn = A('acusan') - 0.2;
  let s = BG(bgCity(T), stonesFG('#1a1a22')) + PL(KO(T, { bend: BEND.firme, L: sway(IDL, T), R: sway(IDR, T, 1), head: { brow: T > tn ? 'up' : 'angry', mouth: T > tn ? 'open' : 'flat', gx: 3 } }), T, 300, 1740, 1000);
  s += card(T, tn, 760, 980, 5, paper(), 'TE ACUSAN', 'de un ataque que no hiciste', 300, 300);
  s += stamp(T, A('trampa') - 0.1, 540, 380, 'UNA TRAMPA', '#d8312a', -5, 80);
  return pushP(s, t, 4, 1150);
});
// 23 · pierdes tu empresa, tu casa y tu dinero: la lista del principio se tacha
shot(S0('Pierdes'), S0('Para proteger'), (T, t) => {
  let s = BG(bgCity(T), stonesFG('#1a1a22')) + PL(KO(T, { bend: BEND.cansado, L: sway(IDL, T), R: sway(IDR, T, 1), head: { brow: 'soft', gy: 3, mouth: 'flat' } }), T, 540, 1740, 1000);
  s += checklist(T, 540, 330, 'LO QUE TENÍAS', [{ t: 'TU EMPRESA', at: A('Pierdes') - 0.4, strike: A('empresa') + 0.2 }, { t: 'MANSIÓN', at: A('Pierdes') - 0.3, strike: A('casa') + 0.2 }, { t: 'DINERO', at: A('Pierdes') - 0.2, strike: A('dinero', 3) + 0.2 }]);
  return pushP(s, t, 3.2, 1300);
});
// 24 · para proteger a tu familia te escondes: fugitivo bajo la lluvia, con la foto de Eliza y Mel
shot(S0('Para proteger'), S0('Pero no te'), (T, t) => {
  const photo = g('translate(-60 30) scale(.9)', headCard(elizaHead, {}, 1.0)) + g('translate(70 60) scale(.7)', headCard((h) => kidHead(Object.assign({ eye: '#3a5a7a', browC: '#9a7030' }, h)) + spikyHair(MEL_HAIR, 7, 16), {}, 1.0));
  let s = BG(bgCity(T), stonesFG('#1a1a22')) + PL(KO(T, { bend: BEND.apoyoIzq, L: sway(IDL, T), R: sway(IDR, T, 1), head: { brow: 'soft', gx: 3, gy: 2 } }), T, 330, 1740, 1000);
  s += card(T, A('familia') - 0.2, 780, 900, 5, photo, 'TU FAMILIA', 'a salvo', 300, 300);
  s += stamp(T, A('fugitivo') - 0.1, 540, 380, 'FUGITIVO', '#d8312a', -6, 90);
  return pushP(s, t, 3.7, 1150);
});
// 25 · pero no te rindes: entrenas en secreto en el callejón y buscas al verdadero culpable
shot(S0('Pero no te'), S0('Y Ryu'), (T, t) => {
  const p1 = punch(T, 1.8), p2 = punch(T, 1.8, Math.PI);
  let s = BG(bgCity(T), stonesFG('#1a1a22')) + PL(KO(T, { bend: BEND.guardia, L: mixA({ u: 24, f: 150, hand: 'fist' }, { u: 88, f: 90, hand: 'fist' }, p1), R: mixA({ u: -24, f: -150, hand: 'fist' }, { u: -88, f: -90, hand: 'fist' }, p2), head: { brow: 'angry', mouth: 'flat' } }), T, 540, 1740, 1040);
  s += stamp(T, A('rindes') - 0.1, 540, 360, 'NO TE RINDES', '#2a8a4a', -5, 76) + chip2(T, A('culpable') - 0.2, 540, 560, 'BUSCAS', 'al verdadero culpable', 320);
  return pushP(s, t, 3.6, 1150);
});
// 26 · y Ryu, como siempre, está de tu lado: entra caminando y chocan los puños
shot(S0('Y Ryu'), S0('Nada mal'), (T, t) => {
  const tr = A('lado') - 0.2, bump = eio(pr(T, tr, 0.35)), xK = 330, xR = 750, H = 1000, FY = 1740, my = f2s([640, 300], 540, FY, H)[1];
  let s = BG(bgCity(T), stonesFG('#1a1a22')) + PL(KO(T, { bend: BEND.firme, L: sway(IDL, T), R: mixA(sway(IDR, T, 1), reach(1, [522, my], xK, FY, H, 1, 'fist'), bump), head: { gx: 3, mouth: T > tr ? 'smile' : 'flat', brow: 'soft' } }), T, xK, FY, H);
  s += walkerFig((op) => RY(T, op), T, SHOTS[25].a, tr - 0.2, 1320, xR, FY, H, { bend: BEND.firme, L: mixA(sway(IDL, T), reach(-1, [558, my], xR, FY, H, -1, 'fist'), bump), R: sway(IDR, T, 1), head: { gx: -3, mouth: 'smile' } }, 6);
  s += sparks(T, tr + 0.35, 540, my, 0.8) + chip2(T, A('Ryu', 3) - 0.1, 750, 560, 'RYU', 'siempre de tu lado', 300);
  return pushP(s, t, 3, 1150);
});
// 27 · cierre: naciste con todo, lo perdiste todo y seguiste peleando; lista final ✓
shot(S0('Nada mal'), DUR, (T, t) => {
  const up = eio(pr(T, A('Shoryuken', 2) - 0.6, 0.6)), R = mixA(sway({ u: -24, f: -140, hand: 'fist' }, T, 1), { u: -170, f: -176, hand: 'fist' }, up);
  let s = BG(bgDojo(T), grassFG(T)) + tint('#000', 0.3) + PL(KE(T, { T, bend: BEND.guardia, L: sway({ u: 30, f: 150, hand: 'fist' }, T), R, head: { mouth: up > 0.5 ? 'open' : 'smirk' } }), T, 540, 1820, 860);
  const hp = handPt(1, R.u, R.f, 540, 1820, 860, 40); s += fireFist(hp[0], hp[1] - 10, T, 0.85 * up);
  s += popIn(T, A('Nada') + 0.1, 540, 300, title(0, 0, 60, 'NACISTE CON TODO,', '#fbf0dc', 12) + title(0, 80, 60, 'LO PERDISTE TODO…', '#c8b878', 12));
  s += checkOK(T, 540, 560, '', [{ t: 'UN HERMANO PARA SIEMPRE', at: A('hermano') }, { t: 'UNA FAMILIA QUE TE ESPERA', at: A('una familia') }, { t: 'EL SHORYUKEN MÁS ARDIENTE', at: A('Shoryuken', 2) }], 900);
  s += blackOut(T, DUR - 0.8, 0.6);
  return pushP(s, t, 12, 1100);
});
