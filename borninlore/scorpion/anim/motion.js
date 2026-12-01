// Movimiento de verdad para las tomas (se carga después de shots.js y reemplaza tomas por número).
// kf: interpola entre poses clave con suavizado; walk: ciclo de caminar; handPt: dónde queda la mano en pantalla.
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

// ---------- toma 4: el niño entra caminando y lanza el kunai a la manzana ----------
SHOTS[3].f = (T, t) => {
  let s = bgDojo();
  const t0 = SHOTS[3].a, hit = A('manzana'), rel = hit - 0.28, wind = hit - 0.75;
  const cx = kf(T, [[t0, -140], [t0 + 1.8, 330]]), w = walk(T, T < t0 + 1.8);
  // poste con la manzana; al pegarle se parte en dos mitades que caen
  s += o('M 840 1640 L 860 1640 L 856 1230 L 844 1230 Z', '#7a5a3a', 3);
  const q = pr(T, hit, 0.9);
  if (q <= 0) s += circ(850, 1200, 36, '#d83a2a', 4) + ln('M 850 1166 L 856 1146', '#5a3a2a', 4) + ell(866, 1150, 12, 6, '#5aa040', 2);
  else for (const sg of [-1, 1]) s += rotAt(850 + sg * 30 * q, 1200 + 420 * q * q, sg * 120 * q, g(`translate(${(850 + sg * 30 * q).toFixed(1)} ${(1200 + 420 * q * q).toFixed(1)})`, o(`M 0 -36 A 36 36 0 0 ${sg > 0 ? 1 : 0} 0 36 Z`, '#d83a2a', 4) + f(`M ${-sg * 2} -30 A 30 30 0 0 ${sg > 0 ? 1 : 0} ${-sg * 2} 30 Z`, '#f8e8c8')));
  // brazo derecho: en reposo → impulso atrás arriba → lanzamiento al frente
  const armR = kf(T, [[wind, [cx + 66, 1222, cx + 86, 1310, cx + 84, 1400]], [rel - 0.05, [cx + 66, 1222, cx + 120, 1130, cx + 70, 1050]], [rel + 0.12, [cx + 66, 1222, cx + 160, 1220, cx + 250, 1205]], [rel + 1.2, [cx + 66, 1222, cx + 150, 1250, cx + 230, 1260]]]);
  const hand = [armR[4], armR[5]];
  s += g(`translate(0 ${w.bob.toFixed(1)})`, kidH(cx, { legs: w.legs, armL: { p: [[cx - 66, 1222], [cx - 84, 1310], [cx - 80, 1400]] }, armR: { p: [[armR[0], armR[1]], [armR[2], armR[3]], [armR[4], armR[5]]] } }));
  // kunai: cuelga de la mano; al soltarlo vuela con la cuerda hasta la manzana y se queda clavado en el poste
  const fl = pr(T, rel, hit - rel);
  if (fl <= 0) s += ln(`M ${hand[0]} ${hand[1]} L ${hand[0] - 6} ${hand[1] + 90}`, '#8a7a5a', 4) + g(`translate(${hand[0] - 6} ${hand[1] + 90})`, kunai(36));
  else { const kx = lerp(hand[0], 820, fl), ky = lerp(hand[1], 1200, fl); s += ln(`M ${hand[0]} ${hand[1]} Q ${(hand[0] + kx) / 2} ${Math.max(hand[1], ky) + 40 * (1 - fl)} ${kx} ${ky}`, '#8a7a5a', 4) + g(`translate(${kx.toFixed(0)} ${ky.toFixed(0)}) rotate(-90)`, kunai(36)); }
  s += chip2(T, A('papá') + 0.4, 330, 900, 'TÚ', 'entrenas con el kunai', 320) + popIn(T, A('diez') - 0.1, 540, 420, title(0, 0, 130, '10 AÑOS', '#fbf0dc', 16));
  const [dx, dy] = shake(T, hit, 10);
  return cam(s, 1.0 + 0.05 * eio(cl(t / 9)), 540, 1100, dx, dy);
};

// ---------- toma 7: Sub-Zero junta hielo, dispara, Hanzo se congela y cae; luego el clan arde ----------
SHOTS[6].f = (T, t) => {
  const tm = A('mata'), t0 = SHOTS[6].a, burn = Math.max(A('Y mientras') - 0.1, tm + 0.95);
  let s;
  if (T < burn) {
    s = bgIce();
    for (let i = 0; i < 40; i++) { const x = (hh2(i, 9) * 1080 + T * 30 * (0.5 + hh2(i, 4))) % 1080, y = (hh2(i, 7) * 1920 + T * 120 * (0.6 + hh2(i, 5))) % 1920; s += circ(x.toFixed(0), y.toFixed(0), 3 + hh2(i, 6) * 3, '#ffffff', 0, OUT, 'opacity=".8"'); }
    // Sub-Zero: brazos al frente hacia Hanzo (izquierda de la pantalla)
    const uL = kf(T, [[t0, 20], [t0 + 0.8, 82], [tm - 0.3, 86], [tm, 92]]), fL = kf(T, [[t0, 30], [t0 + 0.8, 100], [tm - 0.3, 96], [tm, 92]]);
    const uR = kf(T, [[t0, -30], [t0 + 0.8, 62], [tm - 0.3, 66], [tm, 80]]), fR = kf(T, [[t0, -60], [t0 + 0.8, 96], [tm - 0.3, 92], [tm, 90]]);
    s += ell(860, 1700, 130, 12, '#000', 0, OUT, 'opacity=".3"') + place(subZeroFig({ L: { u: uL, f: fL, hand: 'open' }, R: { u: uR, f: fR, hand: 'open', front: true } }), 860, 1700, 880);
    // bola de hielo que crece entre las manos y luego vuela
    const hp = handPt(-1, uL, fL, 860, 1700, 880, 20), grow = pr(T, t0 + 0.8, tm - 0.3 - (t0 + 0.8)), fly = pr(T, tm - 0.3, 0.3);
    if (grow > 0 && fly < 1) { const bx = lerp(hp[0] - 30, 300, eo(fly)), r = 22 + 46 * grow; s += circ(bx.toFixed(0), hp[1].toFixed(0), r * 1.5, '#bce8ff', 0, OUT, 'opacity=".4"') + circ(bx.toFixed(0), hp[1].toFixed(0), r, '#e8f8ff', 4, '#6aa8d0'); }
    // Hanzo: en guardia; al impacto se congela (bloque de hielo) y cae hacia atrás
    const fall = eio(pr(T, tm + 0.15, 0.6)), frozen = T >= tm;
    let hz = place(hanzoFig({ head: { brow: frozen ? 'sad' : 'det' }, L: { u: 22, f: 40, hand: 'fist' }, R: { u: -22, f: -40, hand: 'fist' } }), 220, 1700, 880);
    if (frozen) hz += o('M 90 800 L 350 780 L 380 1700 L 60 1700 Z', '#c8ecff', 5, '#6aa8d0', 'opacity=".6"') + ln('M 200 900 L 260 980 M 380 820 L 420 880 M 220 1300 L 300 1380', '#ffffff', 4, 'opacity=".8"');
    s += rotAt(220, 1700, -70 * fall, hz);
    s += flash(T, tm, 0.3, '#e8f8ff');
    const [dx, dy] = shake(T, tm, 12, 0.5);
    return cam(s, 1.0 + 0.04 * eio(cl(t / 4)), 540, 1100, dx, dy);
  }
  s = bgDojo() + rect(0, 0, 1080, 1920, '#2a0a08', 0, 0, 'opacity=".55"') + fireAnim(T, 1320, -20, 1120, 260, 6) + embersUp(T, 30, 5);
  const gr = (inner) => `<g style="filter:grayscale(1)">${inner}</g>`;
  s += gr(card(T, A('esposa') - 0.2, 300, 760, -5, g('translate(0 30) scale(1.5) translate(-640 -112)', harumiHead()), 'HARUMI', 'tu esposa', 320, 340));
  s += gr(card(T, A('Tu hijo') - 0.2, 780, 760, 5, g('translate(0 40) scale(1.6) translate(-640 -112)', genHeadSc({ hairC: '#16141a', hairS: '#0c0a0e', brow: 'sad' })), 'SATOSHI', 'tu hijo', 320, 340));
  s += stamp(T, A('Todos'), 540, 1250, 'TODOS', '#d8312a', -8, 110);
  return cam(s, 1.02 + 0.04 * eio(cl((T - burn) / 4)), 540, 1000);
};

// ---------- toma 11: lanza el kunai, jala a Sub-Zero, lo golpea y lo tumba ----------
SHOTS[10].f = (T, t) => {
  let s = bgIsland();
  const tl = A('lanzas'), tj = A('jalas'), tv = A('vengas');
  // brazo derecho de la pantalla (el izquierdo de Scorpion): impulso arriba → lanza → jala (dobla) → golpe al frente
  const u = kf(T, [[tl - 0.5, -14], [tl - 0.15, -160], [tl + 0.1, -82], [tj, -82], [tj + 0.5, -40], [tv - 0.25, -40], [tv, -88]]);
  const fa = kf(T, [[tl - 0.5, -10], [tl - 0.15, -175], [tl + 0.1, -86], [tj, -86], [tj + 0.5, 30], [tv - 0.25, 30], [tv, -90]]);
  const lean = kf(T, [[tv - 0.25, 0], [tv, -6], [tv + 0.6, 0]]);
  // Sub-Zero: espera → lo jalan (se arrastra, inclinado) → recibe el golpe y sale volando hacia atrás
  const sx = kf(T, [[tj, 880], [tj + 0.55, 660], [tv, 660], [tv + 0.5, 960]]), tilt = kf(T, [[tj, 0], [tj + 0.3, -14], [tj + 0.55, -6], [tv, -6], [tv + 0.5, 70]]);
  const drag = T > tj && T < tj + 0.55;
  s += ell(sx, 1700, 130, 12, '#000', 0, OUT, 'opacity=".4"') + rotAt(sx, 1700, tilt, place(subZeroFig({ L: { u: drag ? -60 : 20, f: drag ? -80 : 30, hand: 'fist' }, R: { u: drag ? -70 : -30, f: drag ? -90 : -60, hand: 'fist' }, legs: drag ? [-14, -24] : [4, -4] }), sx, 1700, 900));
  s += ell(250, 1700, 130, 12, '#000', 0, OUT, 'opacity=".4"') + rotAt(250, 1700, lean, place(scorpionFig({ R: { u, f: fa, hand: 'fist' }, mid: () => '' }), 250, 1700, 900));
  // cuerda y kunai: vuela tras el lanzamiento, se clava en Sub-Zero y lo arrastra
  const hp = handPt(1, u, fa, 250, 1700, 900, 26), fl = pr(T, tl + 0.05, 0.3);
  if (fl > 0 && T < tv) { const tx = lerp(hp[0], sx - 40, eo(fl)), ty = lerp(hp[1], 1090, eo(fl)); s += ln(`M ${hp[0].toFixed(0)} ${hp[1].toFixed(0)} L ${tx.toFixed(0)} ${ty.toFixed(0)}`, '#8a7a5a', 6) + g(`translate(${tx.toFixed(0)} ${ty.toFixed(0)}) rotate(-90)`, kunai(40)); }
  s += badge(T, A('torneo') - 0.1, 'EL TORNEO') + chip2(T, A('isla') - 0.1, 540, 420, 'MORTAL KOMBAT', 'el torneo en una isla', 380);
  if (T < tv) s += bubble(T, tj, 300, 640, '¡VEN AQUÍ!', -60, 100, 56);
  s += stamp(T, tv, 540, 620, 'VENGANZA', '#d8312a', -8, 90) + flash(T, tv, 0.3);
  const [dx, dy] = shake(T, tv, 16, 0.5);
  return cam(s, 1.0 + 0.05 * eio(cl(t / 9)), 540, 1000, dx, dy);
};

// ======================= el resto de las tomas, con movimiento =======================
const s2f = (p, cx, feetY, h) => { const Sx = h / FIG_H_OFF; return [(p[0] - (cx - 640 * Sx)) / Sx, (p[1] - ((feetY - h) - VIS_CROWN * Sx)) / Sx]; };
const reach = (side, scr, cx, feetY, h, bend = 1, hand = 'fist') => Object.assign(arm(side, s2f(scr, cx, feetY, h), bend), { hand });
function petals(T, n = 18) { let s = ''; for (let i = 0; i < n; i++) { const p = (T * 0.12 + hh2(i, 2)) % 1, x = (hh2(i, 3) * 1180 - 50 + Math.sin(T * 1.5 + i) * 40) % 1080, y = p * 1900; s += g(`translate(${x.toFixed(0)} ${y.toFixed(0)}) rotate(${(T * 90 + i * 40) % 360})`, ell(0, 0, 9, 5, '#f4a8c0', 1.5, '#c87890')); } return s; }
function snow(T, n = 40) { let s = ''; for (let i = 0; i < n; i++) { const x = (hh2(i, 9) * 1080 + T * 30 * (0.5 + hh2(i, 4))) % 1080, y = (hh2(i, 7) * 1920 + T * 120 * (0.6 + hh2(i, 5))) % 1920; s += circ(x.toFixed(0), y.toFixed(0), 3 + hh2(i, 6) * 3, '#ffffff', 0, OUT, 'opacity=".8"'); } return s; }
// cuerda del kunai que se balancea (péndulo) colgando del puño izquierdo de la pantalla
const swingRope = (T, amp = 14) => (AL) => {
  const h = add(AL.wr, dirA(AL.fAng), 30), a = Math.sin(T * 2.4) * amp, L = 300;
  const e = [h[0] + Math.sin(a * Math.PI / 180) * L * 0.6, h[1] + Math.cos(a * Math.PI / 180) * L * 0.6];
  return ln(`M ${h[0].toFixed(1)} ${h[1].toFixed(1)} Q ${(h[0] + (e[0] - h[0]) * 0.3).toFixed(1)} ${(h[1] + L * 0.35).toFixed(1)} ${e[0].toFixed(1)} ${e[1].toFixed(1)}`, '#8a7a5a', 4) + g(`translate(${e[0].toFixed(1)} ${e[1].toFixed(1)}) rotate(${(-a).toFixed(1)})`, kunai(54));
};
const scBreath = (T, op = {}) => breathe(scorpionFig(Object.assign({ mid: swingRope(T) }, op)), T);

// 1 · gancho: respira, la cuerda se balancea, el fuego se mueve, suben chispas; al decir su nombre levanta la mirada
SHOTS[0].f = (T, t) => {
  let s = sky3('#1a0a0e', '#5a1414', '#c8401e') + circ(540, 980, 300, '#ff8030', 0, OUT, 'opacity=".18"') + f('M 0 1100 C 200 1060 400 1090 600 1050 C 800 1020 950 1070 1080 1050 L 1080 1400 L 0 1400 Z', '#2a1214') + pagoda(830, 1300, 0.9) + pagoda(220, 1320, 0.7) + fireAnim(T, 1340, -20, 1120, 220, 4) + torii(540, 1400, 1.95) + f('M 0 1420 L 1080 1420 L 1080 1920 L 0 1920 Z', '#2a1a1a') + embersUp(T, 26, 1);
  s += ell(540, 1660, 160, 16, '#000', 0, OUT, 'opacity=".4"') + place(scBreath(T), 540, 1660, 980);
  s += nameBanner(T, A('Scorpion') - 0.1, 540, 200, 'SCORPION', 660) + gameTitle2(T, A('Mortal') - 0.1, 540, 400, 'MORTAL', 'KOMBAT');
  return push(s, t, 4.3);
};
// 2 · bebé: la cuna se mece
SHOTS[1].f = (T, t) => {
  let s = bgJapanRoom() + rotAt(540, 1500, Math.sin(T * 2.4) * 1.8, babyCradle(T).replace(/#(f2c29c|e2a77e|c48660)/gi, (m) => SBABY[m.toLowerCase()]).replace(/<path d="[^"]*" fill="#5a3420" *\/>/g, '').replace(/fill="#d4a24a"/g, 'fill="#f0b818"').replace(/fill="#3a2214"/g, 'fill="#16141a"') + ln('M 405 1180 L 432 1188 M 475 1188 L 502 1180', '#16141a', 6));
  s += chip2(T, A('Serías') + 0.3, 440, 1000, 'TÚ', 'a los 0 años', 220) + badge(T, A('Japón') - 0.2, 'JAPÓN');
  s += checklist(T, 300, 330, 'LO QUE TIENES', [{ t: 'MÁSCARA', at: A('máscara') - 0.5, strike: A('máscara') + 0.1 }, { t: 'KUNAI', at: A('kunai') - 0.5, strike: A('kunai') + 0.1 }, { t: 'FUEGO', at: A('fuego') - 0.5, strike: A('fuego') + 0.1 }]);
  return push(s, t, 4.7, 1100, 1.02, 1.06);
};
// 3 · Hanzo niño llega corriendo al dojo
SHOTS[2].f = (T, t) => {
  const t0 = SHOTS[2].a, cx = kf(T, [[t0, 1220], [t0 + 1.6, 540]]), w = walk(T, T < t0 + 1.6, 12, 20);
  let s = bgDojo() + petals(T) + g(`translate(0 ${w.bob.toFixed(1)})`, kidH(cx, { legs: w.legs }));
  s += chip2(T, A('Hanzo'), 540, 760, 'HANZO HASASHI', 'tu nombre real', 360) + chip2(T, A('Shirai'), 540, 560, 'SHIRAI RYU', 'tu clan de ninjas', 340);
  return push(s, t, 5.6, 1200);
};
// 5 · Hanzo adulto llega; Harumi y Satoshi llegan; él pone la mano en el hombro de su hijo
SHOTS[4].f = (T, t) => {
  const t0 = SHOTS[4].a, th = A('Harumi') - 0.5, ts = A('un hijo') - 0.4, tf = A('una familia') - 0.4;
  let s = bgDojo() + petals(T) + ell(540, 1700, 330, 18, '#000', 0, OUT, 'opacity=".25"');
  const hx = kf(T, [[t0, -200], [t0 + 1.6, 400]]), wh = walk(T, T < t0 + 1.6);
  const handOn = pr(T, tf, 0.5);
  const R = handOn > 0 ? reach(1, [lerp(470, 505, handOn), lerp(1360, 1250, handOn)], 400, 1700, 980, -1, 'open') : { u: -14, f: -10, hand: 'fist' };
  s += place(hanzoFig({ legs: wh.legs, R }), hx, 1700 + wh.bob, 980);
  if (T >= th) { const x = kf(T, [[th, 1260], [th + 1.4, 700]]), w = walk(T, T < th + 1.4); s += place(harumiFig({ legs: w.legs }), x, 1700 + w.bob, 900); }
  if (T >= ts) { const x = kf(T, [[ts, 1240], [ts + 1.0, 560]]), w = walk(T, T < ts + 1.0, 13, 22); s += g(`translate(0 ${w.bob.toFixed(1)})`, kidH(x, { legs: w.legs })); }
  s += chip(T, A('Creces') + 0.6, 400, 560, 'HANZO', 'el mejor del clan') + chip(T, A('Harumi') + 0.3, 760, 680, 'HARUMI', 'tu esposa') + chip(T, A('Satoshi'), 560, 1790, 'SATOSHI', 'tu hijo');
  s += stamp(T, A('una familia'), 540, 360, 'UNA FAMILIA', '#2a8a4a', -6, 70);
  return push(s, t, 7.5, 1100);
};
// 6 · Sub-Zero llega caminando entre la nieve y forma hielo en la mano
SHOTS[5].f = (T, t) => {
  const t0 = SHOTS[5].a, ti = A('hielo') - 0.6, x = kf(T, [[t0, 1260], [t0 + 1.8, 540]]), w = walk(T, T < t0 + 1.8);
  const up = pr(T, ti, 0.5), u = lerp(-30, -100, up), fa = lerp(-60, -165, up);
  let s = bgIce() + snow(T) + ell(540, 1700, 150, 14, '#000', 0, OUT, 'opacity=".3"') + place(subZeroFig({ L: { u: 20, f: 30, hand: 'fist' }, R: { u, f: fa, hand: 'open' }, legs: w.legs }), x, 1700 + w.bob, 1000);
  if (up > 0) { const hp = handPt(1, u, fa, x, 1700, 1000, 40), r = 20 + 40 * pr(T, ti + 0.3, 1.2); s += circ(hp[0].toFixed(0), (hp[1] - 30).toFixed(0), r * 1.6, '#bce8ff', 0, OUT, 'opacity=".4"') + g(`translate(${hp[0].toFixed(0)} ${(hp[1] - 30).toFixed(0)}) rotate(${(T * 60).toFixed(0)})`, o(`M 0 ${-r} L ${r * 0.3} 0 L 0 ${r} L ${-r * 0.3} 0 Z M ${-r} 0 L 0 ${r * 0.3} L ${r} 0 L 0 ${-r * 0.3} Z`, '#e8f8ff', 3, '#6aa8d0')); }
  s += chip2(T, A('Lin') - 0.1, 540, 400, 'LIN KUEI', 'el clan rival', 300) + chip2(T, A('Sub-Zero'), 540, 560, 'SUB-ZERO', 'un ninja que controla el hielo', 400);
  return push(s, t, 7.3, 1100);
};
// 8 · Inframundo: Quan Chi hace magia verde y el fantasma de Hanzo sube del suelo
SHOTS[7].f = (T, t) => {
  const t0 = SHOTS[7].a, tq = A('Quan Chi'), rise = eio(pr(T, t0 + 0.2, 1.6));
  let s = bgUnder() + embersUp(T, 20, 4) + fireAnim(T, 1500, -20, 1120, 140, 9);
  const mag = pr(T, tq, 0.5), qR = { u: lerp(-30, -110, mag), f: lerp(-60, -150, mag), hand: 'open' };
  s += place(quanFig({ R: qR }), 300, 1700, 960);
  if (mag > 0) { const hp = handPt(1, qR.u, qR.f, 300, 1700, 960, 40); for (let i = 0; i < 3; i++) s += circ(hp[0].toFixed(0), hp[1].toFixed(0), (30 + i * 26 + 10 * Math.sin(T * 6 + i)).toFixed(0), 'none', 4, '#5af07a', `opacity="${(0.8 - i * 0.22).toFixed(2)}"`); }
  s += `<g opacity="${(0.25 + 0.5 * rise).toFixed(2)}">${place(hanzoFig({ head: { brow: 'sad' } }).replace(/#26242a/g, '#5a5a66'), 800, 1720 + (1 - rise) * 500, 900)}</g>`;
  s += f('M 0 1700 L 1080 1700 L 1080 1920 L 0 1920 Z', '#2a1012');
  s += badge(T, A('Inframundo'), 'INFRAMUNDO') + chip(T, tq, 300, 620, 'QUAN CHI', 'un hechicero del Inframundo');
  s += stamp(T, A('pelees'), 540, 1840, 'PELEA PARA ÉL', '#7a3ab8', 5, 60) + stamp(T, A('Recuérdalo'), 540, 360, 'RECUÉRDALO', '#d8312a', -7, 70);
  return push(s, t, 9.4, 1100);
};
// 9 · transformación: las llamas suben y lo cubren; calavera; luego la capucha: Scorpion
SHOTS[8].f = (T, t) => {
  const t0 = SHOTS[8].a, tk = A('calavera') - 0.4, ts = A('Ahora eres') - 0.2;
  let s = bgFireTemple() + rect(0, 0, 1080, 1920, '#000', 0, 0, 'opacity=".35"') + embersUp(T, 30, 7);
  const fig = T < tk ? hanzoFig({ head: { brow: 'angry' } }).replace(/#26242a/g, '#5a5a66') : T < ts ? scorpionFig({ headFn: skullHead, head: {}, mid: swingRope(T, 8) }) : scorpionFig({ mid: swingRope(T, 8) });
  s += ell(540, 1700, 160, 16, '#000', 0, OUT, 'opacity=".4"') + place(breathe(fig, T, 640, 708, 0.01), 540, 1700, 1000);
  const up = pr(T, t0, tk - t0), down = pr(T, tk, 0.6), fh = 1100 * eo(up) * (1 - eo(down));
  if (fh > 5) s += fireAnim(T, 1720, 200, 680, fh, 3);
  s += flash(T, tk, 0.4, '#ffb040') + flash(T, ts, 0.3, '#ffe080');
  s += popIn(T, A('Ahora eres'), 540, 380, title(0, 0, 80, 'AHORA ERES', '#fbf0dc', 12) + title(0, 140, 150, 'SCORPION', '#f0b818', 16));
  return push(s, t, 9.5, 1000);
};
// 10 · «¡Ven aquí!»: impulso y lanzamiento
SHOTS[9].f = (T, t) => {
  const tv = A('Ven');
  let s = bgFireTemple() + embersUp(T, 20, 2);
  const u = kf(T, [[tv - 0.7, -14], [tv - 0.25, -160], [tv, -80]]), fa = kf(T, [[tv - 0.7, -10], [tv - 0.25, -175], [tv, -86]]);
  s += ell(400, 1700, 150, 14, '#000', 0, OUT, 'opacity=".4"') + place(scorpionFig({ R: { u, f: fa, hand: 'fist' }, mid: () => '' }), 400, 1700, 960);
  const hp = handPt(1, u, fa, 400, 1700, 960, 26), k = pr(T, tv - 0.05, 0.35);
  if (k > 0) { const x = lerp(hp[0], 1160, eo(k)), y = lerp(hp[1], 1060, eo(k)); s += ln(`M ${hp[0].toFixed(0)} ${hp[1].toFixed(0)} L ${x.toFixed(0)} ${y.toFixed(0)}`, '#8a7a5a', 6) + g(`translate(${x.toFixed(0)} ${y.toFixed(0)}) rotate(-90)`, kunai(44)); }
  s += bubble(T, tv, 420, 560, '¡VEN AQUÍ!', -60, 110, 80);
  const [dx, dy] = shake(T, tv, 10);
  return cam(s, 1.0 + 0.06 * eio(cl(t / 3.6)), 540, 1000, dx, dy);
};
// 12 · Kuai Liang llega con la máscara de su hermano; Scorpion da un paso al frente, amenazante
SHOTS[11].f = (T, t) => {
  const tk = A('Kuai') - 0.4, tq = A('quieres') - 0.2;
  let s = bgIce() + snow(T) + rect(0, 0, 1080, 1920, '#000', 0, 0, 'opacity=".2"');
  const sx = kf(T, [[tq, 300], [tq + 0.6, 380]]), sw = walk(T, T > tq && T < tq + 0.6);
  const thr = pr(T, tq, 0.4);
  s += ell(sx, 1700, 130, 12, '#000', 0, OUT, 'opacity=".4"') + place(scorpionFig({ legs: sw.legs, R: { u: lerp(-14, -150, thr), f: lerp(-10, -170, thr), hand: 'fist' }, mid: () => '' }), sx, 1700 + sw.bob, 900);
  if (T >= tk) { const x = kf(T, [[tk, 1240], [tk + 1.5, 800]]), w = walk(T, T < tk + 1.5); s += ell(x, 1700, 130, 12, '#000', 0, OUT, 'opacity=".4"') + place(subZeroFig({ L: { u: 20, f: 30, hand: 'fist' }, R: { u: -30, f: -60, hand: 'fist' }, legs: w.legs }), x, 1700 + w.bob, 900); }
  s += stamp(T, A('cuadra') - 0.1, 540, 360, 'ALGO NO CUADRA', '#7a3ab8', -6, 60) + chip2(T, A('Kuai'), 800, 600, 'KUAI LIANG', 'el hermano de Sub-Zero', 360) + stamp(T, A('su nombre'), 620, 1740, 'EL NUEVO SUB-ZERO', '#2a64a8', 5, 54);
  return push(s, t, 8.5, 1100);
};
// 13 · la verdad: las tarjetas caen girando; la de Quan Chi tiembla
SHOTS[12].f = (T, t) => {
  let s = bgUnder() + rect(0, 0, 1080, 1920, '#000', 0, 0, 'opacity=".35"') + fireAnim(T, 1500, -20, 1120, 140, 9) + embersUp(T, 16, 8);
  s += card(T, A('verdad') - 0.2, 300, 760, -5 + Math.sin(T * 1.5) * 1.5, g('translate(0 30) scale(1.35) translate(-640 -112)', toBlue(scorpionHead())), 'SUB-ZERO', 'no tocó a tu familia', 320, 340);
  const tq = A('Fue Quan'), sh = T > tq ? Math.sin(T * 40) * 4 * Math.exp(-(T - tq) * 2) : 0;
  s += g(`translate(${sh.toFixed(1)} 0)`, card(T, tq - 0.2, 760, 1180, 4, g('translate(0 30) scale(1.5) translate(-640 -112)', quanHead()), 'QUAN CHI', 'te usó', 360, 380)) + stamp(T, tq + 0.3, 760, 1520, 'FUE ÉL', '#d8312a', -8, 90);
  return push(s, t, 8.4, 1000);
};
// 14 · persecución: Quan Chi huye, Scorpion corre tras él; lo alcanza; el corte
SHOTS[13].f = (T, t) => {
  const t0 = SHOTS[13].a, te = A('Lo encuentras'), tc = A('cortas') - 0.15;
  let s;
  if (T < tc) {
    s = bgUnder() + fireAnim(T, 1500, -20, 1120, 140, 9) + embersUp(T, 20, 6);
    const qx = kf(T, [[t0, 300], [te, 880], [te + 0.3, 900]]), sx = kf(T, [[t0, -200], [te, 520], [te + 0.4, 580]]);
    const wq = walk(T, T < te, 14, 24), wsc = walk(T, T < te + 0.4, 15, 28);
    s += place(quanFig({ R: { u: -60, f: -100, hand: 'open' } }), qx, 1700 + wq.bob, 880) + ell(sx, 1700, 120, 12, '#000', 0, OUT, 'opacity=".4"');
    const raise = pr(T, te + 0.3, 0.4);
    s += rotAt(sx, 1700, -8, place(scorpionFig({ legs: wsc.legs, R: { u: lerp(-60, -150, raise), f: lerp(-80, -175, raise), hand: 'fist' }, mid: () => '' }), sx, 1700 + wsc.bob, 900));
    s += stamp(T, A('persigues'), 300, 360, 'LO PERSIGUES', '#7a3ab8', -6, 56) + stamp(T, te, 760, 560, 'LO ENCUENTRAS', '#d8312a', 6, 56);
    return cam(s, 1.0 + 0.04 * eio(cl(t / 2.5)), 540, 1100);
  }
  s = bgUnder() + card(T, t0, 540, 860, -3, g('translate(0 30) scale(1.7) translate(-640 -112)', quanHead()), 'QUAN CHI', 'se acabó', 420, 440);
  const k = pr(T, tc + 0.05, 0.25); if (k > 0) s += ln(`M 260 560 L ${(260 + 560 * k).toFixed(0)} ${(560 + 560 * k).toFixed(0)}`, '#ffffff', 16) + ln(`M 260 560 L ${(260 + 560 * k).toFixed(0)} ${(560 + 560 * k).toFixed(0)}`, '#f0b818', 6);
  s += bigX(T, tc + 0.35, 540, 860, 120) + flash(T, tc + 0.15, 0.3);
  const [dx, dy] = shake(T, tc + 0.15, 14, 0.5);
  return cam(s, 1.03, 540, 1000, dx, dy);
};
// 15 · el fuego se apaga y vuelve a ser Hanzo; se mira las manos
SHOTS[14].f = (T, t) => {
  const ta = A('apaga') - 0.2, th = A('humano') - 0.2, tz = A('ser Hanzo');
  let s = bgDojo() + rect(0, 0, 1080, 1920, '#1a0a08', 0, 0, `opacity="${(0.6 * (1 - pr(T, ta, 1.2))).toFixed(2)}"`);
  const human = T >= th, look = pr(T, tz - 0.3, 0.5);
  const fig = human ? hanzoFig({ head: { brow: 'soft', gy: 4 * look }, L: { u: lerp(14, 40, look), f: lerp(10, 150, look), hand: 'open' }, R: { u: lerp(-14, -40, look), f: lerp(-10, -150, look), hand: 'open' } }) : scorpionFig({ headFn: skullHead, head: {}, mid: () => '' });
  s += ell(540, 1700, 150, 14, '#000', 0, OUT, 'opacity=".3"') + place(fig, 540, 1700, 1000);
  const fh = 900 * (1 - eo(pr(T, ta, 1.0))); if (!human && fh > 5) s += fireAnim(T, 1720, 260, 560, fh, 2);
  if (human) s += flash(T, th, 0.5, '#fff6e0') + petals(T, 10);
  s += chip2(T, tz, 540, 560, 'HANZO HASASHI', 'otra vez', 340) + stamp(T, th + 0.2, 540, 360, 'HUMANO', '#2a8a4a', -6, 80);
  return push(s, t, 6, 1100);
};
// 16 · Hanzo y el nuevo Sub-Zero caminan uno hacia el otro y se dan la mano
SHOTS[15].f = (T, t) => {
  const t0 = SHOTS[15].a, tl = A('levantas') - 0.6;
  const hx = kf(T, [[t0, 160], [tl, 350]]), zx = kf(T, [[t0, 920], [tl, 730]]), wk = walk(T, T < tl);
  const sh = pr(T, tl, 0.5), bob = Math.sin(T * 10) * 6 * (T > tl + 0.5 && T < tl + 1.6 ? 1 : 0);
  const meet = [540, 1250 + bob];
  const RH = sh > 0 ? reach(1, [lerp(hx + 70, meet[0] - 8, sh), lerp(1380, meet[1], sh)], hx, 1700, 940, -1, 'fist') : { u: -14, f: -10, hand: 'fist' };
  const LZ = sh > 0 ? reach(-1, [lerp(zx - 70, meet[0] + 8, sh), lerp(1380, meet[1], sh)], zx, 1700, 940, 1, 'fist') : { u: 20, f: 30, hand: 'fist' };
  let s = bgDojo() + petals(T) + ell(540, 1700, 330, 18, '#000', 0, OUT, 'opacity=".25"');
  s += place(subZeroFig({ L: LZ, R: { u: -30, f: -60, hand: 'fist' }, legs: wk.legs }), zx, 1700 + wk.bob, 940) + place(hanzoFig({ head: { brow: 'det', mouth: 'smile' }, R: RH, legs: wk.legs }), hx, 1700 + wk.bob, 940);
  s += chip(T, A('enemigo') - 0.2, 760, 600, 'SUB-ZERO', 'tu antiguo enemigo') + stamp(T, A('levantas'), 540, 360, 'ALIADOS', '#2a64a8', -6, 80) + chip2(T, A('el Shirai', 2), 540, 1820, 'SHIRAI RYU', 'otra vez de pie', 300);
  return push(s, t, 5.7, 1100);
};
// 17 · cierre
SHOTS[16].f = (T, t) => {
  let s = bgFireTemple() + rect(0, 0, 1080, 1920, '#000', 0, 0, 'opacity=".3"') + embersUp(T, 24, 3) + ell(540, 1760, 150, 14, '#000', 0, OUT, 'opacity=".35"') + place(scBreath(T), 540, 1760, 860);
  s += popIn(T, A('Nada') + 0.1, 540, 300, title(0, 0, 76, 'NADA MAL PARA', '#fbf0dc', 12) + title(0, 90, 76, 'UN BEBÉ SIN MÁSCARA', '#f0b818', 12));
  s += checkOK(T, 540, 560, '', [{ t: 'VOLVISTE DEL INFIERNO', at: A('Volviste') }, { t: 'VENGASTE A TU FAMILIA', at: A('vengaste') }, { t: 'RECUPERASTE TU NOMBRE', at: A('recuperaste') }], 820);
  s += blackOut(T, DUR - 0.8, 0.6);
  return push(s, t, 7, 1100);
};
