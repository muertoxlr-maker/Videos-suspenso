// ===== Secundarios de Solid Snake: Big Boss, Liquid Snake, Gray Fox (ninja), Meryl, Otacon =====
// Se carga después de snake.js. Cada uno con SU cara, SU complexión y SU ropa (skill §4 y §6b), con el mismo detalle que Snake.
// Diseños propios hechos mirando a los personajes del juego (nunca logos ni imágenes del juego).

// cambia los tonos de piel del rig (bronceado de Snake) por los del personaje
const SKIN_SN = ['#e6b48c', '#c48c66', '#f4d0b0', '#9a6448'];
const skinAs = (svg, c) => SKIN_SN.reduce((s, from, i) => s.split(from).join(c[i]), svg);
const SK_CLARA = ['#f2cfb0', '#d6a684', '#fbe4d0', '#a87458'], SK_BB = ['#dcaa84', '#b8845e', '#eecaa8', '#8a5a3e'];
// botas negras del rig → otro color (para tenis o zapatos)
const bootsAs = (svg, c) => svg.split('#24262a').join(c[0]).split('#141518').join(c[1]).split('#3a3d44').join(c[2]);

// ---------- cabeza genérica con rasgos propios por personaje ----------
const FACE_F = 'M 640 60 C 615 60 602 78 602 102 C 602 126 605 144 612 157 C 620 169 630 176 640 177 C 650 176 660 169 668 157 C 675 144 678 126 678 102 C 678 78 665 60 640 60 Z';
function headGen(op = {}) {
  const ey = 113 + (op.gy || 0), gx = op.gx || 0, F = op.face || FACE_SN, fem = !!op.fem;
  let s = op.back ? op.back() : '';
  for (const sg of [-1, 1]) { const x0 = 640 + sg * (fem ? 38 : 41); s += o(`M ${x0} 106 C ${x0 + sg * 10} 101 ${x0 + sg * 14} 112 ${x0 + sg * 13} 123 C ${x0 + sg * 12} 134 ${x0 + sg * 5} 139 ${x0} 135 Z`, sg < 0 ? SKN : SKNS, 2.4) + ln(`M ${x0 + sg * 3} 112 C ${x0 + sg * 9} 115 ${x0 + sg * 9} 125 ${x0 + sg * 3} 130`, SKNL, 1.3); }
  let fi = f('M 650 58 C 662 84 664 112 658 136 C 654 152 648 168 640 182 L 700 182 L 700 58 Z', SKNS, fem ? 'opacity=".7"' : '');
  fi += f('M 612 166 C 622 177 632 182 640 182 C 650 182 660 176 668 166 C 656 172 648 174 640 174 C 632 174 622 172 612 166 Z', SKNL, 'opacity=".45"');
  fi += ell(620, 88, 13, 6, SKNH, 0, OUT, 'opacity=".5"');
  if (!fem) fi += f('M 606 128 L 624 136 L 612 158 Z', SKNS, 'opacity=".8"');
  else fi += ell(616, 140, 9, 5, '#f09a8a', 0, OUT, 'opacity=".45"') + ell(664, 140, 9, 5, '#f09a8a', 0, OUT, 'opacity=".35"');
  if (op.wrinkles) fi += ln('M 614 74 C 628 70 652 70 666 74 M 618 82 C 630 79 650 79 662 82', SKNL, 1.3, 'opacity=".6"') + ln('M 676 117 l 6 -3 M 676 122 l 6 1', SKNL, 1.3);
  if (op.beard === 'stubble') { fi += f('M 604 138 C 606 160 622 181 640 182 C 658 181 674 160 676 138 C 670 152 662 162 652 166 C 646 160 634 160 628 166 C 618 162 610 152 604 138 Z', op.beardC || '#2e2018', 'opacity=".22"'); }
  s += o(F, SKN, SW) + clip(uid('hgf'), F, fi);
  if (!fem) s += ln('M 626 140 C 622 148 622 154 625 160 M 654 140 C 658 148 658 154 655 160', SKNL, 1.5, 'opacity=".7"');
  // cejas
  const bA = op.brow === 'soft' ? -3 : op.brow === 'angry' ? 6 : op.brow === 'up' ? -6 : 3, BC = op.browC || '#241810', bw = fem ? 0.6 : 1;
  if (!(op.patch)) s += o(`M 604 ${ey - 12} C 613 ${ey - 17} 624 ${ey - 16} 635 ${ey - 10 + bA} L 634 ${ey - 10 + bA + 5 * bw} C 624 ${ey - 11} 613 ${ey - 11} 605 ${ey - 12 + 5 * bw} Z`, BC, 1);
  s += o(`M 676 ${ey - 12} C 667 ${ey - 17} 656 ${ey - 16} 645 ${ey - 10 + bA} L 646 ${ey - 10 + bA + 5 * bw} C 656 ${ey - 11} 667 ${ey - 11} 675 ${ey - 12 + 5 * bw} Z`, BC, 1);
  // ojos (con pestañas si es mujer); parpadeo con op.blink
  const bl = cl(op.blink || 0), h = fem ? 4.6 : 3.6;
  const eye = (ex, sg) => {
    const E = `M ${ex - 10} ${ey + 0.5} C ${ex - 5} ${ey - h} ${ex + 5} ${ey - h - 0.2} ${ex + 10} ${ey - 0.5} C ${ex + 5} ${ey + 3.4} ${ex - 5} ${ey + 3.4} ${ex - 10} ${ey + 0.5} Z`;
    let e = o(E, '#f4eee4', 1) + clip(uid('hge'), E, circ(ex + gx, ey + 0.3, fem ? 4 : 3.5, op.eye || '#4e6a80') + circ(ex + gx, ey + 0.3, 1.8, '#0c1218') + circ(ex + gx + 1.2, ey - 0.8, 0.9, '#fff') +
      f(`M ${ex - 12} ${ey - 9} L ${ex + 12} ${ey - 9} L ${ex + 12} ${ey - h + bl * (h + 3)} L ${ex - 12} ${ey - h + bl * (h + 3)} Z`, sg > 0 ? SKNS : SKN));
    e += ln(`M ${ex - 11.5} ${ey + 0.8} C ${ex - 5} ${ey - h - 1 + bl * (h + 3)} ${ex + 5} ${ey - h - 1.2 + bl * (h + 3)} ${ex + 11.5} ${ey - 0.8}`, OUT, fem ? 3 : 3.2);
    if (fem) e += ln(`M ${ex + sg * 10} ${ey - 1.5} l ${sg * 5} -3 M ${ex + sg * 8} ${ey - 3.5} l ${sg * 4} -4`, OUT, 1.8);
    return e;
  };
  if (!op.patch) s += eye(621, -1);
  s += eye(659, 1);
  // nariz
  if (fem) s += ln('M 642 116 C 643 126 645 132 644 137', SKNS, 1.6) + ln('M 635 139 C 638 141 643 141 646 139', SKNL, 1.6);
  else s += f('M 643 110 L 652 138 L 641 141 Z', SKNS) + ln('M 641 110 C 642 122 644 132 645 139', SKNL, 1.5) + ln('M 631 138 C 629 142 632 145 637 144 M 650 138 C 653 142 650 145 645 144', SKNL, 1.7);
  // boca
  const mo = op.mouth || 'flat';
  if (fem) s += mo === 'open' ? o('M 630 152 C 634 162 646 162 650 152 C 644 154 636 154 630 152 Z', '#6a2228', 1.6) : o('M 629 153 C 634 150 646 150 651 153 C 646 158 634 158 629 153 Z', op.lips || '#c06a6a', 1.4) + ln('M 629 153 C 636 154 644 154 651 153', '#7a3a3a', 1.4);
  else if (mo === 'smile') s += ln('M 628 155 C 636 160 645 160 652 154', '#6a3a2e', 2.4);
  else if (mo === 'open') s += o('M 629 155 C 633 165 647 165 651 155 C 645 157 635 157 629 155 Z', '#5a221c', 1.6);
  else if (mo === 'smirk') s += ln('M 628 157 C 636 157 645 155 654 150', '#6a3a2e', 2.4);
  else s += ln('M 627 157 C 632 155 648 155 653 157', '#6a3a2e', 2.4) + f('M 632 160 C 637 163 643 163 648 160 Z', SKNL, 'opacity=".8"');
  // barba completa en capas (Big Boss)
  if (op.beard === 'full') {
    const BC2 = op.beardC || '#4a3a2e', BH = op.beardH || '#6a5848';
    const B = 'M 600 122 C 600 150 612 186 640 192 C 668 186 680 150 680 122 C 674 136 668 146 660 150 C 654 146 646 146 640 148 C 634 146 626 146 620 150 C 612 146 606 136 600 122 Z';
    s += o(B, BC2, 2.4) + clip(uid('hgb'), B, f('M 650 120 L 690 120 L 690 196 L 644 196 Z', OUT, 'opacity=".25"') + [...Array(14)].map((_, i) => ln(`M ${612 + i * 4.5} ${154 + (i % 3) * 6} l ${(i - 7) * 0.4} 12`, BH, 1.4)).join(''));
    s += o('M 620 146 C 628 140 636 142 640 146 C 644 142 652 140 660 146 C 656 152 648 152 640 150 C 632 152 624 152 620 146 Z', BC2, 1.8) + ln('M 630 160 C 636 158 644 158 650 160', '#3a1a14', 2.2);
  }
  // parche en el ojo derecho del personaje (izquierda de la pantalla) con su cinta
  if (op.patch) s += ln('M 600 96 L 682 82', '#111214', 4) + o('M 608 104 C 614 100 630 100 634 106 C 636 116 630 124 620 124 C 610 124 606 116 608 104 Z', '#141518', 2.4) + ln('M 612 106 C 618 103 626 103 630 106', '#3a3e46', 1.6);
  // lentes grandes y redondos (Otacon)
  if (op.glasses) { for (const ex of [621, 659]) s += circ(ex, ey, 16, '#dcecf8', 3.4, '#3a3028', 'fill-opacity=".25"') + ln(`M ${ex - 9} ${ey - 9} L ${ex - 3} ${ey - 12}`, '#ffffff', 2.4, 'opacity=".8"'); s += ln(`M 637 ${ey - 2} C 639 ${ey - 5} 641 ${ey - 5} 643 ${ey - 2} M 605 ${ey - 2} L 598 ${ey - 5} M 675 ${ey - 2} L 682 ${ey - 5}`, '#3a3028', 3); }
  if (op.hair) s += op.hair();
  return s;
}

// ---------- BIG BOSS: parche, barba, pelo peinado hacia atrás. Comandante (1995) con uniforme verde olivo; viejo con abrigo negro ----------
function bbHair(c) {
  const H = 'M 598 106 C 588 66 606 38 640 36 C 674 38 694 66 682 106 C 678 92 670 82 660 78 C 648 75 632 75 620 78 C 608 82 602 92 598 106 Z';
  return o(H, c[0], SW) + clip(uid('bbh'), H, f('M 660 30 C 700 56 700 96 690 110 L 720 110 L 720 30 Z', c[1], 'opacity=".7"') + ln('M 608 90 C 610 68 622 50 640 44 M 620 84 C 624 66 636 54 652 50 M 640 80 C 646 64 660 56 676 60 M 656 80 C 664 70 674 68 682 74', c[2], 2.2)) +
    o('M 600 104 L 598 124 L 603 124 L 606 104 Z M 680 104 L 682 124 L 677 124 L 674 104 Z', c[0], 1.4);
}
const BB_HAIR = { joven: ['#5a4a3c', '#3a2e24', '#8a8478'], viejo: ['#dcd8d0', '#aaa69e', '#f4f2ee'] };
function bigBossHead(op = {}) {
  const v = op.old ? 'viejo' : 'joven';
  return headGen(Object.assign({ patch: true, beard: 'full', beardC: op.old ? '#e4e0d8' : '#5a4a3c', beardH: op.old ? '#ffffff' : '#7a6a5a', browC: op.old ? '#d4d0c8' : '#3a2e24', eye: '#5a6a5a', brow: 'angry', wrinkles: !!op.old, hair: () => bbHair(BB_HAIR[v]),
    back: () => o('M 596 108 C 586 70 606 40 642 38 C 678 40 696 70 686 110 C 690 128 688 146 680 160 L 600 160 C 592 146 590 128 596 108 Z', BB_HAIR[v][1], SW) }, op));
}
const OLIVE = ['#5e6442', '#464c30', '#7e8660', '#363a24'];
function bbTorso() {
  const C = OLIVE, T = 'M 604 204 C 622 200 658 200 676 204 C 696 210 714 218 724 230 C 734 246 726 266 713 282 C 706 304 702 326 700 344 L 580 344 C 578 326 574 304 567 282 C 554 266 546 246 556 230 C 566 218 584 210 604 204 Z';
  let s = o(T, C[0], SW) + clip(uid('bbt'), T, f('M 664 200 C 712 222 716 300 700 350 L 760 350 L 760 200 Z', C[1]) + ln('M 640 214 L 640 344', C[3], 2.4) + [0, 1, 2, 3].map(i => circ(646, 236 + i * 28, 3, '#c8b070', 1.2)).join(''));
  // bolsillos del pecho con solapa y botón, charreteras, parche del zorro
  for (const x of [600, 652]) s += o(`M ${x} 244 L ${x + 30} 244 L ${x + 30} 280 L ${x} 280 Z`, x < 640 ? C[0] : C[1], 2) + o(`M ${x - 2} 240 L ${x + 32} 240 L ${x + 32} 254 C ${x + 22} 258 ${x + 8} 258 ${x - 2} 254 Z`, C[3], 1.8) + circ(x + 15, 252, 2.4, '#c8b070');
  for (const sg of [-1, 1]) s += o(`M ${640 + sg * 40} 212 L ${640 + sg * 80} 222 L ${640 + sg * 80} 232 L ${640 + sg * 40} 222 Z`, C[3], 1.8) + circ(640 + sg * 74, 226, 2.6, '#c8b070');
  s += o('M 566 252 C 572 246 584 246 590 252 L 588 272 L 578 280 L 568 272 Z', '#2a2a2a', 1.8) + o('M 572 266 L 578 254 L 584 266 L 578 270 Z', '#d8a040', 1); // parche FOXHOUND (zorro simple)
  // estrellas de rango
  s += ln('M 616 230 l 3 -6 l 3 6 l -6 -4 l 6 0 z M 660 230 l 3 -6 l 3 6 l -6 -4 l 6 0 z', '#e8d070', 1.4);
  const P = 'M 576 360 L 704 360 L 712 452 L 652 456 L 640 420 L 628 456 L 568 452 Z';
  s += f(P, '#4e5438') + ln('M 576 360 L 568 452 M 704 360 L 712 452', OUT, SW) + ln('M 628 456 L 640 420 L 652 456', OUT, SW * 0.8) + clip(uid('bbp'), P, f('M 662 356 L 720 356 L 720 460 L 668 460 Z', '#3a3e28'));
  s += o('M 570 336 C 610 344 670 344 710 336 L 711 360 C 670 368 610 368 569 360 Z', '#4a3424', 2.4) + o('M 628 338 L 652 338 L 652 362 L 628 362 Z', '#c8b070', 1.8) + rect(634, 344, 12, 12, '#4a3424', 0, 1);
  // cuello de la chamarra
  s += o('M 604 200 L 624 196 L 640 222 L 656 196 L 676 200 L 684 214 L 662 230 L 640 226 L 618 230 L 596 214 Z', C[0], 2.4) + ln('M 640 222 L 640 230', C[3], 2);
  return s;
}
function bbOldTorso() { // abrigo negro largo y camisa oscura
  const T = 'M 604 204 C 622 200 658 200 676 204 C 696 210 714 218 724 230 C 734 246 726 266 713 282 C 706 304 702 326 700 344 L 580 344 C 578 326 574 304 567 282 C 554 266 546 246 556 230 C 566 218 584 210 604 204 Z';
  let s = o(T, '#2e3034', SW) + f('M 640 206 L 652 206 L 650 344 L 640 344 Z', '#1a1c1e');
  const P = 'M 576 344 L 704 344 L 712 452 L 652 456 L 640 420 L 628 456 L 568 452 Z';
  s += f(P, '#3a3d44') + ln('M 628 456 L 640 420 L 652 456', OUT, SW * 0.8) + o('M 572 334 C 610 342 670 342 708 334 L 709 352 C 670 360 610 360 571 352 Z', '#141516', 2.4) + o('M 630 336 L 650 336 L 650 354 L 630 354 Z', '#9aa2ac', 1.6);
  for (const sg of [-1, 1]) {
    const Cc = `M ${640 + sg * 14} 204 C ${640 + sg * 34} 240 ${640 + sg * 40} 300 ${640 + sg * 36} 344 L ${640 + sg * 52} 560 L ${640 + sg * 110} 560 C ${640 + sg * 100} 460 ${640 + sg * 96} 380 ${640 + sg * 90} 330 C ${640 + sg * 96} 290 ${640 + sg * 92} 250 ${640 + sg * 84} 226 C ${640 + sg * 60} 210 ${640 + sg * 34} 204 ${640 + sg * 14} 204 Z`;
    s += o(Cc, sg < 0 ? '#22242a' : '#16181c', SW) + ln(`M ${640 + sg * 18} 210 L ${640 + sg * 42} 270`, '#3a3e46', 2) + ln(`M ${640 + sg * 44} 360 L ${640 + sg * 86} 364`, '#3a3e46', 2.4);
  }
  return s;
}
const bbArm = (old) => (A, op) => linkArm(A, Object.assign({}, op, { bare: false, sleeve: old ? '#22242a' : OLIVE[0], sleeveS: old ? '#16181c' : OLIVE[1], glove: false }));
function bigBoss(op = {}) {
  const old = !!op.old;
  return skinAs(linkFigure(Object.assign({ headFn: (h) => bigBossHead(Object.assign({ old }, h)), torso: old ? bbOldTorso : bbTorso, armFn: bbArm(old), noGlove: true, headScale: 0.93,
    legFn: (sd, d) => linkLeg(sd, d, { pant: old ? '#3a3d44' : '#4e5438', pantS: old ? '#2a2c32' : '#3a3e28' }),
    L: { u: 10, f: 6, hand: 'fist' }, R: { u: -10, f: -6, hand: 'fist' }, legs: [5, -5] }, op)), SK_BB);
}

// ---------- LIQUID SNAKE: pelo rubio largo, pecho descubierto bajo un abrigo largo verde café, pantalón oscuro ----------
function liquidHair() {
  const T = 'M 596 112 C 584 70 604 38 640 36 C 676 38 696 70 684 112 C 680 96 672 86 660 80 C 652 90 640 96 626 98 C 616 100 606 104 596 112 Z';
  return o(T, '#e0c070', SW) + clip(uid('lqh'), T, f('M 660 30 C 700 56 700 100 690 116 L 720 116 L 720 30 Z', '#b8963e', 'opacity=".8"') + ln('M 610 86 C 616 64 630 50 648 44 M 626 92 C 636 72 652 60 670 58', '#f4dc98', 2.2)) +
    o('M 598 104 C 592 130 590 160 596 192 C 600 172 602 150 606 126 Z', '#d8b660', 2) + o('M 682 104 C 688 130 690 160 684 192 C 680 172 678 150 674 126 Z', '#b8963e', 2);
}
const liquidBack = () => o('M 592 110 C 580 66 606 34 640 34 C 674 34 700 66 688 110 C 700 160 704 210 694 246 L 586 246 C 576 210 580 160 592 110 Z', '#b8963e', SW) + ln('M 606 150 C 602 190 604 220 608 244 M 674 150 C 678 190 676 220 672 244', '#8a6e2a', 2);
const liquidHead = (op = {}) => headGen(Object.assign({ beard: 'stubble', beardC: '#8a6e2a', browC: '#a8863a', eye: '#3a6a9a', brow: 'angry', mouth: 'smirk', hair: liquidHair }, op));
const COAT_L = ['#5a5236', '#423c26', '#7a7050'];
function liquidTorso() {
  const T = 'M 604 204 C 622 200 658 200 676 204 C 696 210 714 218 724 230 C 734 246 726 266 713 282 C 706 304 702 326 700 344 L 580 344 C 578 326 574 304 567 282 C 554 266 546 246 556 230 C 566 218 584 210 604 204 Z';
  // pecho descubierto con músculos marcados
  let s = o(T, SKN, SW) + clip(uid('lqt'), T, f('M 664 200 C 712 222 716 300 700 350 L 760 350 L 760 200 Z', SKNS) +
    ln('M 606 262 C 618 272 632 272 640 264 C 648 272 662 272 674 262', SKNL, 2) + ln('M 640 236 L 640 340 M 620 290 L 660 290 M 622 312 L 658 312 M 624 332 L 656 332', SKNL, 1.6, 'opacity=".8"') + ell(620, 246, 14, 8, SKNH, 0, OUT, 'opacity=".4"'));
  // placas de identificación en el pecho
  s += ln('M 626 206 C 630 230 636 244 640 250 C 644 244 650 230 654 206', '#9aa2ac', 1.6) + o('M 634 250 L 646 250 L 646 268 L 634 268 Z', '#c4cad2', 1.4);
  const P = 'M 576 360 L 704 360 L 712 452 L 652 456 L 640 420 L 628 456 L 568 452 Z';
  s += f(P, '#2e3236') + ln('M 576 360 L 568 452 M 704 360 L 712 452', OUT, SW) + ln('M 628 456 L 640 420 L 652 456', OUT, SW * 0.8);
  s += o('M 572 340 C 610 348 670 348 708 340 L 709 360 C 670 368 610 368 571 360 Z', '#1e1c1a', 2.4) + o('M 630 342 L 650 342 L 650 362 L 630 362 Z', '#9aa2ac', 1.6);
  // abrigo largo abierto hasta las rodillas, con cuello levantado
  for (const sg of [-1, 1]) {
    const Cc = `M ${640 + sg * 32} 206 C ${640 + sg * 44} 250 ${640 + sg * 50} 300 ${640 + sg * 50} 344 L ${640 + sg * 58} 580 L ${640 + sg * 116} 580 C ${640 + sg * 104} 470 ${640 + sg * 98} 380 ${640 + sg * 92} 330 C ${640 + sg * 98} 290 ${640 + sg * 94} 250 ${640 + sg * 86} 226 C ${640 + sg * 66} 210 ${640 + sg * 48} 204 ${640 + sg * 32} 206 Z`;
    s += o(Cc, sg < 0 ? COAT_L[0] : COAT_L[1], SW) + ln(`M ${640 + sg * 48} 360 L ${640 + sg * 96} 366`, COAT_L[2], 2.4) + ln(`M ${640 + sg * 62} 400 C ${640 + sg * 66} 460 ${640 + sg * 70} 520 ${640 + sg * 74} 576`, sg < 0 ? COAT_L[1] : '#2e2a1a', 2);
    s += o(`M ${640 + sg * 30} 206 L ${640 + sg * 26} 176 L ${640 + sg * 70} 190 L ${640 + sg * 84} 222 Z`, sg < 0 ? COAT_L[0] : COAT_L[1], 2.4);
  }
  return s;
}
function liquid(op = {}) {
  return linkFigure(Object.assign({ headFn: (h) => liquidHead(h), backHair: liquidBack, torso: liquidTorso, headScale: 0.92, noGlove: true,
    armFn: (A, o2) => linkArm(A, Object.assign({}, o2, { bare: false, sleeve: COAT_L[0], sleeveS: COAT_L[1], glove: false })),
    legFn: (sd, d) => linkLeg(sd, d, { pant: '#2e3236', pantS: '#1e2024' }),
    L: { u: 12, f: 10, hand: 'fist' }, R: { u: -16, f: -24, hand: 'fist' }, legs: [7, -7] }, op));
}

// ---------- GRAY FOX (ninja ciborg): armadura plateada por placas sobre traje negro, casco con visor de un ojo rojo, espada ----------
const ARM = '#c2cad2', ARMS = '#8a949e', ARMH = '#eef2f6', NSUIT = '#22252b';
function foxHead(op = {}) {
  const T = op.T || 0;
  let s = o('M 640 40 C 600 40 590 74 592 108 C 594 140 600 166 612 184 L 668 184 C 680 166 686 140 688 108 C 690 74 680 40 640 40 Z', ARM, SW);
  s += clip(uid('fxh'), 'M 640 40 C 600 40 590 74 592 108 C 594 140 600 166 612 184 L 668 184 C 680 166 686 140 688 108 C 690 74 680 40 640 40 Z',
    f('M 652 36 C 700 60 700 140 680 190 L 720 190 L 720 36 Z', ARMS) + ln('M 606 66 C 618 52 630 46 644 46', ARMH, 3) + ln('M 640 40 L 640 96', ARMS, 3));
  // careta negra con visor horizontal y un ojo rojo que brilla
  s += o('M 604 98 C 620 92 660 92 676 98 L 672 160 C 664 176 652 182 640 182 C 628 182 616 176 608 160 Z', '#18191c', 2.6);
  s += o('M 608 108 L 672 108 L 668 124 L 612 124 Z', '#3a0c0c', 1.8) + circ(640 + Math.sin(T * 0.8) * 14, 116, 6, '#ff3a2a') + circ(640 + Math.sin(T * 0.8) * 14, 116, 14, '#ff3a2a', 0, OUT, 'opacity=".3"');
  s += ln('M 616 140 L 664 140 M 620 152 L 660 152 M 626 164 L 654 164', '#3a3e46', 2);
  // tubos a los lados del casco
  for (const sg of [-1, 1]) s += ln(`M ${640 + sg * 44} 130 C ${640 + sg * 56} 150 ${640 + sg * 54} 180 ${640 + sg * 40} 200`, '#4a525c', 6) + ln(`M ${640 + sg * 44} 130 C ${640 + sg * 56} 150 ${640 + sg * 54} 180 ${640 + sg * 40} 200`, '#8a949e', 2);
  return s;
}
function foxTorso() {
  const T = 'M 604 204 C 622 200 658 200 676 204 C 696 210 714 218 724 230 C 734 246 726 266 713 282 C 706 304 702 326 700 344 L 580 344 C 578 326 574 304 567 282 C 554 266 546 246 556 230 C 566 218 584 210 604 204 Z';
  let s = o(T, NSUIT, SW);
  // placa del pecho en dos piezas, abdomen en segmentos, hombreras redondas
  const CH = 'M 598 214 C 616 208 664 208 682 214 L 688 270 C 670 282 610 282 592 270 Z';
  s += o(CH, ARM, 2.6) + clip(uid('fxc'), CH, f('M 640 200 L 700 200 L 700 290 L 640 290 Z', ARMS) + ln('M 604 226 C 618 220 630 220 636 222', ARMH, 2.4) + ln('M 640 212 L 640 280', '#5a626c', 2));
  for (let i = 0; i < 3; i++) s += o(`M ${606 + i * 2} ${286 + i * 18} L ${674 - i * 2} ${286 + i * 18} L ${672 - i * 2} ${300 + i * 18} L ${608 + i * 2} ${300 + i * 18} Z`, i % 2 ? ARMS : ARM, 1.8);
  for (const sg of [-1, 1]) s += o(`M ${640 + sg * 54} 214 C ${640 + sg * 90} 200 ${640 + sg * 112} 220 ${640 + sg * 108} 250 C ${640 + sg * 90} 244 ${640 + sg * 70} 240 ${640 + sg * 56} 238 Z`, sg < 0 ? ARM : ARMS, 2.4) + ln(`M ${640 + sg * 66} 220 C ${640 + sg * 86} 214 ${640 + sg * 98} 222 ${640 + sg * 102} 236`, ARMH, 1.6);
  const P = 'M 576 360 L 704 360 L 712 452 L 652 456 L 640 420 L 628 456 L 568 452 Z';
  s += f(P, NSUIT) + ln('M 576 360 L 568 452 M 704 360 L 712 452', OUT, SW) + ln('M 628 456 L 640 420 L 652 456', OUT, SW * 0.8);
  s += o('M 574 340 L 706 340 L 708 372 L 572 372 Z', ARMS, 2.4) + o('M 626 344 L 654 344 L 654 368 L 626 368 Z', '#5a626c', 1.8) + circ(640, 356, 6, '#ff3a2a', 1.6);
  s += o('M 604 196 C 620 190 660 190 676 196 L 680 214 L 600 214 Z', '#3a3e46', 2.4);
  return s;
}
function foxLeg(side, deg = 0) {
  const hip = side < 0 ? LK.hipL : LK.hipR, kx = hip[0] + (side < 0 ? -2 : 2);
  const gr = o(`M ${kx - 26} 440 L ${kx + 26} 440 L ${kx + 22} 520 L ${kx - 22} 520 Z`, ARM, 2.4) + ln(`M ${kx - 18} 452 L ${kx + 4} 450`, ARMH, 2) +
    o(`M ${kx - 22} 534 C ${kx - 24} 560 ${kx - 20} 580 ${kx - 14} 588 L ${kx + 14} 588 C ${kx + 20} 580 ${kx + 24} 560 ${kx + 22} 534 C ${kx + 10} 526 ${kx - 10} 526 ${kx - 22} 534 Z`, ARMS, 2.2) +
    o(`M ${kx - 22} 600 L ${kx + 22} 600 L ${kx + 18} 670 L ${kx - 18} 670 Z`, ARM, 2.2) + ln(`M ${kx - 14} 612 L ${kx - 12} 660`, ARMH, 2);
  return bootsAs(linkLeg(side, deg, { pant: NSUIT, pantS: '#141518', boot: '#8a949e', bootS: '#5a626c' }), ['#22252b', '#141518', '#3a3e46']) + g(`rotate(${deg} ${hip[0]} ${hip[1]})`, gr);
}
function katanaLocal(len = 300) { // centro del agarre en 0,0; hoja hacia +y
  return o('M -6 -60 L 6 -60 L 6 14 L -6 14 Z', '#2a2a2e', 2) + ln('M -6 -48 L 6 -40 M -6 -36 L 6 -28 M -6 -24 L 6 -16 M -6 -12 L 6 -4', '#8a949e', 1.4) +
    o('M -16 14 L 16 14 L 16 22 L -16 22 Z', '#5a626c', 2) + o(`M -5 22 L 5 22 L 5 ${len - 30} L -3 ${len} L -5 ${len - 30} Z`, '#e8eef4', 2) + ln(`M 1 30 L 1 ${len - 34}`, '#b8c4d0', 1.6);
}
function grayFox(op = {}) {
  const T = op.T || 0;
  return linkFigure(Object.assign({ headFn: () => foxHead({ T }), torso: foxTorso, legFn: foxLeg, headScale: 0.92, noGlove: false, gloveC: [ARMS, '#5a626c'],
    armFn: (A, o2) => linkArm(A, Object.assign({}, o2, { bare: false, sleeve: NSUIT, sleeveS: '#141518', glove: ARM })) + (o2.part !== 'upper' ? band(offsetPt(A.el, A.fAng, 40, 0), A.fAng, 38, 30, ARM, 2) : ''),
    L: { u: 8, f: 4, hand: 'fist' }, R: { u: -14, f: -38, hand: 'none' }, legs: [8, -8],
    extra: (AL, AR) => { const p = add(AR.wr, dirA(AR.fAng), 22); return g(`translate(${p[0].toFixed(1)} ${p[1].toFixed(1)}) rotate(${(AR.fAng + 10).toFixed(1)})`, katanaLocal(300)) + lFist(AR, ARM, ARMS, true, [ARM, ARMS]); },
  }, op)).split(SKN).join(ARM).split(SKNS).join(ARMS);
}

// ---------- MERYL: pelo rojo corto, camiseta sin mangas verde olivo, pantalón negro, funda en la cadera ----------
function merylHair() {
  const T = 'M 598 112 C 588 70 606 40 640 38 C 676 40 694 70 682 112 C 680 100 676 92 670 86 C 660 96 646 100 630 98 C 618 98 606 104 598 112 Z';
  return o(T, '#c4441e', SW) + clip(uid('mrh'), T, f('M 660 30 C 700 56 700 100 690 116 L 720 116 L 720 30 Z', '#8e2e14', 'opacity=".8"') + ln('M 610 86 C 618 62 634 50 652 46 M 630 94 C 642 76 656 66 672 66', '#ee7a4a', 2.2)) +
    o('M 670 86 C 680 100 684 120 680 138 C 676 124 672 110 664 98 Z', '#8e2e14', 1.8) + o('M 600 100 C 596 116 596 130 600 142 C 604 128 606 116 608 106 Z', '#c4441e', 1.8);
}
const merylBack = () => o('M 594 110 C 584 70 606 38 640 38 C 674 38 696 70 686 110 C 690 130 688 150 680 166 L 600 166 C 592 150 590 130 594 110 Z', '#8e2e14', SW);
const merylHead = (op = {}) => headGen(Object.assign({ fem: true, face: FACE_F, browC: '#8e2e14', eye: '#4a7a4a', lips: '#c46a62', hair: merylHair }, op));
function merylTorso() {
  // hombros y brazos descubiertos; camiseta sin mangas entallada
  let s = o('M 604 204 C 622 200 658 200 676 204 C 696 210 712 218 718 232 L 562 232 C 568 218 584 210 604 204 Z', SKN, SW);
  const TT = 'M 590 222 C 604 216 618 212 624 214 C 628 226 634 232 640 232 C 646 232 652 226 656 214 C 662 212 676 216 690 222 C 696 250 692 282 686 300 C 690 316 694 330 696 346 L 584 346 C 586 330 590 316 594 300 C 588 282 584 250 590 222 Z';
  s += o(TT, '#5e6a3e', SW) + clip(uid('mrt'), TT, f('M 664 200 C 712 230 710 300 700 350 L 760 350 L 760 200 Z', '#444e2a') + ln('M 604 262 C 616 270 630 270 640 266 C 650 270 664 270 676 262', '#444e2a', 1.8) + ell(614, 244, 12, 8, '#7e8a58', 0, OUT, 'opacity=".6"'));
  const P = 'M 580 356 L 700 356 L 708 452 L 652 456 L 640 420 L 628 456 L 572 452 Z';
  s += f(P, '#1e2024') + ln('M 580 356 L 572 452 M 700 356 L 708 452', OUT, SW) + ln('M 628 456 L 640 420 L 652 456', OUT, SW * 0.8) + clip(uid('mrp'), P, f('M 662 350 L 720 350 L 720 460 L 668 460 Z', '#121416'));
  s += o('M 578 340 C 612 348 668 348 702 340 L 703 360 C 668 368 612 368 577 360 Z', '#2a2620', 2.2) + o('M 632 342 L 648 342 L 648 362 L 632 362 Z', '#b8bec8', 1.6);
  s += o('M 568 356 L 596 356 L 594 412 C 588 418 574 418 570 412 Z', '#2a2620', 2) + o('M 574 340 L 590 340 L 590 358 L 574 358 Z', '#3a2a22', 1.6); // funda en su cadera derecha
  return s;
}
function meryl(op = {}) {
  return skinAs(linkFigure(Object.assign({ headFn: (h) => merylHead(h), backHair: merylBack, torso: merylTorso, bodySX: 0.86, headScale: 0.9, noGlove: true, bare: false,
    armFn: (A, o2) => linkArm(A, Object.assign({}, o2, { bare: true })),
    legFn: (sd, d) => linkLeg(sd, d, { pant: '#1e2024', pantS: '#121416' }),
    L: { u: 12, f: 8, hand: 'fist' }, R: { u: -12, f: -8, hand: 'fist' }, legs: [3, -7] }, op)), SK_CLARA);
}

// ---------- OTACON: pelo café despeinado, lentes redondos, bata blanca larga, camisa azul, pantalón caqui, tenis ----------
function otaconHair() {
  const T = 'M 596 112 C 584 66 606 36 640 34 C 676 36 698 66 684 112 C 682 100 678 92 672 86 L 666 98 L 658 84 L 648 96 L 640 82 L 630 96 L 620 84 L 612 98 L 606 88 C 600 94 598 102 596 112 Z';
  return o(T, '#6a4a30', SW) + clip(uid('oth'), T, f('M 660 30 C 700 56 700 100 690 116 L 720 116 L 720 30 Z', '#4a321e', 'opacity=".8"') + ln('M 612 70 C 620 54 632 46 648 44 M 630 74 C 640 58 654 52 670 54', '#8a6a48', 2.2)) +
    o('M 596 104 C 590 122 590 138 596 150 C 600 136 602 122 604 110 Z M 684 104 C 690 122 690 138 684 150 C 680 136 678 122 676 110 Z', '#5a3e26', 1.8);
}
const otaconHead = (op = {}) => headGen(Object.assign({ face: FACE_F, glasses: true, browC: '#4a321e', eye: '#6a4a30', brow: 'up', mouth: 'smile', hair: otaconHair,
  back: () => o('M 594 110 C 584 68 606 36 640 36 C 674 36 696 68 686 110 C 690 130 688 150 680 164 L 600 164 C 592 150 590 130 594 110 Z', '#4a321e', SW) }, op));
function otaconTorso() {
  const T = 'M 604 204 C 622 200 658 200 676 204 C 696 210 714 218 724 230 C 734 246 726 266 713 282 C 706 304 702 326 700 344 L 580 344 C 578 326 574 304 567 282 C 554 266 546 246 556 230 C 566 218 584 210 604 204 Z';
  let s = o(T, '#7a9ac8', SW) + clip(uid('ott'), T, f('M 664 200 C 712 222 716 300 700 350 L 760 350 L 760 200 Z', '#5a7aa8') + ln('M 640 212 L 640 344', '#5a7aa8', 2) + [0, 1, 2, 3].map(i => circ(644, 230 + i * 30, 2.6, '#eef2f8', 1)).join(''));
  s += o('M 616 202 L 640 222 L 664 202 L 660 214 L 640 230 L 620 214 Z', '#9ab8e0', 2); // cuello de la camisa
  const P = 'M 576 360 L 704 360 L 712 452 L 652 456 L 640 420 L 628 456 L 568 452 Z';
  s += f(P, '#b89a6a') + ln('M 576 360 L 568 452 M 704 360 L 712 452', OUT, SW) + ln('M 628 456 L 640 420 L 652 456', OUT, SW * 0.8);
  s += o('M 574 340 C 610 348 670 348 706 340 L 707 358 C 670 366 610 366 573 358 Z', '#4a3424', 2.2);
  // bata blanca larga abierta, con solapas, bolsillo con plumas y gafete
  for (const sg of [-1, 1]) {
    const Cc = `M ${640 + sg * 30} 204 C ${640 + sg * 40} 250 ${640 + sg * 46} 300 ${640 + sg * 46} 344 L ${640 + sg * 54} 590 L ${640 + sg * 112} 590 C ${640 + sg * 102} 480 ${640 + sg * 98} 380 ${640 + sg * 92} 330 C ${640 + sg * 98} 290 ${640 + sg * 94} 250 ${640 + sg * 86} 226 C ${640 + sg * 66} 210 ${640 + sg * 46} 204 ${640 + sg * 30} 206 Z`;
    s += o(Cc, sg < 0 ? '#f4f6f8' : '#d6dce4', SW) + ln(`M ${640 + sg * 34} 210 L ${640 + sg * 54} 280`, '#b8c0ca', 2) + o(`M ${640 + sg * 58} 420 L ${640 + sg * 92} 420 L ${640 + sg * 94} 460 L ${640 + sg * 60} 460 Z`, sg < 0 ? '#e8ecf0' : '#c8ced6', 1.8);
  }
  s += ln('M 590 254 L 590 238 M 596 254 L 596 234', '#3a6ad8', 3) + o('M 582 252 L 610 252 L 610 280 L 582 280 Z', '#e8ecf0', 1.8) + o('M 664 256 L 688 256 L 688 286 L 664 286 Z', '#ffffff', 1.6) + rect(668, 262, 16, 8, '#3a6ad8', 0, 1);
  return s;
}
function otacon(op = {}) {
  return skinAs(linkFigure(Object.assign({ headFn: (h) => otaconHead(h), torso: otaconTorso, bodySX: 0.92, headScale: 0.94, noGlove: true,
    armFn: (A, o2) => linkArm(A, Object.assign({}, o2, { bare: false, sleeve: '#eef2f6', sleeveS: '#c8ced6', glove: false })),
    legFn: (sd, d) => bootsAs(linkLeg(sd, d, { pant: '#b89a6a', pantS: '#967a4e', boot: '#e8e4dc', bootS: '#b8b4ac' }), ['#b89a6a', '#967a4e', '#b89a6a']),
    L: { u: 10, f: 30, hand: 'fist' }, R: { u: -10, f: -30, hand: 'fist' }, legs: [4, -4] }, op)), SK_CLARA);
}

// ---------- fotos para aprobar: los cinco de frente, cada uno con su nombre ----------
function bgPlain(c1 = '#1a2436', c2 = '#2e3c54') { return sky3(c1, c2, c2) + rect(0, 1560, 1080, 360, '#24303e') + ln('M 0 1560 L 1080 1560', OUT, 4); }
function stillCast(T = 2) {
  _uid = 0;
  let s = bgPlain();
  const P = [[110, bigBoss, 'BIG BOSS'], [325, liquid, 'LIQUID'], [540, grayFox, 'GRAY FOX'], [755, meryl, 'MERYL'], [970, otacon, 'OTACON']];
  for (const [x, fn, name] of P) s += ell(x, 1700, 80, 10, '#000', 0, OUT, 'opacity=".3"') + place(fn({ T }), x, 1700, name === 'MERYL' ? 640 : 680) + chip2(T, -1, x, 1800, name, '', 200);
  return SVGW(s);
}
function stillOne(fn, op = {}) { return () => { _uid = 0; return SVGW(bgPlain() + ell(540, 1760, 170, 18, '#000', 0, OUT, 'opacity=".3"') + place(fn(op), 540, 1760, 1500)); }; }
const stillBB = stillOne(bigBoss), stillBBold = stillOne(bigBoss, { old: true }), stillLiquid = stillOne(liquid), stillFox = stillOne(grayFox), stillMeryl = stillOne(meryl), stillOtacon = stillOne(otacon);
Object.assign(window, { stillBB, stillBBold, stillLiquid, stillFox, stillMeryl, stillOtacon });
