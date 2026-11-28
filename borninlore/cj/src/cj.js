// ===== CJ (Carl Johnson, GTA San Andreas) · mismo sistema que Kratos/Link (figura 1280x720: cx 640, coronilla 48, pies 708) =====
// Carga después de hook_pro.js + scenes_pro.js + cj_rig.js (cuerpo humano de Link con piel morena y pies reales).
// CJ: delgado y atlético, cabeza rapada, cejas gruesas, labio superior marcado con un BIGOTE FINO justo arriba,
// camiseta blanca sin mangas, jeans azules holgados y tenis blancos.
const CJH = '#1c1411', CJHS = '#3a2a22';             // pelo rapado
const LIPU = '#5a2a1e', LIPL = '#74382a';            // labios
const CJTK = '#f6f3ec', CJTKS = '#d6d2ca';           // camiseta blanca
const JEAN = '#4068a6', JEANS = '#2e4e84', JEANH = '#5a84c0';

// ---------- cabeza ----------
const FACE_CJ = 'M 640 52 C 612 52 597 70 597 98 C 597 124 602 143 613 156 C 622 166 631 172 640 172 C 649 172 658 166 667 156 C 678 143 683 124 683 98 C 683 70 668 52 640 52 Z';
function cjHead(op = {}) {
  const gx = op.gx || 0, ey = 114 + (op.gy || 0);
  let s = '';
  // orejas metidas en los lados
  for (const sg of [-1, 1]) {
    const x0 = 640 + sg * 42;
    const e = `M ${x0} 100 C ${x0 + sg * 9} 96 ${x0 + sg * 13} 104 ${x0 + sg * 12} 114 C ${x0 + sg * 11} 124 ${x0 + sg * 6} 130 ${x0} 128 Z`;
    s += o(e, sg < 0 ? SKN : SKNS, 2.4) + ln(`M ${x0 + sg * 3} 106 C ${x0 + sg * 8} 108 ${x0 + sg * 8} 118 ${x0 + sg * 3} 122`, SKNL, 1.4);
  }
  // cara con sombra de forma del lado derecho del espectador
  let fi = f('M 652 48 C 694 66 694 132 670 180 L 720 180 L 720 48 Z', SKNS, 'opacity=".42"');
  fi += f('M 610 146 C 620 162 630 170 640 172 C 650 170 660 162 670 146 C 660 156 650 160 640 160 C 630 160 620 156 610 146 Z', SKNS, 'opacity=".35"'); // quijada
  fi += ell(626, 70, 16, 8, SKNH, 0, OUT, 'opacity=".35"');
  // pelo rapado: casquete oscuro con línea de frente recta y patillas cortas, con puntitos de textura
  const cap = 'M 596 104 C 594 72 610 50 640 50 C 670 50 686 72 684 104 L 678 104 C 676 92 672 84 666 80 C 656 76 648 75 640 75 C 632 75 624 76 614 80 C 608 84 604 92 602 104 Z';
  fi += f(cap, CJH, 'opacity=".88"');
  let dots = ''; let r = 77;
  for (let i = 0; i < 140; i++) { r = (r * 16807) % 2147483647; const x = 598 + (r % 860) / 10; r = (r * 16807) % 2147483647; const y = 50 + (r % 520) / 10; dots += circ(x.toFixed(1), y.toFixed(1), 0.9, CJHS, 0, OUT, 'opacity=".7"'); }
  fi += clip(uid('cjc'), cap, dots);
  s += o(FACE_CJ, SKN, SW) + clip(uid('cjf'), FACE_CJ, fi);
  // cejas gruesas, un poco fruncidas (mirada seria)
  const bA = op.brow === 'angry' ? 5 : op.brow === 'sad' ? -4 : 2;
  for (const sg of [-1, 1]) {
    const xi = 640 + sg * 7, xo = 640 + sg * 34;
    s += o(`M ${xo} ${ey - 13 - bA * 0.2} C ${xo - sg * 8} ${ey - 19} ${xi + sg * 10} ${ey - 19 + bA * 0.4} ${xi} ${ey - 13 + bA} L ${xi} ${ey - 9 + bA} C ${xi + sg * 10} ${ey - 13 + bA * 0.4} ${xo - sg * 8} ${ey - 13} ${xo} ${ey - 9 - bA * 0.2} Z`, CJH, 1.2);
  }
  // ojos almendrados, iris café oscuro, párpado de arriba pesado
  const eye = (ex) => {
    let e = o(`M ${ex - 11} ${ey} C ${ex - 6} ${ey - 5} ${ex + 6} ${ey - 5} ${ex + 11} ${ey} C ${ex + 6} ${ey + 4.5} ${ex - 6} ${ey + 4.5} ${ex - 11} ${ey} Z`, '#f6efe4', 1.0);
    e += circ(ex + gx, ey + 0.6, 3.9, '#3a2216') + circ(ex + gx, ey + 0.6, 1.9, '#0e0806') + circ(ex + gx + 1.2, ey - 0.6, 0.9, '#fff');
    e += ln(`M ${ex - 12} ${ey + 0.5} C ${ex - 6} ${ey - 6} ${ex + 6} ${ey - 6} ${ex + 12} ${ey}`, OUT, 2.6);
    e += ln(`M ${ex - 8} ${ey + 6} C ${ex - 3} ${ey + 8} ${ex + 3} ${ey + 8} ${ex + 8} ${ey + 6}`, SKNL, 1.1, 'opacity=".6"');
    return e;
  };
  if (op.eyesClosed) s += ln(`M 610 ${ey} C 616 ${ey + 4} 626 ${ey + 4} 632 ${ey} M 648 ${ey} C 654 ${ey + 4} 664 ${ey + 4} 670 ${ey}`, OUT, 2.2);
  else s += eye(621) + eye(659);
  // nariz ancha: puente, punta y aletas
  s += ln('M 637 118 C 636 124 634 130 633 134', SKNL, 1.5, 'opacity=".7"');
  s += f('M 629 134 C 631 128 649 128 651 134 C 652 139 647 141 640 141 C 633 141 628 139 629 134 Z', SKNS);
  s += ln('M 626 136 C 627 141 632 142 635 140 M 654 136 C 653 141 648 142 645 140', SKNL, 1.7);
  s += ell(635.5, 138.5, 2.3, 1.4, '#2e1810') + ell(644.5, 138.5, 2.3, 1.4, '#2e1810');
  // bigote fino justo arriba del labio
  s += ln('M 627 145.5 C 633 143.6 647 143.6 653 145.5', CJH, 1.9);
  // labios: el superior grueso y oscuro, el inferior un poco más claro
  const mo = op.mouth || 'flat';
  if (mo === 'smile') {
    s += o('M 627 150 C 634 147 646 147 653 150 C 649 158 631 158 627 150 Z', '#f4ece0', 1.3);
    s += f('M 627 150 C 633 146.5 638 147 640 148 C 642 147 647 146.5 653 150 C 646 149 634 149 627 150 Z', LIPU);
  } else {
    s += o('M 627 150 C 631 146 637 146 640 147.5 C 643 146 649 146 653 150 C 646 152 634 152 627 150 Z', LIPU, 1.1);
    s += o('M 629 151 C 634 157 646 157 651 151 C 645 153 635 153 629 151 Z', LIPL, 1.0);
    s += ln(mo === 'frown' ? 'M 627 152 C 634 149.5 646 149.5 653 152' : 'M 627 150.5 C 634 151.5 646 151.5 653 150.5', '#2a120c', 1.4);
  }
  return s;
}

// ---------- torso: camiseta blanca sin mangas + parte de arriba de los jeans ----------
function cjTorso() {
  const T = 'M 604 204 C 622 200 658 200 676 204 C 696 210 714 218 724 230 C 734 246 726 266 713 282 C 706 304 702 326 700 344 L 580 344 C 578 326 574 304 567 282 C 554 266 546 246 556 230 C 566 218 584 210 604 204 Z';
  let s = o(T, SKN, SW);
  s += clip(uid('cjt'), T, f('M 664 200 C 716 224 720 300 702 350 L 760 350 L 760 200 Z', SKNS, 'opacity=".45"') + ln('M 612 214 C 624 220 634 222 640 222 C 646 222 656 220 668 214', SKNS, 1.6));
  // jeans: pretina, presillas y bragueta (las piernas se dibujan antes, detrás)
  const J = 'M 576 336 L 704 336 L 712 452 L 690 470 L 652 470 L 640 430 L 628 470 L 590 470 L 568 452 Z';
  s += f(J, JEAN) + ln('M 576 336 L 568 452 M 704 336 L 712 452', OUT, SW) + clip(uid('cjj'), J, f('M 662 332 L 720 332 L 720 460 L 668 460 Z', JEANS, 'opacity=".55"') +
    ln('M 640 352 L 640 430', JEANS, 1.8) + ln('M 628 470 L 640 430 L 652 470', OUT, SW*0.8) + ln('M 644 354 C 652 370 652 396 642 414', '#e0b060', 1.4, 'stroke-dasharray="3 3"') +
    ln('M 584 362 C 596 372 606 378 612 380 M 696 362 C 684 372 674 378 668 380', JEANS, 1.6));
  s += o('M 576 334 L 704 334 L 705 350 L 575 350 Z', JEANS, 2) + o('M 636 336 L 644 336 L 644 348 L 636 348 Z', '#c8a060', 1.2);
  for (const x of [596, 620, 660, 684]) s += o(`M ${x - 3} 333 L ${x + 3} 333 L ${x + 3} 353 L ${x - 3} 353 Z`, JEAN, 1.2);
  // camiseta sin mangas: escote en U, tirantes, sisas profundas; cae suelta sobre la pretina
  const K = 'M 598 206 L 616 203 C 620 226 630 238 640 238 C 650 238 660 226 664 203 L 682 206 C 686 224 694 240 708 250 C 706 290 704 320 706 350 C 690 356 660 358 640 358 C 620 358 590 356 574 350 C 576 320 574 290 572 250 C 586 240 594 224 598 206 Z';
  s += o(K, CJTK, SW) + clip(uid('cjk'), K, f('M 662 198 C 712 224 716 300 704 362 L 760 362 L 760 198 Z', CJTKS, 'opacity=".75"') +
    ln('M 600 262 C 612 272 628 274 636 268 M 644 268 C 652 274 668 272 680 262', CJTKS, 1.6) +
    ln('M 606 300 C 604 318 606 334 610 350 M 676 304 C 678 320 676 336 672 350 M 622 322 C 628 330 632 342 630 354', CJTKS, 1.5) +
    ln('M 576 346 C 600 352 680 352 704 346', CJTKS, 2));
  return s;
}

// ---------- piernas: jeans holgados hasta el tobillo ----------
function cjLeg(side, deg = 0) {
  const hip = side < 0 ? LK.hipL : LK.hipR, sg = side < 0 ? -1 : 1;
  const kn = [hip[0] + sg * 3, LK.knee], an = [hip[0] + sg * 4, LK.ankle];
  const d = catmull([[hip[0] - 32, hip[1] - 8], [hip[0] + 32, hip[1] - 8], [kn[0] + 27, kn[1]], [an[0] + 27, an[1] - 40], [an[0] + 28, an[1] - 6], [an[0] - 28, an[1] - 6], [an[0] - 27, an[1] - 40], [kn[0] - 27, kn[1]]], true, .8);
  let s = o(d, JEAN, SW) + clip(uid('cjl'), d, f(`M ${hip[0] + 6} ${hip[1] - 12} L ${hip[0] + 44} ${hip[1] - 12} L ${an[0] + 40} ${an[1]} L ${an[0] + 8} ${an[1]} Z`, JEANS, 'opacity=".5"') +
    ln(`M ${an[0] - 24} ${an[1] - 30} C ${an[0] - 8} ${an[1] - 24} ${an[0] + 8} ${an[1] - 34} ${an[0] + 24} ${an[1] - 26} M ${an[0] - 22} ${an[1] - 16} C ${an[0] - 6} ${an[1] - 10} ${an[0] + 10} ${an[1] - 20} ${an[0] + 24} ${an[1] - 12}`, JEANS, 1.6) +
    ln(`M ${kn[0] - 14} ${kn[1] - 6} C ${kn[0] - 4} ${kn[1] + 2} ${kn[0] + 4} ${kn[1] + 2} ${kn[0] + 14} ${kn[1] - 6}`, JEANS, 1.4, 'opacity=".6"') +
    ln(`M ${hip[0] - sg * 20} ${hip[1] + 20} L ${an[0] - sg * 18} ${an[1] - 40}`, JEANH, 1.4, 'opacity=".5"'));
  const r = deg * Math.PI / 180, dx = an[0] - hip[0], dy = an[1] - hip[1];
  const ax = hip[0] + dx * Math.cos(r) - dy * Math.sin(r);
  return cjSneaker(ax, sg) + g(`rotate(${deg} ${hip[0]} ${hip[1]})`, s);
}
// tenis blancos de bota baja: punta redonda, suela gris, agujetas
function cjSneaker(ax, sg) {
  const G = 708, X = (v) => (ax + sg * v).toFixed(1);
  const F = `M ${X(-20)} 668 C ${X(-22)} 680 ${X(-24)} 692 ${X(-23)} 700 C ${X(-22)} ${G} ${X(-18)} ${G} ${X(-12)} ${G} L ${X(30)} ${G} C ${X(42)} ${G} ${X(46)} 700 ${X(42)} 692 C ${X(38)} 684 ${X(28)} 682 ${X(20)} 678 L ${X(20)} 668 Z`;
  let s = o(F, '#f6f4ee', SW);
  let inner = f(`M ${(ax + 4).toFixed(1)} 660 L ${(ax + 56).toFixed(1)} 660 L ${(ax + 56).toFixed(1)} 712 L ${(ax + 8).toFixed(1)} 712 Z`, '#cfccc4', 'opacity=".45"');
  inner += f(`M ${X(-30)} ${G - 7} L ${X(52)} ${G - 7} L ${X(52)} ${G + 4} L ${X(-30)} ${G + 4} Z`, '#8a8a8e');
  inner += ln(`M ${X(-30)} ${G - 7} L ${X(52)} ${G - 7}`, OUT, 1.6);
  inner += ln(`M ${X(-8)} 684 L ${X(10)} 682 M ${X(-6)} 690 L ${X(14)} 688 M ${X(-4)} 695 L ${X(18)} 693`, '#9a9890', 1.6);
  inner += ln(`M ${X(22)} ${G - 7} C ${X(24)} 696 ${X(32)} 690 ${X(40)} 692`, '#b8b6ae', 1.6);
  s += clip(uid('cjs'), F, inner);
  return s;
}

// brazo descubierto (delgado y marcado): usa linkArm con piel
const cjArmFn = (A, op) => linkArm(A, Object.assign({}, op, { bare: true }));

function cjFigure(op = {}) {
  return linkFigure(Object.assign({
    headFn: cjHead, torso: cjTorso, legFn: (side, deg) => cjLeg(side, deg), armFn: cjArmFn, noGlove: true, bare: true,
    L: { u: 12, f: 6, hand: 'fist' }, R: { u: -12, f: -6, hand: 'fist' }, legs: [3, -3], bodySX: 1.0, headScale: 1.2,
  }, op));
}

// ---------- fondo: Grove Street (calle cerrada, casas de un piso, palmeras, postes) ----------
function sky3(c1, c2, c3) { const id = uid('sk'); return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset=".6" stop-color="${c2}"/><stop offset="1" stop-color="${c3}"/></linearGradient></defs>` + rect(0, 0, 1080, 1920, `url(#${id})`); }
function palm(x, y, h, k = 1) {
  let s = '';
  const top = [x + 30 * k, y - h];
  s += o(`M ${x - 9 * k} ${y} C ${x - 6 * k} ${y - h * 0.5} ${top[0] - 10 * k} ${top[1] + h * 0.25} ${top[0] - 5 * k} ${top[1]} L ${top[0] + 5 * k} ${top[1]} C ${top[0]} ${top[1] + h * 0.25} ${x + 4 * k} ${y - h * 0.5} ${x + 9 * k} ${y} Z`, '#8a7458', 3);
  for (let i = 1; i < 10; i++) { const t = i / 10, yy = y - h * t, xx = x + 30 * k * t * t; s += ln(`M ${xx - 7 * k} ${yy} L ${xx + 7 * k} ${yy - 2}`, '#6a5640', 2); }
  const fr = [[-1, 0.2], [-0.8, -0.5], [-0.3, -0.9], [0.3, -0.9], [0.8, -0.5], [1, 0.2], [0.5, 0.6], [-0.5, 0.6]];
  for (const [i, [dx, dy]] of fr.entries()) {
    const ex = top[0] + dx * 120 * k, ey = top[1] + dy * 60 * k + 40 * k;
    s += o(`M ${top[0]} ${top[1]} C ${top[0] + dx * 50 * k} ${top[1] + dy * 60 * k - 20 * k} ${ex - dx * 20 * k} ${ey - 30 * k} ${ex} ${ey} C ${ex - dx * 30 * k} ${ey - 14 * k} ${top[0] + dx * 40 * k} ${top[1] + dy * 40 * k} ${top[0]} ${top[1] + 6 * k} Z`, i % 2 ? '#5c8a3a' : '#4a7430', 2.4);
  }
  s += circ(top[0], top[1] + 4 * k, 12 * k, '#7a6440', 2.4);
  return s;
}
function house(x, y, w, h, wall, wallS, trim, door, opt = {}) {
  let s = '';
  // techo de dos aguas con alero
  s += o(`M ${x - 26} ${y - h} L ${x + w / 2} ${y - h - 120} L ${x + w + 26} ${y - h} Z`, '#5e5a5c', 4);
  s += clip(uid('rf'), `M ${x - 26} ${y - h} L ${x + w / 2} ${y - h - 120} L ${x + w + 26} ${y - h} Z`, [0, 1, 2, 3, 4].map(i => ln(`M ${x - 30} ${y - h - 22 - i * 24} L ${x + w + 30} ${y - h - 22 - i * 24}`, '#4a4648', 2)).join('') + f(`M ${x + w / 2} ${y - h - 130} L ${x + w + 40} ${y - h - 130} L ${x + w + 40} ${y - h} Z`, '#3e3a3c', 'opacity=".4"'));
  s += o(`M ${x - 30} ${y - h} L ${x + w + 30} ${y - h} L ${x + w + 30} ${y - h + 12} L ${x - 30} ${y - h + 12} Z`, trim, 3);
  // pared de tablas horizontales
  const W = `M ${x} ${y - h + 12} L ${x + w} ${y - h + 12} L ${x + w} ${y} L ${x} ${y} Z`;
  let wi = '';
  for (let yy = y - h + 34; yy < y; yy += 22) wi += ln(`M ${x} ${yy} L ${x + w} ${yy}`, wallS, 1.6, 'opacity=".7"');
  wi += f(`M ${x + w * 0.62} ${y - h} L ${x + w} ${y - h} L ${x + w} ${y} L ${x + w * 0.62} ${y} Z`, wallS, 'opacity=".25"');
  s += o(W, wall, 4) + clip(uid('wl'), W, wi);
  // puerta con marco, tableros y manija
  const dx = x + w * (opt.doorX || 0.18), dw = 78, dh = 170;
  s += o(`M ${dx - 8} ${y} L ${dx - 8} ${y - dh - 8} L ${dx + dw + 8} ${y - dh - 8} L ${dx + dw + 8} ${y} Z`, trim, 3);
  s += o(`M ${dx} ${y} L ${dx} ${y - dh} L ${dx + dw} ${y - dh} L ${dx + dw} ${y} Z`, door, 3);
  s += o(`M ${dx + 12} ${y - dh + 14} L ${dx + dw - 12} ${y - dh + 14} L ${dx + dw - 12} ${y - dh / 2 - 6} L ${dx + 12} ${y - dh / 2 - 6} Z`, door, 2, '#00000055');
  s += o(`M ${dx + 12} ${y - dh / 2 + 6} L ${dx + dw - 12} ${y - dh / 2 + 6} L ${dx + dw - 12} ${y - 14} L ${dx + 12} ${y - 14} Z`, door, 2, '#00000055');
  s += circ(dx + dw - 14, y - dh / 2, 4.5, '#d8c070', 1.6);
  // ventana con marco, cruz, repisa y contraventanas
  const wx = x + w * (opt.winX || 0.62), ww = 120, wh = 96, wy = y - 160;
  s += o(`M ${wx - 26} ${wy} L ${wx - 8} ${wy} L ${wx - 8} ${wy + wh} L ${wx - 26} ${wy + wh} Z M ${wx + ww + 8} ${wy} L ${wx + ww + 26} ${wy} L ${wx + ww + 26} ${wy + wh} L ${wx + ww + 8} ${wy + wh} Z`, door, 2.6);
  s += o(`M ${wx - 6} ${wy - 6} L ${wx + ww + 6} ${wy - 6} L ${wx + ww + 6} ${wy + wh + 6} L ${wx - 6} ${wy + wh + 6} Z`, trim, 3);
  s += o(`M ${wx} ${wy} L ${wx + ww} ${wy} L ${wx + ww} ${wy + wh} L ${wx} ${wy + wh} Z`, '#9cc4d8', 2.4) + f(`M ${wx + 10} ${wy + wh} L ${wx + ww * 0.6} ${wy} L ${wx + ww * 0.75} ${wy} L ${wx + 25} ${wy + wh} Z`, '#ffffff', 'opacity=".35"');
  s += ln(`M ${wx + ww / 2} ${wy} L ${wx + ww / 2} ${wy + wh} M ${wx} ${wy + wh / 2} L ${wx + ww} ${wy + wh / 2}`, trim, 5);
  s += o(`M ${wx - 14} ${wy + wh + 6} L ${wx + ww + 14} ${wy + wh + 6} L ${wx + ww + 10} ${wy + wh + 16} L ${wx - 10} ${wy + wh + 16} Z`, trim, 2.4);
  // escalón
  s += o(`M ${dx - 20} ${y} L ${dx + dw + 20} ${y} L ${dx + dw + 24} ${y + 16} L ${dx - 24} ${y + 16} Z`, '#b0a696', 3);
  return s;
}
function bgGrove() {
  let s = sky3('#7fb4e2', '#c4dcec', '#f4dcb8');
  // smog cálido y cerros secos con la ciudad lejos
  s += f('M 0 1020 C 160 960 320 990 470 950 C 640 905 800 960 1080 930 L 1080 1200 L 0 1200 Z', '#d8bc94');
  s += f('M 0 1060 C 200 1030 380 1050 560 1020 C 760 990 900 1030 1080 1010 L 1080 1200 L 0 1200 Z', '#c8a880');
  for (const [x, w, h] of [[640, 26, 120], [672, 34, 170], [712, 22, 90], [744, 30, 140], [780, 20, 70]]) s += f(`M ${x} 1040 L ${x} ${1040 - h} L ${x + w} ${1040 - h} L ${x + w} 1040 Z`, '#b8a8a0', 'opacity=".7"');
  // nubes planas
  for (const [x, y, k] of [[200, 300, 1], [820, 420, 0.8]]) s += g(`translate(${x} ${y}) scale(${k})`, ell(0, 0, 90, 30, '#ffffff', 0, OUT, 'opacity=".85"') + ell(60, -14, 60, 30, '#ffffff', 0, OUT, 'opacity=".85"') + ell(-60, 6, 50, 22, '#ffffff', 0, OUT, 'opacity=".85"'));
  // casas: vecinas a los lados y la de CJ al centro (crema con puerta y contraventanas verdes)
  s += house(-260, 1360, 360, 250, '#c8d4dc', '#a4b2bc', '#eeeae0', '#5a5a6a', { doorX: 0.6, winX: 0.1 });
  s += house(910, 1360, 360, 250, '#e6c2a0', '#c49c78', '#f2eee2', '#7a4a2a', { doorX: 0.1, winX: 0.45 });
  s += house(250, 1380, 580, 290, '#ece0c2', '#c8b994', '#f6f2e6', '#2f8a3e', { doorX: 0.12, winX: 0.6 });
  // pasto, banqueta y calle
  s += f('M 0 1380 L 1080 1380 L 1080 1560 L 0 1560 Z', '#9aa84e') + clip(uid('gr'), 'M 0 1380 L 1080 1380 L 1080 1560 L 0 1560 Z', [...Array(60)].map((_, i) => ln(`M ${(i * 37) % 1080} ${1400 + (i * 53) % 150} l 4 -12`, i % 2 ? '#7c8c3a' : '#b8c066', 3)).join(''));
  s += o('M 322 1380 L 418 1380 L 430 1560 L 310 1560 Z', '#cfc6b8', 3);
  s += o('M -10 1560 L 1090 1560 L 1090 1630 L -10 1630 Z', '#cfc6b8', 4) + [...Array(8)].map((_, i) => ln(`M ${i * 150 + 40} 1562 L ${i * 150 + 20} 1628`, '#a89e90', 2)).join('');
  s += o('M -10 1630 L 1090 1630 L 1090 1648 L -10 1648 Z', '#e0d8ca', 3);
  s += f('M 0 1648 L 1080 1648 L 1080 1920 L 0 1920 Z', '#6e6866') + ln('M 0 1800 L 1080 1800', '#e8c040', 6, 'stroke-dasharray="70 50"');
  // reja de malla frente a la vecina de la derecha
  s += g('translate(840 1460)', o('M 0 0 L 240 0', 'none', 4, '#9a9a96') + [...Array(12)].map((_, i) => ln(`M ${i * 20} 0 L ${i * 20 + 40} 90 M ${i * 20 + 40} 0 L ${i * 20} 90`, '#b8b8b4', 1.6)).join('') + [0, 120, 240].map(x => o(`M ${x - 3} -4 L ${x + 3} -4 L ${x + 3} 96 L ${x - 3} 96 Z`, '#9a9a96', 2)).join(''));
  // palmeras altas y poste de luz con cables
  s += palm(150, 1590, 940, 1) + palm(960, 1600, 1060, 1.1);
  s += o('M 70 1600 L 82 1600 L 80 640 L 72 640 Z', '#6e5a46', 3) + o('M 20 660 L 132 660 L 132 670 L 20 670 Z', '#6e5a46', 3);
  s += ln('M 20 664 C 300 720 700 700 1080 640 M 132 664 C 400 740 760 720 1080 700', '#2a2428', 2);
  return s;
}

// ---------- still del gancho: CJ adulto frente a su casa ----------
function stillCJHook() {
  _uid = 0;
  let s = bgGrove();
  s += ell(540, 1634, 170, 16, '#000', 0, OUT, 'opacity=".25"');
  s += place(cjFigure({ head: { brow: 'det' } }), 540, 1634, 1080);
  s += nameTag(540, 360, 'CJ', 'de GTA San Andreas');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="0 0 1080 1920">${s}</svg>`;
}

// ---------- bebé CJ en Grove Street (cuna de madera de la skill, piel morena) + lista LO QUE TIENES ----------
const BABYMAP = { '#f2c29c': '#a06a44', '#e2a77e': '#7e4c2e', '#c48660': '#6a3e24' };
const cjSkinBaby = (s) => s.replace(/#(f2c29c|e2a77e|c48660)/gi, (m) => BABYMAP[m.toLowerCase()])
  .replace(/<path d="[^"]*" fill="#5a3420" *\/>/g, '').replace(/fill="#d4a24a"/g, 'fill="#2f8a3e"'); // sin la lambda espartana: botón verde de Grove Street
function bgCJRoom() {
  let s = rect(0, 0, 1080, 1920, '#e9dcc0');
  for (let x = 0; x < 1080; x += 90) s += rect(x, 0, 26, 1500, '#d6c8a4', 0, 0, 'opacity=".7"');
  // ventana con Grove Street afuera: cielo, palmera, casa de enfrente
  const W = 'M 640 520 L 960 520 L 960 840 L 640 840 Z';
  s += o('M 620 500 L 980 500 L 980 860 L 620 860 Z', '#f4f0e4', 5) + o(W, '#9cc8e8', 4) +
    clip(uid('vw'), W, rect(640, 740, 320, 100, '#e8c8a0', 0) + o('M 660 840 L 660 760 L 820 760 L 820 840 Z', '#c8d4dc', 3) + palm(880, 860, 300, 0.45)) +
    ln('M 800 520 L 800 840 M 640 680 L 960 680', '#f4f0e4', 10) + o('M 600 856 L 1000 856 L 990 880 L 610 880 Z', '#f4f0e4', 4);
  for (const sg of [-1, 1]) s += o(`M ${sg < 0 ? 580 : 980} 480 L ${sg < 0 ? 650 : 1050} 480 L ${sg < 0 ? 640 : 1040} 900 L ${sg < 0 ? 590 : 990} 900 Z`, '#2f8a3e', 4);
  s += rect(0, 1500, 1080, 420, '#a87a50') + [...Array(7)].map((_, i) => ln(`M 0 ${1540 + i * 60} L 1080 ${1540 + i * 60}`, '#7a5434', 3)).join('');
  s += rect(0, 1488, 1080, 20, '#f2eee2', 3);
  return s;
}
function stillCJBaby(T = 9.2) {
  _uid = 0;
  let s = bgCJRoom();
  s += cjSkinBaby(babyCradle(T));
  // cejitas de enojado
  s += ln('M 405 1180 L 432 1188 M 475 1188 L 502 1180', '#2a1a12', 7);
  s += chip2(T, 3.7, 440, 1000, 'TÚ', 'a los 0 años', 220);
  s += checklist(T, 300, 330, 'LO QUE TIENES', [{ t: 'DINERO', at: 5.0, strike: 5.55 }, { t: 'COCHE', at: 6.15, strike: 6.75 }, { t: 'FUTURO FÁCIL', at: 7.4, strike: 8.5 }]);
  s += badge(T, 3.5, 'GROVE STREET');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="0 0 1080 1920">${s}</svg>`;
}
