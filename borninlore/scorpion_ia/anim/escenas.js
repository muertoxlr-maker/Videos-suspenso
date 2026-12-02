// Prueba IA · toma 1 (gancho): Scorpion de Flow cortado en piezas de títere (cabeza, brazos, cuerpo) + cuerda dibujada
// con código y el kunai como pieza. Respira y columpia el kunai; al decir «Scorpion» levanta la mirada y el puño;
// al decir «Mortal Kombat» hace girar el kunai con la cuerda. Fuego que late, chispas, cámara que se acerca.
cargarPalabras('/scorpion/audio/words_final.json');
const $ = (id) => document.getElementById(id);
const K = 1.05, FEET = 1740, PX = 540 - 485 * K / 2, PY = FEET - 1114 * K;
const P_HL = [62, 262], P_HR = [392, 262], P_MANO = [362, 692];
const rot = (p, c, deg) => { const r = deg * Math.PI / 180, dx = p[0] - c[0], dy = p[1] - c[1]; return [c[0] + dx * Math.cos(r) - dy * Math.sin(r), c[1] + dx * Math.sin(r) + dy * Math.cos(r)]; };
function setTime(T) {
  _uid = 0;
  const z = 1.0 + 0.07 * eio(cl(T / 4.4));
  $('camara').setAttribute('transform', `translate(540 1000) scale(${z.toFixed(4)}) translate(-540 -1000)`);
  $('fondo').setAttribute('transform', `translate(${(-6 * T).toFixed(1)} 0) scale(1.02)`);
  $('brillo').setAttribute('opacity', (0.75 + 0.25 * Math.sin(T * 7) * Math.sin(T * 3.1)).toFixed(2));
  const tS = A('Scorpion') - 0.25, tM = A('Mortal') - 0.2;
  const br = Math.sin(T * 2.2), up = eio(pr(T, tS, 0.45)), spin = pr(T, tM, 0.3);
  // todo el cuerpo: respira y se balancea apenas sobre los pies
  $('pj').setAttribute('transform', `translate(${PX.toFixed(1)} ${PY.toFixed(1)}) scale(${K})`);
  $('todo').setAttribute('transform', `rotate(${(0.6 * Math.sin(T * 1.1)).toFixed(2)} 242 1110) translate(0 1114) scale(${(1 - 0.004 * br).toFixed(4)} ${(1 + 0.007 * br).toFixed(4)}) translate(0 -1114)`);
  // cabeza: se mece y levanta la mirada al oír su nombre
  $('cabeza').setAttribute('transform', `rotate(${(1.5 * Math.sin(T * 0.9) - 4 * up).toFixed(2)} 200 215)`);
  const gl = (0.5 + 0.35 * Math.sin(T * 5)) * (0.6 + 0.4 * up);
  $('ojo1').setAttribute('opacity', gl.toFixed(2)); $('ojo2').setAttribute('opacity', gl.toFixed(2));
  // brazo izquierdo de la pantalla: cuelga y se mece; con su nombre levanta el puño de lado
  const aL = 3 * Math.sin(T * 1.3) + 58 * up;
  $('brazoI').setAttribute('transform', `rotate(${aL.toFixed(2)} ${P_HL[0]} ${P_HL[1]})`);
  // brazo derecho de la pantalla: sostiene la cuerda; con «Mortal Kombat» se abre y hace girar el kunai
  const aR = -3 * Math.sin(T * 1.2 + 1) - 22 * spin;
  $('brazoD').setAttribute('transform', `rotate(${aR.toFixed(2)} ${P_HR[0]} ${P_HR[1]})`);
  const hand = rot(P_MANO, P_HR, aR);
  const L = 200, swing = spin > 0 ? -(T - tM) * 560 * spin - 10 : 14 * Math.sin(T * 2.4); // en grados: péndulo y luego vueltas
  const a = swing * Math.PI / 180, kx = hand[0] + Math.sin(a) * L, ky = hand[1] + Math.cos(a) * L;
  const mid = [(hand[0] + kx) / 2 + 12 * Math.cos(a), (hand[1] + ky) / 2 + 8];
  const rope = `M ${hand[0].toFixed(1)} ${hand[1].toFixed(1)} Q ${mid[0].toFixed(1)} ${mid[1].toFixed(1)} ${kx.toFixed(1)} ${ky.toFixed(1)}`;
  const tail = spin > 0 ? '' : `M ${kx.toFixed(1)} ${(ky + 120).toFixed(1)} C ${(kx + 30).toFixed(1)} ${(ky + 220).toFixed(1)} ${(kx + 60).toFixed(1)} 1060 470 1100`;
  $('cuerda').innerHTML = `<path d="${rope}" fill="none" stroke="#1a120c" stroke-width="9" stroke-linecap="round"/><path d="${rope}" fill="none" stroke="#a88a60" stroke-width="5" stroke-linecap="round"/><path d="${rope}" fill="none" stroke="#6a5030" stroke-width="5" stroke-dasharray="4 7"/>` +
    (tail ? `<path d="${tail}" fill="none" stroke="#1a120c" stroke-width="9" stroke-linecap="round"/><path d="${tail}" fill="none" stroke="#a88a60" stroke-width="5" stroke-linecap="round"/><path d="${tail}" fill="none" stroke="#6a5030" stroke-width="5" stroke-dasharray="4 7"/>` : '');
  $('kunai').setAttribute('transform', `translate(${kx.toFixed(1)} ${ky.toFixed(1)}) rotate(${(-swing).toFixed(1)})`);
  $('efectos').innerHTML = embersUp(T, 34, 2);
  $('textos').innerHTML = nameBanner(T, A('Scorpion') - 0.1, 540, 200, 'SCORPION', 660) + gameTitle2(T, A('Mortal') - 0.1, 540, 400, 'MORTAL', 'KOMBAT');
}
