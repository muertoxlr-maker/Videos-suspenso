// Pruebas de presentación del personaje (toma 1). Se elige con ?v=A..E (sin v = listón rojo actual).
// Todas aparecen cuando la voz dice «Leon» (2.12 s) y «de Resident Evil» (2.62–4.46 s).
const leonFace = (x, y, k) => g(`translate(${x} ${y}) scale(${k}) translate(-640 -112)`, leonHead({ brow: 'det' }));
const grad = (stops, x2 = 0, y2 = 1) => { const id = uid('gr'); return [id, `<defs><linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${stops.map(([o2, c]) => `<stop offset="${o2}" stop-color="${c}"/>`).join('')}</linearGradient></defs>`]; };
const glowF = (r) => { const id = uid('gw'); return [id, `<defs><filter id="${id}" x="-30%" y="-60%" width="160%" height="220%"><feGaussianBlur stdDeviation="${r}"/></filter></defs>`]; };
const bigTxt = (x, y, size, txt, fill, sw = 16, stroke = '#120b08', extra = '') => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Lilita,sans-serif" font-size="${size}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round" paint-order="stroke" ${extra}>${txt}</text>`;
const slam = (T, at, inner, x, y) => { const k = pr(T, at, 0.22); if (k <= 0) return ''; const sc = lerp(2.2, 1, eo(k)); return `<g transform="translate(${x} ${y}) scale(${sc.toFixed(3)})" opacity="${cl(k * 2).toFixed(2)}">${inner}</g>`; };

// A · de película: letras metálicas enormes, rayos de luz y destello
function introA(T) {
  let s = '';
  const r = pr(T, 1.9, 0.6);
  if (r > 0) { let rays = ''; for (let i = 0; i < 18; i++) { const a = i * 20 + T * 6; rays += g(`rotate(${a})`, f('M 0 0 L 60 -900 L -60 -900 Z', '#fff4c0', `opacity="${(0.10 * r).toFixed(3)}"`)); } s += g('translate(540 360)', rays) + `<circle cx="540" cy="360" r="${(260 * r).toFixed(0)}" fill="#fff0b0" opacity="${(0.18 * r).toFixed(2)}"/>`; }
  const [gm, gdef] = grad([[0, '#ffffff'], [0.45, '#c8d2de'], [0.5, '#7a8aa0'], [1, '#e8eef4']]);
  s += gdef + slam(T, 2.0, bigTxt(0, 0, 250, 'LEON', `url(#${gm})`, 22, '#0e0a10', 'letter-spacing="10"') + bigTxt(0, 0, 250, 'LEON', 'none', 3, '#ffffff', 'letter-spacing="10" opacity=".7"'), 540, 480);
  const sp = pr(T, 2.25, 0.5); if (sp > 0 && sp < 1) s += g(`translate(790 300) scale(${(Math.sin(sp * Math.PI) * 1.4).toFixed(2)}) rotate(${(sp * 90).toFixed(0)})`, f('M 0 -60 L 10 -10 L 60 0 L 10 10 L 0 60 L -10 10 L -60 0 L -10 -10 Z', '#ffffff'));
  s += gameTitle(T, 2.9, 540, 200).replace('translate(540 200) scale(', 'translate(540 200) scale(0.62,0.62) scale(');
  return s;
}
// B · expediente secreto con foto, datos y sello CLASIFICADO
function introB(T) {
  const k = pr(T, 1.9, 0.4); if (k <= 0) return '';
  const y = lerp(-500, 380, eback(k));
  let d = o('M -400 -230 L -150 -230 L -120 -260 L 60 -260 L 90 -230 L 400 -230 L 400 240 L -400 240 Z', '#d8b878', 6) + o('M -380 -200 L 380 -200 L 380 220 L -380 220 Z', '#fbf6ea', 4);
  for (let i = 0; i < 6; i++) d += ln(`M -60 ${-120 + i * 52} L 350 ${-120 + i * 52}`, '#c8c0b0', 2);
  d += g('rotate(-6)', o('M -360 -170 L -90 -170 L -90 160 L -360 160 Z', '#ffffff', 5) + rect(-345, -155, 240, 240, '#6a6070') + clip(uid('ph'), 'M -345 -155 L -105 -155 L -105 85 L -345 85 Z', leonFace(-225, -10, 1.45)) + o('M -250 -200 L -224 -200 L -224 -120 L -250 -120 Z', 'none', 5, '#8a8a90'));
  d += `<text x="-60" y="-130" font-family="Lilita,sans-serif" font-size="30" fill="#5a4a3a">NOMBRE:</text><text x="-64" y="-46" font-family="Lilita,sans-serif" font-size="100" fill="#1c1816">LEON</text>`;
  d += `<text x="-60" y="20" font-family="Lilita,sans-serif" font-size="30" fill="#5a4a3a">EDAD: 21 · POLICÍA NOVATO</text>`;
  d += `<text x="-60" y="72" font-family="Lilita,sans-serif" font-size="30" fill="#5a4a3a">CASO: <tspan fill="#c81e1e">RESIDENT EVIL</tspan></text>`;
  let s = g(`translate(540 ${y.toFixed(1)}) rotate(-3) scale(0.85)`, d);
  s += stamp(T, 3.0, 790, 520, 'CLASIFICADO', '#d8312a', -12, 58);
  return s;
}
// C · credencial de la policía de Raccoon City con foto y placa
function introC(T) {
  const k = popS(T, 1.95, 0.35); if (k <= 0.001) return '';
  const [gb, gdef] = grad([[0, '#2e4c8a'], [1, '#1a2e5a']]);
  let c = gdef + rect(-372, -222, 760, 460, '#000', 0, 30, 'opacity=".35"') + rect(-380, -230, 760, 460, '#f6f4ee', 6, 30);
  c += `<path d="M -380 -200 C -380 -216 -366 -230 -350 -230 L 350 -230 C 366 -230 380 -216 380 -200 L 380 -130 L -380 -130 Z" fill="url(#${gb})" stroke="${OUT}" stroke-width="6"/>`;
  c += `<text x="0" y="-168" text-anchor="middle" font-family="Lilita,sans-serif" font-size="40" fill="#f6f4ee" letter-spacing="3">RACCOON POLICE</text><text x="0" y="-140" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="20" fill="#d8b84a" letter-spacing="6">DEPARTAMENTO · R.P.D.</text>`;
  c += o('M -350 -100 L -130 -100 L -130 190 L -350 190 Z', '#8a96aa', 4) + clip(uid('cp'), 'M -350 -100 L -130 -100 L -130 190 L -350 190 Z', leonFace(-240, 40, 1.35));
  c += bigTxt(90, -20, 110, 'LEON', '#1a2e5a', 10, '#f6f4ee') + `<text x="90" y="30" text-anchor="middle" font-family="Lilita,sans-serif" font-size="34" fill="#3a3a44">S. KENNEDY</text><text x="90" y="80" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="26" fill="#c81e1e">OFICIAL NOVATO</text>`;
  for (let i = 0; i < 26; i++) c += rect(-60 + i * 11, 120, i % 3 ? 5 : 8, 60, '#1c1c20');
  let star = ''; for (let i = 0; i < 10; i++) { const r = i % 2 ? 34 : 80, a = i * Math.PI / 5 - Math.PI / 2; star += (i ? 'L' : 'M') + (Math.cos(a) * r).toFixed(1) + ' ' + (Math.sin(a) * r).toFixed(1) + ' '; }
  c += g('translate(300 120) rotate(12)', o(star + 'Z', '#e0b840', 5) + circ(0, 0, 30, '#c8962a', 4));
  let s = `<g transform="translate(540 380) rotate(-4) scale(${(k * 0.8).toFixed(3)})">${c}</g>`;
  s += gameTitle(T, 2.9, 540, 150).replace('translate(540 150) scale(', 'translate(540 150) scale(0.45,0.45) scale(');
  return s;
}
// D · letrero de neón (enciende con dos chispazos y se queda prendido)
function introD(T) {
  if (T < 1.95) return '';
  const on = T > 2.35 || (T > 2.0 && T < 2.08) || (T > 2.2 && T < 2.26);
  let s = rect(40, 120, 1000, 480, '#0a0a14', 5, 30, 'opacity=".75"') + [0, 1, 2, 3].map(i => circ(90 + i * 300, 150, 7, '#5a5a66')).join('');
  const [gw, fdef] = glowF(14);
  const neon = (txt, y, size, col) => (on ? `<text x="540" y="${y}" text-anchor="middle" font-family="Lilita,sans-serif" font-size="${size}" fill="none" stroke="${col}" stroke-width="18" filter="url(#${gw})" opacity=".9">${txt}</text>` : '') +
    `<text x="540" y="${y}" text-anchor="middle" font-family="Lilita,sans-serif" font-size="${size}" fill="none" stroke="${on ? '#ffffff' : '#3a3a48'}" stroke-width="6">${txt}</text>` + `<text x="540" y="${y}" text-anchor="middle" font-family="Lilita,sans-serif" font-size="${size}" fill="none" stroke="${on ? col : '#2a2a34'}" stroke-width="3" opacity=".9">${txt}</text>`;
  s += fdef + neon('LEON', 400, 240, '#40d0ff');
  if (T > 2.9) s += neon('RESIDENT EVIL', 540, 86, '#ff3040');
  return s;
}
// E · mira de pistola sobre Leon; el nombre cae de golpe y cuartea la pantalla
function introE(T) {
  let s = '';
  const m = pr(T, 0.2, 1.7);
  if (T < 2.3) { const r = lerp(520, 150, eo(m)); s += g(`translate(540 ${lerp(900, 700, eo(m)).toFixed(0)})`, circ(0, 0, r, 'none', 6, '#ff3a30') + circ(0, 0, r * 0.55, 'none', 3, '#ff3a30', 'opacity=".7"') + ln(`M ${-r - 40} 0 L ${-r * 0.3} 0 M ${r * 0.3} 0 L ${r + 40} 0 M 0 ${-r - 40} L 0 ${-r * 0.3} M 0 ${r * 0.3} L 0 ${r + 40}`, '#ff3a30', 5) + circ(0, 0, 8, '#ff3a30')); }
  const c = pr(T, 2.12, 0.15);
  if (c > 0) { let cr = ''; for (let i = 0; i < 9; i++) { const a = i * 40 + 10; let x = 540, y = 400, p = `M ${x} ${y}`; for (let j = 1; j <= 4; j++) { x += Math.cos((a + j * 13) * Math.PI / 180) * 70 * c; y += Math.sin((a + j * 13) * Math.PI / 180) * 70 * c; p += ` L ${x.toFixed(0)} ${y.toFixed(0)}`; } cr += ln(p, '#ffffff', 4, 'opacity=".85"') + ln(p, '#120b08', 1.5); } s += cr; }
  s += slam(T, 2.12, bigTxt(0, 0, 260, 'LEON', '#fbf6ec', 24) + bigTxt(0, 0, 260, 'LEON', 'none', 4, '#c81e1e', 'opacity=".9"'), 540, 420);
  s += flash(T, 2.12, 0.25);
  s += gameTitle(T, 2.9, 540, 540).replace('translate(540 540) scale(', 'translate(540 540) scale(0.5,0.5) scale(');
  return s;
}
const INTRO_V = (typeof location !== 'undefined' && (new URLSearchParams(location.search)).get('v')) || '';
const INTROS = { A: introA, B: introB, C: introC, D: introD, E: introE };
