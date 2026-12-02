// Prueba IA · toma 1 (gancho): fondo y Scorpion de Flow. Movimiento: la cámara se acerca, el cuerpo respira,
// la cabeza se mece y levanta la mirada al decir su nombre, los ojos brillan, el fuego late y suben chispas.
cargarPalabras('/scorpion/audio/words_final.json');
const $ = (id) => document.getElementById(id);
const K = 1.02, FEET = 1730, PX = 540 - 485 * K / 2, PY = FEET - 1114 * K;
function setTime(T) {
  _uid = 0;
  const z = 1.0 + 0.07 * eio(cl(T / 4.4));
  $('camara').setAttribute('transform', `translate(540 1000) scale(${z.toFixed(4)}) translate(-540 -1000)`);
  $('fondo').setAttribute('transform', `translate(${(-8 * T).toFixed(1)} 0) scale(1.01)`); // el fondo se corre poquito: profundidad
  $('brillo').setAttribute('opacity', (0.75 + 0.25 * Math.sin(T * 7) * Math.sin(T * 3.1)).toFixed(2));
  const br = Math.sin(T * 2.2), up = eio(pr(T, A('Scorpion') - 0.2, 0.6));
  $('pj').setAttribute('transform', `translate(${PX.toFixed(1)} ${PY.toFixed(1)}) scale(${K})`);
  $('cuerpo').setAttribute('transform', `translate(0 1114) scale(${(1 - 0.004 * br).toFixed(4)} ${(1 + 0.007 * br).toFixed(4)}) translate(0 -1114)`);
  const tilt = 1.6 * Math.sin(T * 0.9) - 3 * up, dy = -1114 * 0.007 * br * 0.8;
  $('cabeza').setAttribute('transform', `translate(0 ${dy.toFixed(2)}) rotate(${tilt.toFixed(2)} 200 215)`);
  const gl = (0.55 + 0.35 * Math.sin(T * 5)) * (0.7 + 0.3 * up);
  $('ojo1').setAttribute('opacity', gl.toFixed(2)); $('ojo2').setAttribute('opacity', gl.toFixed(2));
  $('efectos').innerHTML = embersUp(T, 34, 2);
  $('textos').innerHTML = nameBanner(T, A('Scorpion') - 0.1, 540, 200, 'SCORPION', 660) + gameTitle2(T, A('Mortal') - 0.1, 540, 400, 'MORTAL', 'KOMBAT');
}
