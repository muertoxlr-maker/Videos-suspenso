// «¿Y si nacieras como Sub-Zero?» — 19 tomas CON movimiento. Los tiempos salen de la voz con A('frase', n) (ver ../../comun/comun.js).
// Cada toma: shot(S0('frase con que empieza'), S0('frase de la siguiente'), (T, t) => svg).
const DUR = 121.4; // voz apretada (120.6 s) + 0.8 s
cargarPalabras('/subzero/audio/words_final.json');

// ---------- ayudantes de este video ----------
const SZH = { noScar: { scar: false } };
const biHan = (op = {}) => subZero(Object.assign({ head: { scar: false } }, op)); // Bi-Han, el primer Sub-Zero (sin cicatriz)
const szBreath = (fig, T) => breathe(fig, T, 640, 708, 0.008);
function iceBlock(cx, feetY, h, k = 1) { // bloque de hielo que encierra a una figura (k = 0…1 crece de abajo hacia arriba)
  const top = feetY - (h + 60) * k, w = h * 0.19;
  return o(`M ${cx - w} ${feetY} L ${cx - w - 10} ${top + 30} L ${cx - w * 0.3} ${top} L ${cx + w + 10} ${top + 20} L ${cx + w} ${feetY} Z`, '#c8ecff', 5, '#6aa8d0', 'opacity=".62"') +
    (k > 0.6 ? ln(`M ${cx - w * 0.5} ${top + 80} L ${cx - w * 0.2} ${top + 160} M ${cx + w * 0.4} ${top + 300} L ${cx + w * 0.7} ${top + 380} M ${cx - w * 0.6} ${feetY - 200} L ${cx - w * 0.2} ${feetY - 120}`, '#ffffff', 4, 'opacity=".8"') : '');
}
function iceBall(x, y, r) { return circ(x.toFixed(0), y.toFixed(0), (r * 1.5).toFixed(0), '#bce8ff', 0, OUT, 'opacity=".4"') + circ(x.toFixed(0), y.toFixed(0), r.toFixed(0), '#e8f8ff', 4, '#6aa8d0') + ln(`M ${(x - r * 0.4).toFixed(0)} ${(y - r * 0.3).toFixed(0)} L ${(x + r * 0.2).toFixed(0)} ${(y - r * 0.5).toFixed(0)}`, '#ffffff', 4); }
function shadowBall(x, y, r, T) { return circ(x.toFixed(0), y.toFixed(0), (r * 1.5).toFixed(0), '#3a1a4a', 0, OUT, 'opacity=".45"') + circ(x.toFixed(0), y.toFixed(0), r.toFixed(0), '#1a0a24', 4, '#7a4aa8') + circ((x + Math.sin(T * 9) * r * 0.3).toFixed(0), (y + Math.cos(T * 7) * r * 0.3).toFixed(0), (r * 0.3).toFixed(0), '#5a2a7a', 0, OUT); }
function bgIsland() {
  let s = sky3('#3a1a2a', '#a04a3a', '#f0a060') + circ(780, 760, 120, '#ffd890', 0, OUT, 'opacity=".7"');
  s += f('M 0 1150 L 1080 1150 L 1080 1920 L 0 1920 Z', '#2a4a6a') + [...Array(10)].map((_, i) => ln(`M ${(i * 151) % 1080} ${1200 + (i * 41) % 200} l 80 0`, '#6a8aaa', 4)).join('');
  s += o('M 560 1150 C 600 980 680 900 760 940 C 840 900 960 1000 1000 1150 Z', '#3a2a2a', 4) + g('translate(780 990) scale(0.5)', pagoda(0, 0, 1));
  s += f('M 0 1400 L 1080 1400 L 1080 1920 L 0 1920 Z', '#5a4a40') + [...Array(8)].map((_, i) => rect(0, 1400 + i * 64, 1080, 3, '#4a3a32')).join('');
  return s;
}
const bgDark = (c1 = '#120a1a', c2 = '#2a2434') => rect(0, 0, 1080, 1920, c1) + f('M 0 1450 L 1080 1450 L 1080 1920 L 0 1920 Z', c2);
const bgLab = () => rect(0, 0, 1080, 1920, '#1a1e26') + [...Array(7)].map((_, i) => rect(i * 160, 0, 8, 1500, '#2a3040')).join('') + f('M 0 1500 L 1080 1500 L 1080 1920 L 0 1920 Z', '#2a2e36');
// el Gran Maestro del Lin Kuei: hombre mayor, pelo gris, túnica roja oscura
const gmHead = (h) => genHeadSc({ hair: 'short', hairC: '#c8c8d0', hairS: '#9a9aa4', brow: 'angry', mouth: h.mouth }) + o('M 612 150 C 614 186 628 214 640 222 C 652 214 666 186 668 150 C 656 160 624 160 612 150 Z', '#e4e4ea', 2.4) + ln('M 620 146 C 610 156 604 172 602 190 M 660 146 C 670 156 676 172 678 190', '#e4e4ea', 5) + ln('M 612 84 L 626 86 M 654 86 L 668 84', '#9a9aa4', 2);
const grandMaster = (op = {}) => hanzoFig(Object.assign({ headFn: gmHead }, op)).replace(/#f0b818/gi, '#8a1e1e').replace(/#c48a14/gi, '#5a1010').replace(/#fcd860/gi, '#b83a3a');
function maskItem() { // capucha azul con la máscara de acero de Bi-Han (sin cara adentro)
  const HOOD = 'M 640 30 C 600 30 586 62 588 100 C 590 140 596 170 606 196 L 674 196 C 684 170 690 140 692 100 C 694 62 680 30 640 30 Z';
  return o(HOOD, SZB, SW) + clip(uid('mi'), HOOD, f('M 650 26 C 700 50 700 140 680 200 L 720 200 L 720 26 Z', SZBS, 'opacity=".7"')) + o('M 604 96 C 620 90 660 90 676 96 L 674 126 C 658 122 624 122 606 126 Z', '#141218', 2) +
    o('M 604 124 C 622 120 658 120 676 124 L 676 150 C 672 168 660 182 648 188 L 632 188 C 620 182 608 168 604 150 Z', ACERO, SW) + ln('M 614 140 L 666 140 M 618 156 L 662 156 M 626 172 L 654 172', '#4a5460', 2.4) + ln('M 640 124 L 640 188', ACEROS, 3) + o('M 596 86 C 620 80 660 80 684 86 L 684 96 C 660 90 620 90 596 96 Z', SZBS, 2);
}
const earth = (r = 70) => circ(0, 0, r, '#3a8ad8', 5) + o(`M ${-r * 0.6} ${-r * 0.3} C ${-r * 0.3} ${-r * 0.7} ${r * 0.1} ${-r * 0.5} ${r * 0.0} ${-r * 0.1} C ${-r * 0.2} ${r * 0.2} ${-r * 0.5} ${r * 0.1} ${-r * 0.6} ${-r * 0.3} Z M ${r * 0.2} ${r * 0.2} C ${r * 0.5} ${0} ${r * 0.8} ${r * 0.3} ${r * 0.5} ${r * 0.6} C ${r * 0.3} ${r * 0.6} ${r * 0.1} ${r * 0.4} ${r * 0.2} ${r * 0.2} Z`, '#4aa84a', 3);
const moneyBag = () => o('M -50 70 C -80 70 -80 -10 -30 -30 L -22 -52 L 22 -52 L 30 -30 C 80 -10 80 70 50 70 Z', '#c89a4a', 5) + ln('M -26 -40 L 26 -40', OUT, 5) + `<text x="0" y="46" text-anchor="middle" font-family="Lilita,sans-serif" font-size="70" fill="#5a3a14">$</text>`;

// 1 · gancho: Sub-Zero respira entre la nieve; al decir su nombre levanta la mano y forma hielo
shot(0, S0('Serías'), (T, t) => {
  let s = bgLinKuei() + snow(T) + ell(540, 1680, 160, 16, '#000', 0, OUT, 'opacity=".3"');
  const up = eio(pr(T, A('Sub-Zero') - 0.2, 0.6)), R = { u: lerp(-14, -100, up), f: lerp(-10, -165, up), hand: up > 0.5 ? 'open' : 'fist' };
  s += place(szBreath(subZero({ L: { u: 20, f: 30, hand: 'fist' }, R }), T), 540, 1680, 980);
  if (up > 0.3) { const hp = handPt(1, R.u, R.f, 540, 1680, 980, 40); s += frostMist(hp[0], hp[1] - 20, T) + iceCrystal(hp[0], hp[1] - 40, 46 * cl((up - 0.3) / 0.7), T); }
  s += nameBanner(T, A('Sub-Zero') - 0.1, 540, 200, 'SUB-ZERO', 640) + gameTitle2(T, A('Mortal') - 0.1, 540, 400, 'MORTAL', 'KOMBAT').replace(/#c81e1e/g, '#2a78d0').replace(/#f06050/g, '#a8e0ff');
  return push(s, t, 4.3);
});
// 2 · bebé en China; la cuna se mece; LO QUE TIENES se tacha
shot(S0('Serías'), S0('Tu nombre'), (T, t) => {
  let s = bgChinaRoom() + rotAt(540, 1500, Math.sin(T * 2.4) * 1.8, babyCradle(T).replace(/#(f2c29c|e2a77e|c48660)/gi, (m) => SBABY[m.toLowerCase()]).replace(/<path d="[^"]*" fill="#5a3420" *\/>/g, '').replace(/fill="#d4a24a"/g, 'fill="#3a8ad8"').replace(/fill="#3a2214"/g, 'fill="#16141a"') + ln('M 405 1180 L 432 1188 M 475 1188 L 502 1180', '#16141a', 6));
  s += chip2(T, A('Serías') + 0.3, 440, 1000, 'TÚ', 'a los 0 años', 220) + badge(T, A('China') - 0.2, 'CHINA');
  s += checklist(T, 300, 330, 'LO QUE TIENES', [{ t: 'MÁSCARA', at: A('máscara') - 0.5, strike: A('máscara') + 0.1 }, { t: 'HIELO', at: A('hielo') - 0.5, strike: A('hielo') + 0.1 }, { t: 'UN NOMBRE', at: A('nombre de guerra') - 0.3, strike: A('guerra') + 0.1 }]);
  return push(s, t, 5.2, 1100, 1.02, 1.06);
});
// 3 · Kuai Liang niño llega al templo del Lin Kuei; luego llega su hermano mayor Bi-Han
shot(S0('Tu nombre'), S0('Él es'), (T, t) => {
  const t0 = SHOTS[2].a, tb = A('junto') - 0.2;
  const kx = kf(T, [[t0, 1240], [t0 + 1.6, 720]]), wk = walk(T, T < t0 + 1.6, 12, 20);
  let s = bgLinKuei() + snow(T) + g(`translate(0 ${wk.bob.toFixed(1)})`, kidLK(kx, { legs: wk.legs }));
  if (T >= tb) { const bx = kf(T, [[tb, -160], [tb + 1.4, 330]]), wb = walk(T, T < tb + 1.4, 11, 18); s += g(`translate(0 ${wb.bob.toFixed(1)})`, g(`translate(${bx} 1640) scale(1.12) translate(${-bx} -1640)`, kidLK(bx, { legs: wb.legs }))); }
  s += chip2(T, A('Kuai') - 0.1, 720, 860, 'KUAI LIANG', 'tu nombre real', 320) + chip2(T, A('Lin') - 0.1, 540, 420, 'LIN KUEI', 'un clan de asesinos', 340);
  s += chip(T, A('Bi-Han'), 330, 840, 'BI-HAN', 'tu hermano mayor');
  return push(s, t, 7.7, 1150);
});
// 4 · carrera en la nieve: Bi-Han siempre adelante, tú detrás
shot(S0('Él es'), S0('Cuando te'), (T, t) => {
  let s = bgLinKuei();
  for (let i = 0; i < 9; i++) { const x = ((i * 160 - T * 520) % 1440 + 1440) % 1440 - 180; s += ell(x.toFixed(0), 1660 + (i % 3) * 70, 70, 10, '#c8dce8', 0, OUT, 'opacity=".9"'); }
  s += snow(T);
  const wb = walk(T, true, 15, 24), wk = walk(T + 0.11, true, 15, 24);
  s += g(`translate(0 ${wk.bob.toFixed(1)})`, kidLK(300, { legs: wk.legs }));
  s += g(`translate(0 ${wb.bob.toFixed(1)})`, g('translate(760 1640) scale(1.12) translate(-760 -1640)', kidLK(760, { legs: wb.legs })));
  s += popIn(T, A('fuerte') - 0.1, 760, 560, title(0, 0, 70, 'MÁS FUERTE', '#fbf0dc', 12)) + popIn(T, A('rápido') - 0.1, 760, 660, title(0, 0, 70, 'MÁS RÁPIDO', '#fbf0dc', 12)) + popIn(T, A('frío') - 0.1, 760, 760, title(0, 0, 70, 'MÁS FRÍO', '#8ad0ff', 12));
  s += chip(T, A('Tú siempre') - 0.1, 300, 900, 'TÚ', 'siempre detrás') + stamp(T, A('detrás'), 300, 380, 'DETRÁS', '#2a64a8', -6, 80);
  return push(s, t, 4.8, 1150);
});
// 5 · te caes; él no te da la mano: «Levántate»; te levantas solo
shot(S0('Cuando te'), S0('De niños'), (T, t) => {
  const tc = A('caes') - 0.2, tu = A('Recuérdalo') - 0.4;
  let s = bgLinKuei() + snow(T);
  const fall = eio(pr(T, tc, 0.35)) * (1 - eio(pr(T, tu, 0.7)));
  s += rotAt(110, 1650, 82 * fall, kidLK(110, { brow: 'sad', armL: { p: [[44, 1222], [20, 1300], [30 + 40 * fall, 1380 - 60 * fall]] } }));
  // Bi-Han: brazos cruzados, no le da la mano
  const bx = 930;
  s += g(`translate(${bx} 1640) scale(1.08) translate(${-bx} -1640)`, kidLK(bx, { armL: { p: [[bx - 66, 1222], [bx - 34, 1300], [bx + 40, 1272]] }, armR: { p: [[bx + 66, 1222], [bx + 30, 1310], [bx - 40, 1286]] } }));
  if (fall > 0.9) s += [...Array(6)].map((_, i) => circ((560 + i * 40 + Math.sin(i * 3) * 20).toFixed(0), (1640 - 30 * pr(T, tc + 0.35, 0.8)).toFixed(0), 14, '#f4faff', 0, OUT, `opacity="${(0.8 * (1 - pr(T, tc + 0.35, 0.8))).toFixed(2)}"`)).join('');
  s += bubble(T, A('Levántate') - 0.1, 720, 600, '¡LEVÁNTATE!', 140, 200, 70) + stamp(T, A('Recuérdalo'), 400, 380, 'RECUÉRDALO', '#d8312a', -7, 70);
  return push(s, t, 5.4, 1150);
});
// 6 · entrenan descalzos en la nieve; un día creas hielo con las manos
shot(S0('De niños'), S0('Tu hermano recibe'), (T, t) => {
  const td = A('descubres') - 0.2, ti = A('hielo', 2) - 0.3;
  let s = bgLinKuei() + snow(T);
  const pb = Math.max(0, Math.sin(T * 6)), pk = T < td ? Math.max(0, Math.sin(T * 6 + 1.6)) : 0;
  const bx = 330;
  s += g(`translate(${bx} 1640) scale(1.12) translate(${-bx} -1640)`, kidLK(bx, { bare: true, armL: { p: [[bx - 66, 1222], [bx - 100 - 60 * pb, 1280 - 20 * pb], [bx - 110 - 150 * pb, 1300 - 90 * pb]] } }));
  const kx = 720, join = eio(pr(T, td, 0.6));
  const armR = T < td ? { p: [[kx + 66, 1222], [kx + 100 + 60 * pk, 1280 - 20 * pk], [kx + 110 + 150 * pk, 1300 - 90 * pk]] } : { p: [[kx + 66, 1222], [kx + 80, 1290], [lerp(kx + 82, kx + 30, join), lerp(1398, 1250, join)]] };
  const armL = T < td ? undefined : { p: [[kx - 66, 1222], [kx - 80, 1290], [lerp(kx - 82, kx - 30, join), lerp(1398, 1250, join)]] };
  s += kidLK(kx, Object.assign({ bare: true, armR }, armL ? { armL } : {}));
  if (T >= ti) s += iceCrystal(kx, 1230, 34 * eio(pr(T, ti, 0.6)), T) + frostMist(kx, 1210, T, 0.7) + flash(T, ti, 0.3, '#e8f8ff');
  s += stamp(T, A('descalzos'), 540, 400, 'DESCALZOS', '#2a64a8', -6, 74) + popIn(T, ti + 0.2, 760, 840, title(0, 0, 110, '¡HIELO!', '#8ad0ff', 14));
  return push(s, t, 5.8, 1150);
});
// 7 · Bi-Han recibe el nombre Sub-Zero; a ti te llaman Tundra
shot(S0('Tu hermano recibe'), S0('Un día', 2), (T, t) => {
  const tz = A('Sub-Zero', 2), tt = A('A ti') - 0.4;
  let s = bgLinKuei() + snow(T) + ell(300, 1700, 150, 14, '#000', 0, OUT, 'opacity=".3"');
  const up = eio(pr(T, tz - 0.4, 0.5)), R = { u: lerp(-14, -100, up), f: lerp(-10, -165, up), hand: 'fist' };
  s += place(szBreath(biHan({ L: { u: 20, f: 30, hand: 'fist' }, R }), T), 300, 1700, 980);
  if (up > 0.5) { const hp = handPt(1, R.u, R.f, 300, 1700, 980, 40); s += frostMist(hp[0], hp[1] - 10, T) + iceCrystal(hp[0], hp[1] - 40, 40, T); }
  if (T >= tt) { const x = kf(T, [[tt, 1240], [tt + 1.2, 850]]), w = walk(T, T < tt + 1.2); s += ell(x, 1700, 120, 12, '#000', 0, OUT, 'opacity=".3"') + place(kuaiHuman({ legs: w.legs }), x, 1700 + w.bob, 900); }
  s += chip2(T, tz, 300, 560, 'SUB-ZERO', 'el nombre más temido', 340) + chip2(T, A('Tundra'), 850, 680, 'TUNDRA', 'así te llaman a ti', 300);
  return push(s, t, 5.8, 1100);
});
// 8 · Bi-Han se va al torneo en la isla… y no regresa
shot(S0('Un día', 2), S0('Scorpion'), (T, t) => {
  const t0 = SHOTS[7].a, tv = A('viaja') - 0.2;
  const x = kf(T, [[tv, 420], [A('regresa') - 0.3, 1260]]), w = walk(T, T > tv && T < A('regresa') - 0.3);
  let s = bgIsland() + ell(x, 1700, 130, 12, '#000', 0, OUT, 'opacity=".35"') + place(biHan({ legs: w.legs }), x, 1700 + w.bob, 900);
  s += badge(T, A('torneo') - 0.1, 'EL TORNEO') + chip2(T, A('Mortal', 2) - 0.1, 540, 420, 'MORTAL KOMBAT', 'un torneo en una isla', 380);
  s += stamp(T, A('regresa') - 0.1, 540, 1000, 'NO REGRESA', '#d8312a', -6, 90);
  return push(s, t, 5.4, 1100);
});
// 9 · Scorpion, un espectro de fuego, lo mató (sin violencia: la tarjeta de tu hermano se vuelve gris)
shot(S0('Scorpion'), S0('Tomas'), (T, t) => {
  let s = bgFireTemple() + rect(0, 0, 1080, 1920, '#000', 0, 0, 'opacity=".25"') + fireAnim(T, 1340, -20, 1120, 220, 4) + embersUp(T, 26, 1);
  const up = eio(pr(T, A('fuego') - 0.3, 0.4)), R = { u: lerp(-14, -150, up), f: lerp(-10, -170, up), hand: 'fist' };
  s += ell(330, 1700, 150, 14, '#000', 0, OUT, 'opacity=".4"') + place(breathe(scorpionFig({ R, mid: () => '' }), T), 330, 1700, 960);
  if (up > 0.5) { const hp = handPt(1, R.u, R.f, 330, 1700, 960, 40); s += g(`translate(0 ${hp[1] - 1720})`, fireAnim(T, 1720, hp[0] - 50, 100, 120, 5)); }
  const gray = pr(T, A('mató') - 0.1, 0.5);
  s += `<g style="filter:grayscale(${gray.toFixed(2)})">` + card(T, A('Scorpion') + 0.4, 800, 760, 5, g('translate(0 30) scale(1.5) translate(-640 -112)', subZeroHead({ scar: false })), 'BI-HAN', 'tu hermano', 320, 340) + '</g>';
  s += chip(T, A('espectro') - 0.1, 330, 560, 'SCORPION', 'un espectro de fuego');
  return push(s, t, 3.3, 1050);
});
// 10 · tomas su máscara y su nombre: ahora tú eres Sub-Zero
shot(S0('Tomas'), S0('Pero el'), (T, t) => {
  const tm = A('máscara', 2) - 0.3, tn = A('Ahora tú') - 0.2;
  let s = bgLinKuei() + snow(T);
  s += o('M 700 1700 L 860 1700 L 840 1330 L 720 1330 Z', '#6a6e76', 4) + o('M 690 1330 L 870 1330 L 870 1300 L 690 1300 Z', '#8a8e96', 4); // pedestal
  const grab = eio(pr(T, tm, 0.5)), lift = eio(pr(T, tm + 0.6, tn - tm - 0.7));
  const mx = lerp(780, 560, lift), my = lerp(1200, 1060, lift); // centro de la máscara en pantalla
  const R = grab > 0 && T < tn ? reach(1, [lerp(lerp(560, mx, grab), mx, lift), lerp(lerp(1380, my + 60, grab), my + 60, lift)], 400, 1700, 960, -1, 'open') : { u: -14, f: -10, hand: 'fist' };
  const fig = T < tn ? kuaiHuman({ R }) : subZero({ L: { u: 20, f: 30, hand: 'fist' }, R: { u: -30, f: -60, hand: 'fist' } });
  s += ell(400, 1700, 140, 13, '#000', 0, OUT, 'opacity=".3"') + place(szBreath(fig, T), 400, 1700, 960);
  if (T < tn) s += g(`translate(${mx.toFixed(0)} ${my.toFixed(0)}) scale(1.5) translate(-640 -112)`, maskItem());
  s += flash(T, tn, 0.45, '#e8f8ff') + popIn(T, tn + 0.1, 540, 380, title(0, 0, 80, 'AHORA ERES', '#fbf0dc', 12) + title(0, 140, 150, 'SUB-ZERO', '#5ab8f8', 16));
  return push(s, t, 3.7, 1050);
});
// 11 · el Gran Maestro quiere convertir a sus guerreros en máquinas
shot(S0('Pero el'), S0('Tú dices'), (T, t) => {
  const tg = A('Gran Maestro') - 0.2, tq = A('máquinas') - 0.6;
  let s = bgLinKuei() + rect(0, 0, 1080, 1920, '#3a0a0a', 0, 0, `opacity="${(0.45 * pr(T, SHOTS[10].a, 1.2)).toFixed(2)}"`);
  if (T >= tq) for (let i = 0; i < 3; i++) { const x = kf(T, [[tq + i * 0.25, -150], [tq + 1.6 + i * 0.25, 160 + i * 170]]), w = walk(T, T < tq + 1.6 + i * 0.25, 11, 12); s += place(cyberSubZero({ legs: w.legs, L: { u: 14, f: 10, hand: 'fist' }, R: { u: -14, f: -10, hand: 'fist' } }), x, 1560 + w.bob, 640); }
  const pt = eio(pr(T, tg + 0.6, 0.5)), R = { u: lerp(-14, -84, pt), f: lerp(-10, -90, pt), hand: 'open' };
  s += ell(830, 1720, 140, 13, '#000', 0, OUT, 'opacity=".3"') + place(breathe(grandMaster({ R: { u: 14, f: 10, hand: 'fist' }, L: { u: lerp(14, 84, pt), f: lerp(10, 90, pt), hand: 'open' } }), T), 830, 1720, 960);
  s += chip2(T, tg, 830, 640, 'EL GRAN MAESTRO', 'el jefe del Lin Kuei', 340) + stamp(T, A('máquinas'), 400, 420, 'MÁQUINAS', '#d8312a', -7, 90);
  s += chip2(T, A('cambia') - 0.1, 540, 260, 'EL LIN KUEI', 'cambia', 260);
  return push(s, t, 4.8, 1100);
});
// 12 · dices que no; te atrapan y te convierten en cyborg (el metal te cubre de arriba abajo)
shot(S0('Tú dices'), S0('Tu cuerpo'), (T, t) => {
  const tn = A('que no'), ta = A('atrapan') - 0.4, tc = A('convierten') - 0.1;
  let s = bgLab() + `<ellipse cx="540" cy="900" rx="420" ry="700" fill="#ff3030" opacity="${(0.12 * pr(T, ta, 0.5)).toFixed(2)}"/>`;
  // los cyborgs entran desde los lados y lo sujetan de los brazos
  const cxL = kf(T, [[ta, -200], [ta + 0.5, 150]]), cxR = kf(T, [[ta, 1280], [ta + 0.5, 930]]);
  const no = Math.sin(T * 14) * 4 * (T > tn - 0.1 && T < tn + 0.7 ? 1 : 0);
  const held = T >= ta + 0.5;
  const op = held ? { L: { u: 50, f: 60, hand: 'open' }, R: { u: -50, f: -60, hand: 'open' } } : { L: { u: 20, f: 30, hand: 'fist' }, R: { u: -30, f: -60, hand: 'fist' } };
  const wL = handPt(-1, 50, 60, 540, 1700, 980, 10), wR = handPt(1, -50, -60, 540, 1700, 980, 10);
  const human = subZero(op), cyber = cyberSubZero(op);
  const k = eio(pr(T, tc, 1.4)), y = 640 + 1100 * k; // la línea del escaneo baja por la figura (coordenadas de pantalla)
  if (T >= ta) { s += place(cyberSubZero({ L: { u: 14, f: 10, hand: 'fist' }, R: held ? reach(1, wL, cxL, 1700, 900, -1, 'fist') : { u: -14, f: -10, hand: 'fist' } }), cxL, 1700, 900); s += place(cyberSubZero({ R: { u: -14, f: -10, hand: 'fist' }, L: held ? reach(-1, wR, cxR, 1700, 900, 1, 'fist') : { u: 14, f: 10, hand: 'fist' } }), cxR, 1700, 900); }
  const P = (fg) => g(`translate(${no.toFixed(1)} 0)`, place(fg, 540, 1700, 980));
  s += ell(540, 1700, 150, 14, '#000', 0, OUT, 'opacity=".4"');
  s += k <= 0 ? P(human) : k >= 1 ? P(cyber) : `<clipPath id="cyT"><rect x="0" y="0" width="1080" height="${y.toFixed(0)}"/></clipPath><clipPath id="cyB"><rect x="0" y="${y.toFixed(0)}" width="1080" height="1920"/></clipPath><g clip-path="url(#cyB)">${P(human)}</g><g clip-path="url(#cyT)">${P(cyber)}</g>` + rect(240, (y - 4).toFixed(0), 600, 8, '#ff4040', 0, 0, 'opacity=".85"') + rect(240, (y - 24).toFixed(0), 600, 48, '#ff4040', 0, 0, 'opacity=".2"');
  if (T < ta + 0.3) s += bubble(T, tn - 0.05, 760, 560, '¡NO!', -140, 140, 90) + stamp(T, A('cyborg'), 540, 380, 'CYBORG', '#d8312a', -7, 100);
  const [dx, dy] = shake(T, ta + 0.5, 10);
  return cam(s, 1.0 + 0.05 * eio(cl(t / 4)), 540, 1050, dx, dy);
});
// 13 · cuerpo de metal: sin alma, sin recuerdos, solo órdenes (marcha como robot)
shot(S0('Tu cuerpo'), S0('Años'), (T, t) => {
  let s = bgLab() + `<ellipse cx="680" cy="900" rx="380" ry="700" fill="#ff3030" opacity=".1"/>`;
  const st = Math.round(T * 2) % 2, legs = st ? [8, -2] : [2, -8], arm = st ? 8 : -8;
  s += ell(760, 1700, 150, 14, '#000', 0, OUT, 'opacity=".4"') + place(cyberSubZero({ legs, L: { u: 14 + arm, f: 10 + arm, hand: 'fist' }, R: { u: -14 + arm, f: -10 + arm, hand: 'fist' } }), 760, 1700 - (st ? 6 : 0), 1000);
  const sy = 1700 - 1000 + ((T * 0.6) % 1) * 1000; s += rect(520, sy.toFixed(0), 480, 4, '#ff5050', 0, 0, 'opacity=".5"');
  s += chip2(T, A('metal') - 0.1, 760, 560, 'CYBER SUB-ZERO', 'cuerpo de metal', 320);
  s += checklist(T, 250, 1000, 'TE QUITARON', [{ t: 'EL ALMA', at: A('alma') - 0.4, strike: A('alma') + 0.1 }, { t: 'RECUERDOS', at: A('recuerdos') - 0.4, strike: A('recuerdos') + 0.1 }]);
  s += stamp(T, A('órdenes') - 0.1, 540, 380, 'SOLO ÓRDENES', '#d8312a', -6, 80);
  return push(s, t, 7.1, 1050);
});
// 14 · vuelves a ser humano; te vuelves el Gran Maestro y cambias el clan: ya no matan por dinero, protegen la Tierra
shot(S0('Años'), S0('Y haces'), (T, t) => {
  const th = A('humano') - 0.2, tg = A('Gran Maestro', 2) - 0.2, tc = A('Cambias') - 0.1;
  let s = bgLinKuei();
  if (T > tc) s = s.replace(/#c8302a/g, '#2a64c8');
  s += snow(T) + rect(0, 0, 1080, 1920, '#3a0a0a', 0, 0, `opacity="${(0.4 * (1 - pr(T, th, 1))).toFixed(2)}"`);
  const up = eio(pr(T, tg, 0.5)), R = { u: lerp(-30, -150, up), f: lerp(-60, -170, up), hand: 'fist' };
  const fig = T < th ? cyberSubZero() : subZero({ L: { u: 20, f: 30, hand: 'fist' }, R });
  s += ell(540, 1700, 150, 14, '#000', 0, OUT, 'opacity=".3"') + place(szBreath(fig, T), 540, 1700, 980) + flash(T, th, 0.5, '#e8f8ff');
  s += stamp(T, A('humano') + 0.2, 540, 360, 'HUMANO', '#2a8a4a', -6, 80);
  if (T >= tg) s += popIn(T, tg + 0.2, 540, 560, title(0, 0, 70, 'GRAN MAESTRO', '#5ab8f8', 12));
  s += card(T, A('dinero') - 0.3, 250, 1260, -5, g('translate(0 0) scale(1.3)', moneyBag()), 'DINERO', 'ya no', 260, 280) + bigX(T, A('dinero') + 0.2, 250, 1220, 90);
  s += card(T, A('Tierra') - 0.3, 830, 1260, 5, g('rotate(' + (T * 20 % 360).toFixed(0) + ') scale(1.3)', earth()), 'LA TIERRA', 'ahora la protegen', 260, 280);
  return push(s, t, 11.6, 1100);
});
// 15 · haces las paces con Scorpion: se dan la mano; el verdadero culpable fue un hechicero
shot(S0('Y haces'), S0('Entonces'), (T, t) => {
  const t0 = SHOTS[14].a, tl = A('las paces') - 0.4, tj = A('Juntos') - 0.2;
  const hx = kf(T, [[t0, 80], [tl, 300]]), zx = kf(T, [[t0, 1000], [tl, 780]]), wk = walk(T, T < tl);
  const sh = pr(T, tl, 0.5), bob = Math.sin(T * 10) * 6 * (T > tl + 0.5 && T < tl + 1.6 ? 1 : 0), meet = [540, 1290 + bob];
  const RH = sh > 0 ? reach(1, [lerp(hx + 70, meet[0] - 8, sh), lerp(1380, meet[1], sh)], hx, 1700, 940, -1, 'fist') : { u: -14, f: -10, hand: 'fist' };
  const LZ = sh > 0 ? reach(-1, [lerp(zx - 70, meet[0] + 8, sh), lerp(1380, meet[1], sh)], zx, 1700, 940, 1, 'fist') : { u: 20, f: 30, hand: 'fist' };
  let s = bgLinKuei() + snow(T) + ell(540, 1700, 330, 18, '#000', 0, OUT, 'opacity=".25"');
  s += place(subZero({ L: LZ, R: { u: -30, f: -60, hand: 'fist' }, legs: wk.legs }), zx, 1700 + wk.bob, 940) + place(scorpionFig({ R: RH, legs: wk.legs, mid: () => '' }), hx, 1700 + wk.bob, 940);
  if (T < tj) s += chip(T, A('Scorpion', 2), 300, 620, 'SCORPION', 'mató a tu hermano') + stamp(T, A('las paces'), 540, 380, 'LAS PACES', '#2a8a4a', -6, 80);
  s += card(T, tj, 540, 440, -3, g('translate(0 30) scale(1.4) translate(-640 -112)', quanHead()), 'QUAN CHI', 'el hechicero', 300, 320) + stamp(T, A('culpable') - 0.1, 540, 660, 'EL CULPABLE', '#d8312a', -7, 64);
  return push(s, t, 9.4, 1100);
});
// 16 · una sombra aparece: Noob Saibot… es tu hermano, revivido como demonio
shot(S0('Entonces'), S0('Pelean'), (T, t) => {
  const t0 = SHOTS[15].a, rise = eio(pr(T, t0 + 0.2, 1.6)), td = A('demonio') - 0.2, tb = A('borrarte') - 0.6;
  let s = bgDark() + shadowAura(880, 1180, T, 0.8 + 0.5 * pr(T, td, 0.8));
  const up = eio(pr(T, tb, 0.5)), NR = { u: lerp(-14, -100, up), f: lerp(-10, -165, up), hand: 'open' };
  s += `<g opacity="${(0.2 + 0.8 * rise).toFixed(2)}">${ell(880, 1700, 130, 12, '#000', 0, OUT, 'opacity=".5"') + place(noob({ L: { u: 30, f: 60, hand: 'fist' }, R: NR }), 880, 1700 + (1 - rise) * 120, 920)}</g>`;
  if (up > 0.4) { const hp = handPt(1, NR.u, NR.f, 880, 1700, 920, 40); s += shadowBall(hp[0], hp[1] - 40, 46 * up, T); }
  const look = eio(pr(T, A('reconoces') - 0.2, 0.5));
  s += ell(200, 1700, 130, 12, '#000', 0, OUT, 'opacity=".4"') + place(subZero({ L: { u: 20, f: 30, hand: 'fist' }, R: { u: lerp(-30, -45, look), f: lerp(-60, -120, look), hand: 'open' } }), 200, 1700, 920);
  s += chip(T, A('Noob') - 0.1, 880, 600, 'NOOB SAIBOT', 'una sombra') + stamp(T, A('Es tu') - 0.1, 540, 380, 'ES TU HERMANO', '#d8312a', -6, 76);
  s += chip2(T, A('Bi-Han', 3) - 0.1, 820, 470, 'BI-HAN', 'revivido como demonio', 340);
  return push(s, t, 13, 1100);
});
// 17 · pelean: hielo contra sombra; ganas tú y lo congelas
shot(S0('Pelean'), S0('Hasta'), (T, t) => {
  const t0 = SHOTS[16].a, tc = A('Hielo contra') - 0.3, tw = A('ganas') - 0.3;
  let s = bgDark() + shadowAura(900, 1180, T, 1);
  const back = eio(pr(T, tw + 0.05, 0.3)), L = { u: 20, f: 30, hand: 'fist' }, R = { u: -62, f: -78, hand: 'open' }, NL = { u: lerp(62, 20, back), f: lerp(78, 30, back), hand: back > 0.5 ? 'fist' : 'open' };
  // al principio se lanzan una bola cada uno; luego chocan en medio y empujan
  const hz = handPt(1, R.u, R.f, 150, 1700, 900, 40), hn = handPt(-1, 62, 78, 900, 1700, 900, 40);
  const push1 = T < tw ? Math.sin(T * 3) * 30 : lerp(0, 200, eio(pr(T, tw, 0.4)));
  const mid = (hz[0] + hn[0]) / 2 + push1, go = eio(pr(T, t0 + 0.2, 0.6));
  const frz = eio(pr(T, tw + 0.35, 0.5));
  s += ell(900, 1700, 130, 12, '#000', 0, OUT, 'opacity=".5"') + rotAt(900, 1700, 8 * frz, place(noob({ L: NL, R: { u: -30, f: -60, hand: 'fist' } }), 900, 1700, 900) + (frz > 0 ? iceBlock(900, 1700, 900, frz) : ''));
  s += ell(150, 1700, 130, 12, '#000', 0, OUT, 'opacity=".4"') + place(subZero({ L, R }), 150, 1700, 900);
  if (T < tw + 0.4) {
    s += ln(`M ${hz[0].toFixed(0)} ${hz[1].toFixed(0)} L ${lerp(hz[0], mid, go).toFixed(0)} ${hz[1].toFixed(0)}`, '#bce8ff', 22, 'opacity=".7"') + ln(`M ${hn[0].toFixed(0)} ${hn[1].toFixed(0)} L ${lerp(hn[0], mid, go).toFixed(0)} ${hn[1].toFixed(0)}`, '#3a1a4a', 22, 'opacity=".8"');
    s += iceBall(lerp(hz[0], mid - 36, go), hz[1], 36) + shadowBall(lerp(hn[0], mid + 36, go), hn[1], 36, T);
  }
  s += popIn(T, tc + 0.3, 540, 400, title(0, 0, 76, 'HIELO', '#8ad0ff', 12) + title(0, 80, 50, 'CONTRA', '#fbf0dc', 10) + title(0, 160, 76, 'SOMBRA', '#b88ae8', 12));
  s += stamp(T, A('Hermano contra') - 0.1, 540, 700, 'HERMANO VS HERMANO', '#7a3ab8', 5, 54);
  s += flash(T, tw + 0.35, 0.35, '#e8f8ff') + stamp(T, tw + 0.5, 540, 1820, 'GANAS TÚ', '#2a64a8', -5, 80);
  const [dx, dy] = shake(T, tw + 0.35, 14, 0.5);
  return cam(s, 1.0 + 0.05 * eio(cl(t / 4)), 540, 1050, dx, dy);
});
// 18 · Frost, tu alumna, te traiciona; también la vences
shot(S0('Hasta'), S0('Nada'), (T, t) => {
  const t0 = SHOTS[17].a, tt = A('traiciona') - 0.3, tv = A('vences') - 0.5;
  let s = bgLinKuei() + snow(T);
  const fx2 = kf(T, [[t0, 1250], [t0 + 1.4, 900]]), w = walk(T, T < t0 + 1.4);
  const frz0 = eio(pr(T, tv - 0.2, 0.4)), atk = eio(pr(T, tt, 0.4)) * (1 - frz0), FL = { u: lerp(14, 82, atk), f: lerp(10, 88, atk), hand: atk > 0.5 ? 'open' : 'fist' };
  const frz = eio(pr(T, tv + 0.3, 0.5));
  s += ell(fx2, 1700, 120, 12, '#000', 0, OUT, 'opacity=".3"') + rotAt(fx2, 1700, 6 * frz, place(frost({ legs: w.legs, L: FL }), fx2, 1700 + w.bob, 880) + (frz > 0 ? iceBlock(fx2, 1700, 880, frz) : ''));
  const blk = eio(pr(T, tt + 0.4, 0.3)), shoot = eio(pr(T, tv, 0.4));
  const R = shoot > 0 ? { u: -62, f: -78, hand: 'open' } : { u: lerp(-30, -110, blk), f: lerp(-60, -150, blk), hand: 'open' };
  s += ell(160, 1700, 130, 12, '#000', 0, OUT, 'opacity=".3"') + place(subZero({ L: { u: 20, f: 30, hand: 'fist' }, R }), 160, 1700, 940);
  // Frost dispara; su hielo choca contra un muro de hielo que levantas
  if (atk > 0.5 && T < tv - 0.2) { const hp = handPt(-1, FL.u, FL.f, fx2, 1700, 880, 40), k = eio(pr(T, tt + 0.3, 0.4)); s += iceBall(lerp(hp[0], 600, k), hp[1], 34); }
  if (blk > 0 && T < tv + 0.2) s += o('M 490 1700 L 470 1160 L 520 1100 L 590 1180 L 600 1700 Z', '#c8ecff', 5, '#6aa8d0', `opacity="${(0.7 * blk).toFixed(2)}"`);
  if (shoot > 0 && frz < 1) { const hp = handPt(1, -62, -78, 160, 1700, 940, 40); s += iceBall(lerp(hp[0], fx2 - 60, shoot), hp[1], 38); }
  s += chip2(T, A('Frost') - 0.1, 900, 600, 'FROST', 'tu alumna', 240) + stamp(T, A('traiciona'), 540, 380, 'TRAICIÓN', '#d8312a', -7, 90);
  s += flash(T, tv + 0.3, 0.3, '#e8f8ff') + stamp(T, A('vences') + 0.1, 540, 1820, 'LA VENCES', '#2a64a8', -5, 70);
  const [dx, dy] = shake(T, tv + 0.3, 12, 0.4);
  return cam(s, 1.0 + 0.04 * eio(cl(t / 6)), 540, 1050, dx, dy);
});
// 19 · cierre: nada mal para un bebé sin nombre de guerra
shot(S0('Nada'), DUR, (T, t) => {
  let s = bgLinKuei().replace(/#c8302a/g, '#2a64c8') + rect(0, 0, 1080, 1920, '#000', 0, 0, 'opacity=".25"') + snow(T) + ell(540, 1760, 150, 14, '#000', 0, OUT, 'opacity=".35"');
  const R = { u: -100, f: -165, hand: 'open' };
  s += place(szBreath(subZero({ L: { u: 20, f: 30, hand: 'fist' }, R }), T), 540, 1760, 860);
  const hp = handPt(1, R.u, R.f, 540, 1760, 860, 40); s += frostMist(hp[0], hp[1] - 20, T) + iceCrystal(hp[0], hp[1] - 40, 40, T);
  s += popIn(T, A('Nada') + 0.1, 540, 300, title(0, 0, 76, 'NADA MAL PARA', '#fbf0dc', 12) + title(0, 90, 76, 'UN BEBÉ SIN NOMBRE', '#5ab8f8', 12));
  s += checkOK(T, 540, 560, '', [{ t: 'PERDISTE A TU HERMANO 2 VECES', at: A('Perdiste') }, { t: 'TE VOLVIERON MÁQUINA', at: A('volvieron') }, { t: 'CAMBIASTE A TU CLAN', at: A('cambiaste') }], 900);
  s += blackOut(T, DUR - 0.8, 0.6);
  return push(s, t, 8.6, 1100);
});
