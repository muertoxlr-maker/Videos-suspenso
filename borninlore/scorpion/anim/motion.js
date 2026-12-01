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
  const sx = kf(T, [[tj, 880], [tj + 0.55, 560], [tv, 560], [tv + 0.5, 930]]), tilt = kf(T, [[tj, 0], [tj + 0.3, -14], [tj + 0.55, -6], [tv, -6], [tv + 0.5, 70]]);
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
