// ===== CJ de cerca (gancho): cara en tres cuartos mirando a la derecha del espectador, como el primer cuadro del creador =====
// Espacio de la cabeza: 660x720 (ver cj_face.png). Luz de atardecer desde la derecha; sombra del lado de la oreja.
const CK = '#8a5634', CKS = '#6a3e24', CKD = '#56301c', CKH = '#a66c44', CKL = '#3a1e12';
const CHAIR = '#1a1210', CLIP = '#4e2418', CLIPL = '#8a5448', OUTC = '#140c0a';

function cjCloseHead(op = {}) {
  const gx = op.gx || 0;
  let s = '';
  // cuello (detrás de la cara)
  const NECK = 'M 200 580 C 226 680 236 760 226 1010 L 548 1010 C 524 780 528 690 540 610 C 500 664 470 700 440 704 C 360 690 270 650 200 580 Z';
  s += o(NECK, CK, 7, OUTC) + clip(uid('nk'), NECK, f('M 150 560 C 260 650 360 700 450 712 L 450 1020 L 150 1020 Z', CKS, 'opacity=".75"'));
  // oreja (lado izquierdo del espectador)
  const EAR = 'M 132 352 C 96 340 62 360 60 410 C 58 460 80 510 112 530 C 128 540 146 534 152 520 Z';
  s += o(EAR, CKS, 7, OUTC) + ln('M 118 384 C 96 392 90 430 98 462 C 104 486 116 500 128 506', CKD, 6) + ln('M 104 420 C 112 416 122 424 122 440', CKD, 4);
  // cara: frente ancha, pómulo, quijada larga y barbilla marcada
  const FACE = 'M 290 46 C 430 26 548 80 556 170 C 566 230 568 300 572 360 C 576 420 572 470 560 520 C 548 580 520 640 488 680 C 470 700 452 708 436 706 C 380 698 300 660 230 610 C 180 574 150 540 140 500 C 128 440 120 360 116 300 C 110 180 160 60 290 46 Z';
  let fi = '';
  // planos de sombra: lado de la oreja, bajo el pómulo, bajo la barbilla
  fi += f('M 100 280 C 160 300 220 330 250 380 C 280 440 300 520 330 600 C 340 640 360 680 380 720 L 100 720 Z', CKS, 'opacity=".85"');
  fi += f('M 250 420 C 300 450 340 470 370 520 C 340 520 300 500 270 480 Z', CKD, 'opacity=".35"');
  fi += f('M 330 640 C 400 680 470 690 540 600 L 560 720 L 330 720 Z', CKS, 'opacity=".6"');
  // luces: frente y puente de la nariz
  fi += f('M 280 170 C 330 150 420 150 470 180 C 440 210 360 220 290 210 Z', CKH, 'opacity=".55"');
  fi += f('M 452 360 C 470 400 482 440 486 470 C 474 470 466 440 458 400 Z', CKH, 'opacity=".7"');
  fi += f('M 530 300 C 552 340 560 400 556 450 C 548 420 540 360 530 300 Z', CKH, 'opacity=".5"');
  // pelo: corte corto con esquinas rectas en la frente (line-up) y patilla
  const HAIR = 'M 96 380 C 82 230 130 90 280 52 C 400 30 520 70 552 150 L 554 168 C 520 150 460 144 400 146 C 340 148 290 150 262 152 C 254 190 250 230 244 262 C 210 270 172 284 150 300 C 140 320 136 350 132 372 C 120 372 106 376 96 380 Z';
  fi += o(HAIR, CHAIR, 0) + clip(uid('hr'), HAIR, f('M 200 60 C 300 40 420 50 500 90 C 420 80 320 84 220 110 Z', '#3a2a24', 'opacity=".6"'));
  s += o(FACE, CK, 7, OUTC) + clip(uid('fc'), FACE, fi);

  // cejas gruesas, casi rectas, bajando hacia el centro (mirada seria)
  s += o('M 262 322 C 300 300 370 296 424 310 C 432 314 432 326 422 328 C 370 318 314 322 270 338 C 258 340 254 328 262 322 Z', CHAIR, 2, OUTC);
  s += o('M 472 316 C 500 304 536 300 558 306 L 560 320 C 534 318 506 322 478 330 C 468 332 466 320 472 316 Z', CHAIR, 2, OUTC);
  // ojos: rasgados, párpado de arriba pesado, iris café
  const eye = (cx, cy, w, h, k) => {
    let e = o(`M ${cx - w} ${cy + 4} C ${cx - w * 0.5} ${cy - h} ${cx + w * 0.4} ${cy - h} ${cx + w} ${cy - 2} C ${cx + w * 0.4} ${cy + h * 0.7} ${cx - w * 0.5} ${cy + h * 0.7} ${cx - w} ${cy + 4} Z`, '#eadfd0', 2.5, OUTC);
    e += clip(uid('ey'), `M ${cx - w} ${cy + 4} C ${cx - w * 0.5} ${cy - h} ${cx + w * 0.4} ${cy - h} ${cx + w} ${cy - 2} C ${cx + w * 0.4} ${cy + h * 0.7} ${cx - w * 0.5} ${cy + h * 0.7} ${cx - w} ${cy + 4} Z`,
      circ(cx + gx * k, cy + 1, h * 0.95, '#4a2a18') + circ(cx + gx * k, cy + 1, h * 0.45, '#120a06') + circ(cx + gx * k + h * 0.3, cy - h * 0.3, h * 0.2, '#fff') + f(`M ${cx - w - 4} ${cy - h - 6} L ${cx + w + 4} ${cy - h - 6} L ${cx + w + 4} ${cy - h * 0.35} C ${cx} ${cy - h * 0.6} ${cx - w * 0.5} ${cy - h * 0.4} ${cx - w - 4} ${cy - h * 0.2} Z`, CKS));
    e += ln(`M ${cx - w - 4} ${cy + 3} C ${cx - w * 0.5} ${cy - h * 1.15} ${cx + w * 0.4} ${cy - h * 1.15} ${cx + w + 4} ${cy - 3}`, OUTC, 6);
    e += ln(`M ${cx - w * 0.8} ${cy - h * 1.5} C ${cx - w * 0.3} ${cy - h * 1.9} ${cx + w * 0.4} ${cy - h * 1.9} ${cx + w * 0.85} ${cy - h * 1.4}`, CKD, 3, 'opacity=".7"');
    return e;
  };
  s += eye(330, 372, 40, 16, 1) + eye(518, 374, 28, 14, 0.7);
  // nariz larga: puente, punta, aletas anchas y fosas
  s += ln('M 448 340 C 456 380 466 430 476 462', CKD, 5);
  s += f('M 396 470 C 404 452 430 448 446 462 C 460 448 492 448 506 470 C 506 492 488 502 466 500 C 452 508 420 506 404 498 C 394 492 392 480 396 470 Z', CKS);
  s += ln('M 392 470 C 384 486 392 502 412 504 C 426 506 438 502 446 496 M 512 466 C 520 482 512 498 494 500', OUTC, 5);
  s += ell(428, 496, 10, 5, '#2a140c') + ell(486, 496, 8, 5, '#2a140c');
  // bigote fino justo arriba del labio
  s += o('M 352 548 C 384 532 420 528 444 534 C 468 528 500 530 520 542 C 500 540 470 540 444 544 C 420 540 384 542 352 554 Z', CHAIR, 1.5, OUTC);
  // labio superior grueso y oscuro, labio inferior más claro
  s += o('M 340 566 C 370 548 410 544 440 552 C 470 544 506 548 528 564 C 500 572 470 574 440 572 C 410 574 370 574 340 566 Z', CLIP, 3, OUTC);
  s += o('M 356 570 C 390 580 490 580 516 568 C 506 598 476 616 440 618 C 402 616 370 598 356 570 Z', CLIPL, 3, OUTC);
  s += f('M 400 588 C 430 594 460 594 486 586 C 470 600 420 602 400 588 Z', '#a86a5c', 'opacity=".6"');
  s += ln('M 340 568 C 380 574 500 576 528 566', OUTC, 4);
  // barbita en la barbilla
  s += o('M 438 640 C 452 636 466 640 470 650 C 468 674 460 694 448 704 C 438 690 432 670 432 652 C 432 646 434 642 438 640 Z', CHAIR, 1.5, OUTC);
  // pliegue de la mejilla
  s += ln('M 340 470 C 330 500 330 530 342 552', CKD, 3, 'opacity=".55"');
  return s;
}

// hombros y camiseta blanca sin mangas, en espacio de pantalla (cx 540)
function cjShoulders() {
  let s = '';
  const SH = 'M 20 1920 C 30 1660 90 1540 260 1500 C 340 1480 400 1460 440 1420 L 800 1420 C 830 1460 880 1480 940 1500 C 1040 1540 1070 1660 1076 1920 Z';
  s += o(SH, CK, 8, OUTC) + clip(uid('sh'), SH, f('M 60 1440 C 200 1500 300 1600 340 1920 L 0 1920 Z', CKS, 'opacity=".8"') + ln('M 300 1600 C 330 1680 340 1780 330 1920 M 790 1600 C 760 1680 750 1780 760 1920', CKD, 5, 'opacity=".5"'));
  const TK = 'M 300 1920 C 310 1780 320 1660 350 1530 C 380 1500 420 1490 446 1488 C 470 1600 540 1660 600 1662 C 670 1660 740 1600 768 1488 C 800 1494 840 1506 864 1530 C 890 1660 896 1780 900 1920 Z';
  return s;
}
function cjTankFront() {
  let s = '';
  const TK = 'M 300 1920 C 310 1780 320 1660 350 1530 C 380 1500 420 1490 446 1488 C 470 1600 540 1660 600 1662 C 670 1660 740 1600 768 1488 C 800 1494 840 1506 864 1530 C 890 1660 896 1780 900 1920 Z';
  s += o(TK, '#f4f1ea', 8, OUTC) + clip(uid('tk'), TK, f('M 330 1450 C 380 1600 420 1760 430 1920 L 300 1920 Z', '#d4d0c8', 'opacity=".8"') + ln('M 470 1740 C 480 1790 476 1860 470 1920 M 700 1740 C 710 1800 714 1860 710 1920 M 600 1700 C 608 1770 606 1850 600 1920', '#cfcac0', 4));
  return s;
}

// fondo del atardecer de Grove Street (vertical): cielo morado-naranja, palmeras en silueta, cables, casa y cerros con ciudad
function bgSunset() {
  const id = uid('ss');
  let s = `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3e2a58"/><stop offset=".35" stop-color="#9a4a6a"/><stop offset=".62" stop-color="#e27a5a"/><stop offset=".8" stop-color="#f4a868"/><stop offset="1" stop-color="#f6c488"/></linearGradient></defs>` + rect(0, 0, 1080, 1920, `url(#${id})`);
  for (const [y, x0, x1] of [[160, -40, 520], [300, 420, 1120], [520, -40, 380], [610, 640, 1120]]) s += f(`M ${x0} ${y} C ${x0 + 80} ${y - 14} ${x1 - 80} ${y - 14} ${x1} ${y} C ${x1 - 80} ${y + 10} ${x0 + 80} ${y + 10} ${x0} ${y} Z`, '#5a3060', 'opacity=".6"');
  // cerros y ciudad lejana
  s += f('M 0 1040 C 200 990 380 1020 560 980 C 760 940 900 990 1080 970 L 1080 1240 L 0 1240 Z', '#b86a6a', 'opacity=".55"');
  for (const [x, w, h] of [[640, 40, 150], [690, 54, 220], [750, 34, 120], [790, 46, 190], [846, 30, 100]]) s += f(`M ${x} 1050 L ${x} ${1050 - h} L ${x + w} ${1050 - h} L ${x + w} 1050 Z`, '#c98a8a', 'opacity=".7"');
  // palmeras en silueta
  const palmS = (x, y, h, k) => {
    let p = f(`M ${x - 6 * k} ${y} C ${x - 4 * k} ${y - h * 0.6} ${x + 10 * k} ${y - h * 0.9} ${x + 14 * k} ${y - h} L ${x + 22 * k} ${y - h} C ${x + 16 * k} ${y - h * 0.9} ${x + 6 * k} ${y - h * 0.6} ${x + 6 * k} ${y} Z`, '#3a2238');
    const tx = x + 18 * k, ty = y - h;
    for (const [dx, dy] of [[-1, 0.5], [-0.8, -0.2], [-0.3, -0.6], [0.3, -0.6], [0.8, -0.2], [1, 0.5], [0.4, 0.9], [-0.4, 0.9]])
      p += f(`M ${tx} ${ty} C ${tx + dx * 40 * k} ${ty + dy * 40 * k - 20 * k} ${tx + dx * 80 * k} ${ty + dy * 40 * k} ${tx + dx * 100 * k} ${ty + dy * 60 * k + 30 * k} C ${tx + dx * 70 * k} ${ty + dy * 40 * k + 14 * k} ${tx + dx * 40 * k} ${ty + dy * 30 * k} ${tx} ${ty + 8 * k} Z`, '#3a2238');
    return p;
  };
  s += palmS(110, 1250, 980, 1) + palmS(900, 1250, 1080, 1.1) + palmS(560, 1200, 760, 0.8);
  // cables
  s += ln('M -20 520 C 300 600 700 600 1100 500 M -20 560 C 300 660 700 650 1100 560 M -20 610 C 400 700 700 690 1100 620', '#2a1a26', 3);
  s += f('M 40 1260 L 54 1260 L 52 470 L 42 470 Z', '#2a1a26') + f('M 0 490 L 100 490 L 100 500 L 0 500 Z', '#2a1a26');
  // casa de dos pisos a lo lejos y pasto
  s += g('translate(200 1010) scale(0.9)', o('M 0 0 L 300 0 L 300 -200 L 0 -200 Z', '#7a5a4a', 3) + o('M -20 -200 L 150 -300 L 320 -200 Z', '#4a3040', 3) +
    [[30, -170], [200, -170], [30, -80], [200, -80]].map(([x, y]) => o(`M ${x} ${y} L ${x + 70} ${y} L ${x + 70} ${y + 50} L ${x} ${y + 50} Z`, '#f0c070', 2.5)).join('') + o('M 130 0 L 170 0 L 170 -70 L 130 -70 Z', '#e8e0d0', 2.5));
  s += f('M 0 1240 L 1080 1240 L 1080 1920 L 0 1920 Z', '#5a6a3a');
  s += f('M 0 1300 L 1080 1300 L 1080 1920 L 0 1920 Z', '#4a3a40');
  return s;
}

function stillCJClose() {
  _uid = 0;
  let s = bgSunset();
  s += cjShoulders();
  s += g('translate(150 420) scale(1.3)', cjCloseHead({ gx: 2 }));
  s += cjTankFront();
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="0 0 1080 1920">${s}</svg>`;
}
