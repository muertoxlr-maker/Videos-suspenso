// «¿Qué pasaría si nacieras como Chun-Li?» — tomas CON movimiento. Los tiempos salen de la voz con A('frase', n) (ver ../../comun/comun.js).
// Cada toma: shot(S0('frase con que empieza'), S0('frase de la siguiente'), (T, t) => svg).
const DUR = 102.9; // voz apretada (102.06 s) + 0.8 s
cargarPalabras('/chunli/audio/words_final.json');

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
// ---------- personajes del video de Chun-Li, con vida ----------
const CL = (T, op = {}) => chunli(Object.assign({ T }, op, { head: Object.assign({ T }, alive(T, 0), op.head || {}) }));
const DO = (T, op = {}) => dorai(Object.assign({}, op, { head: Object.assign(alive(T, 1), op.head || {}) }));
const LF = (T, op = {}) => lifen(Object.assign({}, op, { head: Object.assign(alive(T, 5), op.head || {}) }));
const GUARD = (T, sd = 0) => ({ L: sway({ u: 40, f: 120, hand: 'open' }, T, sd), R: sway({ u: -30, f: -150, hand: 'fist' }, T, sd + 1) });
const CRUZ = (T, sd = 0) => ({ L: sway(PA.cruzados.L, T, sd, 0.4), R: sway(PA.cruzados.R, T, sd + 1, 0.4) });
const OPEN2 = (T, sd = 0) => ({ L: sway({ u: 12, f: 6, hand: 'open' }, T, sd), R: sway({ u: -12, f: -6, hand: 'open' }, T, sd + 1) });
// patada de lado (pierna derecha hacia la derecha de la pantalla): 0 = guardia, 1 = pierna estirada
const kickK = (T, t0, n, per = 0.8) => { const p = (T - t0) / per; if (p < 0 || p >= n) return 0; const c = p % 1; return c < 0.25 ? eio(c / 0.25) : c < 0.55 ? 1 : 1 - eio((c - 0.55) / 0.45); };
const kickBend = (k) => mixB(BEND.guardia, CL_KICK, k);
const kickArms = (T, k) => ({ L: mixA(sway({ u: 40, f: 120, hand: 'open' }, T), { u: 70, f: 100, hand: 'fist' }, k), R: mixA(sway({ u: -30, f: -150, hand: 'fist' }, T, 1), { u: -24, f: -160, hand: 'fist' }, k) });
const smallBadge = (T, at, x, y, k, name, sub) => g(`translate(${x} ${y}) scale(${k}) translate(${-x} ${-y})`, detBadge(T, at, x, y, name, sub));

// 1 · gancho: Chun-Li en guardia en el patio chino; placa de detective con su nombre y placa de metal con el juego
shot(0, S0('Naces'), (T, t) => {
  let s = BG(bgCourtyard(T), stonesFG('#7a6a56')) + PL(CL(T, { bend: BEND.guardia, ...GUARD(T), head: { mouth: 'smirk', brow: 'angry' } }), T, 540, 1680, 1000);
  s += detBadge(T, A('Chun-Li') - 0.2, 540, 360, 'CHUN-LI', 'DETECTIVE · INTERPOL') + metalPlate(T, A('Street') - 0.15, 540, 1810, 'STREET FIGHTER', 64);
  return pushP(s, t, 3.9, 1100);
});
// 2 · naces en China: bebé en su canasta en el patio
shot(S0('Naces'), S0('Tu papá'), (T, t) => {
  const bob = Math.sin(T * 3) * 3;
  let s = BG(bgCourtyard(T)) + g(`translate(0 ${bob.toFixed(1)})`, basketBaby(540, 1460, 1.6, { open: true }));
  s += badge(T, A('China') - 0.2, 'CHINA') + chip2(T, A('Naces') + 0.1, 540, 1780, 'TÚ', 'a los 0 años', 300);
  return pushP(s, t, 1.3, 1300, 1.0, 1.04);
});
// 3 · tu papá, Dorai: detective de la policía y gran maestro de kung fu (entra caminando junto a tu canasta)
shot(S0('Tu papá'), S0('Desde'), (T, t) => {
  const ta = A('Dorai') + 0.2, kf = eio(pr(T, A('kung') - 0.3, 0.4));
  let s = BG(bgCourtyard(T) + warmth('#ff9a40', 0.4) + lglow(540, 980, 460, 'W', 0.6) + lglow(265, 950, 120, 'F', 0.7) + lglow(815, 950, 120, 'F', 0.7), stonesFG('#7a6a56')) + basketBaby(300, 1560, 1.0, { open: true });
  s += walkerFig((op) => DO(T, op), T, SHOTS[2].a, ta, 1320, 740, 1720, 1040, { bend: BEND.firme, L: mixA(sway({ u: 12, f: 6, hand: 'open' }, T), PA.cruzados.L, kf), R: mixA(sway({ u: -12, f: -6, hand: 'open' }, T, 1), PA.cruzados.R, kf), head: { gx: -3, mouth: 'smile' } }, 6);
  s += lglow(1080, 700, 700, 'W', 0.2);
  s += chip2(T, A('Dorai') - 0.1, 740, 560, 'DORAI', 'tu papá', 240) + stamp(T, A('detective') - 0.1, 540, 300, 'DETECTIVE', '#2a64a8', -5, 76);
  s += popIn(T, A('kung') - 0.2, 540, 1830, title(0, 0, 56, 'MAESTRO DE KUNG FU', '#fbf0dc', 12));
  return pushP(s, t, 4.1, 1200) + lzPost({ vig: 0.5 });
});
// 4 · desde muy pequeña te despierta antes del amanecer: aún de noche, tú llegas caminando, él te espera
shot(S0('Desde'), S0('Mientras'), (T, t) => {
  let s = BG(bgCourtyard(T, 0.3), stonesFG('#5a5060')) + PL(DO(T, { bend: BEND.firme, ...CRUZ(T), head: { gx: 3, mouth: 'smile' } }), T, 300, 1700, 1040);
  s += walkerFig((op) => CL(T, op), T, SHOTS[3].a + 0.2, A('amanecer') - 0.2, 1300, 720, 1730, 600, { kid: true, bend: BEND.firme, L: sway(IDL, T), R: sway(IDR, T, 1), head: { gx: -3, brow: 'soft', mouth: T > A('entrenar') ? 'smile' : 'flat' } }, 6);
  s += stamp(T, A('amanecer') - 0.1, 540, 340, 'ANTES DEL AMANECER', '#c8961e', -5, 62) + chip2(T, A('pequeña') - 0.1, 720, 900, 'TÚ', 'muy pequeña', 240);
  return pushP(s, t, 3.7, 1200);
});
// 5 · mientras otros niños juegan, tú pateas el poste de madera una y otra vez
shot(S0('Mientras'), S0('Tu papá te enseña'), (T, t) => {
  const t0 = A('pateas') - 0.2, k = kickK(T, t0, 7, 0.85), hit = k > 0.9 ? 1 : 0, FY = 1730;
  let s = BG(bgCourtyard(T, 0.6), stonesFG('#7a6a56')) + PL(DO(T, { bend: BEND.firme, ...CRUZ(T), head: { gx: 3, mouth: 'smile' } }), T, 260, 1700, 1040);
  s += woodPost(860, FY, 1, hit) + SH(640, FY, 110) + place(breathe(CL(T, { kid: true, bend: kickBend(k), ...kickArms(T, k), head: { gx: 3, brow: 'angry', mouth: k > 0.6 ? 'open' : 'flat' } }), T, 640, 708, 0.006, 3), 640, FY, 600);
  for (let i = 0; i < 7; i++) s += dust(T, t0 + 0.85 * i + 0.25, 800, 1520, 0.4);
  s += stamp(T, A('vez') - 0.1, 540, 340, 'UNA Y OTRA VEZ', '#d8312a', -5, 72);
  s += popIn(T, A('piernas') - 0.1, 540, 520, title(0, 0, 52, 'LAS PIERNAS MÁS FUERTES', '#fbf0dc', 12) + title(0, 64, 40, 'de tu escuela', '#c8b878', 10));
  return pushP(s, t, 8.2, 1250);
});
// 6 · tu papá te enseña algo más importante que pelear: proteger a los demás
shot(S0('Tu papá te enseña'), S0('Por eso'), (T, t) => {
  // PRIMER PLANO: la cara de la niña escuchando; el fondo y el hombro de su papá (muy cerca de la cámara) salen borrosos
  const nod = Math.sin(pr(T, A('proteger') + 0.2, 0.8) * Math.PI) * 3;
  let s = BG(blurG(bgCourtyard(T, 0.6) + lglow(265, 950, 120, 'F', 0.7) + lglow(815, 950, 120, 'F', 0.7), 10));
  s += SH(620, 2560, 500) + place(breathe(CL(T, { kid: true, bend: BEND.firme, L: sway(IDL, T), R: sway(IDR, T, 1), head: { gx: -4, gy: -3 + nod, brow: 'soft', mouth: T > A('proteger') ? 'smile' : 'flat' } }), T, 640, 708, 0.006, 2), 620, 2560, 1900);
  s += blurG(place(DO(T, { bend: BEND.firme, L: sway(IDL, T, 0, 0.3), R: sway(IDR, T, 1, 0.3), head: { gx: 3 } }), -60, 3300, 2900), 10);
  s += warmth('#ff9a40', 0.3) + lglow(900, 500, 600, 'W', 0.3);
  s += chip2(T, A('pelear') - 0.2, 540, 240, 'MÁS IMPORTANTE', 'que pelear', 320) + popIn(T, A('proteger') - 0.1, 540, 400, title(0, 0, 62, 'PROTEGER A LOS DEMÁS', '#ffe07a', 12));
  return pushP(s, t, 4.5, 1100, 1.0, 1.04) + lzPost({ vig: 0.55 });
});
// 7 · por eso sueñas con ser policía como él: burbuja de sueño con la placa
shot(S0('Por eso'), S0('Ya de joven'), (T, t) => {
  const kb = eio(pr(T, A('sueñas') - 0.2, 0.4));
  let s = BG(bgCourtyard(T, 0.6), stonesFG('#7a6a56')) + PL(CL(T, { kid: true, bend: BEND.firme, ...CRUZ(T), head: { gx: 2, gy: -4, brow: 'soft', mouth: 'smile' } }), T, 540, 1740, 640);
  if (kb > 0) { for (const [x, y, r] of [[600, 1000, 16], [640, 930, 24]]) s += circ(x, y, r * kb, '#ffffff', 3, OUT); s += g(`translate(540 560) scale(${kb.toFixed(3)}) translate(-540 -560)`, ell(540, 560, 300, 260, '#ffffff', 4, OUT)); }
  s += smallBadge(T, A('sueñas') + 0.2, 540, 560, 0.85, 'POLICÍA', 'como tu papá');
  return pushP(s, t, 2.2, 1200);
});
// 8 · ya de joven lo logras: entras caminando a la oficina de la Interpol
shot(S0('Ya de joven'), S0('Entras a la'), (T, t) => {
  let s = BG(bgOffice(T)) + walkerFig((op) => CL(T, op), T, SHOTS[7].a, SHOTS[7].b - 0.5, -260, 480, 1700, 980, { bend: BEND.firme, L: sway(IDL, T), R: sway(IDR, T, 1), head: { mouth: 'smile' } }, 6);
  s += chip2(T, A('joven') - 0.1, 480, 500, 'TÚ', 'de joven', 240) + stamp(T, A('logras') - 0.1, 540, 300, '¡LO LOGRAS!', '#2a8a4a', -5, 80);
  return pushP(s, t, 2, 1150);
});
// 9 · entras a la Interpol: una de las detectives más jóvenes del mundo
shot(S0('Entras a la'), S0('Pero un'), (T, t) => {
  const up = eio(pr(T, A('Interpol') - 0.1, 0.5));
  let s = BG(bgOffice(T)) + PL(CL(T, { bend: BEND.firme, L: sway(PA.cintura.L, T, 0, 0.3), R: mixA(sway(IDR, T, 1), { u: -40, f: -150, hand: 'fist' }, up), head: { mouth: 'smirk', gx: -2 } }), T, 480, 1700, 980);
  s += detBadge(T, A('Interpol') - 0.2, 540, 360, 'INTERPOL', 'DETECTIVE CHUN-LI') + stamp(T, A('jóvenes') - 0.1, 540, 620, 'DE LAS MÁS JÓVENES', '#c8961e', 5, 56);
  return pushP(s, t, 4.5, 1150);
});
// 10 · tu papá sale a investigar a Shadaloo: se despide y sale caminando; tú lo ves irse
shot(S0('Pero un'), S0('y nunca'), (T, t) => {
  const go = A('sale') - 0.1;
  let s = BG(bgCourtyard(T, 0.3), stonesFG('#5a5060')) + PL(CL(T, { bend: BEND.firme, L: sway(IDL, T), R: sway(IDR, T, 1), head: { gx: 4, brow: 'soft' } }), T, 300, 1720, 980);
  s += walkerFig((op) => DO(T, op), T, go, go + 3.6, 740, 1420, 1720, 1040, { bend: BEND.firme, L: sway({ u: 12, f: 6, hand: 'open' }, T), R: sway({ u: -12, f: -6, hand: 'open' }, T, 1), head: { gx: 3, mouth: 'smile' } }, 8);
  s += chip2(T, A('investigar') - 0.1, 540, 360, 'TU PAPÁ', 'sale a investigar', 320) + badge(T, A('Shadaloo') - 0.3, 'SHADALOO · ORGANIZACIÓN CRIMINAL');
  return pushP(s, t, 4.3, 1200);
});
// 11 · y nunca regresa: el patio vacío de noche
shot(S0('y nunca'), S0('Buscas'), (T, t) => {
  let s = BG(bgCourtyard(T, 0.1), stonesFG('#4a4050')) + greyIf(0.3, PL(CL(T, { bend: BEND.cansado, L: sway(IDL, T, 0, 0.4), R: sway(IDR, T, 1, 0.4), head: { gx: 4, gy: 3, brow: 'soft', mouth: 'flat' } }), T, 420, 1720, 980));
  s += stamp(T, A('regresa') - 0.2, 540, 380, 'NUNCA REGRESA', '#d8312a', -6, 84);
  return pushP(s, t, 1.7, 1200);
});
// 12 · buscas pistas durante años, sin descansar: la pizarra con hilos rojos
shot(S0('Buscas'), S0('Al final'), (T, t) => {
  // de noche en la oficina: solo la lámpara del escritorio y la luz azul de la ventana
  const pt = eio(pr(T, A('pistas') - 0.3, 0.5));
  const lamp = o('M 1000 1180 L 1050 1180 L 1044 1166 L 1006 1166 Z', '#2a2a30', 3) + ln('M 1026 1166 L 1036 1080 L 1004 1046', '#2a2a30', 7) + o('M 960 1056 L 1010 1016 L 1046 1060 L 994 1102 Z', '#3a6a4a', 3);
  let s = BG(bgOffice(T) + lamp + grade('#26345a', 0.55) + lglow(810, 480, 420, 'C', 0.35), stonesFG('#2a2e38')) + PL(CL(T, { bend: BEND.firme, L: sway(PA.cintura.L, T, 0, 0.3), R: mixA(sway(IDR, T, 1), { u: -60, f: -150, hand: 'open' }, pt), head: { gx: -3, brow: 'angry' } }), T, 380, 1700, 980);
  s += grade('#26345a', 0.22) + cone(980, 1090, 30, 200, 90, 0.8) + lglow(990, 1110, 360, 'W', 0.55) + lglow(600, 1000, 520, 'W', 0.22);
  s += blurG(o('M 860 1810 L 1120 1790 L 1120 1960 L 840 1960 Z', '#5a4a3a', 4) + o('M 900 1850 L 1120 1836 L 1120 1960 L 890 1960 Z', '#a89a84', 3), 16);
  s += chip2(T, A('pistas') - 0.1, 540, 300, 'BUSCAS PISTAS', 'durante años', 320) + stamp(T, A('descansar') - 0.1, 600, 460, 'SIN DESCANSAR', '#d8312a', 5, 62);
  return pushP(s, t, 3, 1150) + lzPost({ vig: 0.65 });
});
// 13 · al final descubres al culpable: Bison, el líder de Shadaloo
shot(S0('Al final'), S0('Para llegar'), (T, t) => {
  const tb = A('Bison') - 0.2;
  let s = BG(bgOffice(T)) + PL(CL(T, { bend: BEND.guardia, L: sway({ u: 40, f: 120, hand: 'fist' }, T), R: sway({ u: -30, f: -150, hand: 'fist' }, T, 1), head: { gx: 3, brow: 'angry', mouth: T > tb ? 'open' : 'flat' } }), T, 300, 1720, 980);
  s += card(T, tb, 770, 960, 5, g('scale(.9)', headCard(bisonHead, {}, 1.0)), 'BISON', 'el líder de Shadaloo', 300, 300);
  s += stamp(T, A('culpable') - 0.1, 540, 360, 'EL CULPABLE', '#d8312a', -5, 80);
  return pushP(s, t, 4.2, 1150);
});
// 14 · para llegar hasta él entras a un torneo mundial: entras caminando a la arena
shot(S0('Para llegar'), S0('Los peleadores'), (T, t) => {
  let s = BG(bgArena(T), stonesFG('#3a3046')) + walkerFig((op) => CL(T, op), T, SHOTS[13].a, SHOTS[13].b - 0.6, -260, 540, 1720, 1000, { bend: BEND.guardia, ...GUARD(T), head: { brow: 'angry', mouth: 'smirk' } }, 6);
  s += stamp(T, A('torneo') - 0.1, 540, 360, 'TORNEO MUNDIAL', '#2a64a8', -5, 72);
  return pushP(s, t, 3.7, 1150);
});
// 15 · los peleadores enormes se ríen… pero los dejas en el suelo: patada, destello y corte (no cae resbalando)
shot(S0('Los peleadores'), S0('Lanzas'), (T, t) => {
  const tk = A('dejas') - 0.3, k = kickK(T, tk, 1, 0.9), hitAt = tk + 0.25, gone = T > hitAt + 0.15, FY = 1730;
  let s = BG(bgArena(T), stonesFG('#3a3046')) + PL(CL(T, { bend: kickBend(k), ...kickArms(T, k), head: { brow: 'angry', mouth: k > 0.5 ? 'open' : 'smirk', gx: 3 } }), T, 330, FY, 960);
  if (!gone) s += PL(SG(T, { bend: BEND.abierto, L: sway({ u: 14, f: 8, hand: 'fist' }, T), R: sway({ u: -14, f: -8, hand: 'fist' }, T, 1), head: { gx: -3, mouth: 'open', brow: T > A('ríen') ? 'up' : 'angry' } }), T, 850, FY, 1140);
  s += grade('#4a3070', 0.3) + [140, 410, 680, 950].map((x) => lglow(x, 300, 160, 'W', 0.7)).join('') + lglow(540, 1480, 560, 'C', 0.3);
  s += blurG([0, 1, 2, 3, 4, 5, 6, 7].map((k) => { const x = -20 + k * 160 + (k % 2) * 30, y = 1880 + (k % 3) * 22; return circ(x, y - 70, 64, '#0c0814') + o(`M ${x - 120} 1990 C ${x - 110} ${y - 20} ${x + 110} ${y - 20} ${x + 120} 1990 Z`, '#0c0814', 0); }).join(''), 10);
  s += sparks(T, hitAt, 690, 1300, 1) + dust(T, hitAt + 0.1, 850, FY, 1.2) + flash(T, hitAt, 0.25, '#ffffff');
  s += stamp(T, A('ríen') - 0.1, 540, 330, 'SE RÍEN DE TI', '#5a5a6a', -5, 70) + popIn(T, hitAt + 0.3, 760, 900, title(0, 0, 90, 'K.O.', '#ffe07a', 14));
  s += popIn(T, A('uno tras') - 0.1, 540, 520, title(0, 0, 54, 'UNO TRAS OTRO', '#fbf0dc', 12));
  return pushP(s, t, 4.8, 1150) + lzPost({ vig: 0.55 });
});
// 16 · patadas tan rápidas que parecen relámpagos
shot(S0('Lanzas'), S0('Giras'), (T, t) => {
  const t0 = SHOTS[15].a + 0.3, k = kickK(T, t0, 9, 0.38), FY = 1730;
  let s = BG(bgArena(T), stonesFG('#3a3046')) + tint('#0a1a3a', 0.2) + PL(CL(T, { bend: kickBend(k), ...kickArms(T, k), head: { brow: 'angry', mouth: 'open', gx: 3 } }), T, 380, FY, 1000);
  for (let i = 0; i < 9; i++) { const at = t0 + i * 0.38 + 0.1, p = pr(T, at, 0.22); if (p > 0 && p < 1) { const y = 1290 + ((i * 37) % 60) - 30; s += ln(`M 760 ${y} L 810 ${y - 40} L 790 ${y - 10} L 860 ${y - 60}`, '#ffe07a', 7, `opacity="${(1 - p).toFixed(2)}"`); } }
  s += popIn(T, A('relámpagos') - 0.2, 540, 360, title(0, 0, 64, 'COMO RELÁMPAGOS', '#ffe07a', 12));
  return pushP(s, t, 3.8, 1150);
});
// 17 · Spinning Bird Kick: de cabeza con las piernas abiertas, gira como helicóptero y cruza la arena
shot(S0('Giras'), S0('Y aprendes'), (T, t) => {
  const p = pr(T, SHOTS[16].a + 0.3, 4.4), x = lerp(320, 760, Math.sin(Math.PI * p) * 0 + eio(p)), sp = Math.cos(T * Math.PI * 2 * 1.2);
  const fig = CL(T, { bend: { L: { h: -80 }, R: { h: -80 } }, bird: true, L: { u: 96, f: 96, hand: 'fist' }, R: { u: -96, f: -96, hand: 'fist' }, head: { brow: 'angry', mouth: 'open' } });
  let s = BG(bgArena(T), stonesFG('#3a3046')) + SH(x, 1740, 200);
  for (let i = 0; i < 3; i++) s += ell(x, 760 + i * 60, 360 - i * 40, 40, 'none', 4, '#ffffff', `opacity="${(0.35 - i * 0.08).toFixed(2)}"`);
  s += g(`translate(${x} 0) scale(${(0.55 + 0.45 * Math.abs(sp)).toFixed(3)} 1) translate(${-x} 0)`, g(`rotate(180 ${x} 1100)`, place(fig, x, 1700, 1000)));
  s += chip2(T, A('Spinning') - 0.1, 540, 1840, 'SPINNING BIRD KICK', 'como un helicóptero', 420);
  return pushP(s, t, 5.2, 1150);
});
// 18 · Kikoken: empujas con las dos palmas abiertas y sale la energía
shot(S0('Y aprendes'), S0('Por fin'), (T, t) => {
  const tc = A('energía') - 0.2, tt = A('Kikoken') - 0.35, th = eio(pr(T, tt, 0.22)), charge = pr(T, tc, 1.0), fly = pr(T, tt + 0.2, 0.9);
  const X = 300, FY = 1720, H = 1000, turn = eio(pr(T, SHOTS[17].a, 0.5));
  const back = [[570, 400], [588, 424]], front = [[772, 262], [910, 262]];
  const wp = (i) => [lerp(back[i][0], front[i][0], th), lerp(back[i][1], front[i][1], th)];
  const L = Object.assign(arm(-1, wp(0), -1), { hand: 'none' }), R = Object.assign(arm(1, wp(1), 1), { hand: 'none' });
  const palms = (AL, AR) => pushPalm(AL, 1, SK_CL, null) + pushPalm(AR, 1, SK_CL, null);
  const fig = CL(T, { bend: BEND.apuntarBajo, L, R, extra: palms, head: { mouth: T > tt ? 'open' : 'flat', brow: 'angry', gx: 5 * turn } });
  let s = BG(bgArena(T), stonesFG('#3a3046')) + SH(X, FY, 160) + place(breathe(g(`translate(640 0) scale(${(1 - 0.14 * turn).toFixed(3)} 1) translate(-640 0)`, fig), T), X, FY, H);
  const mid = f2s([wp(1)[0] * (1 - 0.14 * turn) + 640 * 0.14 * turn + 30, wp(1)[1] - 40], X, FY, H);
  if (charge > 0 && fly < 1) s += kikoken(T < tt + 0.2 ? mid[0] + 70 * th : lerp(mid[0] + 70, 1250, fly), mid[1], lerp(18, T < tt ? 40 : 70, charge), T);
  s += dust(T, tt, X, FY, 0.8) + chip2(T, A('Kikoken') - 0.1, 540, 420, 'KIKOKEN', 'energía con las manos', 340);
  return pushP(s, t, 3.5, 1150);
});
// 19 · por fin llegas frente a Bison: él entra caminando en su base
shot(S0('Por fin'), S0('Peleas'), (T, t) => {
  let s = BG(bgShadaloo(T), stonesFG('#1e1c24')) + PL(CL(T, { bend: BEND.guardia, ...GUARD(T), head: { brow: 'angry', gx: 3 } }), T, 300, 1730, 980);
  s += walkerFig((op) => BI(T, op), T, SHOTS[18].a, A('Bison', 2) + 0.4, 1360, 820, 1740, 1060, { bend: BEND.abierto, L: sway({ u: 13, f: 4, hand: 'fist' }, T), R: sway({ u: -13, f: -4, hand: 'fist' }, T, 1), head: { gx: -3, mouth: 'smirk', brow: 'angry' } }, 6);
  s += chip2(T, A('Bison', 2) - 0.1, 820, 540, 'BISON', 'frente a frente', 280);
  return pushP(s, t, 2.1, 1150);
});
// 20 · peleas con todo lo que tu papá te enseñó, y lo derrotas: patadas, destello y corte
shot(S0('Peleas'), S0('Has hecho'), (T, t) => {
  const t0 = SHOTS[19].a + 0.2, k = kickK(T, t0, 3, 0.8), hitAt = A('derrotas') - 0.1, kf = kickK(T, hitAt - 0.25, 1, 0.9), kk = Math.max(k, kf), gone = T > hitAt + 0.15, FY = 1730;
  let s = BG(bgShadaloo(T), stonesFG('#1e1c24')) + PL(CL(T, { bend: kickBend(kk), ...kickArms(T, kk), head: { brow: 'angry', mouth: kk > 0.5 ? 'open' : 'flat', gx: 3 } }), T, 330, FY, 980);
  if (!gone) s += PL(BI(T, { bend: BEND.guardia, L: sway(PA.guardia.L, T, 0, 0.4), R: sway(PA.guardia.R, T, 1, 0.4), head: { gx: -3, brow: 'angry', mouth: 'flat' } }), T, 880, 1740, 1060);
  for (let i = 0; i < 3; i++) s += sparks(T, t0 + 0.8 * i + 0.25, 690, 1300, 0.7);
  s += sparks(T, hitAt, 690, 1300, 1.2) + dust(T, hitAt + 0.1, 880, 1740, 1.2) + flash(T, hitAt, 0.25, '#ffffff');
  s += chip2(T, A('enseñó') - 0.2, 540, 360, 'CON TODO', 'lo que tu papá te enseñó', 360) + stamp(T, hitAt + 0.2, 540, 560, 'LO DERROTAS', '#2a8a4a', -5, 80);
  return pushP(s, t, 3.9, 1150);
});
// 21 · has hecho justicia por tu papá: miras su foto
shot(S0('Has hecho'), S0('Con los'), (T, t) => {
  // TOMA DE OBJETOS: la foto de tu papá y tu placa sobre la mesa, con una vela
  const sw = Math.sin(T * 3.1) * 3, frame = rect(-170, -210, 340, 420, '#6a4426', 5, 10) + rect(-140, -180, 280, 360, '#f4ead8', 3, 4) + g('translate(0 -10) scale(1.25)', headCard(doraiHead, {}, 1.0));
  let s = BG(blurG(bgShadaloo(T), 16)) + o('M -100 1240 L 1180 1240 L 1180 1960 L -100 1960 Z', '#5a3a24', 5);
  for (let i = 0; i < 6; i++) s += ln(`M -100 ${1300 + i * 110} L 1180 ${1300 + i * 110}`, '#4a2e1c', 3);
  s += SH(420, 1396, 170) + g('translate(420 1180) rotate(-4)', frame);
  s += o('M 792 1470 L 848 1470 L 848 1260 L 792 1260 Z', '#f4ecd8', 3) + ln('M 820 1260 L 820 1236', OUT, 3) + g(`rotate(${sw.toFixed(1)} 820 1236)`, o('M 820 1150 C 846 1190 842 1228 820 1236 C 798 1228 794 1190 820 1150 Z', '#ffb040', 2.4) + o('M 820 1186 C 832 1206 830 1224 820 1228 C 810 1224 808 1206 820 1186 Z', '#fff0b0', 0));
  s += g('translate(660 1700) scale(.55) translate(-540 -1700) rotate(8 540 1700)', detBadge(T, SHOTS[20].a - 2, 540, 1700, 'CHUN-LI', 'INTERPOL'));
  s += grade('#2a2040', 0.45) + lglow(820, 1190, 520, 'F', 0.75) + lglow(420, 1180, 380, 'W', 0.35);
  s += stamp(T, A('justicia') - 0.1, 540, 360, 'JUSTICIA', '#c8961e', -6, 92);
  return pushP(s, t, 1.9, 1250, 1.0, 1.06) + lzPost({ vig: 0.7 });
});
// 22 · con los años sigues persiguiendo criminales por todo el mundo: cruzas la ciudad bajo la lluvia
shot(S0('Con los'), S0('Pero también'), (T, t) => {
  let s = BG(bgCity(T), stonesFG('#1a1a22')) + walkerFig((op) => CL(T, op), T, SHOTS[21].a, SHOTS[21].b - 0.6, -260, 540, 1720, 1000, { bend: BEND.guardia, ...GUARD(T), head: { brow: 'angry' } }, 8);
  s += chip2(T, A('criminales') - 0.2, 540, 360, 'PERSIGUES CRIMINALES', 'con los años', 380) + badge(T, A('todo el mundo') - 0.2, 'POR TODO EL MUNDO');
  return pushP(s, t, 3.9, 1150);
});
// 23 · encuentras a Li-Fen, una niña huérfana que vive sola en la calle: tú llegas caminando
shot(S0('Pero también'), S0('La llevas'), (T, t) => {
  let s = BG(bgCity(T), stonesFG('#1a1a22')) + PL(LF(T, { bend: BEND.firme, ...CRUZ(T), head: { gx: -3, gy: 3, brow: 'soft', mouth: 'flat' } }), T, 790, 1740, 600);
  s += walkerFig((op) => CL(T, op), T, SHOTS[22].a, A('encuentras') + 0.3, -260, 330, 1720, 1000, { bend: BEND.firme, L: sway(IDL, T), R: sway({ u: -12, f: -6, hand: 'open' }, T, 1), head: { gx: 3, brow: 'soft', mouth: 'smile' } }, 6);
  s += chip2(T, A('encuentras') + 0.1, 790, 980, 'LI-FEN', 'una niña huérfana', 300) + stamp(T, A('calle') - 0.1, 540, 360, 'SOLA EN LA CALLE', '#5a5a6a', -5, 66);
  return pushP(s, t, 4.3, 1150);
});
// 24 · la llevas contigo y te vuelves su maestra: en el patio, ella en guardia y tú de brazos cruzados
shot(S0('La llevas'), S0('Ahora tú'), (T, t) => {
  let s = BG(bgCourtyard(T, 0.6), stonesFG('#7a6a56')) + PL(CL(T, { bend: BEND.firme, ...CRUZ(T), head: { gx: 3, mouth: 'smile' } }), T, 300, 1700, 1000);
  s += PL(LF(T, { bend: BEND.guardia, L: sway({ u: 30, f: 150, hand: 'fist' }, T), R: sway({ u: -30, f: -150, hand: 'fist' }, T, 1), head: { gx: -3, brow: 'angry', mouth: 'smile' } }), T, 760, 1730, 600);
  s += stamp(T, A('maestra') - 0.1, 540, 360, 'SU MAESTRA', '#2a64a8', -5, 80) + chip2(T, A('contigo') - 0.1, 760, 960, 'LI-FEN', 'tu alumna', 260);
  return pushP(s, t, 3, 1200);
});
// 25 · ahora tú la despiertas antes del amanecer: ella patea el poste, como tú de niña
shot(S0('Ahora tú'), S0('Nada mal'), (T, t) => {
  const t0 = A('entrenar', 2) - 0.6, k = kickK(T, t0, 3, 0.85), FY = 1730;
  let s = BG(bgCourtyard(T, 0.3), stonesFG('#5a5060')) + PL(CL(T, { bend: BEND.firme, ...CRUZ(T), head: { gx: 3, mouth: 'smile' } }), T, 260, 1700, 1000);
  s += woodPost(860, FY, 1, k > 0.9 ? 1 : 0) + SH(640, FY, 110) + place(breathe(LF(T, { bend: kickBend(k), L: mixA(sway({ u: 30, f: 150, hand: 'fist' }, T), { u: 70, f: 100, hand: 'fist' }, k), R: mixA(sway({ u: -30, f: -150, hand: 'fist' }, T, 1), { u: -60, f: -80, hand: 'fist' }, k), head: { gx: 3, brow: 'angry', mouth: k > 0.6 ? 'open' : 'flat' } }), T, 640, 708, 0.006, 3), 640, FY, 600);
  s += stamp(T, A('amanecer', 2) - 0.1, 540, 340, 'ANTES DEL AMANECER', '#c8961e', -5, 62) + chip2(T, A('Ahora') - 0.1, 260, 560, 'AHORA TÚ', 'eres la maestra', 300);
  return pushP(s, t, 3.4, 1250);
});
// 26 · cierre: perdiste a tu papá pero nunca te rendiste; lista final ✓
shot(S0('Nada mal'), DUR, (T, t) => {
  let s = BG(bgCourtyard(T), stonesFG('#7a6a56')) + tint('#000', 0.3) + PL(CL(T, { bend: BEND.guardia, ...GUARD(T), head: { mouth: 'smirk', brow: 'angry' } }), T, 540, 1820, 860);
  s += popIn(T, A('Perdiste') - 0.1, 540, 300, title(0, 0, 56, 'PERDISTE A TU PAPÁ,', '#fbf0dc', 12) + title(0, 76, 56, 'PERO NUNCA TE RENDISTE', '#c8b878', 12));
  s += checkOK(T, 540, 560, '', [{ t: 'HICISTE JUSTICIA POR TU PAPÁ', at: A('justicia', 2) }, { t: 'LAS PIERNAS MÁS FUERTES DEL MUNDO', at: A('piernas', 3) }, { t: 'UNA ALUMNA QUE TE ADMIRA', at: A('alumna') }], 940);
  s += blackOut(T, DUR - 0.8, 0.6);
  return pushP(s, t, 11, 1100);
});
