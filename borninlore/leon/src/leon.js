// ===== Leon S. Kennedy (RE4) · sistema de la skill borninlore-kratos (figura 1280x720: cx 640, coronilla 48, pies 708) =====
// Carga después de hook_pro.js + scenes_pro.js + lib.js + chars.js + leon_rig.js (cuerpo humano de Link, piel clara)
// y de ../../cj/src/cj.js (palm, sky3, house…). Leon de RE4: fleco de cortina castaño claro, ojos azules,
// chamarra café de piel con cuello de borrego, camisa oscura con correas de fundas, pantalón oscuro, botas negras,
// guantes sin dedos, pistola en la mano.
const LHR = '#c09a62', LHRS = '#94703e', LHRH = '#dcbc86';     // pelo castaño claro
const LJK = '#7a5232', LJKS = '#58381e', LJKH = '#9a6e48';         // chamarra de piel
const LFUR = '#ece0c4', LFURS = '#cbb894';                        // cuello de borrego
const LSH = '#2e3038', LSHS = '#1e2026';
const LSTR = '#8a6a44', LSTRS = '#6a4e30';

// ---------- cabeza ----------
// cara de adulto: más larga, pómulos y quijada marcados, barbilla en punta suave
const FACE_LE = 'M 640 58 C 613 58 600 76 600 100 C 600 122 603 140 610 154 C 617 167 628 177 640 179 C 652 177 663 167 670 154 C 677 140 680 122 680 100 C 680 76 667 58 640 58 Z';
function leonHead(op = {}) {
  const gx = op.gx || 0, ey = 112 + (op.gy || 0);
  let s = '';
  // pelo de atrás: largo hasta la nuca, tapa la parte de arriba de las orejas
  s += o('M 594 110 C 584 70 604 36 642 34 C 680 36 698 70 688 112 C 690 124 688 134 682 140 L 598 140 C 592 134 590 124 594 110 Z', LHRS, SW);
  for (const sg of [-1, 1]) {
    const x0 = 640 + sg * 39;
    s += o(`M ${x0} 108 C ${x0 + sg * 9} 103 ${x0 + sg * 13} 112 ${x0 + sg * 12} 122 C ${x0 + sg * 11} 132 ${x0 + sg * 5} 136 ${x0} 133 Z`, sg < 0 ? SKN : SKNS, 2.4) +
      ln(`M ${x0 + sg * 3} 114 C ${x0 + sg * 8} 116 ${x0 + sg * 8} 124 ${x0 + sg * 3} 128`, SKNL, 1.3);
  }
  // cara con planos de sombra: lado derecho del espectador, bajo los pómulos y bajo la quijada
  let fi = f('M 650 56 C 688 72 690 126 668 182 L 720 182 L 720 56 Z', SKNS, 'opacity=".4"');
  fi += f('M 606 126 C 612 140 618 150 626 156 C 620 146 614 136 610 124 Z', SKNS, 'opacity=".55"');
  fi += f('M 674 126 C 668 140 662 150 654 156 C 660 146 666 136 670 124 Z', SKNS, 'opacity=".6"');
  fi += f('M 614 160 C 624 172 632 178 640 179 C 648 178 656 172 666 160 C 656 168 648 171 640 171 C 632 171 624 168 614 160 Z', SKNS, 'opacity=".45"');
  s += o(FACE_LE, SKN, SW) + clip(uid('lef'), FACE_LE, fi);
  // cejas rectas y bajas, castaño oscuro
  const bA = op.brow === 'angry' ? 4 : op.brow === 'soft' ? -2 : 2;
  s += o(`M 607 ${ey - 12} C 615 ${ey - 16} 624 ${ey - 15} 632 ${ey - 11 + bA} L 631 ${ey - 8 + bA} C 624 ${ey - 12} 615 ${ey - 12} 608 ${ey - 9} Z`, '#6a4a2c', 1);
  s += o(`M 673 ${ey - 12} C 665 ${ey - 16} 656 ${ey - 15} 648 ${ey - 11 + bA} L 649 ${ey - 8 + bA} C 656 ${ey - 12} 665 ${ey - 12} 672 ${ey - 9} Z`, '#6a4a2c', 1);
  // ojos rasgados de adulto, azules, párpado de arriba un poco caído
  const eye = (ex) => {
    let e = o(`M ${ex - 9.5} ${ey + 0.5} C ${ex - 5} ${ey - 4.2} ${ex + 5} ${ey - 4.5} ${ex + 9.5} ${ey - 0.5} C ${ex + 5} ${ey + 3.6} ${ex - 5} ${ey + 3.6} ${ex - 9.5} ${ey + 0.5} Z`, '#fbf8f2', 1);
    e += circ(ex + gx, ey + 0.2, 3.5, '#3f78c0') + circ(ex + gx, ey + 0.2, 1.7, '#0e1622') + circ(ex + gx + 1.1, ey - 0.9, 0.9, '#fff');
    e += ln(`M ${ex - 10.5} ${ey + 0.8} C ${ex - 5} ${ey - 5.4} ${ex + 5} ${ey - 5.6} ${ex + 10.5} ${ey - 0.8}`, OUT, 2.6);
    e += ln(`M ${ex - 7} ${ey + 5.5} C ${ex - 2} ${ey + 7} ${ex + 3} ${ey + 7} ${ex + 7} ${ey + 5}`, SKNL, 1, 'opacity=".55"');
    return e;
  };
  if (op.eyesClosed) s += ln(`M 611 ${ey} C 616 ${ey + 4} 624 ${ey + 4} 629 ${ey} M 651 ${ey} C 656 ${ey + 4} 664 ${ey + 4} 669 ${ey}`, OUT, 2.2);
  else s += eye(621) + eye(659);
  // nariz recta y larga con base marcada
  s += ln('M 643 114 C 645 124 647 132 645 138', SKNS, 1.9) + ln('M 634 139 C 638 142 643 142 647 139', SKNL, 1.6);
  // boca fina y seria
  const mo = op.mouth || 'flat';
  if (mo === 'smile') s += ln('M 629 154 C 636 158 645 158 652 152', SKNL, 2);
  else if (mo === 'open') s += o('M 631 152 C 634 161 646 161 649 152 Z', '#7a2e26', 1.6);
  else s += ln('M 630 154 C 636 155.5 644 155.5 651 153.5', SKNL, 2) + ln('M 634 160 C 638 161.5 643 161.5 647 160', SKNS, 1.2, 'opacity=".7"');
  // pelo: raya del lado derecho del espectador; el volumen cae hacia la izquierda del espectador
  const top = 'M 596 118 C 584 80 598 48 626 40 C 646 34 668 38 680 50 C 694 64 694 90 686 116 C 684 102 680 90 672 80 C 668 76 664 72 660 70 C 648 76 632 86 618 100 C 610 108 602 114 596 118 Z';
  s += o(top, LHR, SW) + clip(uid('lht'), top, f('M 664 38 C 694 52 700 92 690 118 L 720 118 L 720 38 Z', LHRS, 'opacity=".55"') +
    ln('M 664 44 C 652 52 636 62 620 76 M 652 42 C 638 52 622 64 606 84 M 676 56 C 662 62 646 72 630 86', LHRH, 2.2) + ln('M 668 46 C 670 56 670 64 664 72', LHRS, 2));
  // fleco largo de cortina: cruza la frente y cae sobre el ojo izquierdo del espectador hasta el pómulo
  const bang = 'M 664 70 C 646 74 626 82 612 94 C 604 102 600 112 600 124 C 602 130 605 134 607 134 C 606 124 608 114 614 106 C 614 112 614 118 616 122 C 620 110 628 100 640 92 C 650 86 658 78 664 70 Z';
  s += o(bang, LHR, 2.2) + clip(uid('lbg'), bang, ln('M 656 76 C 640 82 626 92 614 106 M 648 80 C 636 88 626 98 618 112', LHRH, 1.8));
  // mechón del otro lado, detrás de la oreja
  s += o('M 680 92 C 686 104 688 118 684 132 C 680 122 678 110 676 100 Z', LHRS, 1.6);
  return s;
}
// ---------- torso: camisa oscura con correas, chamarra de piel abierta y cuello de borrego ----------
function leonTorso() {
  const T = 'M 604 204 C 622 200 658 200 676 204 C 696 210 714 218 724 230 C 734 246 726 266 713 282 C 706 304 702 326 700 344 L 580 344 C 578 326 574 304 567 282 C 554 266 546 246 556 230 C 566 218 584 210 604 204 Z';
  let s = o(T, LSH, SW) + clip(uid('lsh'), T, f('M 664 200 C 716 224 720 300 702 350 L 760 350 L 760 200 Z', LSHS, 'opacity=".6"'));
  // correas de fundas (arnés en X por el pecho) y hebillas
  s += o('M 604 214 L 618 210 L 676 330 L 662 336 Z', LSTR, 1.8) + o('M 676 214 L 662 210 L 604 330 L 618 336 Z', LSTR, 1.8);
  s += o('M 632 262 L 648 262 L 648 278 L 632 278 Z', '#c8ccd4', 1.6);
  // cinturón táctico con bolsas
  s += o('M 574 336 C 610 344 670 344 706 336 L 708 360 C 670 368 610 368 572 360 Z', '#2a2622', 2.4);
  s += o('M 632 340 L 648 340 L 648 362 L 632 362 Z', '#b8bec8', 1.8);
  for (const x of [590, 672]) s += o(`M ${x} 352 L ${x + 22} 352 L ${x + 22} 382 L ${x} 382 Z`, '#3a3630', 2) + ln(`M ${x} 360 L ${x + 22} 360`, '#24201c', 1.6);
  // pantalón (cadera) para que se una con las piernas
  const P = 'M 576 360 L 704 360 L 712 452 L 652 456 L 640 420 L 628 456 L 568 452 Z';
  s += f(P, PANT) + ln('M 576 360 L 568 452 M 704 360 L 712 452', OUT, SW) + ln('M 628 456 L 640 420 L 652 456', OUT, SW * 0.8) +
    clip(uid('lpn'), P, f('M 662 356 L 720 356 L 720 460 L 668 460 Z', PANTS, 'opacity=".6"'));
  s += o('M 574 336 C 610 344 670 344 706 336 L 708 360 C 670 368 610 368 572 360 Z', '#2a2622', 2.4) + o('M 632 340 L 648 340 L 648 362 L 632 362 Z', '#b8bec8', 1.8);
  // chamarra abierta: dos paneles de piel que caen hasta la cadera
  for (const sg of [-1, 1]) {
    const x0 = 640 + sg * 22, xs = 640 + sg * 84, xh = 640 + sg * 92;
    const J = `M ${x0} 214 C ${x0 + sg * 6} 260 ${x0 + sg * 8} 320 ${x0 + sg * 4} 392 L ${xh} 396 C ${xh + sg * 6} 330 ${xs + sg * 2} 270 ${xs - sg * 4} 232 C ${640 + sg * 62} 214 ${640 + sg * 40} 208 ${x0} 214 Z`;
    s += o(J, sg < 0 ? LJK : LJKS, SW) + clip(uid('ljk'), J, ln(`M ${x0 + sg * 10} 300 C ${x0 + sg * 26} 304 ${x0 + sg * 40} 304 ${x0 + sg * 52} 300`, sg < 0 ? LJKS : '#40280f', 2.4) +
      o(`M ${x0 + sg * 14} 306 L ${x0 + sg * 50} 306 L ${x0 + sg * 50} 312 L ${x0 + sg * 14} 312 Z`, sg < 0 ? LJKS : '#40280f', 0) +
      ln(`M ${x0 + sg * 4} 380 L ${xh} 384`, sg < 0 ? LJKH : LJK, 6) + ln(`M ${xs - sg * 6} 230 C ${xs - sg * 4} 280 ${xh - sg * 4} 330 ${xh - sg * 2} 380`, LJKH, 1.6, 'opacity=".5"'));
    s += circ(x0 + sg * 6, 352, 3, '#d8c080', 1.2);
  }
  // cuchillo de combate en su funda, de cabeza sobre el pecho (el sello de Leon en RE4)
  s += g('translate(628 296) rotate(-20)', o('M -9 0 L 9 0 L 8 58 L 0 70 L -8 58 Z', '#1e1c1c', 2) + o('M -12 -6 L 12 -6 L 12 2 L -12 2 Z', '#2a2826', 1.8) + o('M -6 -34 L 6 -34 L 6 -6 L -6 -6 Z', '#3a3634', 1.8) + ln('M -6 -26 L 6 -26 M -6 -18 L 6 -18', '#1a1816', 1.4));
  // cuello de borrego: grande y esponjado, sobre los hombros y las solapas
  const C = 'M 598 200 C 584 206 574 220 578 234 C 590 250 606 266 620 290 C 624 270 626 246 630 226 C 636 214 644 214 650 226 C 654 246 656 270 660 290 C 674 266 690 250 702 234 C 706 220 696 206 682 200 C 668 196 652 200 640 204 C 628 200 612 196 598 200 Z';
  s += o(C, LFUR, SW) + clip(uid('lfr'), C, f('M 652 196 C 690 200 708 226 690 250 L 662 296 L 720 296 L 720 196 Z', LFURS, 'opacity=".7"') +
    [...Array(9)].map((_, i) => ln(`M ${590 + i * 13} ${216 + (i % 3) * 8} c 3 -4 6 -4 9 0`, LFURS, 1.6)).join(''));
  return s;
}

// brazos con manga de chamarra y guante negro sin dedos
const leonArmFn = (A, op) => linkArm(A, Object.assign({}, op, { bare: false, sleeve: LJK, sleeveS: LJKS, glove: '#1e1c1c' }));
// pistola (local: centro del agarre en 0,0; el cañón va hacia +y)
function pistol(len = 120) {
  let s = '';
  s += o('M -9 -18 L 9 -18 L 11 28 L -11 28 Z', '#2a2a2e', 2);                     // empuñadura
  s += o(`M -12 22 L 12 22 L 12 ${len} L -12 ${len} Z`, '#3a3c42', 2);              // corredera
  s += ln(`M -6 40 L -6 ${len - 10} M 0 40 L 0 ${len - 10}`, '#56585e', 1.6, 'opacity=".7"');
  s += o(`M -4 ${len} L 4 ${len} L 4 ${len + 8} L -4 ${len + 8} Z`, '#1a1a1e', 1.6);
  return s;
}

function leonFigure(op = {}) {
  return linkFigure(Object.assign({
    headFn: leonHead, torso: leonTorso, armFn: leonArmFn, noGlove: true,
    L: { u: 16, f: 30, hand: 'fist' }, R: { u: -14, f: -10, hand: 'fist' }, legs: [4, -4], headScale: 1.05,
    // la pistola va DEBAJO del puño (mid), en la mano derecha de Leon, con el cañón al piso y hacia afuera
    mid: (AL, AR) => { const c = add(AL.wr, dirA(AL.fAng), 26); return g(`translate(${c[0].toFixed(1)} ${c[1].toFixed(1)}) rotate(${(AL.fAng + 105).toFixed(1)}) scale(1 -1)`, pistolSide(1.25)); }, // en su mano DERECHA (izquierda del espectador): Leon es diestro
  }, op));
}

// pistola de perfil (estilo Red9/Silver Ghost): cañón hacia +x, empuñadura hacia +y; centro del agarre en (0, 30)
function pistolSide(k = 1.25) {
  const M = '#2c2d32', MS = '#1a1b1f', MH = '#5a5c64';
  let s = '';
  s += o('M -8 4 L 16 4 L 12 34 C 11 38 -8 38 -10 34 Z', '#3a2a22', 2.2) + ln('M -6 14 L 12 14 M -8 24 L 11 24', '#24180f', 1.4); // empuñadura (cachas)
  s += o('M 16 6 C 16 22 22 26 34 26 C 42 26 44 18 44 6', 'none', 2.6, M);                                   // guardamonte
  s += ln('M 26 6 C 26 14 28 18 32 20', MS, 2.4);                                                               // gatillo
  s += o('M -12 -14 L 96 -14 L 96 0 L -12 0 Z', M, 2.4) + ln('M -6 -10 L 40 -10', MH, 2) + ln('M 50 -9 L 56 -9 M 60 -9 L 66 -9', MS, 1.6); // corredera
  s += o('M -10 0 L 70 0 L 70 8 L -10 8 Z', MS, 2);                                                            // armazón
  s += o('M 96 -11 L 108 -11 L 108 -3 L 96 -3 Z', MS, 1.8);                                                     // boca del cañón
  s += o('M -18 -16 L -10 -16 L -10 -6 L -16 -4 Z', MS, 1.6) + o('M 88 -20 L 93 -20 L 93 -14 L 88 -14 Z', MS, 1.2); // martillo y mira
  return g(`scale(${k}) translate(-2 -18)`, s);
}
// ---------- fondo: pueblo de España al atardecer (RE4): casas de piedra con tejas, campanario, árbol seco, cuervos, niebla ----------
function stoneHouse(x, y, w, h, wall, roof) {
  let s = o(`M ${x - 14} ${y - h} L ${x + w / 2} ${y - h - 70} L ${x + w + 14} ${y - h} Z`, roof, 3.5);
  s += clip(uid('rt'), `M ${x - 14} ${y - h} L ${x + w / 2} ${y - h - 70} L ${x + w + 14} ${y - h} Z`, [0, 1, 2].map(i => ln(`M ${x - 20} ${y - h - 14 - i * 18} L ${x + w + 20} ${y - h - 14 - i * 18}`, '#00000033', 3)).join(''));
  const W = `M ${x} ${y - h} L ${x + w} ${y - h} L ${x + w} ${y} L ${x} ${y} Z`;
  let wi = '';
  for (let i = 0; i < 18; i++) wi += ell(x + ((i * 53) % w), y - h + 20 + ((i * 37) % (h - 20)), 14, 7, '#00000022');
  s += o(W, wall, 3.5) + clip(uid('sw'), W, wi + f(`M ${x + w * 0.6} ${y - h} L ${x + w} ${y - h} L ${x + w} ${y} L ${x + w * 0.6} ${y} Z`, '#00000022'));
  s += o(`M ${x + w * 0.2} ${y} L ${x + w * 0.2} ${y - 110} L ${x + w * 0.2 + 60} ${y - 110} L ${x + w * 0.2 + 60} ${y} Z`, '#4a3426', 3);
  s += o(`M ${x + w * 0.62} ${y - h + 40} L ${x + w * 0.62 + 50} ${y - h + 40} L ${x + w * 0.62 + 50} ${y - h + 90} L ${x + w * 0.62} ${y - h + 90} Z`, '#f0a848', 3);
  return s;
}
function bgVillage() {
  let s = sky3('#4a4a5e', '#a07a6a', '#e0a070');
  s += circ(780, 820, 70, '#f6d08a', 0, OUT, 'opacity=".6"');
  // cerros y campanario a lo lejos
  s += f('M 0 1000 C 200 940 400 980 600 930 C 800 890 950 950 1080 920 L 1080 1300 L 0 1300 Z', '#6a5a5a');
  s += o('M 820 980 L 820 760 L 870 720 L 920 760 L 920 980 Z', '#8a7a6a', 3) + o('M 856 800 L 884 800 L 884 850 L 856 850 Z', '#2a1e18', 2) + ln('M 870 690 L 870 720 M 860 702 L 880 702', OUT, 4);
  s += stoneHouse(40, 1300, 300, 220, '#c8b8a0', '#9a5a3a') + stoneHouse(720, 1320, 340, 240, '#b8a890', '#8a4a30');
  // árbol seco
  s += o('M 520 1310 C 524 1200 516 1100 500 1020 L 512 1018 C 530 1100 540 1200 538 1310 Z', '#3a2a24', 3);
  s += ln('M 506 1060 C 470 1030 440 1020 410 990 M 512 1100 C 556 1070 590 1060 620 1020 M 504 1030 C 496 990 500 960 512 930 M 600 1036 L 630 1000', '#3a2a24', 6);
  for (const [x, y] of [[430, 990], [612, 1010], [700, 700], [300, 640]]) s += f(`M ${x - 14} ${y} C ${x - 6} ${y - 8} ${x - 2} ${y - 4} ${x} ${y} C ${x + 2} ${y - 4} ${x + 6} ${y - 8} ${x + 14} ${y} C ${x + 6} ${y - 3} ${x + 2} ${y - 1} ${x} ${y + 2} C ${x - 2} ${y - 1} ${x - 6} ${y - 3} ${x - 14} ${y} Z`, '#1a1414'); // cuervos
  // suelo de tierra y niebla baja
  s += f('M 0 1300 L 1080 1300 L 1080 1920 L 0 1920 Z', '#7a6448') + [...Array(14)].map((_, i) => ell((i * 97) % 1080, 1420 + ((i * 61) % 400), 30 + (i % 3) * 14, 6, '#5a4632', 0, OUT, 'opacity=".6"')).join('');
  s += f('M 0 1280 C 200 1250 400 1290 600 1260 C 800 1230 950 1270 1080 1250 L 1080 1360 L 0 1360 Z', '#e8d8c8', 'opacity=".35"');
  return s;
}

function stillLeonHook() {
  _uid = 0;
  let s = bgVillage();
  s += ell(540, 1634, 160, 16, '#000', 0, OUT, 'opacity=".3"');
  s += place(leonFigure({ head: { brow: 'det' } }), 540, 1634, 1080);
  s += nameTag(540, 360, 'LEON', 'de Resident Evil');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="0 0 1080 1920">${s}</svg>`;
}

// ---------- bebé Leon: piel clara, mechón castaño claro, lista LO QUE TIENES ----------
const LBABY = { '#f2c29c': '#f6d8c0', '#e2a77e': '#e8bca0', '#c48660': '#d09a7c' };
function bgNursery() {
  let s = rect(0, 0, 1080, 1920, '#dfe6ee');
  for (let x = 0; x < 1080; x += 90) s += rect(x, 0, 30, 1500, '#cbd6e2', 0, 0, 'opacity=".8"');
  const W = 'M 640 520 L 960 520 L 960 840 L 640 840 Z';
  s += o('M 620 500 L 980 500 L 980 860 L 620 860 Z', '#f4f0e4', 5) + o(W, '#a8c8e8', 4) +
    clip(uid('nw'), W, rect(640, 760, 320, 80, '#8aa860') + o('M 690 840 L 690 730 L 760 690 L 830 730 L 830 840 Z', '#e8dcc8', 3) + o('M 740 840 L 740 780 L 780 780 L 780 840 Z', '#6a4a30', 2)) +
    ln('M 800 520 L 800 840 M 640 680 L 960 680', '#f4f0e4', 10);
  // pistola de juguete en la repisa (guarda ese dato)
  s += o('M 120 900 L 460 900 L 460 920 L 120 920 Z', '#c8a070', 4) + g('translate(250 880) scale(1.6)', pistolSide(1).replace(/#2c2d32/g, '#f0c040').replace(/#1a1b1f/g, '#e85a40').replace(/#3a2a22/g, '#e85a40').replace(/#5a5c64/g, '#fff4c0'));
  s += rect(0, 1500, 1080, 420, '#b89068') + [...Array(7)].map((_, i) => ln(`M 0 ${1540 + i * 60} L 1080 ${1540 + i * 60}`, '#8a6a48', 3)).join('') + rect(0, 1488, 1080, 20, '#f2eee2', 3);
  return s;
}
function stillLeonBaby(T = 9.2) {
  _uid = 0;
  let s = bgNursery();
  s += babyCradle(T).replace(/#(f2c29c|e2a77e|c48660)/gi, (m) => LBABY[m.toLowerCase()]).replace(/<path d="[^"]*" fill="#5a3420" *\/>/g, '').replace(/fill="#d4a24a"/g, 'fill="#4a7cc0"').replace(/fill="#3a2214"/g, 'fill="#b0804e"');
  s += ln('M 405 1180 L 432 1188 M 475 1188 L 502 1180', '#86592f', 6);
  s += chip2(T, 3.7, 440, 1000, 'TÚ', 'a los 0 años', 220);
  s += checklist(T, 300, 330, 'LO QUE TIENES', [{ t: 'PLACA', at: 5.0, strike: 5.55 }, { t: 'PISTOLA', at: 6.15, strike: 6.75 }, { t: 'LO QUE VIENE', at: 7.4, strike: 8.5 }]);
  s += badge(T, 3.5, 'ESTADOS UNIDOS · 1977');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="0 0 1080 1920">${s}</svg>`;
}

// ===================== pueblo de RE4, versión detallada =====================
// muro de piedra: bloques irregulares en hileras, cada uno con contorno y sombra
function stoneWall(x, y, w, h, base, dark, light, seed = 1) {
  const W = `M ${x} ${y} L ${x + w} ${y} L ${x + w} ${y + h} L ${x} ${y + h} Z`;
  let r = seed * 7919 + 13; const rnd = () => { r = (r * 16807) % 2147483647; return (r % 10000) / 10000; };
  let st = rect(x, y, w, h, dark);
  for (let yy = y, row = 0; yy < y + h; yy += 26, row++) {
    let xx = x - (row % 2 ? 18 : 0);
    while (xx < x + w) {
      const bw = 34 + rnd() * 30, c = rnd() < 0.3 ? light : base;
      st += `<rect x="${(xx + 2).toFixed(1)}" y="${(yy + 2).toFixed(1)}" width="${(bw - 4).toFixed(1)}" height="22" rx="5" fill="${c}" stroke="${dark}" stroke-width="1.6"/>`;
      xx += bw;
    }
  }
  return o(W, base, 3.5) + clip(uid('stw'), W, st + f(`M ${x + w * 0.62} ${y} L ${x + w} ${y} L ${x + w} ${y + h} L ${x + w * 0.62} ${y + h} Z`, '#000', 'opacity=".14"'));
}
// techo de tejas de barro: hileras de tejas curvas, alero con vigas
function tileRoof(x, y, w, h, over = 22) {
  const R = `M ${x - over} ${y} L ${x + w / 2} ${y - h} L ${x + w + over} ${y} Z`;
  let t = rect(x - over - 10, y - h - 10, w + 2 * over + 20, h + 20, '#9a4a2e');
  for (let yy = y - h, row = 0; yy < y + 4; yy += 16, row++) for (let xx = x - over - 20 + (row % 2) * 11; xx < x + w + over + 20; xx += 22)
    t += `<path d="M ${xx} ${yy + 16} C ${xx} ${yy + 4} ${xx + 22} ${yy + 4} ${xx + 22} ${yy + 16}" fill="${row % 3 ? '#b85a38' : '#a64e30'}" stroke="#6a2e1a" stroke-width="1.6"/>`;
  let s = o(R, '#b85a38', 3.5) + clip(uid('tr'), R, t + f(`M ${x + w / 2} ${y - h} L ${x + w + over + 10} ${y} L ${x + w / 2} ${y} Z`, '#000', 'opacity=".18"'));
  s += o(`M ${x - over - 4} ${y} L ${x + w + over + 4} ${y} L ${x + w + over + 4} ${y + 9} L ${x - over - 4} ${y + 9} Z`, '#5a3a24', 2.4);
  for (let xx = x - over + 6; xx < x + w + over; xx += 34) s += o(`M ${xx} ${y + 9} L ${xx + 9} ${y + 9} L ${xx + 9} ${y + 17} L ${xx} ${y + 17} Z`, '#4a2e1c', 1.6);
  return s;
}
// puerta de tablas con herrajes de hierro, marco y escalón de piedra
function plankDoor(x, y, w, h) {
  let s = o(`M ${x - 8} ${y} L ${x - 8} ${y - h - 8} L ${x + w + 8} ${y - h - 8} L ${x + w + 8} ${y} Z`, '#8a7a66', 3);
  const D = `M ${x} ${y} L ${x} ${y - h} L ${x + w} ${y - h} L ${x + w} ${y} Z`;
  let d = rect(x, y - h, w, h, '#6a4a30');
  for (let xx = x + w / 4; xx < x + w; xx += w / 4) d += ln(`M ${xx} ${y - h} L ${xx} ${y}`, '#3e2a1a', 2);
  for (const yy of [y - h * 0.8, y - h * 0.25]) d += rect(x, yy - 5, w, 10, '#2a2420') + circ(x + 8, yy, 3, '#4a4440') + circ(x + w - 8, yy, 3, '#4a4440');
  s += o(D, '#6a4a30', 3) + clip(uid('pd'), D, d) + circ(x + w - 12, y - h / 2, 4, '#2a2420', 1.4);
  s += o(`M ${x - 14} ${y} L ${x + w + 14} ${y} L ${x + w + 18} ${y + 12} L ${x - 18} ${y + 12} Z`, '#9a8c78', 2.4);
  return s;
}
// ventana con postigos de madera (uno entreabierto), reja y luz cálida adentro
function shutterWin(x, y, w, h, lit = true) {
  let s = o(`M ${x - 6} ${y - 6} L ${x + w + 6} ${y - 6} L ${x + w + 6} ${y + h + 6} L ${x - 6} ${y + h + 6} Z`, '#8a7a66', 2.6);
  s += o(`M ${x} ${y} L ${x + w} ${y} L ${x + w} ${y + h} L ${x} ${y + h} Z`, lit ? '#f0a848' : '#2a2220', 2.4);
  if (lit) s += f(`M ${x} ${y + h} L ${x + w} ${y + h} L ${x + w} ${y + h * 0.6} Z`, '#c87a2a', 'opacity=".5"');
  s += ln(`M ${x + w / 3} ${y} L ${x + w / 3} ${y + h} M ${x + 2 * w / 3} ${y} L ${x + 2 * w / 3} ${y + h} M ${x} ${y + h / 2} L ${x + w} ${y + h / 2}`, '#2a2420', 2.6);
  s += o(`M ${x - 6 - w * 0.5} ${y - 4} L ${x - 6} ${y - 4} L ${x - 6} ${y + h + 4} L ${x - 6 - w * 0.5} ${y + h + 4} Z`, '#5a6a48', 2.4) + ln(`M ${x - 6 - w * 0.4} ${y + 6} L ${x - 6 - w * 0.4} ${y + h - 6} M ${x - 6 - w * 0.2} ${y + 6} L ${x - 6 - w * 0.2} ${y + h - 6}`, '#3e4a30', 1.6);
  s += o(`M ${x + w + 6} ${y - 4} L ${x + w + 6 + w * 0.3} ${y} L ${x + w + 6 + w * 0.3} ${y + h} L ${x + w + 6} ${y + h + 4} Z`, '#4e5e3e', 2.4);
  s += o(`M ${x - 10} ${y + h + 6} L ${x + w + 10} ${y + h + 6} L ${x + w + 8} ${y + h + 14} L ${x - 8} ${y + h + 14} Z`, '#9a8c78', 2);
  return s;
}
// casa de pueblo de dos pisos: piedra, techo de tejas, chimenea, balcón de madera
function villageHouse(x, y, w, h, opt = {}) {
  let s = '';
  if (opt.chimney !== false) s += stoneWall(x + w * 0.7, y - h - 110, 40, 90, '#a89a86', '#6a5e50', '#c4b8a4', 9) + o(`M ${x + w * 0.7 - 6} ${y - h - 118} L ${x + w * 0.7 + 46} ${y - h - 118} L ${x + w * 0.7 + 46} ${y - h - 108} L ${x + w * 0.7 - 6} ${y - h - 108} Z`, '#6a5e50', 2.4);
  s += stoneWall(x, y - h, w, h, opt.base || '#b8aa94', opt.dark || '#6e6252', opt.light || '#cfc3ae', opt.seed || 3);
  s += o(`M ${x - 6} ${y - 22} L ${x + w + 6} ${y - 22} L ${x + w + 6} ${y + 4} L ${x - 6} ${y + 4} Z`, '#7a6e5e', 2.4);
  s += tileRoof(x, y - h, w, opt.roofH || 90);
  // la puerta va de un lado y la ventana de abajo del otro, para que nunca se encimen
  const dX = opt.doorX ?? 0.14, dx = x + w * dX, doorLeft = dX < 0.5;
  const wx = doorLeft ? x + w * 0.62 : x + w * 0.14;
  s += plankDoor(dx, y, 64, 120);
  s += shutterWin(wx, y - 150, 70, 64, opt.lit !== false);
  s += shutterWin(opt.balcony ? wx + 5 : (doorLeft ? x + w * 0.18 : x + w * 0.62), y - h + 40, 60, 56, false); // con balcón, la ventana va detrás del balcón
  if (opt.balcony) { // balcón de madera en el segundo piso
    const bx = Math.max(x + 8, (doorLeft ? x + w * 0.62 : x + w * 0.14) - 30), by = y - h + 112;
    s += o(`M ${bx} ${by} L ${bx + 130} ${by} L ${bx + 130} ${by + 12} L ${bx} ${by + 12} Z`, '#5a3a24', 2.4);
    for (let i = 0; i <= 8; i++) s += o(`M ${bx + 4 + i * 15.5} ${by - 44} L ${bx + 10 + i * 15.5} ${by - 44} L ${bx + 10 + i * 15.5} ${by} L ${bx + 4 + i * 15.5} ${by} Z`, '#6a4a30', 1.4);
    s += o(`M ${bx - 4} ${by - 50} L ${bx + 134} ${by - 50} L ${bx + 134} ${by - 42} L ${bx - 4} ${by - 42} Z`, '#5a3a24', 2.2);
  }
  return s;
}
// campanario de piedra con arcos, campana y cruz de hierro
function bellTower(x, y, w, h) {
  let s = stoneWall(x, y - h, w, h, '#a89a86', '#625648', '#c0b4a0', 21);
  const ax = x + w * 0.22, aw = w * 0.56, ay = y - h + 40;
  s += o(`M ${ax} ${ay + 90} L ${ax} ${ay + 30} C ${ax} ${ay} ${ax + aw} ${ay} ${ax + aw} ${ay + 30} L ${ax + aw} ${ay + 90} Z`, '#2a2220', 3);
  s += o(`M ${ax + aw / 2 - 20} ${ay + 34} C ${ax + aw / 2 - 20} ${ay + 10} ${ax + aw / 2 + 20} ${ay + 10} ${ax + aw / 2 + 20} ${ay + 34} L ${ax + aw / 2 + 26} ${ay + 60} L ${ax + aw / 2 - 26} ${ay + 60} Z`, '#c8a050', 2.6) + circ(ax + aw / 2, ay + 64, 6, '#8a6a30', 2);
  s += o(`M ${x - 10} ${y - h} L ${x + w / 2} ${y - h - 70} L ${x + w + 10} ${y - h} Z`, '#8a4a30', 3);
  s += ln(`M ${x + w / 2} ${y - h - 70} L ${x + w / 2} ${y - h - 120} M ${x + w / 2 - 16} ${y - h - 102} L ${x + w / 2 + 16} ${y - h - 102}`, '#1e1a18', 6);
  s += o(`M ${x - 12} ${y - h + 4} L ${x + w + 12} ${y - h + 4} L ${x + w + 12} ${y - h + 14} L ${x - 12} ${y - h + 14} Z`, '#8a7a66', 2.4);
  return s;
}
function haystack(x, y, k = 1) {
  let s = o(`M ${x - 70 * k} ${y} C ${x - 70 * k} ${y - 70 * k} ${x - 30 * k} ${y - 110 * k} ${x} ${y - 110 * k} C ${x + 30 * k} ${y - 110 * k} ${x + 70 * k} ${y - 70 * k} ${x + 70 * k} ${y} Z`, '#d8b060', 3);
  for (let i = 0; i < 9; i++) s += ln(`M ${x - 60 * k + i * 15 * k} ${y - 4} C ${x - 50 * k + i * 12 * k} ${y - 50 * k} ${x - 20 * k + i * 6 * k} ${y - 90 * k} ${x - 6 * k + i * 2 * k} ${y - 104 * k}`, '#a88030', 1.6);
  return s;
}
function woodFence(x0, x1, y) {
  let s = '';
  for (let x = x0; x <= x1; x += 46) s += o(`M ${x} ${y} L ${x} ${y - 70} L ${x + 5} ${y - 78} L ${x + 10} ${y - 70} L ${x + 10} ${y} Z`, '#7a5a3a', 2);
  s += o(`M ${x0 - 6} ${y - 52} L ${x1 + 16} ${y - 56} L ${x1 + 16} ${y - 46} L ${x0 - 6} ${y - 42} Z`, '#6a4a30', 2) + o(`M ${x0 - 6} ${y - 24} L ${x1 + 16} ${y - 20} L ${x1 + 16} ${y - 10} L ${x0 - 6} ${y - 14} Z`, '#6a4a30', 2);
  return s;
}
function bgVillage() {
  let s = sky3('#3e3e54', '#9a6e66', '#e8a070');
  s += circ(780, 840, 76, '#f6d08a', 0, OUT, 'opacity=".55"');
  for (const [x, y, k] of [[180, 180, 1.1], [860, 120, 0.9], [560, 560, 0.8], [120, 520, 0.7]]) s += g(`translate(${x} ${y}) scale(${k})`, ell(0, 0, 110, 26, '#8a6a78', 0, OUT, 'opacity=".75"') + ell(70, -16, 70, 26, '#9a7a84', 0, OUT, 'opacity=".75"') + ell(-70, 4, 60, 20, '#7a5e6e', 0, OUT, 'opacity=".75"'));
  for (const [y, x0, x1] of [[260, -40, 600], [420, 500, 1120]]) s += f(`M ${x0} ${y} C ${x0 + 120} ${y - 18} ${x1 - 120} ${y - 18} ${x1} ${y} C ${x1 - 120} ${y + 12} ${x0 + 120} ${y + 12} ${x0} ${y} Z`, '#5a4258', 'opacity=".55"');
  s += f('M 0 1010 C 200 950 400 990 600 940 C 800 900 950 960 1080 930 L 1080 1320 L 0 1320 Z', '#5e5258');
  s += f('M 0 1060 C 220 1030 420 1070 640 1040 C 820 1016 960 1050 1080 1036 L 1080 1320 L 0 1320 Z', '#6e6058');
  // casas lejanas (más chicas y con niebla) y el campanario
  s += g('translate(300 380) scale(0.55)', villageHouse(40, 1120, 300, 200, { seed: 7, chimney: false, lit: true }));
  s += bellTower(800, 1080, 120, 300);
  s += f('M 0 1000 L 1080 1000 L 1080 1320 L 0 1320 Z', '#e8d8c8', 'opacity=".22"');
  // casas de enfrente, a los lados de Leon
  s += villageHouse(-30, 1330, 330, 300, { seed: 3, doorX: 0.62, balcony: true });
  s += villageHouse(760, 1340, 380, 300, { seed: 5, base: '#c4b49c', doorX: 0.08 });
  s += haystack(700, 1360, 0.8) + woodFence(250, 520, 1350);
  // árbol seco y cuervos
  s += o('M 560 1320 C 564 1220 556 1130 540 1050 L 552 1048 C 570 1130 580 1220 578 1320 Z', '#3a2a24', 3);
  s += ln('M 546 1090 C 510 1060 480 1050 450 1020 M 552 1130 C 596 1100 630 1090 660 1050 M 544 1060 C 536 1020 540 990 552 960', '#3a2a24', 6);
  for (const [x, y] of [[456, 1020], [652, 1044], [700, 700], [300, 640]]) s += f(`M ${x - 14} ${y} C ${x - 6} ${y - 8} ${x - 2} ${y - 4} ${x} ${y} C ${x + 2} ${y - 4} ${x + 6} ${y - 8} ${x + 14} ${y} C ${x + 6} ${y - 3} ${x + 2} ${y - 1} ${x} ${y + 2} C ${x - 2} ${y - 1} ${x - 6} ${y - 3} ${x - 14} ${y} Z`, '#1a1414');
  // suelo de tierra con piedras y niebla baja
  const gid = uid('gd');
  s += `<defs><linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8e7656"/><stop offset=".35" stop-color="#7a6448"/><stop offset="1" stop-color="#6a5640"/></linearGradient></defs>`;
  s += f('M 0 1326 L 1080 1326 L 1080 1920 L 0 1920 Z', `url(#${gid})`);
  s += f('M 300 1326 C 420 1330 660 1330 780 1326 L 1080 1920 L 0 1920 Z', '#9a8262', 'opacity=".55"'); // camino de tierra
  s += [...Array(16)].map((_, i) => ell((i * 97) % 1080, 1420 + ((i * 61) % 440), 26 + (i % 3) * 12, 7, '#5a4632', 0, OUT, 'opacity=".55"')).join('');
  s += [...Array(10)].map((_, i) => ell((i * 131 + 40) % 1080, 1360 + ((i * 47) % 500), 9, 6, '#8a8276', 2, '#4a3e30')).join(''); // piedritas
  const fid = uid('fg');
  s += `<defs><linearGradient id="${fid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8d8c8" stop-opacity="0"/><stop offset=".5" stop-color="#e8d8c8" stop-opacity=".35"/><stop offset="1" stop-color="#e8d8c8" stop-opacity="0"/></linearGradient></defs>`;
  s += rect(0, 1240, 1080, 160, `url(#${fid})`);
  return s;
}

// ===================== ESCENA: Raccoon City 1998 (RE2) =====================
// Leon novato con el uniforme de la policía (camisa azul marino, chaleco negro con R.P.D., cinturón con funda)
const RPDB = '#2e4468', RPDBS = '#1f3050', RPDV = '#1c1c20', RPDVS = '#101012';
function leonRPDTorso() {
  const T = 'M 604 204 C 622 200 658 200 676 204 C 696 210 714 218 724 230 C 734 246 726 266 713 282 C 706 304 702 326 700 344 L 580 344 C 578 326 574 304 567 282 C 554 266 546 246 556 230 C 566 218 584 210 604 204 Z';
  let s = o(T, RPDB, SW) + clip(uid('rpt'), T, f('M 664 200 C 716 224 720 300 702 350 L 760 350 L 760 200 Z', RPDBS, 'opacity=".6"'));
  s += o('M 620 202 L 640 224 L 660 202 L 652 198 L 640 210 L 628 198 Z', RPDBS, 2); // cuello de camisa
  // chaleco antibalas negro con placas y letras R.P.D.
  const V = 'M 586 226 C 600 220 616 218 626 222 L 640 240 L 654 222 C 664 218 680 220 694 226 C 700 260 702 300 698 344 L 582 344 C 578 300 580 260 586 226 Z';
  s += o(V, RPDV, SW) + clip(uid('rpv'), V, f('M 660 216 L 720 216 L 720 350 L 664 350 Z', RPDVS, 'opacity=".7"') + ln('M 590 300 L 690 300', '#2c2c32', 2));
  s += `<text x="640" y="292" text-anchor="middle" font-family="Lilita,sans-serif" font-size="26" fill="#f2f0e8" letter-spacing="2">R.P.D.</text>`;
  s += o('M 664 240 L 684 240 L 684 256 L 664 256 Z', '#d8b84a', 1.6); // placa
  s += o('M 596 238 L 612 238 L 612 262 L 596 262 Z', '#2a2a30', 1.6); // radio
  // cinturón con funda, cadera del pantalón azul
  const P = 'M 576 360 L 704 360 L 712 452 L 652 456 L 640 420 L 628 456 L 568 452 Z';
  s += f(P, PANT) + ln('M 576 360 L 568 452 M 704 360 L 712 452', OUT, SW) + ln('M 628 456 L 640 420 L 652 456', OUT, SW * 0.8);
  s += o('M 574 336 C 610 344 670 344 706 336 L 708 360 C 670 368 610 368 572 360 Z', '#141414', 2.4) + o('M 632 340 L 648 340 L 648 362 L 632 362 Z', '#b8bec8', 1.8);
  s += o('M 692 350 L 716 350 L 714 404 L 694 404 Z', '#141414', 2) + o('M 698 340 L 712 340 L 712 354 L 698 354 Z', '#2a2a2e', 1.6); // funda
  return s;
}
const rpdArmFn = (A, op) => linkArm(A, Object.assign({}, op, { bare: false, sleeve: RPDB, sleeveS: RPDBS, glove: '#141414' }));
function leonRPD(op = {}) {
  return linkFigure(Object.assign({
    headFn: leonHead, torso: leonRPDTorso, armFn: rpdArmFn, noGlove: true, headScale: 1.05,
    L: { u: 16, f: 30, hand: 'fist' }, R: { u: -14, f: -10, hand: 'fist' }, legs: [5, -4], head: { brow: 'angry' },
    mid: (AL) => { const c = add(AL.wr, dirA(AL.fAng), 26); return g(`translate(${c[0].toFixed(1)} ${c[1].toFixed(1)}) rotate(${(AL.fAng + 105).toFixed(1)}) scale(1 -1)`, pistolSide(1.25)); },
  }, op));
}
// zombi: el mismo cuerpo humano con piel gris verdosa, ropa rota, ojos blancos, boca abierta, brazos estirados
const ZMAP = { '#f0cdb0': '#9aa88a', '#d2a68a': '#7a8a6c', '#fae2cf': '#b4c0a2', '#a8785e': '#4e5a44' };
const zskin = (s) => s.replace(/#(f0cdb0|d2a68a|fae2cf|a8785e)/gi, (m) => ZMAP[m.toLowerCase()]);
function zombieHead() {
  let s = o(FACE_LE, SKN, SW) + clip(uid('zf'), FACE_LE, f('M 650 56 C 688 72 690 126 668 182 L 720 182 L 720 56 Z', SKNS, 'opacity=".5"') + ell(624, 150, 8, 5, '#6a2a22', 0, OUT, 'opacity=".5"'));
  s += o('M 600 104 C 594 72 612 52 640 52 C 668 52 686 72 680 104 C 670 86 656 78 640 78 C 624 78 610 86 600 104 Z', '#3a3430', SW); // pelo ralo
  for (const ex of [621, 659]) s += ell(ex, 113, 9, 6, '#f4f2e0', 2, OUT) + circ(ex + 2, 114, 1.6, '#c8c4a8') + ln(`M ${ex - 11} 106 L ${ex + 9} 109`, '#3a3430', 3);
  s += o('M 628 146 C 630 166 650 168 652 146 C 646 150 634 150 628 146 Z', '#3a1612', 2) + ln('M 632 148 L 634 156 M 640 149 L 640 158 M 648 148 L 646 156', '#d8d0b0', 2.4);
  s += ln('M 664 124 C 668 132 670 140 668 148', '#6a2a22', 2.2, 'opacity=".7"');
  return s;
}
function zombieTorso(col, colS) {
  return () => {
    const T = 'M 604 204 C 622 200 658 200 676 204 C 696 210 714 218 724 230 C 734 246 726 266 713 282 C 706 304 702 326 700 344 L 580 344 C 578 326 574 304 567 282 C 554 266 546 246 556 230 C 566 218 584 210 604 204 Z';
    let s = o(T, col, SW) + clip(uid('zt'), T, f('M 664 200 C 716 224 720 300 702 350 L 760 350 L 760 200 Z', colS, 'opacity=".6"') + f('M 600 280 L 620 300 L 610 330 L 630 344 L 590 344 Z', SKN) + ln('M 650 250 L 670 280 M 660 240 L 688 268', '#6a2a22', 3, 'opacity=".6"'));
    const P = 'M 576 344 L 704 344 L 712 452 L 652 456 L 640 420 L 628 456 L 568 452 Z';
    s += f(P, '#4a4038') + ln('M 576 344 L 568 452 M 704 344 L 712 452', OUT, SW) + ln('M 628 456 L 640 420 L 652 456', OUT, SW * 0.8);
    return s;
  };
}
function zombie(col, colS, t = 0) {
  const w = Math.sin(t) * 6;
  return zskin(linkFigure({ headFn: zombieHead, torso: zombieTorso(col, colS), armFn: (A, op) => linkArm(A, Object.assign({}, op, { bare: false, sleeve: col, sleeveS: colS, glove: false })), noGlove: true, bare: false,
    L: { u: -62 - w, f: -84 - w, hand: 'open', front: true }, R: { u: -78 - w, f: -92 - w, hand: 'open' }, legs: [6, -2] })); // brazos estirados hacia la derecha de la imagen
}
function bgRaccoon() {
  let s = sky3('#0e1226', '#2a1e3a', '#7a2e2a');
  s += circ(860, 300, 60, '#e8e4d0', 0, OUT, 'opacity=".85"') + circ(842, 288, 60, '#1a1830', 0, OUT, 'opacity=".0"'); // luna
  // edificios lejanos en silueta, con fuego y humo
  for (const [x, w, h] of [[-20, 160, 520], [130, 120, 640], [240, 180, 460], [700, 140, 560], [830, 120, 700], [940, 160, 500]]) {
    s += o(`M ${x} 1250 L ${x} ${1250 - h} L ${x + w} ${1250 - h} L ${x + w} 1250 Z`, '#1c1a2a', 3);
    for (let yy = 1250 - h + 30; yy < 1220; yy += 46) for (let xx = x + 16; xx < x + w - 24; xx += 36) s += rect(xx, yy, 18, 24, ((xx * 7 + yy) % 5) ? '#2a2638' : '#e8a040');
  }
  for (const [x, y, k] of [[180, 640, 1], [880, 600, 1.2]]) s += g(`translate(${x} ${y}) scale(${k})`, [0, 1, 2, 3].map(i => circ(i * 20 - 30, -i * 60, 50 + i * 12, '#3a3040', 0, OUT, 'opacity=".55"')).join(''));
  s += g('translate(0 -20)', fireBank(1250, 120, 160, 120, 3) + fireBank(1250, 820, 200, 150, 7));
  // comisaría R.P.D. a la izquierda: fachada con columnas, puerta, escalones y letrero
  s += g('translate(-200 0)', o('M 330 1260 L 330 900 L 750 900 L 750 1260 Z', '#6a6672', 4) + o('M 300 900 L 540 780 L 780 900 Z', '#5a5662', 4) +
    [360, 440, 620, 700].map(x => o(`M ${x} 1240 L ${x} 940 L ${x + 30} 940 L ${x + 30} 1240 Z`, '#8a8692', 3)).join('') +
    o('M 490 1260 L 490 1080 C 490 1040 590 1040 590 1080 L 590 1260 Z', '#2a2630', 3) +
    o('M 420 912 L 660 912 L 660 950 L 420 950 Z', '#2a2630', 3) + `<text x="540" y="942" text-anchor="middle" font-family="Lilita,sans-serif" font-size="30" fill="#e8e2d0">R.P.D.</text>` +
    o('M 310 1260 L 770 1260 L 790 1290 L 290 1290 Z', '#7a7682', 3));
  // calle, patrulla con torreta encendida
  s += f('M 0 1290 L 1080 1290 L 1080 1920 L 0 1920 Z', '#2a2830') + ln('M 0 1560 L 1080 1560', '#e8c040', 6, 'stroke-dasharray="70 50"');
  s += g('translate(700 1400)', o('M 0 0 L 300 0 L 300 -70 L 230 -70 L 200 -120 L 80 -120 L 50 -70 L 0 -70 Z', '#f2f0ea', 3.5) + o('M 0 -40 L 300 -40 L 300 -8 L 0 -8 Z', '#1c1c20', 2.5) +
    `<text x="150" y="-16" text-anchor="middle" font-family="Lilita,sans-serif" font-size="22" fill="#f2f0ea">POLICE</text>` + o('M 90 -112 L 135 -112 L 135 -76 L 70 -76 Z M 150 -112 L 195 -112 L 215 -76 L 150 -76 Z', '#7aa0c0', 2.4) +
    o('M 120 -136 L 150 -136 L 150 -122 L 120 -122 Z', '#e0302a', 2) + o('M 150 -136 L 180 -136 L 180 -122 L 150 -122 Z', '#3a6ae0', 2) + circ(64, 0, 26, '#1a1a1c', 3) + circ(240, 0, 26, '#1a1a1c', 3) + circ(64, 0, 10, '#8a8a90') + circ(240, 0, 10, '#8a8a90'));
  return s;
}
function stillRaccoon(T = 30) {
  _uid = 0;
  let s = bgRaccoon();
  s += place(zombie('#7a6a58', '#5a4c3e', 0.4), 880, 1520, 580, true) + place(zombie('#5a6a7a', '#3e4c5a', 1.6), 170, 1540, 600);
  s += ell(540, 1700, 150, 14, '#000', 0, OUT, 'opacity=".35"') + place(leonRPD(), 540, 1700, 1000);
  s += nameTag(540, 300, 'RACCOON CITY', 'tu primer día de trabajo');
  s += title(540, 470, 84, '1998', '#f6d08a', 12);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="0 0 1080 1920">${s}</svg>`;
}

// ===================== ESCENA: Ada Wong (la mujer del vestido rojo) =====================
const ADAS = { '#f0cdb0': '#f2d4bc', '#d2a68a': '#d8ae94' };
function adaHead() {
  const F = 'M 640 64 C 616 64 604 80 604 102 C 604 124 609 141 618 153 C 625 162 633 167 640 167 C 647 167 655 162 662 153 C 671 141 676 124 676 102 C 676 80 664 64 640 64 Z';
  let s = '';
  // melena corta negra tipo bob (detrás de la cara)
  s += o('M 594 112 C 584 70 606 40 640 40 C 674 40 696 70 686 112 C 690 132 690 150 684 162 C 670 158 660 156 656 150 L 624 150 C 620 156 610 158 596 162 C 590 150 590 132 594 112 Z', '#16141a', SW);
  s += o(F, SKN, SW) + clip(uid('adf'), F, f('M 650 60 C 684 74 688 122 668 170 L 720 170 L 720 60 Z', SKNS, 'opacity=".38"') + ell(622, 138, 8, 4.5, '#ec9a90', 0, OUT, 'opacity=".3"'));
  // ojos rasgados con delineado, cejas finas
  for (const [ex, sg] of [[621, -1], [659, 1]]) {
    s += o(`M ${ex - 10} ${113} C ${ex - 4} ${108} ${ex + 5} ${108} ${ex + 11} ${110 - sg}`, 'none', 0) + o(`M ${ex - 10} 113 C ${ex - 4} 108.5 ${ex + 5} 108.5 ${ex + 10} 111 C ${ex + 5} 116 ${ex - 4} 116 ${ex - 10} 113 Z`, '#fbf8f2', 1);
    s += circ(ex, 112.6, 3.4, '#3a2418') + circ(ex, 112.6, 1.7, '#0e0806') + circ(ex + 1.1, 111.6, 0.8, '#fff');
    s += ln(`M ${ex - 11} 113 C ${ex - 4} 107 ${ex + 5} 107 ${ex + 13} 109`, OUT, 2.8);
    s += ln(`M ${ex - 10} 101 C ${ex - 3} 98 ${ex + 4} 98 ${ex + 10} 100`, '#16141a', 2.2);
  }
  s += ln('M 642 120 C 644 128 645 132 641 135', SKNS, 1.7);
  s += o('M 630 147 C 635 144 645 144 650 147 C 646 153 634 153 630 147 Z', '#c8282e', 1.2) + ln('M 630 147 C 636 148.5 644 148.5 650 147', '#7a1418', 1.3); // labios rojos
  // fleco recto y lados que enmarcan la cara
  const top = 'M 600 112 C 592 76 610 48 640 48 C 670 48 688 76 680 112 C 676 100 672 92 664 86 C 650 90 630 90 616 86 C 608 92 604 100 600 112 Z';
  s += o(top, '#16141a', SW) + clip(uid('adh'), top, ln('M 618 58 C 630 54 650 54 664 60', '#3a3644', 2.4));
  s += o('M 600 104 C 596 124 598 146 606 160 C 610 146 612 126 610 106 Z', '#16141a', 2) + o('M 680 104 C 684 124 682 146 674 160 C 670 146 668 126 670 106 Z', '#16141a', 2);
  return s;
}
function adaTorso() { // vestido rojo de tirantes, entallado, hasta la rodilla, con abertura
  const D = 'M 612 212 C 626 208 654 208 668 212 C 690 222 702 238 700 262 C 696 290 690 320 690 344 C 700 380 714 430 722 480 C 726 510 726 534 722 556 L 558 556 C 554 534 554 510 558 480 C 566 430 580 380 590 344 C 590 320 584 290 580 262 C 578 238 590 222 612 212 Z';
  let s = o('M 604 204 C 622 200 658 200 676 204 C 690 210 700 218 704 228 L 576 228 C 580 218 590 210 604 204 Z', SKN, SW); // hombros descubiertos
  s += o(D, '#c8282e', SW) + clip(uid('add'), D, f('M 664 200 C 712 230 716 330 708 420 C 716 470 728 520 730 560 L 760 560 L 760 200 Z', '#962026', 'opacity=".7"') +
    ln('M 600 270 C 616 280 630 282 640 276 C 650 282 664 280 680 270', '#962026', 2) + ln('M 600 400 C 610 450 612 500 610 556', '#962026', 2) + f('M 664 470 L 680 556 L 650 556 Z', '#1e1a1a') +
    [0, 1, 2].map(i => circ(640, 232 + i * 20, 3, '#e8c060')).join(''));
  for (const sg of [-1, 1]) s += ln(`M ${640 + sg * 26} 210 L ${640 + sg * 34} 198`, '#962026', 4); // tirantes
  return s;
}
function adaLeg(side, deg = 0) { // piernas con medias negras y tacones
  const hip = side < 0 ? LK.hipL : LK.hipR, sg = side < 0 ? -1 : 1, kn = [hip[0] + sg * 2, LK.knee], an = [hip[0] + sg * 2, LK.ankle];
  const d = catmull([[hip[0] - 24, hip[1] - 6], [hip[0] + 24, hip[1] - 6], [kn[0] + 18, kn[1]], [an[0] + 14, an[1] - 60], [an[0] + 10, an[1] - 2], [an[0] - 10, an[1] - 2], [an[0] - 14, an[1] - 60], [kn[0] - 18, kn[1]]], true, .8);
  let s = o(d, '#2a2428', SW) + clip(uid('adl'), d, f(`M ${hip[0] + 4} ${hip[1]} L ${hip[0] + 40} ${hip[1]} L ${an[0] + 30} ${an[1]} L ${an[0] + 4} ${an[1]} Z`, '#141014', 'opacity=".6"'));
  const X = (v) => (an[0] + sg * v).toFixed(1);
  const heel = `M ${X(-12)} 676 C ${X(-14)} 690 ${X(-12)} 700 ${X(-8)} 708 L ${X(30)} 708 C ${X(34)} 704 ${X(30)} 694 ${X(16)} 688 L ${X(12)} 676 Z`;
  return o(heel, '#141014', SW) + o(`M ${X(-10)} 696 L ${X(-4)} 696 L ${X(-6)} 714 L ${X(-10)} 714 Z`, '#141014', 1.6) + g(`rotate(${deg} ${hip[0]} ${hip[1]})`, s);
}
function ada(op = {}) {
  return linkFigure(Object.assign({
    headFn: adaHead, torso: adaTorso, legFn: (sd, dg) => adaLeg(sd, dg), armFn: (A, o2) => linkArm(A, Object.assign({}, o2, { bare: true })), noGlove: true, bare: true, bodySX: 0.86,
    L: { u: 20, f: 40, hand: 'fist' }, R: { u: -40, f: 50, hand: 'fist' }, legs: [2, -6], // mano en la cadera
    mid: (AL) => { const c = add(AL.wr, dirA(AL.fAng), 26); return g(`translate(${c[0].toFixed(1)} ${c[1].toFixed(1)}) rotate(${(AL.fAng + 105).toFixed(1)}) scale(1 -1)`, pistolSide(1.1)); },
  }, op)).replace(/#(f0cdb0|d2a68a)/gi, (m) => ADAS[m.toLowerCase()]);
}
function bgHall() { // pasillo oscuro de la comisaría: paredes de madera, columnas, lámpara, piso de mosaico
  let s = rect(0, 0, 1080, 1920, '#2a2430');
  s += rect(0, 0, 1080, 1250, '#3a3040') + [...Array(8)].map((_, i) => o(`M ${i * 140 + 20} 300 L ${i * 140 + 120} 300 L ${i * 140 + 120} 1180 L ${i * 140 + 20} 1180 Z`, '#463a4a', 3)).join('');
  s += rect(0, 1180, 1080, 80, '#5a4630', 3) + rect(0, 260, 1080, 40, '#5a4630', 3);
  for (const x of [60, 960]) s += o(`M ${x} 1260 L ${x} 240 L ${x + 70} 240 L ${x + 70} 1260 Z`, '#6a6070', 4);
  s += o('M 520 0 L 560 0 L 560 120 L 520 120 Z', '#1a1a1c', 2) + o('M 480 120 L 600 120 L 580 170 L 500 170 Z', '#d8c890', 3) + `<ellipse cx="540" cy="900" rx="420" ry="700" fill="#f0d890" opacity=".12"/>`;
  s += o('M 140 520 L 400 520 L 400 760 L 140 760 Z', '#6a5038', 4) + o('M 160 540 L 380 540 L 380 740 L 160 740 Z', '#2e2a30', 3) + ln('M 200 700 L 260 620 L 300 670 L 340 600', '#8a7a6a', 4); // cuadro
  s += rect(0, 1260, 1080, 660, '#4a4450');
  for (let y = 1260; y < 1920; y += 60) for (let x = (y / 60) % 2 ? 0 : 60; x < 1080; x += 120) s += rect(x, y, 60, 60, '#5a5462');
  return s;
}
function stillAda(T = 30) {
  _uid = 0;
  let s = bgHall();
  s += ell(560, 1700, 120, 12, '#000', 0, OUT, 'opacity=".35"') + place(ada(), 560, 1700, 1000);
  s += nameTag(560, 520, 'ADA WONG', 'la mujer del vestido rojo');
  s += stamp(T, 0, 250, 1500, 'MIENTE', '#d8312a', -9, 74) + stamp(T, 0, 740, 1830, 'RECUÉRDALO', '#d8312a', 6, 56);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="0 0 1080 1920">${s}</svg>`;
}

// ===================== PORTADA =====================
function stillCover() {
  _uid = 0;
  let s = bgVillage();
  s += rect(0, 0, 1080, 900, '#000', 0, 0, 'opacity=".25"');
  s += ell(540, 1700, 170, 16, '#000', 0, OUT, 'opacity=".35"') + place(leonFigure({ head: { brow: 'angry' } }), 540, 1700, 1080);
  s += title(540, 200, 112, '¿Y SI NACIERAS', '#fbf0dc', 16) + title(540, 320, 112, 'COMO', '#fbf0dc', 16) + title(540, 520, 230, 'LEON?', '#FE482B', 18);
  s += g('translate(540 1790) rotate(-3)', rect(-330, -50, 660, 100, '#fbf6ec', 5, 50) + `<text x="0" y="18" text-anchor="middle" font-family="Lilita,sans-serif" font-size="50" fill="#1c1816">EL <tspan fill="#d8312a">NOVATO</tspan> DE RACCOON CITY</text>`);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="0 0 1080 1920">${s}</svg>`;
}
