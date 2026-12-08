
// ===== Solid Snake (Metal Gear) · dibujo con el sistema de la skill (figura 1280x720: cx 640, coronilla 48, pies 708) =====
// Carga después de: rig.js (piel bronceada, traje y botas negras), cj.js, leon.js y comun.js.
// v2 (comparado con la foto del juego, skill borninlore-propio §6c): traje gris carbón azulado, cuello alto, pecho acolchado,
// abdomen en cuadros, arnés con hebilla, cinturón con 4 bolsas, correas en la entrepierna y los muslos, funda en el muslo derecho,
// rodilleras grises grandes, franjas claras en los brazos, guantes negros completos, bandana con puntas largas al viento.
// Cara con sombra dura de un lado (cel), cejas pesadas, ojos entrecerrados y boca seria. Proporciones más realistas (headScale .92).

const SUIT_A = ['#3e4a5a', '#2a3340', '#6a7e96', '#1c232c', '#56667c', '#3e4a5c']; // base, sombra, luz, costura, pantalón, sombra pantalón
const STRP = '#17191d', STRPH = '#34383f', METAL = '#c4cad2', STRIPE = '#8ea4bc', GL = '#202328', GLS = '#121417';
const KP = '#8e98a4', KPS = '#66707c', KPH = '#c2cad2';
const BD = '#28324a', BDS = '#181f30', BDH = '#4a5878';
const HR = { joven: ['#3e2c20', '#241812', '#664836'], adulto: ['#3e2c20', '#241812', '#664836'], viejo: ['#c8c4bc', '#9a968e', '#ece8e0'] };
const FACE_SN = 'M 640 58 C 612 58 598 76 598 102 C 598 128 600 148 606 162 C 613 173 626 180 640 181 C 654 180 667 173 674 162 C 680 148 682 128 682 102 C 682 76 668 58 640 58 Z';
const hsh = (i, s = 1) => { const v = Math.sin(i * 91.7 + s * 47.3) * 43758.5453; return v - Math.floor(v); };
const mir = (d) => d.replace(/(-?\d+\.?\d*) (-?\d+\.?\d*)/g, (m, x, y) => `${(1280 - +x).toFixed(1)} ${y}`); // espejo en x alrededor de 640
const band = (p, ang, w, h, col, sw = 1.6) => g(`translate(${p[0].toFixed(1)} ${p[1].toFixed(1)}) rotate(${ang.toFixed(1)})`, rect(-w / 2, -h / 2, w, h, col, sw, 2));

// ---------- puntas de la bandana: op.wind 0 = cuelgan, 1 = horizontales al viento; op.sway las mece ----------
function bandTails(kx, ky, op = {}, back = false) {
  const wnd = op.wind == null ? 0.85 : op.wind, sw = op.sway || 0, T = op.T || 0;
  const wv = (k) => (Math.sin(T * 5 + k) * 6 * wnd).toFixed(1);
  const t1 = `M ${kx} ${ky - 6} C ${kx + 60} ${ky - 10 + +wv(0)} ${kx + 130} ${ky - 2 + +wv(1)} ${kx + 210} ${ky - 10 + +wv(2)} L ${kx + 214} ${ky + 2 + +wv(2)} C ${kx + 132} ${ky + 10 + +wv(1)} ${kx + 62} ${ky + 6 + +wv(0)} ${kx} ${ky + 6} Z`;
  const t2 = `M ${kx} ${ky + 2} C ${kx + 56} ${ky + 10 + +wv(3)} ${kx + 112} ${ky + 30 + +wv(4)} ${kx + 180} ${ky + 34 + +wv(5)} L ${kx + 178} ${ky + 46 + +wv(5)} C ${kx + 108} ${ky + 44 + +wv(4)} ${kx + 52} ${ky + 24 + +wv(3)} ${kx} ${ky + 12} Z`;
  const rot = back ? 0 : (1 - wnd) * 72 + sw * 6;
  return g(`rotate(${rot.toFixed(1)} ${kx} ${ky})`, o(t2, BDS, 2.4) + o(t1, BD, 2.4) + ln(`M ${kx + 20} ${ky - 2} C ${kx + 80} ${ky - 4} ${kx + 140} ${ky + 2} ${kx + 200} ${ky - 4}`, BDH, 1.6, 'opacity=".7"'));
}
function snakeBack(op = {}) {
  const [hc, hs] = HR[op.age || 'adulto'];
  let s = o('M 596 108 C 586 70 606 40 642 38 C 678 40 696 70 686 110 C 690 128 688 146 680 160 L 600 160 C 592 146 590 128 596 108 Z', hs, SW);
  if (op.bandana !== false) s += bandTails(686, 94, op);
  return s;
}

// ---------- cabeza de frente: cara angulosa con sombra dura, cejas pesadas, ojos entrecerrados ----------
function snakeHead(op = {}) {
  const age = op.age || 'adulto', [hc, hs, hh] = HR[age], ey = 113 + (op.gy || 0), gx = op.gx || 0;
  let s = '';
  for (const sg of [-1, 1]) {
    const x0 = 640 + sg * 41;
    s += o(`M ${x0} 106 C ${x0 + sg * 10} 101 ${x0 + sg * 14} 112 ${x0 + sg * 13} 123 C ${x0 + sg * 12} 134 ${x0 + sg * 5} 139 ${x0} 135 Z`, sg < 0 ? SKN : SKNS, 2.4) +
      ln(`M ${x0 + sg * 3} 112 C ${x0 + sg * 9} 115 ${x0 + sg * 9} 125 ${x0 + sg * 3} 130`, SKNL, 1.3);
  }
  if (op.radio !== false) s += o('M 596 114 L 604 112 L 606 128 L 598 130 Z', '#2a2c30', 1.6) + circ(600, 118, 1.6, '#7ad070');
  // sombra dura (cel): mitad derecha de la pantalla, bajo los pómulos, bajo la nariz y bajo la quijada
  let fi = f('M 650 58 C 662 84 664 112 658 136 C 654 152 648 168 640 182 L 700 182 L 700 58 Z', SKNS);
  fi += f('M 600 98 L 680 98 L 680 108 C 660 104 620 104 600 108 Z', SKNL, 'opacity=".45"'); // sombra de la bandana sobre la frente
  fi += f('M 606 128 L 624 136 L 612 158 Z', SKNS) + f('M 674 128 L 656 136 L 668 158 Z', SKNL, 'opacity=".5"');
  fi += f('M 612 166 C 622 177 632 182 640 182 C 650 182 660 176 668 166 C 656 172 648 174 640 174 C 632 174 622 172 612 166 Z', SKNL, 'opacity=".55"');
  fi += ell(620, 88, 13, 6, SKNH, 0, OUT, 'opacity=".5"') + f('M 612 124 L 620 118 L 626 128 Z', SKNH, 'opacity=".45"');
  // barba en dos capas: sombra base y trazos finos
  const bc = age === 'viejo' ? '#e8e4dc' : '#2e2018';
  if (age !== 'joven') {
    fi += f('M 604 138 C 606 160 622 181 640 182 C 658 181 674 160 676 138 C 670 152 662 162 652 166 C 646 160 634 160 628 166 C 618 162 610 152 604 138 Z', bc, `opacity="${age === 'viejo' ? 0.55 : 0.22}"`);
    for (let i = 0; i < 40; i++) { const x = 606 + hsh(i, 2) * 68, y = 142 + hsh(i, 5) * 36; if (Math.abs(x - 640) > 30 - (y - 142) * 0.45 + 8) continue; if (y < 156 && Math.abs(x - 640) < 16) continue; fi += ln(`M ${x.toFixed(1)} ${y.toFixed(1)} l ${(hsh(i, 7) * 2 - 1).toFixed(1)} 2.4`, bc, 1, 'opacity=".5"'); }
  }
  if (age === 'viejo') fi += ln('M 614 74 C 628 70 652 70 666 74 M 618 82 C 630 79 650 79 662 82', SKNL, 1.3, 'opacity=".6"') + ln('M 604 117 l -6 -3 M 604 122 l -6 1 M 676 117 l 6 -3 M 676 122 l 6 1', SKNL, 1.3);
  s += o(FACE_SN, SKN, SW) + clip(uid('snf'), FACE_SN, fi);
  // arrugas de expresión: entrecejo, surcos nariz-boca, hoyuelo de la barbilla
  s += ln('M 636 104 L 637 110 M 644 104 L 643 110', SKNL, 1.3) + ln('M 626 140 C 622 148 622 154 625 160 M 654 140 C 658 148 658 154 655 160', SKNL, 1.6, 'opacity=".8"') + ln('M 640 172 L 640 177', SKNL, 1.4);
  // cejas gruesas y bajas, inclinadas hacia el centro (mirada dura)
  const bA = op.brow === 'soft' ? -3 : op.brow === 'angry' ? 6 : 4, BC = age === 'viejo' ? '#d8d4cc' : '#241810';
  s += o(`M 603 ${ey - 12} C 612 ${ey - 17} 624 ${ey - 16} 635 ${ey - 9 + bA} L 633 ${ey - 3 + bA} C 624 ${ey - 9} 613 ${ey - 10} 604 ${ey - 6} Z`, BC, 1);
  s += o(`M 677 ${ey - 12} C 668 ${ey - 17} 656 ${ey - 16} 645 ${ey - 9 + bA} L 647 ${ey - 3 + bA} C 656 ${ey - 9} 667 ${ey - 10} 676 ${ey - 6} Z`, BC, 1);
  // ojos entrecerrados: párpado de arriba grueso, iris gris azulado, parpadeo con op.blink
  const bl = cl(op.blink || 0);
  const eye = (ex, sg) => {
    const E = `M ${ex - 10} ${ey + 0.5} C ${ex - 5} ${ey - 3.4} ${ex + 5} ${ey - 3.6} ${ex + 10} ${ey - 0.5} C ${ex + 5} ${ey + 3} ${ex - 5} ${ey + 3} ${ex - 10} ${ey + 0.5} Z`;
    let e = o(E, '#efe8dc', 1);
    e += clip(uid('sne'), E, circ(ex + gx, ey + 0.3, 3.4, '#4e6a80') + circ(ex + gx, ey + 0.3, 1.7, '#0c1218') + circ(ex + gx + 1.1, ey - 0.7, 0.8, '#fff') +
      f(`M ${ex - 12} ${ey - 8} L ${ex + 12} ${ey - 8} L ${ex + 12} ${ey - 1.6 + bl * 6} L ${ex - 12} ${ey - 1.6 + bl * 6} Z`, sg > 0 ? SKNS : SKN));
    e += ln(`M ${ex - 11.5} ${ey + 0.8 + bl * 1.2} C ${ex - 5} ${ey - 4.4 + bl * 6} ${ex + 5} ${ey - 4.6 + bl * 6} ${ex + 11.5} ${ey - 0.8 + bl * 1.2}`, OUT, 3.4);
    e += ln(`M ${ex - 7} ${ey + 5} C ${ex - 2} ${ey + 6.4} ${ex + 3} ${ey + 6.4} ${ex + 7} ${ey + 4.6}`, SKNL, 1.1, 'opacity=".7"');
    return e;
  };
  s += eye(621, -1) + eye(659, 1);
  // nariz recta: lado de luz con línea, lado de sombra con plano duro, aletas
  s += f('M 643 110 L 652 138 L 641 141 Z', SKNS) + ln('M 641 110 C 642 122 644 132 645 139', SKNL, 1.5) +
    ln('M 631 138 C 629 142 632 145 637 144 M 650 138 C 653 142 650 145 645 144', SKNL, 1.7) + f('M 633 145 C 637 148 645 148 649 145 Z', SKNL, 'opacity=".7"');
  // boca seria, un poco hacia abajo en las comisuras, labio de abajo con sombra
  const mo = op.mouth || 'flat';
  if (mo === 'open') s += o('M 629 156 C 633 165 647 165 651 156 C 645 158 635 158 629 156 Z', '#5a221c', 1.6);
  else if (mo === 'smile') s += ln('M 628 156 C 636 160 645 160 652 154', '#7a4a3a', 2.2);
  else s += ln('M 627 158 C 632 155 648 155 653 158', '#6a3a2e', 2.4) + f('M 632 160 C 637 163 643 163 648 160 C 643 161 637 161 632 160 Z', SKNL, 'opacity=".8"');
  if (age === 'viejo') s += o('M 622 153 C 628 145 636 145 640 149 C 644 145 652 145 658 153 C 660 159 656 161 652 157 C 646 153 634 153 628 157 C 624 161 620 159 622 153 Z', '#ece8e0', 1.6) + ln('M 628 151 l 2 4 M 634 149 l 1 5 M 646 149 l -1 5 M 652 151 l -2 4', '#b8b4ac', 1);
  // pelo: mechones gruesos arriba, mechones sueltos que caen sobre la bandana
  const top = op.bandana === false
    ? 'M 598 106 C 588 70 604 42 640 40 C 676 42 694 70 682 106 C 678 96 672 90 662 88 C 652 92 646 93 640 91 C 632 93 624 92 618 88 C 608 90 602 96 598 106 Z'
    : 'M 598 100 C 586 70 598 42 628 36 C 640 30 660 32 672 40 C 690 52 694 76 682 100 L 676 86 C 660 78 620 78 604 86 Z';
  s += o(top, hc, SW) + clip(uid('snh'), top, f('M 662 30 C 698 50 700 92 690 106 L 720 106 L 720 30 Z', hs, 'opacity=".75"') +
    (op.bandana === false ? ln('M 612 86 C 614 70 624 56 640 50 M 626 90 C 628 74 636 62 652 56 M 650 90 C 652 76 662 66 676 70', hh, 2) :
      ln('M 606 78 C 610 60 620 48 636 42 M 620 78 C 626 62 638 52 652 48 M 642 78 C 650 64 662 56 676 58', hh, 2.4) + ln('M 612 82 C 616 70 624 60 632 56 M 656 80 C 664 70 672 66 680 70', hs, 2)));
  if (op.bandana !== false) {
    s += o('M 620 40 C 626 28 640 24 652 28 C 644 30 638 34 634 42 Z', hc, 1.8) + o('M 652 36 C 664 28 678 32 684 42 C 674 40 666 40 660 44 Z', hc, 1.8);
    const BAND = 'M 596 82 C 618 72 662 72 684 82 L 685 104 C 662 94 618 94 595 104 Z';
    s += o(BAND, BD, SW) + clip(uid('snb'), BAND, f('M 648 66 L 690 66 L 690 108 L 648 108 Z', BDS, 'opacity=".8"') + ln('M 600 87 C 620 79 640 78 660 79', BDH, 2.2) + ln('M 616 86 L 614 98 M 632 82 L 632 95 M 664 84 L 666 97', BDS, 1.4));
    s += o('M 680 82 C 692 80 698 88 696 96 C 694 104 684 106 680 102 Z', BDS, 2.2);
    // mechones sueltos que caen por delante de la bandana (no tapan los ojos)
  }
  for (const sg of [-1, 1]) s += o(`M ${640 + sg * 40} 100 L ${640 + sg * 41} 122 L ${640 + sg * 37} 122 L ${640 + sg * 36} 102 Z`, hc, 1.6);
  return s;
}
// ---------- cabeza de espalda: pelo, orejas, bandana con nudo al centro y puntas colgando por la espalda ----------
function snakeHeadBack(op = {}) {
  const [hc, hs, hh] = HR[op.age || 'adulto'];
  let s = '';
  for (const sg of [-1, 1]) { const x0 = 640 + sg * 41; s += o(`M ${x0} 106 C ${x0 + sg * 10} 101 ${x0 + sg * 14} 112 ${x0 + sg * 13} 123 C ${x0 + sg * 12} 134 ${x0 + sg * 5} 139 ${x0} 135 Z`, sg < 0 ? SKNS : SKN, 2.4); }
  const H = 'M 598 104 C 586 66 606 36 640 36 C 674 36 694 66 682 104 C 684 124 680 144 670 158 L 658 150 L 648 160 L 640 152 L 632 160 L 622 150 L 610 158 C 600 144 596 124 598 104 Z';
  s += o(H, hc, SW) + clip(uid('shb'), H, f('M 652 30 C 700 60 700 150 676 190 L 720 190 L 720 30 Z', hs, 'opacity=".7"') +
    ln('M 620 60 C 616 100 618 140 626 176 M 640 50 C 638 100 640 140 642 180 M 660 60 C 664 100 662 140 656 176', hs, 2) + ln('M 628 56 C 624 90 626 120 630 150', hh, 2));
  if (op.bandana !== false) {
    const BAND = 'M 596 84 C 618 94 662 94 684 84 L 685 104 C 662 114 618 114 595 104 Z';
    s += o(BAND, BD, SW) + clip(uid('sbb'), BAND, f('M 648 70 L 690 70 L 690 120 L 648 120 Z', BDS, 'opacity=".8"'));
    const sw = (op.sway || 0) * 6;
    s += g(`rotate(${sw.toFixed(1)} 640 104)`, o('M 632 104 C 628 150 626 200 630 250 L 644 250 C 640 200 640 150 642 104 Z', BDS, 2.2) + o('M 640 104 C 646 160 650 210 648 270 L 662 268 C 664 210 658 150 650 104 Z', BD, 2.2) + ln('M 646 120 C 650 170 654 220 654 260', BDH, 1.4));
    s += o('M 626 94 C 632 86 648 86 654 94 C 656 104 650 112 640 112 C 630 112 624 104 626 94 Z', BDS, 2.4);
  }
  return s;
}

// ---------- torso de frente ----------
function snakeTorso(op = {}) {
  const C = op.suit || SUIT_A;
  const T = 'M 604 204 C 622 200 658 200 676 204 C 696 210 714 218 724 230 C 734 246 726 266 713 282 C 706 304 702 326 700 344 L 580 344 C 578 326 574 304 567 282 C 554 266 546 246 556 230 C 566 218 584 210 604 204 Z';
  const gid = uid('sng');
  let inner = `<defs><linearGradient id="${gid}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>`;
  inner += f('M 664 200 C 712 222 716 300 700 350 L 760 350 L 760 200 Z', C[1]) + rect(550, 200, 120, 150, `url(#${gid})`);
  // pecho acolchado: dos placas con costura y brillo
  const PEC = 'M 606 222 C 620 218 632 220 636 226 L 636 270 C 624 276 606 274 594 264 C 592 246 596 232 606 222 Z';
  inner += o(PEC, C[0], 2) + o(mir(PEC), C[1], 2) + ln('M 600 236 C 612 230 624 230 632 234', C[2], 1.6) + ln(mir('M 600 236 C 612 230 624 230 632 234'), C[0], 1.6);
  // abdomen en cuadros acolchados
  for (const y of [280, 304]) for (const [x, c] of [[604, C[0]], [644, C[1]]]) inner += rect(x, y, 32, 20, c, 1.8, 6) + ln(`M ${x + 4} ${y + 5} L ${x + 28} ${y + 5}`, c === C[0] ? C[2] : C[0], 1.2, 'opacity=".7"');
  inner += ln('M 640 210 L 640 344', C[3], 3) + [...Array(18)].map((_, i) => ln(`M 637.5 ${214 + i * 7} L 642.5 ${214 + i * 7}`, C[2], 1.1, 'opacity=".6"')).join('');
  let s = o(T, C[0], SW) + clip(uid('snt'), T, inner);
  // hombreras acolchadas grandes con franja clara
  const SP = 'M 590 212 C 566 212 550 232 552 262 C 564 252 582 248 600 250 L 608 222 Z';
  s += o(SP, C[0], 2.4) + ln('M 562 238 C 572 230 584 228 596 230', STRIPE, 3, 'opacity=".8"') + o(mir(SP), C[1], 2.4) + ln(mir('M 562 238 C 572 230 584 228 596 230'), C[2], 3, 'opacity=".6"');
  // arnés: tirantes, correa del pecho con hebilla grande
  for (const sg of [-1, 1]) s += o((sg < 0 ? 'M 606 210 L 620 210 L 614 340 L 600 340 Z' : 'M 660 210 L 674 210 L 680 340 L 666 340 Z'), STRP, 2) + ln(sg < 0 ? 'M 613 214 L 607 336' : 'M 667 214 L 673 336', STRPH, 1.2);
  s += o('M 594 252 L 686 252 L 686 266 L 594 266 Z', STRP, 2) + o('M 626 246 L 654 246 L 654 272 L 626 272 Z', METAL, 2) + rect(632, 251, 16, 16, STRP, 0, 2) + ln('M 637 253 L 637 265 M 643 253 L 643 265', METAL, 2.2);
  for (const x of [605, 667]) s += rect(x, 226, 10, 9, METAL, 1.4, 1);
  // pantalón (cadera)
  const P = 'M 576 360 L 704 360 L 712 452 L 652 456 L 640 420 L 628 456 L 568 452 Z';
  s += f(P, C[4]) + ln('M 576 360 L 568 452 M 704 360 L 712 452', OUT, SW) + ln('M 628 456 L 640 420 L 652 456', OUT, SW * 0.8) + clip(uid('snp'), P, f('M 662 356 L 720 356 L 720 460 L 668 460 Z', C[5]));
  // correas de la entrepierna
  s += ln('M 602 366 C 608 398 620 428 630 452', STRP, 8) + ln(mir('M 602 366 C 608 398 620 428 630 452'), STRP, 8);
  // cinturón ancho con hebilla grande y 4 bolsas
  s += o('M 570 334 C 610 342 670 342 710 334 L 712 366 C 670 374 610 374 568 366 Z', STRP, 2.4) + ln('M 574 341 C 612 348 668 348 706 341', STRPH, 1.4);
  for (const x of [576, 602, 656, 682]) s += o(`M ${x} 346 L ${x + 22} 346 L ${x + 22} 388 C ${x + 22} 392 ${x} 392 ${x} 388 Z`, '#2a2e35', 2) + o(`M ${x - 2} 344 L ${x + 24} 344 L ${x + 24} 360 C ${x + 16} 364 ${x + 6} 364 ${x - 2} 360 Z`, '#1e2126', 2) + rect(x + 8, 354, 6, 6, METAL, 0, 1);
  s += o('M 626 338 L 654 338 L 654 370 L 626 370 Z', METAL, 2) + rect(632, 344, 16, 20, STRP, 0, 2) + ln('M 637 346 L 637 362 M 643 346 L 643 362', METAL, 2.2);
  // cuello alto en dos solapas (la barbilla queda por delante)
  s += o('M 602 184 C 620 178 660 178 678 184 L 676 204 L 604 204 Z', C[3], 2.4);
  const COL = 'M 594 182 C 604 178 620 184 632 198 L 638 230 C 620 224 602 216 590 204 Z';
  s += o(COL, C[0], 2.6) + ln('M 600 190 C 610 190 620 196 628 206', C[2], 1.6) + o(mir(COL), C[1], 2.6);
  return s;
}
// ---------- torso de espalda ----------
function snakeTorsoBack(op = {}) {
  const C = op.suit || SUIT_A;
  const T = 'M 604 204 C 622 200 658 200 676 204 C 696 210 714 218 724 230 C 734 246 726 266 713 282 C 706 304 702 326 700 344 L 580 344 C 578 326 574 304 567 282 C 554 266 546 246 556 230 C 566 218 584 210 604 204 Z';
  let inner = f('M 664 200 C 712 222 716 300 700 350 L 760 350 L 760 200 Z', C[1]) + ln('M 640 206 L 640 344', C[3], 2.4) + ln('M 590 236 C 610 250 620 290 618 340 M 690 236 C 670 250 660 290 662 340', C[3], 2);
  for (const y of [278, 300, 322]) inner += ln(`M 600 ${y} L 680 ${y}`, C[3], 1.4, 'opacity=".6"');
  let s = o(T, C[0], SW) + clip(uid('sbt'), T, inner);
  const SP = 'M 590 212 C 566 212 550 232 552 262 C 564 252 582 248 600 250 L 608 222 Z';
  s += o(SP, C[0], 2.4) + o(mir(SP), C[1], 2.4);
  s += o('M 606 206 L 620 206 L 614 340 L 600 340 Z', STRP, 2) + o('M 660 206 L 674 206 L 680 340 L 666 340 Z', STRP, 2) + o('M 594 254 L 686 254 L 686 268 L 594 268 Z', STRP, 2);
  const P = 'M 576 360 L 704 360 L 712 452 L 652 456 L 640 420 L 628 456 L 568 452 Z';
  s += f(P, C[4]) + ln('M 576 360 L 568 452 M 704 360 L 712 452', OUT, SW) + ln('M 640 372 L 640 420', C[5], 2.4) + clip(uid('sbp'), P, f('M 662 356 L 720 356 L 720 460 L 668 460 Z', C[5]));
  s += o('M 570 334 C 610 342 670 342 710 334 L 712 366 C 670 374 610 374 568 366 Z', STRP, 2.4);
  for (const x of [576, 602, 628, 656, 682]) s += o(`M ${x} 346 L ${x + 22} 346 L ${x + 22} 388 C ${x + 22} 392 ${x} 392 ${x} 388 Z`, '#2a2e35', 2) + o(`M ${x - 2} 344 L ${x + 24} 344 L ${x + 24} 360 C ${x + 16} 364 ${x + 6} 364 ${x - 2} 360 Z`, '#1e2126', 2);
  s += o('M 602 184 C 620 176 660 176 678 184 L 682 214 C 660 222 620 222 598 214 Z', C[0], 2.6) + ln('M 606 196 C 624 202 656 202 674 196', C[3], 1.6);
  return s;
}
// ---------- piernas: correas, funda en el muslo derecho de Snake, bolsa en el otro, rodilleras grandes ----------
function snakeLeg(side, deg = 0, op = {}) {
  const C = op.suit || SUIT_A, back = !!op.back;
  const hip = side < 0 ? LK.hipL : LK.hipR, kx = hip[0] + (side < 0 ? -2 : 2), out = side < 0 ? -1 : 1;
  const holsterSide = back ? 1 : -1; // muslo derecho de Snake: izquierda de la pantalla de frente, derecha de espaldas
  let gr = '';
  for (const y of [468, 522]) gr += o(`M ${kx - 26} ${y} L ${kx + 26} ${y} L ${kx + 25} ${y + 11} L ${kx - 25} ${y + 11} Z`, STRP, 1.8);
  if (side === holsterSide && op.holster !== false) gr += o(`M ${kx + out * 4} 462 L ${kx + out * 34} 462 L ${kx + out * 32} 548 C ${kx + out * 26} 556 ${kx + out * 10} 556 ${kx + out * 6} 548 Z`, '#24272c', 2.2) +
    o(`M ${kx + out * 8} 444 L ${kx + out * 28} 444 L ${kx + out * 28} 464 L ${kx + out * 8} 464 Z`, '#1a1c20', 1.8) + ln(`M ${kx + out * 8} 500 L ${kx + out * 32} 500`, STRPH, 1.6) + rect(kx + out * 19 - 3, 478, 6, 6, METAL, 0, 1);
  else gr += o(`M ${kx + out * 8} 480 L ${kx + out * 30} 480 L ${kx + out * 30} 512 C ${kx + out * 30} 516 ${kx + out * 8} 516 ${kx + out * 8} 512 Z`, '#2a2e35', 2) + rect(kx + out * 19 - 3, 490, 6, 6, METAL, 0, 1);
  if (!back) {
    const K = `M ${kx - 28} 530 C ${kx - 31} 554 ${kx - 27} 580 ${kx - 18} 592 L ${kx + 18} 592 C ${kx + 27} 580 ${kx + 31} 554 ${kx + 28} 530 C ${kx + 12} 520 ${kx - 12} 520 ${kx - 28} 530 Z`;
    gr += o(K, KP, 2.6) + clip(uid('kp'), K, f(`M ${kx + 4} 516 L ${kx + 40} 516 L ${kx + 40} 600 L ${kx + 8} 600 Z`, KPS) + ln(`M ${kx - 18} 540 C ${kx - 8} 534 ${kx + 4} 534 ${kx + 12} 538`, KPH, 2.4) + ln(`M ${kx - 26} 562 L ${kx + 26} 562`, KPS, 1.6)) +
      [[-17, 546], [17, 546], [-15, 578], [15, 578]].map(([a, b]) => circ(kx + a, b, 2.4, '#3a3e44')).join('');
  } else gr += o(`M ${kx - 25} 548 L ${kx + 25} 548 L ${kx + 25} 560 L ${kx - 25} 560 Z`, STRP, 1.8);
  for (const y of [612, 642]) gr += ln(`M ${kx - 21} ${y} L ${kx + 21} ${y + 3}`, STRP, 6) + rect(kx - 4, y - 3, 8, 8, METAL, 1, 1);
  return linkLeg(side, deg, { pant: C[4], pantS: C[5] }) + g(`rotate(${deg} ${hip[0]} ${hip[1]})`, gr);
}
// ---------- brazos: manga, franja clara, correas negras, codera y guante negro largo ----------
function snakeArm(A, op = {}) {
  const C = op.suit || SUIT_A;
  let s = linkArm(A, Object.assign({}, op, { bare: false, sleeve: C[0], sleeveS: C[1], glove: GL }));
  if (op.part !== 'fore') s += band(offsetPt(A.sh, A.uAng, 34, 0), A.uAng, 38, 7, STRIPE, 1.4) + band(offsetPt(A.sh, A.uAng, 76, 0), A.uAng, 37, 9, STRP, 1.6);
  if (op.part !== 'upper') s += ell(A.el[0].toFixed(1), A.el[1].toFixed(1), 15, 13, '#2a3038', 2.2) + circ((A.el[0] - 4).toFixed(1), (A.el[1] - 4).toFixed(1), 3, '#4a525c') +
    band(offsetPt(A.el, A.fAng, 32, 0), A.fAng, 36, 6, STRIPE, 1.4) + band(offsetPt(A.el, A.fAng, 52, 0), A.fAng, 35, 8, STRP, 1.6);
  return s;
}
// SOCOM de perfil en la mano derecha de Snake (izquierda de la pantalla), cañón al piso
// pistola en el puño: el cañón sigue la línea del antebrazo (más un giro opcional), la corredera centrada sobre el puño,
// la empuñadura dentro del puño y asomando hacia el cuerpo; el puño (guante) se dibuja encima
const snakeGun = (A, tilt = 0, k = 1.0) => {
  // mano de perfil que ENVUELVE la empuñadura (guante negro): dedos alrededor del frente de la empuñadura,
  // índice estirado sobre el armazón (fuera del gatillo), pulgar alto al costado; la muñeca sale por detrás
  // de la empuñadura y el cañón sigue la línea del antebrazo, como al sostenerla de verdad.
  const th = A.fAng + 90 + tilt, rad = th * Math.PI / 180;
  const gy = [-Math.sin(rad), Math.cos(rad)]; // hacia dónde queda la empuñadura con flip = 1
  const inward = A.side < 0 ? 1 : -1;
  const flip = Math.abs(gy[1]) > 0.35 ? (gy[1] > 0 ? 1 : -1) : (gy[0] * inward >= 0 ? 1 : -1); // empuñadura hacia el piso; si queda de lado, hacia el cuerpo
  const W = [-15, 14]; // muñeca en el sistema del arma (detrás de la empuñadura, a media altura)
  const wx = (W[0] - 2) * k, wy = (W[1] - 18) * k * flip;
  const tx = A.wr[0] - (wx * Math.cos(rad) - wy * Math.sin(rad)), ty = A.wr[1] - (wx * Math.sin(rad) + wy * Math.cos(rad));
  const H = GL, HS = GLS, HL = '#3a3e46';
  let h = '';
  h += o('M -24 6 C -24 -2 -16 -8 -6 -8 L 10 -6 C 16 -4 18 2 17 10 L 16 32 C 14 42 0 46 -10 42 C -20 38 -26 22 -24 6 Z', H, 2.4); // dorso y palma alrededor de la empuñadura
  h += ln('M -16 0 C -10 -4 0 -5 8 -3', HL, 1.6) + f('M -2 -4 L 14 -4 L 15 34 L 2 38 Z', HS, 'opacity=".6"');
  for (const [y, w] of [[25, 12], [31, 12], [37, 10]]) h += o(`M 10 ${y - 2.6} L ${10 + w} ${y - 2.4} C ${14 + w} ${y - 2} ${14 + w} ${y + 3} ${10 + w} ${y + 3.2} L 10 ${y + 3} Z`, H, 1.8) + ln(`M ${8 + w} ${y - 1} L ${8 + w} ${y + 2}`, HL, 1.2); // tres dedos doblados bajo el guardamonte
  h += o('M 10 1 L 40 1.5 C 44 2 44 7 40 7.5 L 10 8 Z', H, 1.8) + ln('M 24 2.5 L 24 6.5 M 33 2.5 L 33 6.5', HL, 1.2); // índice estirado sobre el armazón
  h += o('M -6 -8 C 4 -12 18 -11 26 -9 C 30 -8 30 -3 26 -2 C 16 -2 4 -2 -4 -1 Z', H, 1.8) + ln('M 6 -7 C 14 -8 20 -8 24 -6', HL, 1.3); // pulgar alto al costado
  h += o('M -30 4 L -18 0 L -14 30 L -28 34 Z', '#2a2e34', 2) + ln('M -27 10 L -17 8 M -26 26 L -16 24', HL, 1.2); // puño del guante en la muñeca
  return g(`translate(${tx.toFixed(1)} ${ty.toFixed(1)}) rotate(${th.toFixed(1)}) scale(1 ${flip})`, pistolSide(k) + g(`scale(${k}) translate(-2 -18)`, h));
};
// puños con guante negro completo (el puño de la skill trae dedos de piel)
const gloveFist = (A) => lFist(A, GL, GLS, true, [GL, GLS]);
function fistsToGloves(op) {
  const fix = (h) => h && h.hand === 'fist' ? Object.assign({}, h, { hand: 'none', _gf: true }) : h;
  const L = fix(op.L), R = fix(op.R), ex = op.extra;
  return Object.assign({}, op, { L, R, extra: (AL, AR) => (L && L._gf ? gloveFist(AL) : '') + (R && R._gf ? gloveFist(AR) : '') + (ex ? ex(AL, AR) : '') });
}
function snake(op = {}) {
  const h = Object.assign({ age: 'adulto' }, op.head || {}), suit = op.suit;
  const base = Object.assign({
    headFn: (hh) => snakeHead(hh), backHair: () => snakeBack(h), torso: () => snakeTorso({ suit }),
    legFn: (sd, d) => snakeLeg(sd, d, { suit, holster: op.holster }), armFn: (A, o2) => snakeArm(A, Object.assign({}, o2, { suit })),
    noGlove: false, gloveC: [GL, GLS], headScale: 0.92,
    L: { u: 16, f: 30, hand: 'fist' }, R: { u: -12, f: -6, hand: 'fist' }, legs: [6, -6],
    mid: op.gun === false ? null : (AL) => snakeGun(AL),
  }, op, { head: h });
  if (base.mid && base.L) base.L = Object.assign({}, base.L, { hand: 'none' }); // la mano que agarra la pistola la dibuja snakeGun
  return linkFigure(fistsToGloves(base));
}
function snakeBackView(op = {}) {
  const h = Object.assign({ age: 'adulto' }, op.head || {}), suit = op.suit;
  return linkFigure(fistsToGloves(Object.assign({
    headFn: () => snakeHeadBack(h), torso: () => snakeTorsoBack({ suit }),
    legFn: (sd, d) => snakeLeg(sd, d, { suit, back: true }), armFn: (A, o2) => snakeArm(A, Object.assign({}, o2, { suit })),
    noGlove: false, gloveC: [GL, GLS], headScale: 0.92,
    L: { u: 12, f: 6, hand: 'fist' }, R: { u: -12, f: -6, hand: 'fist' }, legs: [6, -6],
  }, op, { head: h })));
}
const OLD_SUIT = ['#3e423e', '#2a2e2a', '#686e66', '#1c201c', '#4a4e48', '#343832'];
const oldSnake = (op = {}) => snake(Object.assign({ suit: OLD_SUIT }, op, { head: Object.assign({ age: 'viejo', brow: 'soft', bandana: false }, op.head || {}) }));


// ---------- presentación con personalidad (pedido del usuario: nada de listón rojo genérico) ----------
// Snake: placa militar (dog tag) colgando de su cadena con el nombre estampado, y el título del juego en letras
// de esténcil militar color caqui con puentes, como pintado sobre una caja de equipo. Nada de logos oficiales.
function dogTag(T, at, x, y, name, sub) {
  const k = popS(T, at, 0.35); if (k <= 0.001) return '';
  const sw = Math.sin(T * 1.6) * 2.5; // se mece un poco en su cadena
  const gid = uid('dt'), W = 660, H = 200;
  let c = '';
  for (let i = 0; i <= 26; i++) { const u = i / 26, cx = -W * 0.36 + u * W * 0.72, cy = -H / 2 - 10 - Math.sin(u * Math.PI) * 120; c += circ(cx.toFixed(1), cy.toFixed(1), 7, '#9aa2ac', 2, '#3a3e44'); }
  let t = `<defs><linearGradient id="${gid}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#eef2f6"/><stop offset=".45" stop-color="#b8c0ca"/><stop offset="1" stop-color="#7e8894"/></linearGradient></defs>`;
  const D = `M ${-W / 2 + 40} ${-H / 2} L ${W / 2 - 40} ${-H / 2} C ${W / 2 - 8} ${-H / 2} ${W / 2} ${-H / 2 + 16} ${W / 2} ${-H / 2 + 48} L ${W / 2} ${H / 2 - 48} C ${W / 2} ${H / 2 - 16} ${W / 2 - 8} ${H / 2} ${W / 2 - 40} ${H / 2} L ${-W / 2 + 40} ${H / 2} C ${-W / 2 + 8} ${H / 2} ${-W / 2} ${H / 2 - 16} ${-W / 2} ${H / 2 - 48} L ${-W / 2} 18 L ${-W / 2 + 16} 0 L ${-W / 2} -18 L ${-W / 2} ${-H / 2 + 48} C ${-W / 2} ${-H / 2 + 16} ${-W / 2 + 8} ${-H / 2} ${-W / 2 + 40} ${-H / 2} Z`;
  t += o(D, `url(#${gid})`, 7, '#2a2e34') + ln(`M ${-W / 2 + 46} ${-H / 2 + 14} L ${W / 2 - 46} ${-H / 2 + 14}`, '#ffffff', 4, 'opacity=".7"');
  t += circ(-W * 0.36, -H / 2 + 30, 13, '#5a626c', 4, '#2a2e34') + circ(W * 0.36, -H / 2 + 30, 13, '#5a626c', 4, '#2a2e34');
  // letras estampadas: sombra hundida + relieve claro
  const st = (txt, yy, size, ls) => `<text x="2" y="${yy + 3}" text-anchor="middle" font-family="Lilita,sans-serif" font-size="${size}" fill="#2a2e34" letter-spacing="${ls}" opacity=".85">${txt}</text>` +
    `<text x="0" y="${yy}" text-anchor="middle" font-family="Lilita,sans-serif" font-size="${size}" fill="#4a525c" stroke="#e8edf2" stroke-width="1.6" letter-spacing="${ls}">${txt}</text>`;
  t += st(name, 30, 84, 4) + st(sub, 78, 26, 8);
  return `<g transform="translate(${x} ${y}) rotate(${(-2 + sw).toFixed(2)}) scale(${k.toFixed(3)})" opacity="${cl(k * 1.4).toFixed(2)}">${c}${t}</g>`;
}
function stencilTitle(T, at, x, y, txt, size = 150) {
  const k = popS(T, at, 0.3); if (k <= 0.001) return '';
  const mid = uid('stm'), w = txt.length * size * 0.62;
  let m = `<mask id="${mid}"><rect x="${-w}" y="${-size}" width="${2 * w}" height="${2 * size}" fill="#fff"/>`;
  m += `<rect x="${-w}" y="${(-size * 0.06).toFixed(1)}" width="${2 * w}" height="${(size * 0.06).toFixed(1)}" fill="#000"/>`; // puente del esténcil
  m += '</mask>';
  const tx = (fill, stroke, sw) => `<text x="0" y="${size * 0.36}" text-anchor="middle" font-family="Lilita,sans-serif" font-size="${size}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round" paint-order="stroke" letter-spacing="10">${txt}</text>`;
  const plate = o(`M ${-w / 2 - 50} ${-size * 0.62} L ${w / 2 + 50} ${-size * 0.62} L ${w / 2 + 50} ${size * 0.62} L ${-w / 2 - 50} ${size * 0.62} Z`, '#3e4a30', 6, '#141a10') +
    ln(`M ${-w / 2 - 36} ${-size * 0.5} L ${w / 2 + 36} ${-size * 0.5} M ${-w / 2 - 36} ${size * 0.5} L ${w / 2 + 36} ${size * 0.5}`, '#c8b88a', 4, 'stroke-dasharray="22 12" opacity=".7"') +
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => circ((a * (w / 2 + 34)).toFixed(1), (b * size * 0.46).toFixed(1), 7, '#8a9078', 2, '#141a10')).join('');
  return `<g transform="translate(${x} ${y}) rotate(-2) scale(${k.toFixed(3)})" opacity="${cl(k * 1.4).toFixed(2)}">${plate}<defs>${m}</defs><g mask="url(#${mid})">${tx('#d8c896', '#141a10', 12)}</g></g>`;
}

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
function stillBaby(T = 9) {
  _uid = 0;
  let s = bgLab(T);
  s += incubator(290, 1280, 1.18, labBaby(310, 1282, 0.9, { open: true, tag: 'N.º 1' })) + incubator(810, 1280, 1.18, labBaby(830, 1282, 0.9, { tag: 'N.º 2', blanket: '#f0e8e0', blanketS: '#c8b8ac' }));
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
// ---------- Shadow Moses de noche: luna, montañas nevadas, hangar con nieve, torre con reflectores, malla, helipuerto nevado ----------
function bgMoses(T = 0) {
  let s = sky3('#081020', '#14243c', '#2a3c58');
  for (let i = 0; i < 40; i++) s += circ((hsh(i, 3) * 1080).toFixed(0), (hsh(i, 4) * 900).toFixed(0), (1 + hsh(i, 6) * 1.6).toFixed(1), '#dfe8ff', 0, OUT, `opacity="${(0.3 + hsh(i, 8) * 0.5).toFixed(2)}"`);
  s += circ(860, 220, 70, '#e8eef4', 0) + circ(860, 220, 110, '#e8eef4', 0, OUT, 'opacity=".08"') + circ(840, 206, 12, '#c8d0da', 0, OUT, 'opacity=".6"') + circ(882, 236, 8, '#c8d0da', 0, OUT, 'opacity=".6"');
  // montañas (capa lejana)
  const M = [[-40, 1180, 200, 860, 420], [300, 1180, 520, 820, 760], [640, 1180, 860, 880, 1120]];
  for (const [x0, y0, xp, yp, x1] of M) s += o(`M ${x0} ${y0} L ${xp} ${yp} L ${x1} ${y0} Z`, '#3a4e6a', 3) + o(`M ${xp - 46} ${yp + 64} L ${xp} ${yp} L ${xp + 46} ${yp + 64} L ${xp + 20} ${yp + 50} L ${xp} ${yp + 70} L ${xp - 22} ${yp + 50} Z`, '#e8f0f8', 2.4);
  // hangar con techo curvo nevado y portón (capa media)
  s += o('M 500 1250 L 500 1060 C 620 980 940 980 1080 1040 L 1080 1250 Z', '#34465e', 4) + o('M 500 1066 C 620 986 940 986 1080 1046 L 1080 1064 C 940 1006 620 1006 500 1084 Z', '#eef4fa', 3) +
    o('M 640 1250 L 640 1120 L 900 1120 L 900 1250 Z', '#26344a', 4) + [...Array(6)].map((_, i) => ln(`M 640 ${1140 + i * 20} L 900 ${1140 + i * 20}`, '#1a2638', 3)).join('');
  // torre de vigilancia con dos reflectores que barren y luz roja
  const tx = 200;
  s += ln(`M ${tx - 50} 1270 L ${tx - 24} 760 M ${tx + 50} 1270 L ${tx + 24} 760 M ${tx - 44} 1140 L ${tx + 44} 1000 M ${tx + 44} 1140 L ${tx - 44} 1000 M ${tx - 36} 1000 L ${tx + 36} 1000 M ${tx - 30} 880 L ${tx + 30} 880`, '#2a3646', 9);
  s += o(`M ${tx - 64} 720 L ${tx + 64} 720 L ${tx + 64} 770 L ${tx - 64} 770 Z`, '#2e3a4a', 4) + circ(tx, 700, 10, '#ff3a2a', 3) + circ(tx, 700, 24, '#ff3a2a', 0, OUT, 'opacity=".25"');
  for (const [k, ph] of [[1, 0], [-1, 2]]) { const gid = uid('rf'), ang = 90 + k * 30 + 14 * Math.sin(T * 0.6 + ph);
    s += `<defs><linearGradient id="${gid}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff6d8" stop-opacity=".45"/><stop offset="1" stop-color="#fff6d8" stop-opacity="0"/></linearGradient></defs>`;
    s += g(`translate(${tx + k * 40} 745) rotate(${ang.toFixed(2)})`, f('M 0 -10 L 620 -110 L 620 110 L 0 10 Z', `url(#${gid})`)) + circ(tx + k * 40, 745, 13, '#fff6d8', 3); }
  // malla con postes
  const fy = 1160, fh = 110;
  let mesh = ''; for (let x = -200; x < 1200; x += 26) mesh += `M ${x} ${fy} l ${fh} ${fh} M ${x + fh} ${fy} l ${-fh} ${fh} `;
  s += clip(uid('ms'), `M 0 ${fy} L 1080 ${fy} L 1080 ${fy + fh} L 0 ${fy + fh} Z`, ln(mesh, '#6a7a90', 1.4, 'opacity=".5"'));
  for (let x = 20; x < 1080; x += 160) s += o(`M ${x - 5} ${fy - 10} L ${x + 5} ${fy - 10} L ${x + 5} ${fy + fh} L ${x - 5} ${fy + fh} Z`, '#3a4658', 2.4);
  s += ln(`M 0 ${fy} L 1080 ${fy}`, '#4a5668', 3);
  // helipuerto nevado con la H amarilla en perspectiva (capa de enfrente)
  s += rect(0, 1270, 1080, 650, '#dde6ee') + ln('M 0 1272 L 1080 1272', OUT, 4) + f('M 0 1272 L 1080 1272 L 1080 1330 L 0 1330 Z', '#b8c6d4', 'opacity=".6"');
  s += ell(700, 1620, 330, 90, 'none', 4, '#e2c050') + g('translate(700 1620) scale(1 .3)', f('M -120 -110 L -70 -110 L -70 -25 L 70 -25 L 70 -110 L 120 -110 L 120 110 L 70 110 L 70 25 L -70 25 L -70 110 L -120 110 Z', '#e2c050', 'opacity=".9"'));
  for (let i = 0; i < 14; i++) s += ell((hsh(i, 11) * 1080).toFixed(0), (1300 + hsh(i, 12) * 600).toFixed(0), 40 + hsh(i, 13) * 50, 6, '#ffffff', 0, OUT, 'opacity=".8"');
  return s + snow(T, 46);
}
function stillHook(T = 2) {
  _uid = 0;
  let s = bgMoses(T) + ell(540, 1690, 170, 18, '#000', 0, OUT, 'opacity=".25"') + place(snake({ head: { T, wind: 0.9, gx: -2 }, L: { u: 72, f: 80, hand: 'fist' }, mid: (AL) => snakeGun(AL, 0) }), 650, 1690, 1060);
  s += dogTag(T, -1, 540, 330, 'SOLID SNAKE', 'NOMBRE CLAVE · FOXHOUND') + stencilTitle(T, -1, 540, 560, 'METAL GEAR', 104);
  return SVGW(s);
}
function stillFront(T = 2) { _uid = 0; return SVGW(bgMoses(T) + ell(540, 1800, 170, 18, '#000', 0, OUT, 'opacity=".25"') + place(snake({ head: { T, wind: 0.9 }, gun: false, L: { u: 10, f: 6, hand: 'fist' } }), 540, 1800, 1500)); }
function stillBackV(T = 2) { _uid = 0; return SVGW(bgMoses(T) + ell(540, 1800, 170, 18, '#000', 0, OUT, 'opacity=".25"') + place(snakeBackView({ head: { T } }), 540, 1800, 1500)); }
function stillFace(T = 2) { _uid = 0; return SVGW(bgMoses(T) + place(snake({ head: { T, wind: 0.9 } }), 540, 5900, 6000)); }
function stillCover(T = 2) {
  _uid = 0;
  let s = bgMoses(T) + ell(540, 1860, 200, 20, '#000', 0, OUT, 'opacity=".3"');
  s += place(snake({ head: { T, wind: 1, brow: 'angry' }, L: { u: 72, f: 80, hand: 'fist' }, R: { u: -20, f: 24, hand: 'fist' }, legs: [10, -10],
    mid: (AL) => snakeGun(AL, 0) }), 660, 1860, 1300);
  s += title(540, 230, 96, '¿Y SI NACIERAS', '#fbf6ec', 16) + title(540, 340, 96, 'COMO', '#fbf6ec', 16) + title(540, 470, 118, 'SOLID SNAKE?', '#f2c230', 18);
  return SVGW(s);
}
