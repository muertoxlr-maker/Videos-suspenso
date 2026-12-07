// ===== Solid Snake (Metal Gear) · dibujo con el sistema de la skill (figura 1280x720: cx 640, coronilla 48, pies 708) =====
// Carga después de: rig.js (piel bronceada, traje y botas negras), cj.js, leon.js y comun.js.
// Detalle por capas (skill borninlore-propio §6b): cara con párpados, cejas, nariz con volumen, barba en dos capas;
// traje de infiltración con base + costuras + acolchado + arnés + cinturón de bolsas grandes + rodilleras + botas.
// Diseño propio con los rasgos del personaje (bandana azul marino con puntas largas, traje gris azulado, radio en la oreja).

const SUIT = '#56677a', SUITS = '#3c4a5a', SUITH = '#8296ac', SUITD = '#2c3744';
const STRP = '#1e2024', STRPH = '#3a3e46', METAL = '#c4cad2';
const BD = '#2a3550', BDS = '#1a2238', BDH = '#4c5a7c';
const HR = { joven: ['#4a3426', '#2e2018', '#6e5040'], adulto: ['#4a3426', '#2e2018', '#6e5040'], viejo: ['#c8c4bc', '#9a968e', '#ecE8e0'] };
const FACE_SN = 'M 640 58 C 612 58 598 76 598 102 C 598 126 601 146 608 160 C 616 172 628 179 640 180 C 652 179 664 172 672 160 C 679 146 682 126 682 102 C 682 76 668 58 640 58 Z';
const hsh = (i, s = 1) => { const v = Math.sin(i * 91.7 + s * 47.3) * 43758.5453; return v - Math.floor(v); };

// ---------- cabeza: capa de atrás (pelo de la nuca + puntas de la bandana, que se mecen con op.sway) ----------
function snakeBack(op = {}) {
  const [hc, hs] = HR[op.age || 'adulto'];
  let s = o('M 596 108 C 586 70 606 40 642 38 C 678 40 696 70 686 110 C 690 128 688 146 680 160 L 600 160 C 592 146 590 128 596 108 Z', hs, SW);
  if (op.bandana === false) return s;
  const sw = op.sway || 0;
  // dos puntas largas que salen del nudo (atrás, del lado derecho de la pantalla) y caen hacia el hombro
  s += g(`rotate(${(sw * 8).toFixed(2)} 684 92)`, o('M 680 86 C 706 96 724 124 732 168 C 734 182 730 196 724 206 L 712 200 C 716 168 708 132 684 104 Z', BDS, 2.4) + ln('M 692 104 C 708 126 716 156 716 190', '#121828', 1.6));
  s += g(`rotate(${(sw * 12).toFixed(2)} 684 96)`, o('M 682 94 C 712 108 738 144 750 196 C 754 214 752 230 746 242 L 734 236 C 738 200 724 152 686 112 Z', BD, 2.4) + ln('M 694 112 C 716 140 730 176 736 220', BDH, 1.6, 'opacity=".7"'));
  return s;
}

function snakeHead(op = {}) {
  const age = op.age || 'adulto', [hc, hs, hh] = HR[age], ey = 112 + (op.gy || 0), gx = op.gx || 0;
  let s = '';
  // orejas (la radio va en la oreja derecha de Snake = izquierda de la pantalla)
  for (const sg of [-1, 1]) {
    const x0 = 640 + sg * 41;
    s += o(`M ${x0} 106 C ${x0 + sg * 10} 101 ${x0 + sg * 14} 112 ${x0 + sg * 13} 123 C ${x0 + sg * 12} 134 ${x0 + sg * 5} 139 ${x0} 135 Z`, sg < 0 ? SKN : SKNS, 2.4) +
      ln(`M ${x0 + sg * 3} 112 C ${x0 + sg * 9} 115 ${x0 + sg * 9} 125 ${x0 + sg * 3} 130`, SKNL, 1.3);
  }
  if (op.radio !== false) s += o('M 596 114 L 604 112 L 606 128 L 598 130 Z', '#2a2c30', 1.6) + circ(600, 118, 1.6, '#7ad070');
  // cara: base + planos de sombra (lado derecho de la pantalla, pómulos, bajo la quijada) + brillo
  let fi = f('M 652 56 C 690 72 692 128 670 184 L 720 184 L 720 56 Z', SKNS, 'opacity=".42"');
  fi += f('M 604 128 C 610 144 618 154 628 160 C 620 150 612 140 608 126 Z', SKNS, 'opacity=".6"');
  fi += f('M 676 128 C 670 144 662 154 652 160 C 660 150 668 140 672 126 Z', SKNS, 'opacity=".65"');
  fi += f('M 612 164 C 622 176 632 181 640 181 C 648 181 658 176 668 164 C 656 172 648 174 640 174 C 632 174 624 172 612 164 Z', SKNL, 'opacity=".4"');
  fi += ell(618, 84, 14, 8, SKNH, 0, OUT, 'opacity=".45"') + ell(616, 134, 7, 4, SKNH, 0, OUT, 'opacity=".35"');
  // barba en dos capas: sombra base y luego trazos finos (el joven no tiene; el viejo la tiene blanca)
  const bc = age === 'viejo' ? '#e8e4dc' : '#2e2018';
  if (age !== 'joven') {
    const B = 'M 604 136 C 606 158 622 179 640 180 C 658 179 674 158 676 136 C 670 150 662 160 652 164 C 646 158 634 158 628 164 C 618 160 610 150 604 136 Z';
    fi += f(B, bc, `opacity="${age === 'viejo' ? 0.55 : 0.28}"`) + f('M 626 146 C 632 142 648 142 654 146 L 652 150 C 646 148 634 148 628 150 Z', bc, 'opacity=".3"');
    for (let i = 0; i < 46; i++) { const a = hsh(i, 2), b = hsh(i, 5), x = 606 + a * 68, y = 140 + b * 38; if (Math.abs(x - 640) > 34 - (y - 140) * 0.5 + 8) continue; if (y < 152 && Math.abs(x - 640) < 16) continue; fi += ln(`M ${x.toFixed(1)} ${y.toFixed(1)} l ${(hsh(i, 7) * 2 - 1).toFixed(1)} 2.6`, bc, 1, 'opacity=".55"'); }
  }
  if (age === 'viejo') fi += ln('M 614 74 C 628 70 652 70 666 74 M 618 82 C 630 79 650 79 662 82', SKNL, 1.3, 'opacity=".6"') + ln('M 604 116 l -6 -3 M 604 121 l -6 1 M 676 116 l 6 -3 M 676 121 l 6 1', SKNL, 1.3) + ln('M 626 136 C 620 146 620 154 624 160 M 654 136 C 660 146 660 154 656 160', SKNL, 1.5, 'opacity=".7"');
  s += o(FACE_SN, SKN, SW) + clip(uid('snf'), FACE_SN, fi);
  // cejas gruesas, el lado de adentro más bajo (mirada decidida)
  const bA = op.brow === 'soft' ? -3 : op.brow === 'angry' ? 5 : 3, BC = age === 'viejo' ? '#d8d4cc' : '#2a1c14';
  s += o(`M 605 ${ey - 13} C 613 ${ey - 18} 624 ${ey - 17} 634 ${ey - 11 + bA} L 632 ${ey - 6 + bA} C 624 ${ey - 11} 614 ${ey - 12} 606 ${ey - 8} Z`, BC, 1);
  s += o(`M 675 ${ey - 13} C 667 ${ey - 18} 656 ${ey - 17} 646 ${ey - 11 + bA} L 648 ${ey - 6 + bA} C 656 ${ey - 11} 666 ${ey - 12} 674 ${ey - 8} Z`, BC, 1);
  // ojos con párpado de arriba pesado, pliegue del párpado, iris gris azulado; parpadeo con op.blink (0 abierto, 1 cerrado)
  const bl = cl(op.blink || 0);
  const eye = (ex) => {
    const E = `M ${ex - 10} ${ey + 0.5} C ${ex - 5} ${ey - 4.6} ${ex + 5} ${ey - 4.8} ${ex + 10} ${ey - 0.5} C ${ex + 5} ${ey + 3.8} ${ex - 5} ${ey + 3.8} ${ex - 10} ${ey + 0.5} Z`;
    let e = o(E, '#f6f2ea', 1);
    e += clip(uid('sne'), E, circ(ex + gx, ey + 0.4, 3.8, '#5a7890') + circ(ex + gx, ey + 0.4, 1.8, '#0e141c') + circ(ex + gx + 1.2, ey - 0.8, 0.9, '#fff') +
      f(`M ${ex - 12} ${ey - 8} L ${ex + 12} ${ey - 8} L ${ex + 12} ${ey - 2.4 + bl * 7} L ${ex - 12} ${ey - 2.4 + bl * 7} Z`, SKNS));
    e += ln(`M ${ex - 11} ${ey + 0.8 + bl * 1.5} C ${ex - 5} ${ey - 5.6 + bl * 7} ${ex + 5} ${ey - 5.8 + bl * 7} ${ex + 11} ${ey - 0.8 + bl * 1.5}`, OUT, 2.8);
    e += ln(`M ${ex - 8} ${ey - 8} C ${ex - 3} ${ey - 10.5} ${ex + 4} ${ey - 10.5} ${ex + 9} ${ey - 7.5}`, SKNL, 1.2, 'opacity=".7"');
    e += ln(`M ${ex - 7} ${ey + 6} C ${ex - 2} ${ey + 7.6} ${ex + 3} ${ey + 7.6} ${ex + 7} ${ey + 5.6}`, SKNL, 1, 'opacity=".6"');
    return e;
  };
  s += eye(621) + eye(659);
  // nariz recta con volumen: puente, punta, aletas y sombra debajo
  s += ln('M 646 112 C 648 124 651 133 650 139', SKNS, 2) + f('M 633 142 C 637 146 645 146 649 142 C 645 144 637 144 633 142 Z', SKNL, 'opacity=".6"') +
    ln('M 632 138 C 630 142 633 145 637 144 M 649 138 C 652 142 649 145 645 144', SKNL, 1.6) + ell(641, 136, 4, 2.4, SKNH, 0, OUT, 'opacity=".5"');
  // boca firme con labio de abajo sombreado; bigote blanco del viejo encima
  const mo = op.mouth || 'flat';
  if (mo === 'open') s += o('M 630 155 C 634 164 646 164 650 155 C 644 157 636 157 630 155 Z', '#6a2a22', 1.6);
  else if (mo === 'smile') s += ln('M 629 155 C 636 159 645 159 652 153', SKNL, 2.2);
  else s += ln('M 629 155 C 636 156.5 645 156.5 652 154.5', '#7a4a3a', 2.2) + ln('M 633 161 C 638 162.6 643 162.6 648 161', SKNS, 1.4, 'opacity=".8"');
  if (age === 'viejo') s += o('M 622 152 C 628 144 636 144 640 148 C 644 144 652 144 658 152 C 660 158 656 160 652 156 C 646 152 634 152 628 156 C 624 160 620 158 622 152 Z', '#ece8e0', 1.6) + ln('M 628 150 l 2 4 M 634 148 l 1 5 M 646 148 l -1 5 M 652 150 l -2 4', '#b8b4ac', 1);
  // pelo de arriba en mechones (sale por encima y por debajo de la bandana)
  const top = op.bandana === false
    ? 'M 598 106 C 588 70 604 42 640 40 C 676 42 694 70 682 106 C 678 96 672 90 662 88 C 652 92 646 93 640 91 C 632 93 624 92 618 88 C 608 90 602 96 598 106 Z'
    : 'M 598 100 C 588 68 604 40 640 38 C 676 40 694 68 682 100 L 676 86 C 660 78 620 78 604 86 Z';
  s += o(top, hc, SW) + clip(uid('snh'), top, f('M 664 36 C 696 52 700 92 690 104 L 720 104 L 720 36 Z', hs, 'opacity=".6"') +
    (op.bandana === false ? ln('M 612 86 C 614 70 624 56 640 50 M 626 90 C 628 74 636 62 652 56 M 650 90 C 652 76 662 66 676 70', hh, 2) : '') + ln('M 612 70 C 618 56 628 48 640 46 M 626 72 C 632 60 642 54 654 52 M 646 72 C 654 62 664 58 674 60', hh, 2.2) + ln('M 606 80 C 610 70 614 64 620 60 M 664 76 C 670 70 676 70 680 74', hs, 1.8));
  if (op.bandana !== false) for (const [x, l] of [[616, 48], [634, 42], [652, 43], [668, 50]]) s += o(`M ${x - 8} ${l + 8} C ${x - 6} ${l} ${x - 2} ${l - 3} ${x + 3} ${l - 2} C ${x + 1} ${l + 2} ${x + 3} ${l + 6} ${x + 6} ${l + 8} Z`, hc, 1.6);
  // fleco corto que asoma bajo la bandana (no tapa las cejas)
  if (op.bandana !== false) s += o('M 602 94 C 604 102 608 107 613 107 C 613 101 616 98 621 96 C 624 103 630 107 637 105 C 637 100 641 97 646 96 C 651 103 657 106 663 104 C 663 100 667 97 672 96 C 674 101 676 104 679 104 L 679 94 Z', hc, 1.8) + ln('M 616 99 C 616 102 617 104 618 105 M 650 99 C 652 102 655 104 658 104', hh, 1.3);
  // patillas
  for (const sg of [-1, 1]) s += o(`M ${640 + sg * 40} 98 L ${640 + sg * 41} 120 L ${640 + sg * 37} 120 L ${640 + sg * 36} 100 Z`, hc, 1.6);
  if (op.bandana !== false) {
    // bandana: banda con dos tonos, pliegues de tela y el nudo atrás a un lado
    const BAND = 'M 597 84 C 618 74 662 74 683 84 L 684 100 C 662 90 618 90 596 100 Z';
    s += o(BAND, BD, SW) + clip(uid('snb'), BAND, f('M 650 70 L 690 70 L 690 104 L 650 104 Z', BDS, 'opacity=".7"') + ln('M 602 88 C 620 81 640 80 660 81', BDH, 2) + ln('M 618 86 L 616 96 M 640 84 L 640 94 M 664 86 L 666 96', BDS, 1.4));
    s += o('M 680 84 C 690 82 696 88 694 96 C 692 102 684 104 680 100 Z', BDS, 2.2);
  }
  return s;
}

// ---------- torso: traje de infiltración por capas ----------
function snakeTorso(op = {}) {
  const C = op.suit || [SUIT, SUITS, SUITH, SUITD];
  const T = 'M 604 204 C 622 200 658 200 676 204 C 696 210 714 218 724 230 C 734 246 726 266 713 282 C 706 304 702 326 700 344 L 580 344 C 578 326 574 304 567 282 C 554 266 546 246 556 230 C 566 218 584 210 604 204 Z';
  const gid = uid('sng');
  // 1) base con sombreado tipo cel (luz a la izquierda de la pantalla) y brillo con degradado suave
  let inner = `<defs><linearGradient id="${gid}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".28"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>`;
  inner += f('M 660 200 C 712 222 718 300 700 350 L 760 350 L 760 200 Z', C[1], 'opacity=".75"') + rect(550, 200, 120, 150, `url(#${gid})`);
  // 2) costuras, paneles, cierre al centro y acanalado del abdomen
  inner += ln('M 584 232 C 600 262 606 300 604 344 M 696 232 C 680 262 674 300 676 344', C[3], 2.2) + ln('M 640 214 L 640 344', C[3], 3);
  for (let y = 222; y < 340; y += 7) inner += ln(`M 637 ${y} L 643 ${y}`, C[2], 1.2, 'opacity=".7"');
  for (let y = 300; y < 340; y += 8) inner += ln(`M 606 ${y} L 632 ${y} M 648 ${y} L 674 ${y}`, C[3], 1.4, 'opacity=".55"');
  let s = o(T, C[0], SW) + clip(uid('snt'), T, inner);
  // 3) acolchado: hombreras redondas
  for (const sg of [-1, 1]) s += o(`M ${640 + sg * 56} 214 C ${640 + sg * 84} 206 ${640 + sg * 104} 216 ${640 + sg * 108} 242 C ${640 + sg * 92} 238 ${640 + sg * 72} 236 ${640 + sg * 58} 234 Z`, sg < 0 ? C[0] : C[1], 2.4) + ln(`M ${640 + sg * 66} 220 C ${640 + sg * 84} 216 ${640 + sg * 96} 222 ${640 + sg * 100} 234`, sg < 0 ? C[2] : C[3], 1.4);
  // 4) arnés: dos tirantes negros con hebillas y una correa al pecho
  for (const sg of [-1, 1]) s += o(`M ${640 + sg * 30} 208 L ${640 + sg * 44} 208 L ${640 + sg * 40} 340 L ${640 + sg * 26} 340 Z`, STRP, 2) + ln(`M ${640 + sg * 34} 212 L ${640 + sg * 31} 336`, STRPH, 1.2);
  s += o('M 604 266 L 676 266 L 676 278 L 604 278 Z', STRP, 2) + o('M 632 262 L 648 262 L 648 282 L 632 282 Z', METAL, 1.8) + ln('M 636 268 L 644 268 M 636 276 L 644 276', '#7a828c', 1.2);
  for (const sg of [-1, 1]) s += o(`M ${640 + sg * 31} 236 L ${640 + sg * 43} 236 L ${640 + sg * 43} 246 L ${640 + sg * 31} 246 Z`, METAL, 1.4);
  // pantalón de la cadera (une con las piernas)
  const P = 'M 576 360 L 704 360 L 712 452 L 652 456 L 640 420 L 628 456 L 568 452 Z';
  s += f(P, C[0]) + ln('M 576 360 L 568 452 M 704 360 L 712 452', OUT, SW) + ln('M 628 456 L 640 420 L 652 456', OUT, SW * 0.8) + clip(uid('snp'), P, f('M 662 356 L 720 356 L 720 460 L 668 460 Z', C[1], 'opacity=".65"'));
  // 5) cinturón ancho con pocas bolsas grandes
  s += o('M 572 336 C 610 344 670 344 708 336 L 710 364 C 670 372 610 372 570 364 Z', STRP, 2.4) + ln('M 576 342 C 612 349 668 349 704 342', STRPH, 1.4) + o('M 630 342 L 650 342 L 650 366 L 630 366 Z', METAL, 1.8);
  for (const x of [582, 670]) s += o(`M ${x} 352 L ${x + 30} 352 L ${x + 30} 394 C ${x + 30} 398 ${x} 398 ${x} 394 Z`, '#3a4048', 2.2) + o(`M ${x - 2} 350 L ${x + 32} 350 L ${x + 32} 366 C ${x + 22} 370 ${x + 8} 370 ${x - 2} 366 Z`, '#2a2e34', 2) + circ(x + 15, 362, 2.4, METAL);
  // 3b) cuello alto acolchado (encima de todo el torso)
  s += o('M 608 192 C 622 200 658 200 672 192 L 678 214 C 662 224 618 224 602 214 Z', C[0], 2.6) + ln('M 612 202 C 626 210 654 210 668 202', C[3], 1.4) + ln('M 616 196 L 614 214 M 628 200 L 627 220 M 640 201 L 640 221 M 652 200 L 653 220 M 664 196 L 666 214', C[1], 1.2, 'opacity=".8"');
  return s;
}
// piernas: traje con correa y funda en el muslo derecho de Snake (izquierda de la pantalla), rodilleras con remaches y botas
function snakeLeg(side, deg = 0, op = {}) {
  const C = op.suit || [SUIT, SUITS, SUITH, SUITD];
  const hip = side < 0 ? LK.hipL : LK.hipR, kx = hip[0] + (side < 0 ? -2 : 2);
  let gr = o(`M ${kx - 26} 466 L ${kx + 26} 466 L ${kx + 25} 478 L ${kx - 25} 478 Z`, STRP, 1.8);
  if (side < 0 && op.holster !== false) gr += o(`M ${kx - 20} 470 L ${kx + 8} 470 L ${kx + 6} 528 C ${kx} 534 ${kx - 16} 534 ${kx - 20} 528 Z`, '#2e3238', 2.2) + o(`M ${kx - 16} 456 L ${kx + 2} 456 L ${kx + 2} 472 L ${kx - 16} 472 Z`, '#3a2a22', 1.8) + ln(`M ${kx - 18} 500 L ${kx + 6} 500`, STRPH, 1.4);
  gr += o(`M ${kx - 24} 536 C ${kx - 26} 556 ${kx - 22} 574 ${kx - 16} 580 L ${kx + 16} 580 C ${kx + 22} 574 ${kx + 26} 556 ${kx + 24} 536 C ${kx + 10} 530 ${kx - 10} 530 ${kx - 24} 536 Z`, '#3a4048', 2.4) +
    ln(`M ${kx - 16} 542 C ${kx - 6} 538 ${kx + 6} 538 ${kx + 14} 542`, '#5a626c', 1.4) + circ(kx - 15, 548, 2.2, METAL) + circ(kx + 15, 548, 2.2, METAL) + circ(kx - 13, 570, 2.2, METAL) + circ(kx + 13, 570, 2.2, METAL);
  gr += ln(`M ${kx - 20} 600 L ${kx + 20} 604`, STRP, 5) + o(`M ${kx - 5} 598 L ${kx + 5} 598 L ${kx + 5} 608 L ${kx - 5} 608 Z`, METAL, 1.2);
  return linkLeg(side, deg, { pant: C[0], pantS: C[1] }) + g(`rotate(${deg} ${hip[0]} ${hip[1]})`, gr);
}
// brazos: manga del traje, codera acolchada y guante negro
function snakeArm(A, op = {}) {
  const C = op.suit || [SUIT, SUITS, SUITH, SUITD];
  let s = linkArm(A, Object.assign({}, op, { bare: false, sleeve: C[0], sleeveS: C[1], glove: '#1e2024' }));
  if (op.part !== 'upper') s += ell(A.el[0].toFixed(1), A.el[1].toFixed(1), 15, 13, '#3a4048', 2.2) + circ((A.el[0] - 4).toFixed(1), (A.el[1] - 4).toFixed(1), 3, '#5a626c');
  return s;
}
// SOCOM de perfil en la mano derecha de Snake (izquierda de la pantalla), cañón al piso
const snakeGun = (AL) => { const c = add(AL.wr, dirA(AL.fAng), 26); return g(`translate(${c[0].toFixed(1)} ${c[1].toFixed(1)}) rotate(${(AL.fAng + 105).toFixed(1)}) scale(1 -1)`, pistolSide(1.0)); };
function snake(op = {}) {
  const h = Object.assign({ age: 'adulto' }, op.head || {}), suit = op.suit;
  return linkFigure(Object.assign({
    headFn: (hh) => snakeHead(hh), backHair: () => snakeBack(h), torso: () => snakeTorso({ suit }),
    legFn: (sd, d) => snakeLeg(sd, d, { suit, holster: op.holster }), armFn: (A, o2) => snakeArm(A, Object.assign({}, o2, { suit })),
    noGlove: false, gloveC: ['#1e2024', '#121316'], headScale: 1.05,
    L: { u: 16, f: 30, hand: 'fist' }, R: { u: -14, f: -10, hand: 'fist' }, legs: [5, -5],
    mid: op.gun === false ? null : snakeGun,
  }, op, { head: h }));
}
const OLD_SUIT = ['#4e524c', '#363a36', '#727870', '#262a26'];
const oldSnake = (op = {}) => snake(Object.assign({ suit: OLD_SUIT }, op, { head: Object.assign({ age: 'viejo', brow: 'soft', bandana: false }, op.head || {}) }));

// ---------- fondos ----------
// base militar de noche: cielo, hangares, torre con reflector que barre, malla ciclónica, cajas, piso mojado, neblina
function bgBase(T = 0) {
  let s = sky3('#070c18', '#142238', '#22324a');
  for (let i = 0; i < 30; i++) s += circ((hsh(i, 3) * 1080).toFixed(0), (hsh(i, 4) * 700).toFixed(0), (1 + hsh(i, 6) * 1.6).toFixed(1), '#dfe8ff', 0, OUT, `opacity="${(0.3 + hsh(i, 8) * 0.4).toFixed(2)}"`);
  // hangares lejanos (capa de atrás)
  s += f('M 0 1100 L 0 960 C 120 900 260 900 380 960 L 380 1100 Z M 700 1100 L 700 980 C 800 930 960 930 1080 980 L 1080 1100 Z', '#1a2638') + f('M 60 1100 L 60 1010 L 120 1010 L 120 1100 Z M 780 1100 L 780 1020 L 840 1020 L 840 1100 Z', '#ffd27a', 'opacity=".35"');
  // torre de vigilancia con reflector (capa media)
  const tx = 880;
  s += ln(`M ${tx - 60} 1260 L ${tx - 30} 760 M ${tx + 60} 1260 L ${tx + 30} 760 M ${tx - 52} 1120 L ${tx + 52} 980 M ${tx + 52} 1120 L ${tx - 52} 980 M ${tx - 44} 980 L ${tx + 44} 980`, '#2a3442', 10);
  s += o(`M ${tx - 70} 700 L ${tx + 70} 700 L ${tx + 70} 770 L ${tx - 70} 770 Z`, '#2e3a4a', 4) + o(`M ${tx - 86} 700 L ${tx} 650 L ${tx + 86} 700 Z`, '#222c3a', 4) + rect(tx - 50, 716, 100, 34, '#3a4a5e', 3);
  const ang = 160 + 22 * Math.sin(T * 0.6), gid = uid('rf');
  s += `<defs><linearGradient id="${gid}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff6d0" stop-opacity=".55"/><stop offset="1" stop-color="#fff6d0" stop-opacity="0"/></linearGradient></defs>`;
  s += g(`translate(${tx - 40} 730) rotate(${ang.toFixed(2)})`, f('M 0 -14 L 900 -150 L 900 150 L 0 14 Z', `url(#${gid})`));
  s += circ(tx - 40, 730, 18, '#fff6d0', 3);
  // malla ciclónica con postes y alambre de púas
  const fy = 1150, fh = 260;
  s += f(`M 0 ${fy} L 1080 ${fy} L 1080 ${fy + fh} L 0 ${fy + fh} Z`, '#0e1624', 'opacity=".35"');
  let mesh = ''; for (let x = -300; x < 1200; x += 34) mesh += `M ${x} ${fy} l ${fh} ${fh} M ${x + fh} ${fy} l ${-fh} ${fh} `;
  s += clip(uid('ms'), `M 0 ${fy} L 1080 ${fy} L 1080 ${fy + fh} L 0 ${fy + fh} Z`, ln(mesh, '#5a6a7e', 1.6, 'opacity=".55"'));
  for (let x = 40; x < 1080; x += 250) s += o(`M ${x - 7} ${fy - 30} L ${x + 7} ${fy - 30} L ${x + 7} ${fy + fh} L ${x - 7} ${fy + fh} Z`, '#3a4658', 3);
  s += ln(`M 0 ${fy - 20} L 1080 ${fy - 20}`, '#4a5668', 3) + [...Array(30)].map((_, i) => ln(`M ${i * 37} ${fy - 26} l 8 12 M ${i * 37 + 8} ${fy - 26} l -8 12`, '#4a5668', 2)).join('');
  // piso de concreto mojado con charcos que reflejan el reflector
  s += rect(0, fy + fh, 1080, 1920 - fy - fh, '#1c2430') + ln(`M 0 ${fy + fh + 2} L 1080 ${fy + fh + 2}`, OUT, 4);
  for (let i = 0; i < 6; i++) s += ln(`M 0 ${1480 + i * 80} L 1080 ${1480 + i * 80}`, '#141a24', 3);
  s += ell(300, 1760, 180, 26, '#3a4a62', 0, OUT, 'opacity=".6"') + ell(820, 1700, 140, 20, '#3a4a62', 0, OUT, 'opacity=".55"') + ell(300, 1756, 90, 8, '#9aaecc', 0, OUT, 'opacity=".35"');
  // cajas militares apiladas a la izquierda (capa de enfrente): tablas, refuerzos en las esquinas y esténcil de líneas
  const crate = (x, y, w, h) => o(`M ${x} ${y} L ${x + w} ${y} L ${x + w} ${y + h} L ${x} ${y + h} Z`, '#4a5a3a', 4) + clip(uid('cr'), `M ${x} ${y} L ${x + w} ${y} L ${x + w} ${y + h} L ${x} ${y + h} Z`, f(`M ${x + w * 0.62} ${y} L ${x + w} ${y} L ${x + w} ${y + h} L ${x + w * 0.62} ${y + h} Z`, '#34422a', 'opacity=".7"') +
    ln(`M ${x} ${y + h / 3} L ${x + w} ${y + h / 3} M ${x} ${y + 2 * h / 3} L ${x + w} ${y + 2 * h / 3}`, '#2e3a24', 2.4) + ln(`M ${x + 8} ${y + 8} L ${x + w - 8} ${y + h - 8}`, '#3a4a2e', 8)) +
    [[x, y], [x + w - 16, y], [x, y + h - 16], [x + w - 16, y + h - 16]].map(([a, b]) => rect(a, b, 16, 16, '#2a2e30', 2)).join('') + rect(x + w * 0.2, y + h * 0.42, w * 0.3, h * 0.14, '#e8e0c0', 0, 2, 'opacity=".55"');
  s += crate(-40, 1420, 260, 220) + crate(10, 1240, 200, 180) + crate(150, 1500, 160, 140);
  // neblina baja que se mueve despacio
  for (let i = 0; i < 4; i++) s += ell((((T * 18 + i * 300) % 1400) - 160).toFixed(0), 1430 + i * 30, 320, 40, '#8aa0c0', 0, OUT, 'opacity=".09"');
  return s;
}
// laboratorio secreto: azulejo frío, monitores, cables y dos incubadoras
function bgLab(T = 0) {
  let s = rect(0, 0, 1080, 1920, '#a8c4c8');
  for (let y = 0; y < 1380; y += 60) s += ln(`M 0 ${y} L 1080 ${y}`, '#8eacb2', 2);
  for (let x = 0; x < 1080; x += 60) s += ln(`M ${x} 0 L ${x} 1380`, '#8eacb2', 2);
  // monitores con señales que se mueven
  for (const [x, y] of [[90, 760], [820, 720]]) {
    s += o(`M ${x} ${y} L ${x + 180} ${y} L ${x + 180} ${y + 130} L ${x} ${y + 130} Z`, '#2a3036', 5) + rect(x + 14, y + 14, 152, 102, '#0e2a1e', 2);
    let p = `M ${x + 18} ${y + 70}`; for (let i = 0; i <= 28; i++) { const xx = x + 18 + i * 5.2, k = ((i + Math.floor(T * 8)) % 14); p += ` L ${xx.toFixed(1)} ${(y + 70 - (k === 6 ? 34 : k === 7 ? -18 : 0)).toFixed(1)}`; }
    s += ln(p, '#5af08a', 3) + o(`M ${x + 70} ${y + 130} L ${x + 110} ${y + 130} L ${x + 120} ${y + 200} L ${x + 60} ${y + 200} Z`, '#3a4248', 4);
  }
  s += ln('M 180 960 C 220 1100 300 1180 380 1220 M 910 920 C 880 1080 800 1170 720 1220', '#2a3036', 8);
  // lámpara de techo
  s += o('M 380 700 L 700 700 L 700 1100 L 380 1100 Z', '#eef4f4', 5) + rect(380, 700, 320, 50, '#3a6a8a', 0) + ln('M 380 750 L 700 750', OUT, 4);
  for (let i = 0; i <= 12; i++) { const y = 780 + i * 25, a = Math.sin(i * 0.7 + T), b = -a; s += ln(`M ${540 + a * 70} ${y} L ${540 + b * 70} ${y}`, '#9ab0bc', 3) + circ((540 + a * 70).toFixed(1), y, 9, '#e8604a', 2.4) + circ((540 + b * 70).toFixed(1), y, 9, '#4a9ae0', 2.4); }
  s += f('M 0 0 L 1080 0 L 1080 600 L 0 600 Z', '#ffffff', 'opacity=".06"');
  // piso
  s += rect(0, 1380, 1080, 540, '#5e6e74') + ln('M 0 1382 L 1080 1382', OUT, 5) + [...Array(6)].map((_, i) => ln(`M ${i * 220 - 40} 1380 L ${i * 260 - 260} 1920`, '#4e5c62', 3)).join('');
  return s;
}
// incubadora: base de metal con patas y luces, colchón y domo de vidrio con brillo
function incubator(x, y, k = 1, inner = '') {
  let s = '';
  s += o(`M ${x - 200} ${y + 60} L ${x + 200} ${y + 60} L ${x + 180} ${y + 160} L ${x - 180} ${y + 160} Z`, '#c8d0d6', 5) + ln(`M ${x - 190} ${y + 92} L ${x + 190} ${y + 92}`, '#9aa4ac', 3) +
    circ(x - 140, y + 126, 9, '#5af08a', 3) + circ(x - 110, y + 126, 9, '#f0c040', 3) + rect(x + 60, y + 110, 90, 30, '#2a3036', 3);
  for (const sx of [-150, 150]) s += o(`M ${x + sx - 12} ${y + 160} L ${x + sx + 12} ${y + 160} L ${x + sx + 12} ${y + 330} L ${x + sx - 12} ${y + 330} Z`, '#9aa4ac', 4) + ell(x + sx, y + 340, 26, 10, '#2a3036', 3);
  s += o(`M ${x - 190} ${y + 30} L ${x + 190} ${y + 30} L ${x + 190} ${y + 64} L ${x - 190} ${y + 64} Z`, '#eaf2f6', 4);
  s += inner;
  const D = `M ${x - 196} ${y + 62} L ${x - 196} ${y - 60} C ${x - 196} ${y - 170} ${x + 196} ${y - 170} ${x + 196} ${y - 60} L ${x + 196} ${y + 62} Z`;
  s += o(D, '#d8f0ff', 5, OUT, 'fill-opacity=".22"') + ln(`M ${x - 160} ${y - 40} C ${x - 160} ${y - 110} ${x - 100} ${y - 140} ${x - 40} ${y - 146}`, '#ffffff', 8, 'opacity=".7"') +
    ln(`M ${x + 150} ${y + 20} L ${x + 150} ${y - 40}`, '#ffffff', 5, 'opacity=".5"') + o(`M ${x - 196} ${y + 40} L ${x + 196} ${y + 40}`, 'none', 3);
  return k === 1 ? s : g(`translate(${x} ${y}) scale(${k}) translate(${-x} ${-y})`, s);
}
// bebé acostado envuelto en una cobija, con mechón castaño
function labBaby(x, y, k = 1, op = {}) {
  let s = o(`M ${x - 120} ${y + 10} C ${x - 120} ${y - 40} ${x + 60} ${y - 46} ${x + 110} ${y - 20} C ${x + 130} ${y} ${x + 120} ${y + 40} ${x + 90} ${y + 44} L ${x - 90} ${y + 44} C ${x - 116} ${y + 40} ${x - 122} ${y + 28} ${x - 120} ${y + 10} Z`, op.blanket || '#e8eef8', 4.5) +
    ln(`M ${x - 30} ${y - 30} C ${x - 20} ${y} ${x - 20} ${y + 20} ${x - 30} ${y + 44} M ${x + 30} ${y - 34} C ${x + 44} ${y} ${x + 44} ${y + 20} ${x + 34} ${y + 44}`, op.blanketS || '#b8c4d8', 3);
  const hx = x - 112, hy = y - 4;
  s += o(`M ${hx} ${hy - 50} C ${hx - 46} ${hy - 50} ${hx - 60} ${hy - 14} ${hx - 56} ${hy + 12} C ${hx - 52} ${hy + 44} ${hx - 22} ${hy + 56} ${hx + 6} ${hy + 50} C ${hx + 40} ${hy + 42} ${hx + 50} ${hy + 10} ${hx + 44} ${hy - 18} C ${hx + 38} ${hy - 42} ${hx + 20} ${hy - 50} ${hx} ${hy - 50} Z`, '#f2c8a4', 4.5);
  s += ell(hx - 30, hy + 20, 9, 5, '#f09a80', 0, OUT, 'opacity=".5"') + ell(hx + 24, hy + 18, 9, 5, '#f09a80', 0, OUT, 'opacity=".5"');
  if (op.open) s += circ(hx - 14, hy + 2, 5, '#2a3a4a') + circ(hx + 14, hy + 2, 5, '#2a3a4a') + circ(hx - 12, hy, 1.6, '#fff') + circ(hx + 16, hy, 1.6, '#fff');
  else s += ln(`M ${hx - 22} ${hy + 2} C ${hx - 18} ${hy + 7} ${hx - 10} ${hy + 7} ${hx - 6} ${hy + 2} M ${hx + 6} ${hy + 2} C ${hx + 10} ${hy + 7} ${hx + 18} ${hy + 7} ${hx + 22} ${hy + 2}`, '#3a2418', 3);
  s += ln(`M ${hx - 4} ${hy + 30} C ${hx} ${hy + 34} ${hx + 6} ${hy + 34} ${hx + 8} ${hy + 30}`, '#a0604a', 2.6);
  s += o(`M ${hx - 10} ${hy - 50} C ${hx - 4} ${hy - 66} ${hx + 14} ${hy - 68} ${hx + 18} ${hy - 56} C ${hx + 8} ${hy - 60} ${hx + 2} ${hy - 56} ${hx} ${hy - 48} Z`, '#5a3e2c', 2.6);
  // pulsera de laboratorio con número
  s += o(`M ${x + 70} ${y + 6} L ${x + 120} ${y + 6} L ${x + 120} ${y + 26} L ${x + 70} ${y + 26} Z`, '#ffffff', 3) + `<text x="${x + 95}" y="${y + 22}" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="16" fill="#1c1816">${op.tag || 'N.º 1'}</text>`;
  return k === 1 ? s : g(`translate(${x} ${y}) scale(${k}) translate(${-x} ${-y})`, s);
}
// cementerio de lápidas blancas en filas, cielo nublado, pasto y árbol seco
function bgCemetery(T = 0) {
  let s = sky3('#7a8494', '#a8b0b8', '#d8d6cc');
  for (let i = 0; i < 5; i++) s += ell((((T * 10 + i * 260) % 1400) - 160).toFixed(0), 200 + i * 90, 260, 50, '#e8e8e8', 0, OUT, 'opacity=".35"');
  s += f('M 0 1100 C 200 1060 400 1080 600 1060 C 800 1040 960 1070 1080 1060 L 1080 1920 L 0 1920 Z', '#6a8a5a') + ln('M 0 1100 C 200 1060 400 1080 600 1060 C 800 1040 960 1070 1080 1060', OUT, 4);
  // árbol seco a la derecha
  s += o('M 930 1090 C 924 960 930 860 950 780 L 966 780 C 960 860 958 960 966 1090 Z', '#3a2e26', 4) + ln('M 952 860 C 900 820 870 780 850 720 M 958 820 C 1000 780 1030 740 1050 690 M 948 780 C 940 730 944 690 960 650 M 880 790 L 850 780', '#3a2e26', 8);
  // filas de lápidas blancas que se achican hacia atrás
  for (const [y, k, n] of [[1110, 0.45, 12], [1180, 0.6, 9], [1270, 0.8, 7]]) for (let i = 0; i < n; i++) {
    const x = 60 + i * (1000 / (n - 1)) + (y % 2 ? 20 : 0), w = 60 * k, h = 110 * k;
    if (Math.abs(x - 540) < 120 * k && k > 0.7) continue;
    s += o(`M ${x - w / 2} ${y} L ${x - w / 2} ${y - h + w / 2} C ${x - w / 2} ${y - h} ${x + w / 2} ${y - h} ${x + w / 2} ${y - h + w / 2} L ${x + w / 2} ${y} Z`, '#f2f0ea', 3) + f(`M ${x + w * 0.1} ${y - h + 6} L ${x + w / 2} ${y - h + w / 2} L ${x + w / 2} ${y} L ${x + w * 0.1} ${y} Z`, '#c8c6be', 'opacity=".6"');
  }
  s += [...Array(30)].map((_, i) => ln(`M ${(hsh(i, 1) * 1080).toFixed(0)} ${(1300 + hsh(i, 2) * 600).toFixed(0)} l 4 -16 m 4 16 l 2 -12`, '#4e6e42', 3)).join('');
  return s;
}

// ---------- fotos para aprobar ----------
const SVGW = (s) => `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="0 0 1080 1920">${s}</svg>`;
function stillHook(T = 2) {
  _uid = 0;
  let s = bgBase(T) + ell(560, 1660, 170, 18, '#000', 0, OUT, 'opacity=".4"') + place(snake({ head: { sway: 0.4 } }), 560, 1660, 1000);
  s += nameBanner(T, -1, 540, 220, 'SOLID SNAKE', 640) + gameTitle2(T, -1, 540, 420, 'METAL', 'GEAR', [[-140, -8, 26], [-20, -8, 38], [110, -8, 22], [-60, 104, 30], [50, 104, 22]]);
  return SVGW(s);
}
function stillBaby(T = 9) {
  _uid = 0;
  let s = bgLab(T);
  s += incubator(290, 1280, 1.18, labBaby(300, 1290, 1.2, { open: true, tag: 'N.º 1' })) + incubator(810, 1280, 1.18, labBaby(820, 1290, 1.2, { tag: 'N.º 2', blanket: '#f0e8e0', blanketS: '#c8b8ac' }));
  s += chip2(T, 1, 290, 1760, 'TÚ', 'a los 0 años', 220) + chip2(T, 1, 810, 1760, '¿?', 'en la incubadora de al lado', 380);
  s += g('translate(0 0)', checklist(T, 540, 300, 'LO QUE TIENES', [{ t: 'BANDANA', at: 1, strike: 1.2 }, { t: 'PISTOLA', at: 1, strike: 1.2 }, { t: 'CAJA DE CARTÓN', at: 1, strike: 1.2 }]));
  s += badge(T, 1, 'LABORATORIO SECRETO · 1972');
  return SVGW(s);
}
function stillOld(T = 3) {
  _uid = 0;
  let s = bgCemetery(T) + ell(540, 1640, 160, 16, '#000', 0, OUT, 'opacity=".3"') + place(oldSnake({ gun: false, head: { sway: -0.3 }, L: { u: 8, f: 4, hand: 'fist' }, R: { u: -8, f: -4, hand: 'fist' } }), 540, 1640, 980);
  s += chip2(T, 1, 540, 300, 'OLD SNAKE', '42 años', 360);
  return SVGW(s);
}
function stillCover(T = 2) {
  _uid = 0;
  let s = bgBase(T) + ell(540, 1800, 200, 20, '#000', 0, OUT, 'opacity=".4"');
  // pose de acción: pistola arriba, lista, en su mano derecha; la otra mano abierta hacia adelante
  s += place(snake({ head: { sway: 0.8, brow: 'angry' }, L: { u: 40, f: 170, hand: 'fist' }, R: { u: -24, f: 30, hand: 'fist' }, legs: [12, -12],
    mid: (AL) => { const c = add(AL.wr, dirA(AL.fAng), 26); return g(`translate(${c[0].toFixed(1)} ${c[1].toFixed(1)}) rotate(${(AL.fAng + 60).toFixed(1)}) scale(1 -1)`, pistolSide(1.0)); } }), 540, 1800, 1180);
  s += title(540, 250, 104, '¿Y SI NACIERAS', '#fbf6ec', 16) + title(540, 370, 120, 'COMO SNAKE?', '#f2c230', 18);
  return SVGW(s);
}
