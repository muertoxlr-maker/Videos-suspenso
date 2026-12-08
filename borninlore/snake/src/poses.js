// ===== Marioneta con piernas que se doblan + poses + caminado de frente sin deslizar (indicaciones 2, 3, 4 y 5 de la skill §6d) =====
// Se carga después de rig.js / snake.js / secundarios.js / extras.js. Sirve para CUALQUIER personaje hecho con linkFigure.
//
// op.bend = { L: {h, k, lift, dy}, R: {…} }  (en grados, convención «hacia afuera» para las dos piernas)
//   h    = cadera: muslo hacia afuera (+) o hacia adentro (−)
//   k    = rodilla: espinilla respecto al muslo (− = regresa hacia adentro, como al agacharse)
//   lift = muslo levantado hacia la cámara (0…80): el muslo se acorta y el pie sube (paso de frente)
//   dy   = el pie baja (+) o sube (−) en unidades de figura sin doblar nada (pierna de apoyo que se queda atrás al avanzar)
// El cuerpo baja solo para que el pie más bajo siga tocando el suelo. El pie siempre queda plano.

const LEG_G = { hipY: 404, kneeY: 556, ankleY: 682 };
const rotV = (v, deg) => { const r = deg * Math.PI / 180, c = Math.cos(r), s = Math.sin(r); return [v[0] * c - v[1] * s, v[0] * s + v[1] * c]; };
function legGeom(side, sp = {}) {
  const sg = side < 0 ? 1 : -1, hh = (sp.h || 0) * sg, kk = (sp.k || 0) * sg, c = Math.cos((sp.lift || 0) * Math.PI / 180);
  const hipX = side < 0 ? LK.hipL[0] : LK.hipR[0], H = [hipX, LEG_G.hipY];
  const th = rotV([side < 0 ? -2 : 2, (LEG_G.kneeY - LEG_G.hipY) * c], hh), K = [H[0] + th[0], H[1] + th[1]];
  const sh = rotV([0, LEG_G.ankleY - LEG_G.kneeY], hh + kk), A = [K[0] + sh[0], K[1] + sh[1] + (sp.dy || 0)];
  return { H, K, A, hh, kk, c };
}
function legBent(legFn, side, sp, o2) {
  const { hh, kk, c } = legGeom(side, sp), hipX = side < 0 ? LK.hipL[0] : LK.hipR[0], kx = hipX + (side < 0 ? -2 : 2);
  const full = legFn(side, 0, o2), dy = sp.dy || 0;
  const H = [hipX, LEG_G.hipY], K = [kx, LEG_G.kneeY], A = [kx, LEG_G.ankleY];
  const cl2 = (y0, y1, inner) => { const id = uid('lb'); return `<clipPath id="${id}"><rect x="300" y="${y0}" width="680" height="${y1 - y0}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`; };
  const up = -(1 - c) * (LEG_G.kneeY - LEG_G.hipY);
  const shinK = (LEG_G.ankleY - LEG_G.kneeY + dy) / (LEG_G.ankleY - LEG_G.kneeY);
  const thigh = g(`translate(${H[0]} ${H[1]}) scale(1 ${c.toFixed(4)}) translate(${-H[0]} ${-H[1]})`, cl2(0, 568, full));
  const foot = g(`translate(0 ${dy.toFixed(2)}) rotate(${(-(hh + kk)).toFixed(2)} ${A[0]} ${A[1]})`, cl2(672, 760, full));
  const shin = g(`translate(${K[0]} ${K[1]}) scale(1 ${shinK.toFixed(4)}) translate(${-K[0]} ${-K[1]})`, cl2(544, 684, full));
  return g(`rotate(${hh.toFixed(2)} ${H[0]} ${H[1]})`, thigh + g(`translate(0 ${up.toFixed(2)}) rotate(${kk.toFixed(2)} ${K[0]} ${K[1]})`, foot + shin));
}
const _linkFigure0 = linkFigure;
linkFigure = function (op = {}) {
  if (!op.bend) return _linkFigure0(op);
  const legFn = op.legFn || linkLeg, B = op.bend;
  const ground = Math.max(legGeom(-1, Object.assign({}, B.L, { lift: 0, dy: 0 })).A[1], legGeom(1, Object.assign({}, B.R, { lift: 0, dy: 0 })).A[1]);
  const shift = LEG_G.ankleY - ground; // el cuerpo baja lo que se acortaron las piernas
  const body = _linkFigure0(Object.assign({}, op, { bend: null, legFn: (sd, d, o2) => legBent(legFn, sd, sd < 0 ? (B.L || {}) : (B.R || {}), o2) }));
  return shift ? g(`translate(0 ${shift.toFixed(2)})`, body) : body;
};

// ---------- poses (fragmentos de op; se combinan con Object.assign) ----------
const STAND = { L: {}, R: {} };
const BEND = {
  firme: { L: { h: 3 }, R: { h: 3 } },
  abierto: { L: { h: 9, k: -3 }, R: { h: 9, k: -3 } },                 // piernas abiertas y firmes
  apoyoIzq: { L: { h: 4 }, R: { h: 12, k: -14 } },                    // peso en una pierna, la otra relajada
  guardia: { L: { h: 22, k: -30 }, R: { h: 18, k: -26 } },             // guardia de pelea: rodillas dobladas
  agachado: { L: { h: 36, k: -62 }, R: { h: 34, k: -60 } },            // agachado (infiltración)
  apuntarBajo: { L: { h: 26, k: -40 }, R: { h: 14, k: -16 } },         // apuntando con una rodilla doblada
  cansado: { L: { h: 8, k: -10 }, R: { h: 6, k: -8 } },
};
const POSE_ARMS = {
  cruzados: { L: { u: 10, f: -96, hand: 'fist' }, R: { u: -10, f: 96, hand: 'fist', front: true } },   // brazos cruzados
  cintura: { L: { u: 36, f: -36, hand: 'fist' }, R: { u: -36, f: 36, hand: 'fist' } },                 // manos en la cintura
  guardia: { L: { u: 22, f: 160, hand: 'fist' }, R: { u: -22, f: -160, hand: 'fist' } },               // puños arriba
  manosArriba: { L: { u: 150, f: 170, hand: 'open' }, R: { u: -150, f: -170, hand: 'open' } },
  relajado: { L: { u: 10, f: 12, hand: 'fist' }, R: { u: -14, f: -22, hand: 'fist' } },
};

// ---------- vida en cada toma: parpadeo, mirada que se mueve y respiración ----------
function blinkAt(T, seed = 0) { const per = 3.1 + (seed % 3) * 0.7, p = ((T + seed * 1.37) % per); return p < 0.07 ? p / 0.07 : p < 0.14 ? 1 - (p - 0.07) / 0.07 : 0; }
const gazeAt = (T, seed = 0, amp = 2.5) => amp * Math.sin(T * 0.7 + seed) * (Math.sin(T * 0.23 + seed * 2) > 0 ? 1 : 0.3);
const alive = (T, seed = 0, h = {}) => Object.assign({ blink: blinkAt(T, seed), gx: gazeAt(T, seed) }, h);

// ---------- caminar DE FRENTE hacia la cámara sin deslizar ----------
// El personaje crece y baja en pantalla; las rodillas suben por turnos. El pie de apoyo se queda donde pisó
// (se ve más corto mientras el cuerpo lo rebasa), el otro se levanta y pisa adelante. Brazos contrarios a las piernas.
// Devuelve { cx, feetY, h, bend, arms } para usar con place(fig, cx, feetY, h).
function walkToCam(T, t0, t1, from, to, steps = 4) {
  const p = cl((T - t0) / (t1 - t0)), feetY = lerp(from.y, to.y, p), h = lerp(from.h, to.h, p), cx = lerp(from.x, to.x, p);
  if (T <= t0 || T >= t1) return { cx, feetY, h, bend: BEND.firme, arms: {}, moving: false, bob: 0 };
  const ph = p * steps, n = Math.floor(ph), u = ph - n, swing = n % 2 ? 1 : -1; // pierna que va en el aire
  const dStep = (to.y - from.y) / steps / (h / FIG_H_OFF);                    // cuánto avanza el suelo por paso (en figura)
  const lift = 55 * Math.sin(Math.PI * u), sw = { h: 4, k: -10 * Math.sin(Math.PI * u), lift, dy: -dStep * (1 - u) };
  const st = { h: 3, dy: -dStep * u };
  const bend = swing < 0 ? { L: sw, R: st } : { L: st, R: sw };
  const a = Math.sin(Math.PI * u) * swing; // brazo contrario a la pierna que sube
  const arms = { L: { u: 12 + 6 * a, f: 8 + 34 * Math.max(0, a), hand: 'fist' }, R: { u: -12 + 6 * a, f: -8 - 34 * Math.max(0, -a), hand: 'fist' } };
  return { cx, feetY, h, bend, arms, moving: true, bob: -Math.sin(Math.PI * u) * 4 };
}

// ---------- fondo con profundidad: el fondo se mueve más lento que los personajes y hay partículas cerca ----------
// bg = fondo (capa lejana), fg = personajes y objetos (capa media), near = partículas cerca de la cámara (capa de enfrente)
function par(bg, fg, near, t, d, cy = 1000, z0 = 1.0, z1 = 1.06, drift = 18) {
  const e = eio(cl(t / d));
  return cam(g(`translate(${(-drift * e).toFixed(1)} 0)`, bg), 1.03 + (z1 - z0) * 0.35 * e, 540, cy) + cam(fg, z0 + (z1 - z0) * e, 540, cy) + (near ? cam(near, 1.0 + (z1 - z0) * 1.8 * e, 540, cy) : '');
}
// partículas grandes y borrosas cerca de la cámara
function nearSnow(T, n = 10) { let s = ''; for (let i = 0; i < n; i++) { const x = (hh2(i, 21) * 1200 + T * 60) % 1200 - 60, y = (hh2(i, 22) * 1920 + T * 260 * (0.7 + hh2(i, 23) * 0.5)) % 1920; s += circ(x.toFixed(0), y.toFixed(0), (7 + hh2(i, 24) * 6).toFixed(1), '#ffffff', 0, OUT, 'opacity=".55"'); } return s; }
function nearDust(T, n = 12, col = '#ffe2b0') { let s = ''; for (let i = 0; i < n; i++) { const x = (hh2(i, 31) * 1200 + T * 22 * (hh2(i, 35) - 0.5) * 4 + 1200) % 1200 - 60, y = (hh2(i, 32) * 1920 - T * 30 * (0.5 + hh2(i, 33)) + 1920 * 4) % 1920; s += circ(x.toFixed(0), y.toFixed(0), (2.5 + hh2(i, 34) * 3).toFixed(1), col, 0, OUT, `opacity="${(0.25 + 0.3 * Math.abs(Math.sin(T + i))).toFixed(2)}"`); } return s; }

// hoja de prueba de poses (para revisar en grande)
function stillPoses(T = 2) {
  _uid = 0;
  const P = [
    ['FIRME', { gun: false, bend: BEND.firme, L: { u: 12, f: 6, hand: 'fist' } }],
    ['GUARDIA', Object.assign({ gun: false, holster: true, bend: BEND.guardia }, POSE_ARMS.guardia)],
    ['AGACHADO', { bend: BEND.agachado, L: { u: 40, f: 80, hand: 'fist' }, R: { u: -30, f: -100, hand: 'fist' } }],
    ['APUNTA BAJO', { bend: BEND.apuntarBajo, L: { u: 72, f: 80, hand: 'fist' }, mid: (AL) => snakeGun(AL, 0) }],
    ['CRUZADOS', Object.assign({ gun: false, holster: true, bend: BEND.apoyoIzq }, POSE_ARMS.cruzados)],
    ['CINTURA', Object.assign({ gun: false, holster: true, bend: BEND.abierto }, POSE_ARMS.cintura)],
  ];
  let s = rect(0, 0, 1080, 1920, '#2a3240') + rect(0, 1500, 1080, 420, '#3a4250');
  P.forEach(([n, op], i) => { const x = 180 + (i % 3) * 360, y = i < 3 ? 900 : 1780; s += ln(`M ${x - 170} ${y} L ${x + 170} ${y}`, '#8a96a8', 3) + place(snake(Object.assign({ head: { T } }, op)), x, y, 700) + `<text x="${x}" y="${y - 740}" text-anchor="middle" font-family="Lilita" font-size="34" fill="#fff">${n}</text>`; });
  return SVGW(s);
}
window.stillPoses = stillPoses;
