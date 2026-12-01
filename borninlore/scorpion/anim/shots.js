// «¿Y si nacieras como Scorpion?» — 17 tomas. Los tiempos salen de audio/words_final.json con A('palabra', n):
// el inicio de la n-ésima palabra que empieza así (sin acentos ni signos). Así nada aparece antes de que la voz lo diga.
const DUR = 118.4;
const WF = (() => { const x = new XMLHttpRequest(); x.open('GET', '/scorpion/audio/words_final.json', false); x.send(); return JSON.parse(x.responseText); })();
const nrm = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9ñ]/g, '');
const A = (ph, n = 1) => { // frase exacta (una o varias palabras), n-ésima vez que aparece
  const k = ph.split(/\s+/).map(nrm); let c = 0;
  for (let i = 0; i + k.length <= WF.length; i++) if (k.every((q, j) => nrm(WF[i + j].w) === q) && ++c === n) return WF[i].s;
  throw new Error('frase no encontrada: ' + ph + ' ' + n);
};
const push = (s, t, d, cy = 1000, a = 1.0, b = 1.06) => cam(s, a + (b - a) * eio(cl(t / d)), 540, cy);
const S0 = (w, n) => A(w, n); // inicio de toma
const svgBody = (f) => { const m = f().match(/<svg[^>]*>([\s\S]*)<\/svg>/); return m ? m[1] : ''; };
// zapatos completos y simétricos encima de los del dibujo original (el izquierdo salía deforme)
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
const kidH = (cx, op = {}) => kidH0(cx, kidArms(cx, op)) + kidShoes(cx, op.legs);
const kidH0 = (cx, op = {}) => kid(Object.assign({ cx, tun: '#26242a', tunS: '#121014', boot: '#3a2a20' }, op)).replace(/#(e2a77e|c48660|f2c29c)/gi, (m) => ({ '#e2a77e': '#eec8a4', '#c48660': '#cfa282', '#f2c29c': '#f8dcc0' })[m.toLowerCase()]).replace(/#2b1a12/gi, '#16141a').replace(/#4a3022/gi, '#2a2830');
function bgIce() {
  let s = sky3('#0e1a2e', '#2a4a6e', '#8ab8d8');
  for (let i = 0; i < 9; i++) s += o(`M ${i * 130 - 30} 1400 L ${i * 130 + 30} ${900 + (i % 3) * 120} L ${i * 130 + 90} 1400 Z`, i % 2 ? '#9ad0f0' : '#bce4f8', 4);
  s += f('M 0 1400 L 1080 1400 L 1080 1920 L 0 1920 Z', '#d8eef8') + [...Array(10)].map((_, i) => ln(`M ${(i * 117) % 1080} ${1450 + (i * 61) % 420} l 90 -10`, '#a8d0e8', 4)).join('');
  return s;
}
function bgIsland() {
  let s = sky3('#3a1a2a', '#a04a3a', '#f0a060') + circ(780, 760, 120, '#ffd890', 0, OUT, 'opacity=".7"');
  s += f('M 0 1150 L 1080 1150 L 1080 1920 L 0 1920 Z', '#2a4a6a') + [...Array(10)].map((_, i) => ln(`M ${(i * 151) % 1080} ${1200 + (i * 41) % 200} l 80 0`, '#6a8aaa', 4)).join('');
  s += o('M 560 1150 C 600 980 680 900 760 940 C 840 900 960 1000 1000 1150 Z', '#3a2a2a', 4) + g('translate(780 990) scale(0.5)', pagoda(0, 0, 1));
  s += f('M 0 1400 L 1080 1400 L 1080 1920 L 0 1920 Z', '#5a4a40') + [...Array(8)].map((_, i) => rect(0, 1400 + i * 64, 1080, 3, '#4a3a32')).join('');
  return s;
}

// 1 · gancho
shot(0, S0('Serías'), (T, t) => {
  let s = bgFireTemple() + ell(540, 1660, 160, 16, '#000', 0, OUT, 'opacity=".4"') + place(breathe(scorpionFig(), T), 540, 1660, 980);
  s += nameBanner(T, A('Scorpion') - 0.1, 540, 200, 'SCORPION', 660) + gameTitle2(T, A('Mortal') - 0.1, 540, 400, 'MORTAL', 'KOMBAT');
  return push(s, t, 4.3);
});
// 2 · bebé
shot(S0('Serías'), S0('Tu nombre'), (T, t) => {
  let s = bgJapanRoom() + babyCradle(T).replace(/#(f2c29c|e2a77e|c48660)/gi, (m) => SBABY[m.toLowerCase()]).replace(/<path d="[^"]*" fill="#5a3420" *\/>/g, '').replace(/fill="#d4a24a"/g, 'fill="#f0b818"').replace(/fill="#3a2214"/g, 'fill="#16141a"');
  s += ln('M 405 1180 L 432 1188 M 475 1188 L 502 1180', '#16141a', 6);
  s += chip2(T, A('Serías') + 0.3, 440, 1000, 'TÚ', 'a los 0 años', 220) + badge(T, A('Japón') - 0.2, 'JAPÓN');
  s += checklist(T, 300, 330, 'LO QUE TIENES', [{ t: 'MÁSCARA', at: A('máscara') - 0.5, strike: A('máscara') + 0.1 }, { t: 'KUNAI', at: A('kunai') - 0.5, strike: A('kunai') + 0.1 }, { t: 'FUEGO', at: A('fuego') - 0.5, strike: A('fuego') + 0.1 }]);
  return push(s, t, 4.7, 1100, 1.02, 1.06);
});
// 3 · Hanzo Hasashi, del clan Shirai Ryu
shot(S0('Tu nombre'), S0('papá'), (T, t) => {
  let s = bgDojo() + kidH(540, { legs: [4, -4] });
  s += chip2(T, A('Hanzo'), 540, 760, 'HANZO HASASHI', 'tu nombre real', 360) + chip2(T, A('Shirai'), 540, 560, 'SHIRAI RYU', 'tu clan de ninjas', 340);
  return push(s, t, 5.6, 1200);
});
// 4 · entrenas con el kunai; a los 10 años le atinas a una manzana
shot(S0('papá'), S0('Creces'), (T, t) => {
  let s = bgDojo() + kidH(330, { legs: [6, -4] });
  s += o('M 840 1640 L 860 1640 L 856 1230 L 844 1230 Z', '#7a5a3a', 3) + circ(850, 1200, 36, '#d83a2a', 4) + ln('M 850 1166 L 856 1146', '#5a3a2a', 4) + ell(866, 1150, 12, 6, '#5aa040', 2);
  const hit = A('manzana'), k = pr(T, hit - 0.35, 0.35);
  if (k > 0) { const x = lerp(-60, 830, k); s += ln(`M -60 1200 L ${x.toFixed(0)} 1200`, '#8a7a5a', 4) + g(`translate(${x.toFixed(0)} 1200) rotate(-90)`, kunai(40)); }
  s += chip2(T, A('papá') + 0.2, 330, 900, 'TÚ', 'entrenas con el kunai', 320) + popIn(T, A('diez') - 0.1, 540, 420, title(0, 0, 130, '10 AÑOS', '#fbf0dc', 16));
  const [dx, dy] = shake(T, hit, 8);
  return cam(s, 1.0 + 0.05 * eio(cl(t / 9)), 540, 1100, dx, dy);
});
// 5 · el mejor del clan; Harumi y Satoshi
shot(S0('Creces'), S0('Pero hay'), (T, t) => {
  let s = bgDojo() + ell(540, 1700, 330, 18, '#000', 0, OUT, 'opacity=".25"');
  s += place(hanzoFig(), 400, 1700, 980);
  if (T >= A('Harumi') - 0.3) s += `<g opacity="${cl(pr(T, A('Harumi') - 0.3, 0.4)).toFixed(2)}">${place(harumiFig(), 700, 1700, 900)}</g>`;
  if (T >= A('un hijo') - 0.3) s += `<g opacity="${cl(pr(T, A('un hijo') - 0.3, 0.4)).toFixed(2)}">${kidH(560)}</g>`;
  s += chip(T, A('Creces') + 0.3, 400, 560, 'HANZO', 'el mejor del clan') + chip(T, A('Harumi'), 760, 680, 'HARUMI', 'tu esposa') + chip(T, A('Satoshi'), 560, 1790, 'SATOSHI', 'tu hijo');
  s += stamp(T, A('una familia'), 540, 360, 'UNA FAMILIA', '#2a8a4a', -6, 70);
  return push(s, t, 7.5, 1100);
});
// 6 · el clan rival y Sub-Zero
shot(S0('Pero hay'), S0('Un día'), (T, t) => {
  let s = bgIce() + ell(540, 1700, 150, 14, '#000', 0, OUT, 'opacity=".3"') + place(subZeroFig({ L: { u: 20, f: 30, hand: 'fist' }, R: { u: -30, f: -60, hand: 'fist' } }), 540, 1700, 1000);
  for (let i = 0; i < 14; i++) { const a = i * 0.45 + T * 0.6, r = 330 + 40 * Math.sin(i * 2 + T); s += g(`translate(${(540 + Math.cos(a) * r).toFixed(0)} ${(1150 + Math.sin(a) * r * 0.6).toFixed(0)}) rotate(${(a * 50).toFixed(0)})`, o('M 0 -14 L 4 0 L 0 14 L -4 0 Z', '#e8f8ff', 2, '#6aa8d0')); }
  s += chip2(T, A('Lin') - 0.1, 540, 400, 'LIN KUEI', 'el clan rival', 300) + chip2(T, A('Sub-Zero'), 540, 560, 'SUB-ZERO', 'un ninja que controla el hielo', 400);
  return push(s, t, 7.3, 1100);
});
// 7 · Sub-Zero te mata; tu clan masacrado (sin violencia gráfica: fuego, tarjetas en gris y sello)
shot(S0('Un día'), S0('Despiertas'), (T, t) => {
  let s;
  if (T < A('Y mientras') - 0.1) {
    s = bgIce() + place(subZeroFig({ R: { u: -80, f: -90, hand: 'open' } }), 760, 1700, 940) + place(hanzoFig({ head: { brow: 'sad' } }), 300, 1700, 940);
    const k = pr(T, A('mata') - 0.2, 0.5); if (k > 0) s += rect(0, 0, 1080, 1920, '#bce8ff', 0, 0, `opacity="${(0.65 * Math.sin(k * Math.PI)).toFixed(2)}"`) + popIn(T, A('mata'), 300, 1200, o('M -120 -180 L 120 -180 L 150 180 L -150 180 Z', '#c8ecff', 5, '#6aa8d0', 'opacity=".75"'));
  } else {
    s = bgDojo() + rect(0, 0, 1080, 1920, '#2a0a08', 0, 0, 'opacity=".55"') + fireBank(1320, -20, 1120, 260, 6);
    const gr = (inner) => `<g style="filter:grayscale(1)">${inner}</g>`;
    s += gr(card(T, A('esposa') - 0.2, 300, 760, -5, g('translate(0 30) scale(1.5) translate(-640 -112)', harumiHead()), 'HARUMI', 'tu esposa', 320, 340));
    s += gr(card(T, A('Tu hijo') - 0.2, 780, 760, 5, g('translate(0 40) scale(1.6) translate(-640 -112)', genHeadSc({ hairC: '#16141a', hairS: '#0c0a0e', brow: 'sad' })), 'SATOSHI', 'tu hijo', 320, 340));
    s += stamp(T, A('Todos'), 540, 1250, 'TODOS', '#d8312a', -8, 110);
  }
  return push(s, t, 8.7, 1000);
});
// 8 · Inframundo: Quan Chi te ofrece volver; Recuérdalo
shot(S0('Despiertas'), S0('Regresas'), (T, t) => {
  let s = bgUnder() + place(quanFig(), 300, 1700, 960);
  s += ell(800, 1720, 120, 12, '#000', 0, OUT, 'opacity=".4"') + `<g opacity=".75">${place(hanzoFig({ head: { brow: 'sad' } }).replace(/#26242a/g, '#5a5a66'), 800, 1720, 900)}</g>`;
  s += badge(T, A('Inframundo'), 'INFRAMUNDO') + chip(T, A('Quan Chi'), 300, 620, 'QUAN CHI', 'un hechicero del Inframundo');
  s += stamp(T, A('pelees'), 540, 1840, 'PELEA PARA ÉL', '#7a3ab8', 5, 60) + stamp(T, A('Recuérdalo'), 540, 360, 'RECUÉRDALO', '#d8312a', -7, 70);
  return push(s, t, 9.4, 1100);
});
// 9 · regresas como espectro: calavera en llamas → Scorpion
shot(S0('Regresas'), S0('Y tu kunai'), (T, t) => {
  let s = bgFireTemple() + rect(0, 0, 1080, 1920, '#000', 0, 0, 'opacity=".35"');
  const skull = T >= A('calavera') - 0.4;
  s += ell(540, 1700, 160, 16, '#000', 0, OUT, 'opacity=".4"') + place(scorpionFig(skull ? { headFn: skullHead, head: {} } : {}), 540, 1700, 1000);
  if (skull) s += flash(T, A('calavera') - 0.4, 0.4, '#ffb040');
  s += popIn(T, A('Ahora', 1), 540, 380, title(0, 0, 80, 'AHORA ERES', '#fbf0dc', 12) + title(0, 140, 150, 'SCORPION', '#f0b818', 16));
  return push(s, t, 9.5, 1000);
});
// 10 · «¡Ven aquí!»
shot(S0('Y tu kunai'), S0('En el torneo'), (T, t) => {
  let s = bgFireTemple() + ell(400, 1700, 150, 14, '#000', 0, OUT, 'opacity=".4"') + place(scorpionFig({ R: { u: -78, f: -84, hand: 'fist' }, mid: () => '' }), 400, 1700, 960);
  const k = pr(T, A('Ven') - 0.2, 0.35); if (k > 0) { const x = lerp(700, 1140, eo(k)); s += ln(`M 690 1080 L ${x.toFixed(0)} 1080`, '#8a7a5a', 6) + g(`translate(${x.toFixed(0)} 1080) rotate(-90)`, kunai(44)); }
  s += bubble(T, A('Ven'), 420, 560, '¡VEN AQUÍ!', -60, 110, 80);
  const [dx, dy] = shake(T, A('Ven'), 10);
  return cam(s, 1.0 + 0.06 * eio(cl(t / 3.6)), 540, 1000, dx, dy);
});
// 11 · el torneo en la isla: lo jalas y te vengas
shot(S0('En el torneo'), S0('Pero algo'), (T, t) => {
  let s = bgIsland();
  const pull = eio(pr(T, A('jalas') - 0.1, 0.7)), sx = lerp(880, 640, pull);
  s += ell(250, 1700, 130, 12, '#000', 0, OUT, 'opacity=".4"') + place(scorpionFig({ R: { u: -78, f: -84, hand: 'fist' }, mid: () => '' }), 250, 1700, 900);
  s += ell(sx, 1700, 130, 12, '#000', 0, OUT, 'opacity=".4"') + place(subZeroFig({ L: { u: 20, f: 30, hand: 'fist' }, R: { u: -30, f: -60, hand: 'fist' } }), sx, 1700, 900);
  if (T >= A('lanzas') - 0.1) s += ln(`M 520 1086 L ${(sx - 40).toFixed(0)} 1094`, '#8a7a5a', 6) + g(`translate(${(sx - 40).toFixed(0)} 1094) rotate(-90)`, kunai(40));
  s += badge(T, A('torneo') - 0.1, 'EL TORNEO') + chip2(T, A('isla') - 0.1, 540, 420, 'MORTAL KOMBAT', 'el torneo en una isla', 380);
  s += stamp(T, A('vengas'), 540, 620, 'VENGANZA', '#d8312a', -8, 90) + flash(T, A('vengas'), 0.3);
  const [dx, dy] = shake(T, A('vengas'), 14, 0.5);
  return cam(s, 1.0 + 0.05 * eio(cl(t / 9)), 540, 1000, dx, dy);
});
// 12 · algo no cuadra: Kuai Liang, el nuevo Sub-Zero
shot(S0('Pero algo'), S0('Él te'), (T, t) => {
  let s = bgIce() + rect(0, 0, 1080, 1920, '#000', 0, 0, 'opacity=".2"');
  s += ell(300, 1700, 130, 12, '#000', 0, OUT, 'opacity=".4"') + place(scorpionFig(), 300, 1700, 900);
  if (T >= A('Kuai') - 0.3) s += `<g opacity="${cl(pr(T, A('Kuai') - 0.3, 0.4)).toFixed(2)}">${ell(800, 1700, 130, 12, '#000', 0, OUT, 'opacity=".4"') + place(subZeroFig({ L: { u: 20, f: 30, hand: 'fist' }, R: { u: -30, f: -60, hand: 'fist' } }), 800, 1700, 900)}</g>`;
  s += stamp(T, A('cuadra') - 0.1, 540, 360, 'ALGO NO CUADRA', '#7a3ab8', -6, 60) + chip2(T, A('Kuai'), 800, 600, 'KUAI LIANG', 'el hermano de Sub-Zero', 360);
  s += stamp(T, A('su nombre'), 620, 1740, 'EL NUEVO SUB-ZERO', '#2a64a8', 5, 54);
  return push(s, t, 8.5, 1100);
});
// 13 · la verdad: fue Quan Chi
shot(S0('Él te'), S0('Lo persigues'), (T, t) => {
  let s = bgUnder() + rect(0, 0, 1080, 1920, '#000', 0, 0, 'opacity=".35"');
  s += card(T, A('verdad') - 0.2, 300, 760, -5, g('translate(0 30) scale(1.35) translate(-640 -112)', toBlue(scorpionHead())), 'SUB-ZERO', 'no tocó a tu familia', 320, 340);
  s += card(T, A('Fue Quan') - 0.2, 760, 1180, 4, g('translate(0 30) scale(1.5) translate(-640 -112)', quanHead()), 'QUAN CHI', 'te usó', 360, 380) + stamp(T, A('Fue Quan') + 0.3, 760, 1520, 'FUE ÉL', '#d8312a', -8, 90);
  return push(s, t, 8.4, 1000);
});
// 14 · lo persigues, lo encuentras, le cortas la cabeza (sin violencia gráfica: corte sobre la tarjeta)
shot(S0('Lo persigues'), S0('Con Quan'), (T, t) => {
  let s = bgUnder();
  s += card(T, A('Lo persigues'), 540, 860, -3, g('translate(0 30) scale(1.7) translate(-640 -112)', quanHead()), 'QUAN CHI', 'se acabó', 420, 440);
  const k = pr(T, A('cortas') - 0.1, 0.25); if (k > 0) s += ln(`M 260 ${560 + 0} L ${(260 + 560 * k).toFixed(0)} ${(560 + 560 * k).toFixed(0)}`, '#ffffff', 16) + ln(`M 260 560 L ${(260 + 560 * k).toFixed(0)} ${(560 + 560 * k).toFixed(0)}`, '#f0b818', 6);
  s += stamp(T, A('persigues'), 300, 360, 'LO PERSIGUES', '#7a3ab8', -6, 56) + stamp(T, A('Lo encuentras'), 760, 1500, 'LO ENCUENTRAS', '#d8312a', 6, 56) + flash(T, A('cortas'), 0.3);
  const [dx, dy] = shake(T, A('cortas'), 14, 0.5);
  return cam(s, 1.0 + 0.05 * eio(cl(t / 3.8)), 540, 1000, dx, dy);
});
// 15 · el fuego se apaga: vuelves a ser Hanzo
shot(S0('Con Quan'), S0('Y con'), (T, t) => {
  let s = bgDojo() + rect(0, 0, 1080, 1920, '#1a0a08', 0, 0, `opacity="${(0.6 * (1 - pr(T, A('apaga'), 1.2))).toFixed(2)}"`);
  const human = T >= A('humano') - 0.2;
  s += ell(540, 1700, 150, 14, '#000', 0, OUT, 'opacity=".3"') + place(human ? hanzoFig({ head: { brow: 'det' } }) : scorpionFig({ headFn: skullHead, head: {} }), 540, 1700, 1000);
  if (human) s += flash(T, A('humano') - 0.2, 0.5, '#fff6e0');
  s += chip2(T, A('ser Hanzo'), 540, 560, 'HANZO HASASHI', 'otra vez', 340) + stamp(T, A('humano'), 540, 360, 'HUMANO', '#2a8a4a', -6, 80);
  return push(s, t, 6, 1100);
});
// 16 · con el nuevo Sub-Zero levantas otra vez el Shirai Ryu
shot(S0('Y con'), S0('Nada'), (T, t) => {
  let s = bgDojo() + ell(540, 1700, 330, 18, '#000', 0, OUT, 'opacity=".25"');
  s += place(hanzoFig({ head: { brow: 'det' } }), 360, 1700, 940) + place(subZeroFig({ L: { u: 20, f: 30, hand: 'fist' }, R: { u: -30, f: -60, hand: 'fist' } }), 740, 1700, 940);
  s += chip(T, A('enemigo') - 0.2, 740, 600, 'SUB-ZERO', 'tu antiguo enemigo') + stamp(T, A('levantas'), 540, 360, 'ALIADOS', '#2a64a8', -6, 80) + chip2(T, A('el Shirai', 2), 540, 1820, 'SHIRAI RYU', 'otra vez de pie', 300);
  return push(s, t, 5.7, 1100);
});
// 17 · cierre: nada mal para un bebé sin máscara
shot(S0('Nada'), DUR, (T, t) => {
  let s = bgFireTemple() + rect(0, 0, 1080, 1920, '#000', 0, 0, 'opacity=".3"') + ell(540, 1760, 150, 14, '#000', 0, OUT, 'opacity=".35"') + place(scorpionFig(), 540, 1760, 860);
  s += popIn(T, A('Nada') + 0.1, 540, 300, title(0, 0, 76, 'NADA MAL PARA', '#fbf0dc', 12) + title(0, 90, 76, 'UN BEBÉ SIN MÁSCARA', '#f0b818', 12));
  s += checkOK(T, 540, 560, '', [{ t: 'VOLVISTE DEL INFIERNO', at: A('Volviste') }, { t: 'VENGASTE A TU FAMILIA', at: A('vengaste') }, { t: 'RECUPERASTE TU NOMBRE', at: A('recuperaste') }], 820);
  s += blackOut(T, DUR - 0.8, 0.6);
  return push(s, t, 7, 1100);
});
