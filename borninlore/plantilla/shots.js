// «¿Y si nacieras como __NOMBRE__?» — tomas. Los tiempos salen de la voz con A('frase', n) (ver ../../comun/comun.js).
// Cada toma: shot(S0('frase con que empieza'), S0('frase de la siguiente'), (T, t) => svg). El MOVIMIENTO va en motion.js.
const DUR = 0.0; // ← voz apretada + 0.8 s (lo imprime herramientas/voz_borninlore.py)
cargarPalabras('/__SLUG__/audio/words_final.json');

// 1 · gancho: el adulto como en el juego; listón rojo con su nombre y título propio del juego (sin logo oficial)
shot(0, S0('Serías'), (T, t) => {
  let s = bgHook() + ell(540, 1660, 160, 16, '#000', 0, OUT, 'opacity=".35"') + place(breathe(heroFig(), T), 540, 1660, 980);
  s += nameBanner(T, A('__NOMBRE_VOZ__') - 0.1, 540, 200, '__NOMBRE_MAY__', 620) + gameTitle2(T, A('de') + 0.2, 540, 400, 'PALABRA1', 'PALABRA2');
  return push(s, t, 4.3);
});
// 2 · bebé con la lista LO QUE TIENES … (sigue el orden del guion)
