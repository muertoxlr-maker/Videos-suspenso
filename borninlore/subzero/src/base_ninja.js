// ===== Base tomada de ../../scorpion/src/scorpion.js (mismo diseño de ninja). Sub-Zero = ese diseño en azul (toBlue). =====
// ===== Scorpion (Mortal Kombat) · sistema de la skill borninlore-kratos (figura 1280x720: cx 640, coronilla 48, pies 708) =====
// Carga después de hook_pro.js + scenes_pro.js + lib.js + chars.js + sc_rig.js + cj.js + leon.js (usa FACE_LE, stamp, sky3…).
// Scorpion clásico: capucha amarilla, máscara negra abajo, ojos blancos sin pupila; traje negro con chaleco amarillo cruzado
// tipo kimono, faja amarilla, brazaletes amarillos, kunai con cuerda. Hanzo humano: pelo negro recogido, sin máscara.
const SCY = '#f0b818', SCYS = '#c48a14', SCYH = '#fcd860', SCB = '#1e1c20', SCBS = '#121014', SCM = '#2a2a2e';

// ---------- cabeza con capucha y máscara ----------
function scorpionHead(op = {}) {
  let s = '';
  // capucha: cubre la cabeza, las orejas y baja al cuello
  const HOOD = 'M 640 30 C 600 30 586 62 588 100 C 590 140 596 170 606 196 L 674 196 C 684 170 690 140 692 100 C 694 62 680 30 640 30 Z';
  s += o(HOOD, SCY, SW) + clip(uid('sh'), HOOD, f('M 650 26 C 700 50 700 140 680 200 L 720 200 L 720 26 Z', SCYS, 'opacity=".6"') + ln('M 604 70 C 612 50 626 40 640 38', SCYH, 3));
  // abertura de la cara: solo la franja de los ojos queda con piel/sombra
  const OPEN = 'M 606 98 C 620 92 660 92 674 98 L 672 128 C 656 124 624 124 608 128 Z';
  s += o(OPEN, '#3a2a22', 2) + clip(uid('so'), OPEN, f('M 600 90 L 680 90 L 680 104 L 600 104 Z', SKNS));
  // ojos blancos sin pupila, ceño
  for (const [ex, sg] of [[621, -1], [659, 1]]) {
    s += o(`M ${ex - 11} ${113 + sg * 0} C ${ex - 5} 107 ${ex + 5} 107 ${ex + 11} ${110} C ${ex + 5} 116 ${ex - 5} 117 ${ex - 11} 113 Z`, op.glow ? '#fff6c0' : '#ffffff', 1.4);
    s += ln(`M ${ex - 12} 106 L ${ex + 10} ${108 + sg * -1}`, '#1a1210', 3.2);
  }
  // máscara negra de la nariz a la barbilla, con costuras
  const MASK = 'M 606 126 C 624 122 656 122 674 126 C 676 148 670 168 656 180 C 650 184 630 184 624 180 C 610 168 604 148 606 126 Z';
  s += o(MASK, SCB, SW) + clip(uid('sm'), MASK, ln('M 612 140 L 668 140 M 614 156 L 666 156', '#3a3a40', 2) + f('M 650 120 L 680 120 L 680 190 L 650 190 Z', '#000', 'opacity=".3"'));
  // banda de la frente
  s += o('M 596 86 C 620 80 660 80 684 86 L 684 96 C 660 90 620 90 596 96 Z', SCYS, 2);
  return s;
}
// Hanzo humano: pelo negro recogido en chongo, cara seria (para escenas de familia y el final)
function hanzoHead(op = {}) {
  return genHeadSc({ hair: 'top', hairC: '#16141a', hairS: '#0c0a0e', brow: op.brow || 'det', mouth: op.mouth, beard: op.beard });
}
function genHeadSc(op) {
  let s = o('M 594 112 C 584 72 606 40 640 40 C 674 40 696 72 686 112 C 688 126 686 140 680 148 L 600 148 C 594 140 592 126 594 112 Z', op.hairS, SW);
  for (const sg of [-1, 1]) { const x0 = 640 + sg * 39; s += o(`M ${x0} 104 C ${x0 + sg * 9} 99 ${x0 + sg * 13} 108 ${x0 + sg * 12} 118 C ${x0 + sg * 11} 128 ${x0 + sg * 5} 132 ${x0} 129 Z`, sg < 0 ? SKN : SKNS, 2.4); }
  s += o(FACE_LE, SKN, SW) + clip(uid('hz'), FACE_LE, f('M 650 56 C 688 72 690 126 668 182 L 720 182 L 720 56 Z', SKNS, 'opacity=".4"'));
  for (const ex of [621, 659]) s += o(`M ${ex - 10} 113 C ${ex - 5} 109 ${ex + 5} 109 ${ex + 10} 112 C ${ex + 5} 116 ${ex - 5} 116 ${ex - 10} 113 Z`, '#fbf8f2', 1) + circ(ex, 112.6, 3.3, '#2a1a12') + circ(ex + 1, 111.6, 0.8, '#fff') + ln(`M ${ex - 11} 113 C ${ex - 5} 107.5 ${ex + 5} 107.5 ${ex + 11} 111.5`, OUT, 2.6);
  const bA = op.brow === 'angry' ? 4 : op.brow === 'sad' ? -3 : 2;
  s += ln(`M 608 101 C 616 97 625 ${97 + bA * 0.5} 632 ${101 + bA}`, op.hairC, 3.6) + ln(`M 672 101 C 664 97 655 ${97 + bA * 0.5} 648 ${101 + bA}`, op.hairC, 3.6);
  s += ln('M 642 118 C 645 128 646 133 641 136', SKNS, 1.8);
  if (op.beard) s += o('M 628 158 C 632 172 648 172 652 158 C 646 162 634 162 628 158 Z', op.hairC, 1.4);
  s += op.mouth === 'smile' ? ln('M 630 150 C 636 155 645 155 651 149', SKNL, 2) : ln('M 631 151 C 637 152 644 152 650 150', SKNL, 2);
  s += o('M 598 108 C 590 72 610 50 640 50 C 670 50 690 72 682 108 C 676 88 660 78 640 78 C 620 78 604 88 598 108 Z', op.hairC, SW);
  if (op.hair === 'top') s += o('M 624 50 C 620 30 660 30 656 50 Z', op.hairC, 2.4) + o('M 630 42 L 650 42 L 650 48 L 630 48 Z', '#c83a2a', 1.4);
  return s;
}

// ---------- torso: traje negro, chaleco amarillo cruzado, faja ----------
function scorpionTorso() {
  const T = 'M 604 204 C 622 200 658 200 676 204 C 696 210 714 218 724 230 C 734 246 726 266 713 282 C 706 304 702 326 700 344 L 580 344 C 578 326 574 304 567 282 C 554 266 546 246 556 230 C 566 218 584 210 604 204 Z';
  let s = o(T, SCB, SW) + clip(uid('st'), T, f('M 664 200 C 716 224 720 300 702 350 L 760 350 L 760 200 Z', SCBS, 'opacity=".6"'));
  // dos paneles amarillos que se cruzan en el pecho (kimono), con borde negro
  const L = 'M 570 230 C 590 212 612 206 626 206 L 660 300 L 652 344 L 582 344 C 580 300 574 262 570 230 Z';
  const R = 'M 710 230 C 690 212 668 206 654 206 L 620 300 L 628 344 L 698 344 C 700 300 706 262 710 230 Z';
  s += o(L, SCY, SW) + clip(uid('sl'), L, f('M 560 200 L 600 200 L 600 350 L 560 350 Z', SCYS, 'opacity=".5"'));
  s += o(R, SCY, SW) + clip(uid('sr'), R, f('M 660 200 L 720 200 L 720 350 L 660 350 Z', SCYS, 'opacity=".6"') + ln('M 654 206 L 620 300', SCB, 6));
  // pantalón negro (cadera) que se une a las piernas
  const P = 'M 576 344 L 704 344 L 712 452 L 652 456 L 640 420 L 628 456 L 568 452 Z';
  s += f(P, PANT) + ln('M 576 344 L 568 452 M 704 344 L 712 452', OUT, SW) + ln('M 628 456 L 640 420 L 652 456', OUT, SW * 0.8);
  // faja amarilla con nudo y faldón, cuerda del kunai enrollada en la cadera
  s += o('M 572 330 C 610 340 670 340 708 330 L 710 358 C 670 368 610 368 570 358 Z', SCY, 2.6) + o('M 632 340 L 652 340 L 650 420 L 634 420 Z', SCY, 2.2) + o('M 652 344 L 672 346 L 668 412 L 654 410 Z', SCYS, 2);
  for (let i = 0; i < 4; i++) s += o(`M ${688 - i * 3} ${366 + i * 10} C ${720 - i * 3} ${366 + i * 10} ${720 - i * 3} ${376 + i * 10} ${688 - i * 3} ${376 + i * 10}`, 'none', 3.4, '#8a7a5a');
  return s;
}
const scArmFn = (A, op) => linkArm(A, Object.assign({}, op, { bare: false, sleeve: SCB, sleeveS: SCBS, glove: SCY }));
// kunai (punta de lanza) con cuerda que cuelga de la mano
function kunai(len = 70) {
  return o(`M 0 0 L 16 18 L 6 ${len} L 0 ${len + 14} L -6 ${len} L -16 18 Z`, '#c8ccd4', 2.6) + ln(`M 0 6 L 0 ${len}`, '#8a8e96', 2) + o('M -6 -14 L 6 -14 L 6 2 L -6 2 Z', '#3a3a40', 2);
}
function scorpionFig(op = {}) {
  return scorpionFig0(op).replace(/#eec8a4/gi, '#2a282e'); // con guantes: nada de piel en las manos
}
function scorpionFig0(op = {}) {
  return linkFigure(Object.assign({
    headFn: scorpionHead, torso: scorpionTorso, armFn: scArmFn, noGlove: false, gloveC: ['#1e1c20', '#121014'], headScale: 1.05,
    L: { u: 18, f: 34, hand: 'fist' }, R: { u: -14, f: -10, hand: 'fist' }, legs: [6, -6],
    mid: (AL) => { // cuerda del kunai: sale del puño derecho de Scorpion y cuelga hasta casi el suelo
      const h = add(AL.wr, dirA(AL.fAng), 30), e = [h[0] - 40, 640];
      return ln(`M ${h[0].toFixed(1)} ${h[1].toFixed(1)} C ${(h[0] - 10).toFixed(1)} ${(h[1] + 90).toFixed(1)} ${(e[0] + 20).toFixed(1)} ${(e[1] - 60).toFixed(1)} ${e[0].toFixed(1)} ${e[1]}`, '#8a7a5a', 4) + g(`translate(${e[0].toFixed(1)} ${e[1]}) rotate(12)`, kunai(54));
    },
  }, op));
}

// ---------- fondo: templo japonés en llamas (Inframundo), cielo rojo oscuro ----------
function pagoda(x, y, k = 1) {
  let s = '';
  for (let i = 0; i < 3; i++) {
    const w = (300 - i * 70) * k, yy = y - i * 150 * k;
    s += o(`M ${x - w / 2} ${yy} L ${x + w / 2} ${yy} L ${x + w / 2 - 20 * k} ${yy - 110 * k} L ${x - w / 2 + 20 * k} ${yy - 110 * k} Z`, '#3a2224', 3.5) + [...Array(4)].map((_, j) => rect(x - w / 2 + 30 * k + j * (w - 60 * k) / 4, yy - 90 * k, 18 * k, 70 * k, '#f0a040')).join('');
    s += o(`M ${x - w / 2 - 50 * k} ${yy - 110 * k} C ${x - w / 4} ${yy - 130 * k} ${x + w / 4} ${yy - 130 * k} ${x + w / 2 + 50 * k} ${yy - 110 * k} L ${x + w / 2 + 70 * k} ${yy - 140 * k} C ${x + w / 4} ${yy - 160 * k} ${x - w / 4} ${yy - 160 * k} ${x - w / 2 - 70 * k} ${yy - 140 * k} Z`, '#1a1214', 3.5);
  }
  return s + ln(`M ${x} ${y - 450 * k} L ${x} ${y - 560 * k}`, '#1a1214', 6 * k);
}
function torii(x, y, k = 1) {
  return o(`M ${x - 200 * k} ${y} L ${x - 170 * k} ${y} L ${x - 160 * k} ${y - 330 * k} L ${x - 186 * k} ${y - 330 * k} Z M ${x + 200 * k} ${y} L ${x + 170 * k} ${y} L ${x + 160 * k} ${y - 330 * k} L ${x + 186 * k} ${y - 330 * k} Z`, '#c8281e', 3.5) +
    o(`M ${x - 240 * k} ${y - 360 * k} C ${x - 100 * k} ${y - 380 * k} ${x + 100 * k} ${y - 380 * k} ${x + 240 * k} ${y - 360 * k} L ${x + 250 * k} ${y - 390 * k} C ${x + 100 * k} ${y - 410 * k} ${x - 100 * k} ${y - 410 * k} ${x - 250 * k} ${y - 390 * k} Z`, '#1a1214', 3.5) +
    o(`M ${x - 210 * k} ${y - 300 * k} L ${x + 210 * k} ${y - 300 * k} L ${x + 210 * k} ${y - 280 * k} L ${x - 210 * k} ${y - 280 * k} Z`, '#c8281e', 3);
}
function bgFireTemple() {
  let s = sky3('#1a0a0e', '#5a1414', '#c8401e');
  s += circ(540, 980, 300, '#ff8030', 0, OUT, 'opacity=".18"');
  s += f('M 0 1100 C 200 1060 400 1090 600 1050 C 800 1020 950 1070 1080 1050 L 1080 1400 L 0 1400 Z', '#2a1214');
  s += pagoda(830, 1300, 0.9) + pagoda(220, 1320, 0.7);
  s += fireBank(1340, -20, 1120, 220, 4);
  s += torii(540, 1400, 1.95);
  s += f('M 0 1420 L 1080 1420 L 1080 1920 L 0 1920 Z', '#2a1a1a') + [...Array(10)].map((_, i) => rect(0, 1420 + i * 56, 1080, 3, '#3a2424')).join('');
  return s;
}

// ---------- bebé Hanzo en un cuarto japonés (shoji, tatami) con la lista LO QUE TIENES ----------
const SBABY = { '#f2c29c': '#f2d0b0', '#e2a77e': '#e0b494', '#c48660': '#c89878' };
function bgJapanRoom() {
  let s = rect(0, 0, 1080, 1500, '#e8dcc0');
  for (let x = 0; x < 1080; x += 180) { s += rect(x, 120, 180, 1380, '#f4ecd8', 4); for (let yy = 160; yy < 1480; yy += 90) s += ln(`M ${x} ${yy} L ${x + 180} ${yy}`, '#8a6a48', 3); s += ln(`M ${x + 90} 120 L ${x + 90} 1500`, '#8a6a48', 3); }
  s += rect(0, 90, 1080, 40, '#6a4a30', 3);
  // pergamino colgado con un escorpión dibujado (el emblema de su clan en el juego no se copia; es un dibujo propio)
  s += o('M 720 300 L 900 300 L 900 700 L 720 700 Z', '#f8f0dc', 4) + rect(706, 286, 208, 18, '#6a4a30', 3) + rect(706, 696, 208, 18, '#6a4a30', 3) +
    g('translate(810 540) scale(1.0)', scorpionIcon('#2a1a14'));
  // repisa con un kunai de juguete de madera
  s += rect(120, 900, 360, 20, '#8a6a48', 4) + g('translate(260 880) rotate(-90) scale(1.1)', kunai(44).replace(/#c8ccd4/g, '#d8a868').replace(/#8a8e96/g, '#a87a48'));
  s += rect(0, 1500, 1080, 420, '#c8b070') + [...Array(4)].map((_, i) => rect(i * 270, 1500, 270, 420, 'none', 4)).join('') + rect(0, 1488, 1080, 20, '#6a4a30', 3);
  return s;
}

// escorpión dibujado: cuerpo, tenazas, 8 patas y la cola curvada hacia arriba con aguijón
function scorpionIcon(c) {
  let s = '';
  for (const sg of [-1, 1]) for (let i = 0; i < 4; i++) s += ln(`M ${sg * 14} ${-6 + i * 12} L ${sg * 40} ${-14 + i * 14} L ${sg * 50} ${0 + i * 14}`, c, 4);
  for (const sg of [-1, 1]) s += ln(`M ${sg * 12} -24 L ${sg * 30} -56 L ${sg * 26} -80`, c, 5) + o(`M ${sg * 26} -80 C ${sg * 10} -96 ${sg * 30} -120 ${sg * 44} -100 C ${sg * 40} -94 ${sg * 34} -96 ${sg * 30} -94 C ${sg * 38} -86 ${sg * 36} -80 ${sg * 26} -80 Z`, c, 1.5);
  s += ell(0, 0, 18, 34, c) + ell(0, -30, 12, 10, c);
  let tx = 0, ty = 34; const seg = [[0, 48], [12, 68], [30, 78], [48, 70], [56, 50], [52, 30]];
  for (const [x, y] of seg) { s += circ(x, y, 10, c); }
  s += o('M 50 22 C 44 6 30 4 30 14 C 38 14 44 20 46 30 Z', c, 1.5);
  return s;
}

// ===================== personajes de las escenas =====================
// Hanzo humano: gi negro con orillas amarillas, faja, manos descubiertas
function hanzoTorso() {
  const T = 'M 604 204 C 622 200 658 200 676 204 C 696 210 714 218 724 230 C 734 246 726 266 713 282 C 706 304 702 326 700 344 L 580 344 C 578 326 574 304 567 282 C 554 266 546 246 556 230 C 566 218 584 210 604 204 Z';
  let s = o(T, '#26242a', SW) + clip(uid('ht'), T, f('M 664 200 C 716 224 720 300 702 350 L 760 350 L 760 200 Z', '#121014', 'opacity=".6"') + ln('M 610 206 L 650 300 M 670 206 L 630 300', SCY, 7));
  const P = 'M 576 344 L 704 344 L 712 452 L 652 456 L 640 420 L 628 456 L 568 452 Z';
  s += f(P, PANT) + ln('M 576 344 L 568 452 M 704 344 L 712 452', OUT, SW) + ln('M 628 456 L 640 420 L 652 456', OUT, SW * 0.8);
  s += o('M 572 330 C 610 340 670 340 708 330 L 710 356 C 670 366 610 366 570 356 Z', SCY, 2.6);
  return s;
}
function hanzoFig(op = {}) {
  return linkFigure(Object.assign({ headFn: hanzoHead, torso: hanzoTorso, armFn: (A, o2) => linkArm(A, Object.assign({}, o2, { bare: false, sleeve: '#26242a', sleeveS: '#121014', glove: false })), noGlove: true,
    L: { u: 14, f: 10, hand: 'fist' }, R: { u: -14, f: -10, hand: 'fist' }, legs: [4, -4], head: { mouth: 'smile', brow: 'soft' } }, op));
}
// Harumi: kimono largo rosa con obi, pelo negro recogido
function harumiHead() {
  let s = o('M 594 112 C 584 70 606 40 640 40 C 674 40 696 70 686 112 C 688 128 684 142 676 150 L 604 150 C 596 142 592 128 594 112 Z', '#16141a', SW);
  s += o(FACE_LE, SKN, SW) + clip(uid('hf'), FACE_LE, f('M 650 56 C 688 72 690 126 668 182 L 720 182 L 720 56 Z', SKNS, 'opacity=".38"') + ell(622, 140, 8, 4.5, '#ec9a90', 0, OUT, 'opacity=".35"'));
  for (const ex of [621, 659]) s += o(`M ${ex - 10} 113 C ${ex - 4} 108.5 ${ex + 5} 108.5 ${ex + 10} 111 C ${ex + 5} 116 ${ex - 4} 116 ${ex - 10} 113 Z`, '#fbf8f2', 1) + circ(ex, 112.6, 3.3, '#2a1a12') + circ(ex + 1, 111.6, 0.8, '#fff') + ln(`M ${ex - 11} 113 C ${ex - 4} 107 ${ex + 5} 107 ${ex + 12} 109`, OUT, 2.6) + ln(`M ${ex - 9} 101 C ${ex - 3} 98 ${ex + 4} 98 ${ex + 9} 100`, '#16141a', 2);
  s += ln('M 642 120 C 644 128 645 132 641 135', SKNS, 1.7) + ln('M 631 150 C 637 154 644 154 650 149', '#c8484a', 2.2);
  s += o('M 600 112 C 592 76 610 50 640 50 C 670 50 688 76 680 112 C 676 92 660 80 640 80 C 620 80 604 92 600 112 Z', '#16141a', SW);
  s += o('M 612 52 C 608 20 672 20 668 52 Z', '#16141a', 2.4) + ln('M 600 30 L 680 46', '#c8a040', 3) + circ(676, 46, 6, '#e85a6a', 1.6); // chongo con palillo y flor
  return s;
}
function kimonoTorso() {
  const D = 'M 604 204 C 622 200 658 200 676 204 C 700 214 712 232 708 262 C 704 320 714 420 724 540 C 730 600 732 650 730 700 L 550 700 C 548 650 550 600 556 540 C 566 420 576 320 572 262 C 568 232 580 214 604 204 Z';
  let s = o(D, '#e88aa0', SW) + clip(uid('km'), D, f('M 664 200 C 716 230 720 400 730 710 L 760 710 L 760 200 Z', '#c86a80', 'opacity=".7"') + ln('M 616 206 L 650 330 M 664 206 L 630 330', '#f8f0e8', 8) + ln('M 650 330 L 660 700', '#c86a80', 3) +
    [...Array(6)].map((_, i) => circ(590 + (i * 37) % 120, 420 + i * 46, 10, '#f8e0e8', 1.6)).join(''));
  s += o('M 566 320 C 610 330 670 330 714 320 L 716 366 C 670 376 610 376 564 366 Z', '#5a3a8a', 3) + o('M 664 330 L 700 324 L 708 380 L 676 376 Z', '#7a5aaa', 2);
  return s;
}
function harumiFig(op = {}) {
  return linkFigure(Object.assign({ headFn: harumiHead, torso: kimonoTorso, legFn: () => '', armFn: (A, o2) => linkArm(A, Object.assign({}, o2, { bare: false, sleeve: '#e88aa0', sleeveS: '#c86a80', glove: false })), noGlove: true, bodySX: 0.86,
    L: { u: 10, f: 40, hand: 'fist' }, R: { u: -10, f: -40, hand: 'fist' } }, op)) +
    o('M 596 700 L 630 700 L 632 712 L 594 712 Z M 650 700 L 684 700 L 686 712 L 648 712 Z', '#8a5a3a', 2.4); // sandalias
}
// Sub-Zero: el mismo diseño de ninja, en azul hielo
const toBlue = (s) => s.replace(/#f0b818/gi, '#3a8ad8').replace(/#c48a14/gi, '#2a64a8').replace(/#fcd860/gi, '#8ac8f8');
const subZeroFig = (op = {}) => toBlue(scorpionFig0(Object.assign({ mid: () => '' }, op)).replace(/#eec8a4/gi, '#2a282e'));
// Quan Chi: calvo, piel gris pálida, marcas en la frente, ojos negros, armadura oscura con hombreras de picos
function quanHead() {
  const QS = '#d8d4cc', QSS = '#b0aca4';
  let s = '';
  for (const sg of [-1, 1]) { const x0 = 640 + sg * 39; s += o(`M ${x0} 104 C ${x0 + sg * 9} 99 ${x0 + sg * 13} 108 ${x0 + sg * 12} 118 C ${x0 + sg * 11} 128 ${x0 + sg * 5} 132 ${x0} 129 Z`, QS, 2.4); }
  const F = 'M 640 50 C 610 50 598 72 598 100 C 598 124 603 142 612 156 C 620 168 630 176 640 178 C 650 176 660 168 668 156 C 677 142 682 124 682 100 C 682 72 670 50 640 50 Z';
  s += o(F, QS, SW) + clip(uid('qf'), F, f('M 650 46 C 690 66 690 130 668 182 L 720 182 L 720 46 Z', QSS, 'opacity=".55"'));
  s += ln('M 616 70 L 630 84 L 640 74 L 650 84 L 664 70 M 640 60 L 640 92', '#3a3a40', 3);
  for (const ex of [621, 659]) s += o(`M ${ex - 11} 114 C ${ex - 4} 108 ${ex + 5} 108 ${ex + 11} 111 C ${ex + 5} 117 ${ex - 4} 117 ${ex - 11} 114 Z`, '#1a1214', 1.6) + circ(ex + 1, 112.5, 1.4, '#e84040');
  s += ln('M 608 103 L 632 108 M 672 103 L 648 108', '#5a5a60', 3) + ln('M 642 120 C 645 128 646 133 641 136', QSS, 1.8) + ln('M 628 152 C 636 156 646 156 654 150', '#5a3a3a', 2.2);
  return s;
}
function quanTorso() {
  const T = 'M 604 204 C 622 200 658 200 676 204 C 696 210 714 218 724 230 C 734 246 726 266 713 282 C 706 304 702 326 700 344 L 580 344 C 578 326 574 304 567 282 C 554 266 546 246 556 230 C 566 218 584 210 604 204 Z';
  let s = o(T, '#2a2230', SW) + clip(uid('qt'), T, f('M 664 200 C 716 224 720 300 702 350 L 760 350 L 760 200 Z', '#18121c', 'opacity=".6"') + ln('M 640 220 L 640 340', '#6a2a2a', 4) + circ(640, 250, 14, '#8a2a2a', 3));
  for (const sg of [-1, 1]) s += o(`M ${640 + sg * 60} 206 L ${640 + sg * 110} 200 L ${640 + sg * 130} 170 L ${640 + sg * 120} 208 L ${640 + sg * 140} 190 L ${640 + sg * 118} 236 L ${640 + sg * 70} 236 Z`, '#3a3440', 3);
  const P = 'M 570 344 L 710 344 L 730 700 L 550 700 Z'; // túnica larga hasta el suelo
  s += o(P, '#2a2230', SW) + clip(uid('qp'), P, f('M 660 340 L 740 340 L 740 710 L 668 710 Z', '#18121c', 'opacity=".6"') + ln('M 640 344 L 640 700', '#6a2a2a', 4));
  return s;
}
const quanFig = (op = {}) => linkFigure(Object.assign({ headFn: quanHead, torso: quanTorso, legFn: () => '', armFn: (A, o2) => linkArm(A, Object.assign({}, o2, { bare: false, sleeve: '#2a2230', sleeveS: '#18121c', glove: false })), noGlove: true,
  L: { u: 30, f: 60, hand: 'fist' }, R: { u: -70, f: -100, hand: 'open' } }, op)).replace(/#eec8a4/gi, '#d8d4cc').replace(/#cfa282/gi, '#b0aca4');
// Scorpion sin capucha: calavera en llamas
function skullHead() {
  let s = '';
  const FL = 'M 600 120 C 580 80 600 40 620 20 C 618 46 630 50 640 10 C 650 50 662 46 660 20 C 680 40 700 80 680 120 Z';
  s += o(FL, '#f08030', 3) + o('M 612 120 C 600 90 616 60 628 46 C 630 70 640 70 640 40 C 646 70 654 70 654 46 C 666 60 680 90 668 120 Z', '#ffd060', 2);
  const SK = 'M 640 60 C 606 60 596 86 598 110 C 600 132 610 146 618 152 L 618 172 L 662 172 L 662 152 C 670 146 680 132 682 110 C 684 86 674 60 640 60 Z';
  s += o(SK, '#f4eedc', SW) + clip(uid('sk'), SK, f('M 650 56 C 690 70 690 130 670 180 L 720 180 L 720 56 Z', '#cfc6ae', 'opacity=".6"'));
  s += o('M 608 104 C 610 92 632 92 634 106 C 632 120 612 120 608 104 Z', '#1a1012', 2) + o('M 646 106 C 648 92 670 92 672 104 C 668 120 648 120 646 106 Z', '#1a1012', 2);
  s += circ(621, 107, 4, '#ffd060') + circ(659, 107, 4, '#ffd060');
  s += o('M 634 126 L 640 116 L 646 126 Z', '#1a1012', 1.6) + ln('M 622 150 L 658 150 M 628 144 L 628 160 M 636 144 L 636 160 M 644 144 L 644 160 M 652 144 L 652 160', '#1a1012', 2);
  return s;
}

// ===================== escenas para aprobar =====================
function bgDojo() {
  let s = sky3('#8ab8e0', '#d8e4ec', '#f0e0c8');
  s += circ(200, 300, 30, '#ffffff', 0, OUT, 'opacity=".0"');
  s += f('M 0 1000 C 200 960 400 990 600 950 C 800 920 950 960 1080 940 L 1080 1300 L 0 1300 Z', '#7a9a6a');
  s += g('translate(540 1300)', o('M -420 0 L 420 0 L 420 -320 L -420 -320 Z', '#e8dcc0', 5) + [...Array(6)].map((_, i) => o(`M ${-400 + i * 134} -300 L ${-280 + i * 134} -300 L ${-280 + i * 134} -20 L ${-400 + i * 134} -20 Z`, '#f4ecd8', 3) + ln(`M ${-340 + i * 134} -300 L ${-340 + i * 134} -20 M ${-400 + i * 134} -160 L ${-280 + i * 134} -160`, '#8a6a48', 3)).join('') +
    o('M -500 -320 C -260 -350 260 -350 500 -320 L 540 -380 C 260 -420 -260 -420 -540 -380 Z', '#3a2a2a', 5) + o('M -380 -380 L 0 -560 L 380 -380 Z', '#4a3434', 5) + o('M -90 -470 L 90 -470 L 90 -400 L -90 -400 Z', '#f4ecd8', 3) + g('translate(0 -435) scale(0.5)', scorpionIcon('#2a1a14')));
  s += f('M 0 1300 L 1080 1300 L 1080 1920 L 0 1920 Z', '#c8b896') + [...Array(12)].map((_, i) => ell((i * 131) % 1080, 1400 + (i * 71) % 480, 40, 10, '#b4a280', 0, OUT, 'opacity=".6"')).join('');
  for (const [x, y] of [[100, 900], [990, 880]]) s += o(`M ${x - 8} 1300 L ${x + 8} 1300 L ${x + 4} ${y} L ${x - 4} ${y} Z`, '#5a3a2a', 3) + circ(x, y - 30, 80, '#f0a8c0', 3) + circ(x - 50, y, 50, '#f4b8cc', 3) + circ(x + 50, y, 50, '#e898b0', 3);
  return s;
}
function bgUnder() {
  let s = sky3('#0a0608', '#2a0a0c', '#6a1410');
  s += f('M 0 600 C 120 520 200 700 320 600 C 420 520 520 680 640 590 C 760 510 860 690 1080 580 L 1080 0 L 0 0 Z', '#1a0a0c');
  for (let i = 0; i < 9; i++) s += o(`M ${i * 130 - 20} 0 L ${i * 130 + 40} 0 L ${i * 130 + 10} ${220 + (i % 3) * 90} Z`, '#2a1214', 3);
  s += f('M 0 1500 L 1080 1500 L 1080 1920 L 0 1920 Z', '#2a1012') + [...Array(8)].map((_, i) => ell((i * 151) % 1080, 1600 + (i * 53) % 280, 90, 14, '#f05a20', 0, OUT, 'opacity=".7"')).join('');
  s += fireBank(1500, -20, 1120, 140, 9);
  return s;
}
