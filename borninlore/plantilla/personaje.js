// ===== __NOMBRE__ (__JUEGO__) · dibujo con el sistema de la skill (figura 1280x720: cx 640, coronilla 48, pies 708) =====
// Carga después de: rig.js (cuerpo humano con pies reales; cambia SKN/PANT/LBOOT arriba de ese archivo), cj.js, leon.js y comun.js.
// Copia y adapta de ../leon/src/leon.js y ../scorpion/src/scorpion.js: cabeza propia (cara, pelo, ojos, boca), torso con su ropa,
// brazos (linkArm con manga/guante), piernas. Cada personaje con SU complexión y SU cara (nunca recolorear al anterior).

function heroHead(op = {}) {
  let s = '';
  s += o(FACE_LE, SKN, SW) + clip(uid('hf'), FACE_LE, f('M 650 56 C 688 72 690 126 668 182 L 720 182 L 720 56 Z', SKNS, 'opacity=".4"'));
  // TODO: ojos, cejas, nariz, boca, pelo y detalles reconocibles del personaje
  return s;
}
function heroTorso() {
  const T = 'M 604 204 C 622 200 658 200 676 204 C 696 210 714 218 724 230 C 734 246 726 266 713 282 C 706 304 702 326 700 344 L 580 344 C 578 326 574 304 567 282 C 554 266 546 246 556 230 C 566 218 584 210 604 204 Z';
  let s = o(T, '#444', SW);
  // TODO: ropa del personaje; la cadera del pantalón tapa el inicio de las piernas
  const P = 'M 576 344 L 704 344 L 712 452 L 652 456 L 640 420 L 628 456 L 568 452 Z';
  s += f(P, PANT) + ln('M 576 344 L 568 452 M 704 344 L 712 452', OUT, SW) + ln('M 628 456 L 640 420 L 652 456', OUT, SW * 0.8);
  return s;
}
function heroFig(op = {}) {
  return linkFigure(Object.assign({ headFn: heroHead, torso: heroTorso, armFn: (A, o2) => linkArm(A, Object.assign({}, o2, { bare: false, sleeve: '#444', sleeveS: '#222', glove: false })), noGlove: true,
    L: { u: 14, f: 10, hand: 'fist' }, R: { u: -14, f: -10, hand: 'fist' }, legs: [4, -4], headScale: 1.05 }, op));
}
function bgHook() { return sky3('#3e3e54', '#9a6e66', '#e8a070'); } // TODO: fondo del juego
function stillHook() {
  _uid = 0;
  let s = bgHook() + ell(540, 1660, 160, 16, '#000', 0, OUT, 'opacity=".35"') + place(heroFig(), 540, 1660, 980);
  s += nameBanner(0, -1, 540, 200, '__NOMBRE_MAY__', 620) + gameTitle2(0, -1, 540, 400, 'PALABRA1', 'PALABRA2');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="0 0 1080 1920">${s}</svg>`;
}
