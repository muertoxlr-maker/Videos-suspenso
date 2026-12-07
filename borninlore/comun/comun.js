// ===== Herramientas comunes para los videos «¿Y si nacieras como…?» (Leon, Scorpion y los que sigan) =====
// Se carga DESPUÉS de: hook_pro.js, scenes_pro.js, lib.js, chars.js, main.js, shots1.js (+ SHOTS.length=0),
// arthur_helpers.js, el rig del personaje (copia de link_pies_reales.js), ../cj/src/cj.js y ../leon/src/leon.js.
// Y ANTES de: el archivo del personaje (src/<slug>.js), anim/shots.js y anim/motion.js del video.
// No cargar scorpion.js junto con este archivo (repite nameBanner/gameTitle2).

// ---------- tiempos: frase exacta de la voz (audio/words_final.json) ----------
// WF se llena con cargarPalabras('/<slug>/audio/words_final.json') al inicio de shots.js
let WF = [];
function cargarPalabras(url) { const x = new XMLHttpRequest(); x.open('GET', url, false); x.send(); WF = JSON.parse(x.responseText); return WF; }
const nrm = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9ñ]/g, '');
// A('frase', n): segundo en que empieza la n-ésima vez que la voz dice esa frase exacta (una o varias palabras)
const A = (ph, n = 1) => { const k = ph.split(/\s+/).map(nrm); let c = 0;
  for (let i = 0; i + k.length <= WF.length; i++) if (k.every((q, j) => nrm(WF[i + j].w) === q) && ++c === n) return WF[i].s;
  throw new Error('frase no encontrada: ' + ph + ' ' + n); };
const S0 = (w, n) => A(w, n);
const push = (s, t, d, cy = 1000, a = 1.0, b = 1.06) => cam(s, a + (b - a) * eio(cl(t / d)), 540, cy);

// ---------- movimiento ----------
function kf(T, keys) { // keys: [[t, valor|[valores]], ...]
  if (T <= keys[0][0]) return keys[0][1];
  for (let i = 0; i < keys.length - 1; i++) {
    const [t0, a] = keys[i], [t1, b] = keys[i + 1];
    if (T <= t1) { const u = eio(cl((T - t0) / Math.max(1e-6, t1 - t0))); return Array.isArray(a) ? a.map((v, j) => lerp(v, b[j], u)) : lerp(a, b, u); }
  }
  return keys[keys.length - 1][1];
}
const walk = (T, on, sp = 9, amp = 16) => on ? { legs: [Math.sin(T * sp) * amp, -Math.sin(T * sp) * amp], bob: -Math.abs(Math.sin(T * sp)) * 10 } : { legs: [4, -4], bob: 0 };
function handPt(side, u, f, cx, feetY, h, ext = 30) { // punta del puño en pantalla (figura de link_pies_reales)
  const A = lArm(side, u, f); const p = add(A.wr, dirA(f), ext); return f2s(p, cx, feetY, h);
}
const rotAt = (x, y, deg, inner) => g(`rotate(${deg.toFixed(2)} ${x.toFixed(1)} ${y.toFixed(1)})`, inner);
const fireAnim = (T, y, x0, w, h, seed) => g(`translate(0 ${y}) scale(1 ${(1 + 0.07 * Math.sin(T * 11 + seed) + 0.04 * Math.sin(T * 17)).toFixed(3)}) translate(0 ${-y})`, fireBank(y, x0, w, h, seed));
function embersUp(T, n = 24, seed = 3) {
  let s = '';
  for (let i = 0; i < n; i++) { const p = ((T * 0.25 + hh2(i, seed)) % 1), x = 60 + hh2(i, seed + 1) * 960 + Math.sin(T * 2 + i) * 20, y = 1500 - p * 1300; s += circ(x.toFixed(0), y.toFixed(0), 3 + hh2(i, seed + 2) * 4, '#ffb040', 0, OUT, `opacity="${(0.9 * (1 - p)).toFixed(2)}"`); }
  return s;
}
const hh2 = (i, s) => { const v = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return v - Math.floor(v); };


const s2f = (p, cx, feetY, h) => { const Sx = h / FIG_H_OFF; return [(p[0] - (cx - 640 * Sx)) / Sx, (p[1] - ((feetY - h) - VIS_CROWN * Sx)) / Sx]; };
const reach = (side, scr, cx, feetY, h, bend = 1, hand = 'fist') => Object.assign(arm(side, s2f(scr, cx, feetY, h), bend), { hand });
function petals(T, n = 18) { let s = ''; for (let i = 0; i < n; i++) { const p = (T * 0.12 + hh2(i, 2)) % 1, x = (hh2(i, 3) * 1180 - 50 + Math.sin(T * 1.5 + i) * 40) % 1080, y = p * 1900; s += g(`translate(${x.toFixed(0)} ${y.toFixed(0)}) rotate(${(T * 90 + i * 40) % 360})`, ell(0, 0, 9, 5, '#f4a8c0', 1.5, '#c87890')); } return s; }
function snow(T, n = 40) { let s = ''; for (let i = 0; i < n; i++) { const x = (hh2(i, 9) * 1080 + T * 30 * (0.5 + hh2(i, 4))) % 1080, y = (hh2(i, 7) * 1920 + T * 120 * (0.6 + hh2(i, 5))) % 1920; s += circ(x.toFixed(0), y.toFixed(0), 3 + hh2(i, 6) * 3, '#ffffff', 0, OUT, 'opacity=".8"'); } return s; }
// ---------- niño de la skill (chars.js kid) con brazos y zapatos completos SIEMPRE ----------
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
// ---------- presentación del protagonista: listón rojo + título propio del juego (nunca el logo oficial) ----------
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
function gameTitle2(T, at, x, y, w1, w2, drops) { // drops opcional: [[dx, dy, largo], …] para palabras cortas
  const k = popS(T, at, 0.3); if (k <= 0.001) return '';
  const q = pr(T, at + 0.2, 1.2); // las gotas escurren poco a poco
  const word = (txt, yy, size) => `<text x="0" y="${yy}" text-anchor="middle" font-family="Lilita,sans-serif" font-size="${size}" fill="#c81e1e" stroke="#120808" stroke-width="16" stroke-linejoin="round" paint-order="stroke" letter-spacing="4">${txt}</text>` +
    `<text x="0" y="${yy}" text-anchor="middle" font-family="Lilita,sans-serif" font-size="${size}" fill="none" stroke="#f06050" stroke-width="2" letter-spacing="4" opacity=".6">${txt}</text>`;
  let d = '';
  for (const [dx, dy, L] of (drops || [[-176, -8, 26], [-38, -8, 38], [104, -8, 22], [214, -8, 32], [-58, 104, 30], [46, 104, 22]]))
    d += o(`M ${dx - 7} ${dy} L ${dx + 7} ${dy} L ${dx + 6} ${dy + L * q} C ${dx + 9} ${dy + L * q + 12} ${dx - 9} ${dy + L * q + 12} ${dx - 6} ${dy + L * q} Z`, '#c81e1e', 3, '#120808');
  return `<g transform="translate(${x} ${y}) scale(${k.toFixed(3)})" opacity="${cl(k * 1.4).toFixed(2)}">${d}${word(w1, 0, 120)}${word(w2, 112, 120)}</g>`;
}

