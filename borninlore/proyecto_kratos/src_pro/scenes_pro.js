// Pro scene stills for BIO-3 (Kratos). Loads AFTER hook_pro.js (approved K3, untouched)
// and reuses its helpers, palette and approved body parts. Only poses are new.

// ---------- pose helpers (official 1280x720 figure space) ----------
// Angle convention (same as hook_pro offsetPt): dir(a) = (-sin a, cos a).
// 0 = straight down, +90 = toward viewer-left, -90 = toward viewer-right, 180 = up.
const dirA = (a) => { const r = a*Math.PI/180; return [-Math.sin(r), Math.cos(r)]; };
const add = (p, d, k) => [p[0]+d[0]*k, p[1]+d[1]*k];
function mkArm(side, uAng, fAng, opts={}){
  const sh = side < 0 ? SK.shL : SK.shR;
  const uLen = opts.uLen || SK.uLen, fLen = opts.fLen || SK.fLen;
  const el = add(sh, dirA(uAng), uLen);
  const wr = add(el, dirA(fAng), fLen);
  return {side, sh, el, wr, uAng, fAng, uLen, fLen};
}
// thumb sign in local x so the thumb points toward the body midline on screen
function thumbSign(A){ const c = Math.cos(A.fAng*Math.PI/180); const want = A.side < 0 ? 1 : -1; return (Math.abs(c) < 0.15 ? -1 : Math.sign(c)) * want; }

function poseArm(A, opt={}){
  const uSt = [[-22,22],[14,26],[50,36],[80,29],[108,22],[A.uLen,21]];
  const fSt = [[0,21],[14,22],[38,28],[66,24],[90,18],[A.fLen,15]];
  const skin = opt.skin || ASH, shade = opt.shade || ASHS;
  const d = bentLimbPoly(A.sh, A.uAng, A.el, A.fAng, uSt, fSt);
  let s = o(d, skin, SW);
  const out = A.side < 0 ? 1 : -1; // shade the outer edge
  const sh = [
    offsetPt(A.sh, A.uAng, 10, 10*out), offsetPt(A.sh, A.uAng, 50, 16*out), offsetPt(A.sh, A.uAng, 100, 10*out),
    offsetPt(A.el, A.fAng, 40, 12*out), offsetPt(A.el, A.fAng, 100, 8*out), offsetPt(A.el, A.fAng, 100, 0), offsetPt(A.sh, A.uAng, 10, 0)
  ];
  s += clip(uid('par'), d, f(catmull(sh, true, 0.7), shade, 'opacity=".30"'));
  // elbow crease on the inner side of the bend
  const bend = ((A.fAng - A.uAng) + 540) % 360 - 180;
  if(Math.abs(bend) > 8){
    const inn = bend > 0 ? -14 : 14;
    const e0 = offsetPt(A.el, A.uAng, -8, inn), e1 = offsetPt(A.el, A.fAng, 10, inn);
    s += ln(`M${e0[0].toFixed(1)} ${e0[1].toFixed(1)} Q${A.el[0].toFixed(1)} ${A.el[1].toFixed(1)} ${e1[0].toFixed(1)} ${e1[1].toFixed(1)}`, ASHD, 1.8);
  }
  if(A.side > 0 && opt.tattoo !== false){
    const band = (y0,y1) => { const p = [offsetPt(A.sh,A.uAng,y0,34), offsetPt(A.sh,A.uAng,y1,32), offsetPt(A.sh,A.uAng,y1,-32), offsetPt(A.sh,A.uAng,y0,-34)];
      return f(`M${p.map(q=>q[0].toFixed(1)+' '+q[1].toFixed(1)).join(' L')} Z`, TAT); };
    s += clip(uid('ptb'), d, band(42,66) + band(80,102));
  }
  if(opt.chainMarks !== false) s += g(`translate(${A.el[0].toFixed(2)} ${A.el[1].toFixed(2)}) rotate(${A.fAng})`, g('translate(0 30)', chainMarks()));
  return s;
}
function poseBracer(A, style='greek'){
  const y0 = 72, y1 = 104, r0 = 20, r1 = 16.5;
  const tr = `translate(${A.el[0].toFixed(2)} ${A.el[1].toFixed(2)}) rotate(${A.fAng})`;
  if(style === 'norse'){
    return g(tr, o(`M${-r0-1} ${y0-6} L${r0+1} ${y0-6} L${r1+1} ${y1} L${-r1-1} ${y1} Z`, '#5a3624', 2.0) +
      f(`M${-r0} ${y0-4} L0 ${y0-4} L0 ${y1-2} L${-r1} ${y1-2} Z`, '#7a4c32', 'opacity=".55"') +
      ln(`M-9 ${y0+4} L0 ${y0+18} L9 ${y0+4}`, GOLD, 2.6));
  }
  return g(tr, o(`M${-r0} ${y0} L${r0} ${y0} L${r1} ${y1} L${-r1} ${y1} Z`, GOLD, 2.0) +
    f(`M${-r0} ${y0} L0 ${y0} L0 ${y1} L${-r1} ${y1} Z`, GOLDH, 'opacity=".4"') +
    [0.2,0.5,0.8].map(t => circ(0, y0*(1-t)+y1*t, 3.6, GOLDH, 1.3, BELTD)).join(''));
}
// Approved front fist (knuckles to camera), placed on any forearm.
function poseFist(A){
  const t = thumbSign(A);
  let s = '';
  s += o(`M-18 -2 C-21 10 -21 28 -18 40 C-12 50 -5 54 0 54 C 5 54 12 50 18 40 C 21 28 21 10 18 -2 C 10 -12 -10 -12 -18 -2 Z`, ASH, 2.2);
  s += f(`M ${-t*2} -2 L ${-t*18} 6 L ${-t*16} 42 L ${-t*2} 52 Z`, ASHS, 'opacity=".32"');
  for(const x of [-10, -3.5, 3.5, 10]) s += ell(x, 38, 4.2, 3.4, ASHH, 1.3);
  s += ln('M-10 34 Q-8 48 -5 34 M-2 35 Q0 50 2 35 M6 34 Q8 48 10 34', '#8a7a70', 1.3);
  s += o('M-18 40 C-16 52 -8 58 0 58 C 8 58 16 52 18 40 C 8 48 -8 48 -18 40 Z', ASH, 2.0);
  s += o(`M${t*8} 8 C${t*24} 4 ${t*28} 16 ${t*24} 30 C${t*20} 40 ${t*8} 38 ${t*6} 26 C${t*6} 16 ${t*8} 8 ${t*8} 8 Z`, ASH, 2.0);
  return g(`translate(${A.wr[0].toFixed(2)} ${A.wr[1].toFixed(2)}) rotate(${A.fAng})`, s);
}
// Fist wrapped around a handle. Local frame: handle runs along local y, fingers wrap
// horizontally in front, thumb closes over the top on the thumb side.
// 'thumbX' = +1/-1 which local x side the thumb is on.
function gripFist(x, y, ang, thumbX, skin=ASH, shade=ASHS, k=1, pommel=null){
  // Hand wrapped around a handle that runs along local y. thumbX = side of the thumb.
  // Finger side shows 4 scalloped finger tips; thumb closes diagonally over the front.
  let s = '';
  const W = 19*k, Ht = 24*k, F = -thumbX; // F = finger-tip side
  if(pommel) s += o(`M${-7*k} ${-Ht-14*k} L${7*k} ${-Ht-14*k} L${8*k} ${-Ht+2*k} L${-8*k} ${-Ht+2*k} Z`, pommel, 1.8);
  // palm/back block
  const body = `M${-W} ${-Ht+4*k} C${-W} ${-Ht-4*k} ${-W+6*k} ${-Ht-6*k} 0 ${-Ht-6*k} C${W-6*k} ${-Ht-6*k} ${W} ${-Ht-4*k} ${W} ${-Ht+4*k}
    L${W} ${Ht-4*k} C${W} ${Ht+4*k} ${W-6*k} ${Ht+6*k} 0 ${Ht+6*k} C${-W+6*k} ${Ht+6*k} ${-W} ${Ht+4*k} ${-W} ${Ht-4*k} Z`;
  s += o(body, skin, 2.2);
  s += clip(uid('gf'), body, f(`M${-F*2*k} ${-Ht-8*k} L${-F*(W+2*k)} ${-Ht-8*k} L${-F*(W+2*k)} ${Ht+8*k} L${-F*2*k} ${Ht+8*k} Z`, shade, 'opacity=".38"'));
  // finger tips: 4 rounded bumps along the finger side
  const tipX = F*(W-1*k);
  let d = '';
  const ys = [-18,-6,6,18];
  for(const yy of ys){
    const y0 = (yy-6)*k, y1 = (yy+6)*k;
    s += o(`M${tipX} ${y0} C${tipX+F*8*k} ${y0} ${tipX+F*8*k} ${y1} ${tipX} ${y1} Z`, skin, 1.7);
    s += ln(`M${tipX} ${y1} L${tipX-F*11*k} ${y1-1*k}`, '#8a7a70', 1.3);
  }
  // thumb wrapping diagonally across the front, from the thumb side toward the fingers
  s += o(`M${thumbX*W} ${-Ht+6*k} C${thumbX*(W+4*k)} ${-Ht-6*k} ${thumbX*4*k} ${-Ht-10*k} ${-thumbX*7*k} ${-Ht-2*k}
    C${-thumbX*9*k} ${-Ht+4*k} ${-thumbX*4*k} ${-Ht+9*k} ${thumbX*3*k} ${-Ht+9*k} C${thumbX*9*k} ${-Ht+9*k} ${thumbX*14*k} ${-Ht+13*k} ${thumbX*W} ${-Ht+16*k} Z`, skin, 1.9);
  s += ln(`M${thumbX*(W-4*k)} ${-Ht+12*k} C${thumbX*8*k} ${-Ht+8*k} ${-thumbX*2*k} ${-Ht+4*k} ${-thumbX*5*k} ${-Ht+1*k}`, '#a8988c', 1.1);
  return g(`translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${ang})`, s);
}
// Open hand seen from the BACK (he is looking at his palm), fingers along local -y (up when ang=0).
function openHandBack(x, y, ang, thumbX, skin=ASH, k=1){
  let s = '';
  // fingers first (behind the back of the hand)
  const fingers = [[-12,-56,6.2],[-4,-62,6.6],[5,-60,6.4],[13,-52,5.6]];
  for(const [fx,fy,r] of fingers){
    const x0 = fx*k*thumbX, y0 = fy*k;
    s += o(`M${(x0-r*k).toFixed(1)} ${(-18*k).toFixed(1)} L${(x0-r*k*0.9).toFixed(1)} ${(y0+r*k).toFixed(1)} C${(x0-r*k).toFixed(1)} ${(y0-r*0.6*k).toFixed(1)} ${(x0+r*k).toFixed(1)} ${(y0-r*0.6*k).toFixed(1)} ${(x0+r*k*0.9).toFixed(1)} ${(y0+r*k).toFixed(1)} L${(x0+r*k).toFixed(1)} ${(-18*k).toFixed(1)} Z`, skin, 2.0);
    s += ln(`M${(x0-r*0.5*k).toFixed(1)} ${(y0+16*k).toFixed(1)} L${(x0+r*0.5*k).toFixed(1)} ${(y0+16*k).toFixed(1)}`, '#9a8a80', 1.2);
  }
  // back of the hand
  s += o(`M${-20*k} ${-20*k} C${-22*k} ${-4*k} ${-18*k} ${12*k} ${-13*k} ${20*k} L${13*k} ${20*k} C${18*k} ${12*k} ${21*k} ${-4*k} ${20*k} ${-22*k} C${8*k} ${-27*k} ${-8*k} ${-27*k} ${-20*k} ${-20*k} Z`, skin, 2.2);
  s += f(`M${thumbX*-2*k} ${-24*k} L${-thumbX*20*k} ${-20*k} L${-thumbX*13*k} ${20*k} L${-thumbX*2*k} ${20*k} Z`, ASHS, 'opacity=".3"');
  for(const fx of [-12,-4,5,13]) s += ell(fx*k*thumbX, -21*k, 3.2*k, 2.4*k, ASHH, 0, OUT, 'opacity=".9"');
  // thumb angled out from the hand side
  s += o(`M${thumbX*16*k} ${4*k} C${thumbX*30*k} ${-2*k} ${thumbX*38*k} ${-18*k} ${thumbX*36*k} ${-28*k} C${thumbX*33*k} ${-34*k} ${thumbX*26*k} ${-32*k} ${thumbX*24*k} ${-24*k} C${thumbX*22*k} ${-14*k} ${thumbX*16*k} ${-10*k} ${thumbX*14*k} ${-8*k} Z`, skin, 2.0);
  return g(`translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${ang})`, s);
}
// Approved Greek leg, rotated about its hip for a wider/narrower stance.
function poseLeg(side, deg){
  const hip = side < 0 ? SK.hipL : SK.hipR;
  return g(`rotate(${deg} ${hip[0]} ${hip[1]})`, kratosLeg(side));
}

// ---------- head variants (approved skull, stripe, scar, eyes; gaze + beard options) ----------
function headPro(opt={}){
  const gx = opt.gx || 0, gy = opt.gy || 0, beardType = opt.beard || 'goatee';
  let s = '';
  s += o('M 600 92 C 594 94 590 100 590 108 C 590 116 596 118 604 114 C 604 104 604 96 600 92 Z', ASH, SW);
  s += o('M 680 92 C 686 94 690 100 690 108 C 690 116 684 118 676 114 C 676 104 676 96 680 92 Z', ASHS, SW);
  const head = `M 640 48 C 618 48 602 54 596 68 C 591 82 592 98 596 114 C 598 132 604 146 616 154 C 626 160 634 160 640 160 C 646 160 654 160 664 154 C 676 146 682 132 684 114 C 688 98 689 82 684 68 C 678 54 662 48 640 48 Z`;
  let inner = '';
  inner += f('M 640 48 C 680 54 690 100 676 150 L 640 160 L 720 160 L 720 48 Z', ASHS, 'opacity=".32"');
  inner += ell(628, 76, 18, 11, ASHH, 0, OUT, 'opacity=".4"');
  inner += f('M 646 48 L 656 48 C 661 66 663 82 663 96 C 663 114 661 130 659 148 L 650 148 C 652 130 653 114 653 96 C 653 82 651 66 646 48 Z', TAT);
  inner += f('M 654 52 L 656 52 L 663 96 L 659 148 L 656 148 L 660 96 Z', TATD, 'opacity=".35"');
  if(opt.soot) inner += f('M 596 120 C 610 128 630 126 640 132 C 652 126 670 128 684 118 L 684 160 L 596 160 Z', '#a89a8e', 'opacity=".25"');
  s += o(head, ASH, SW+0.2);
  s += clip(uid('hd'), head, inner);
  s += ln('M 618 72 L 622 114', '#b05048', 3.0);
  // brows (optionally sadder: inner ends raised)
  const sad = opt.sad ? 4 : 0;
  s += o(`M 598 86 L 636 ${100-sad} L 634 ${106-sad} L 596 92 Z`, BEARD, 0);
  s += o(`M 682 86 L 644 ${100-sad} L 646 ${106-sad} L 684 92 Z`, BEARD, 0);
  s += o('M 634 98 L 640 106 L 646 98 Z', BEARD, 0);
  const eye = (ex) => { const ey = 104;
    let e = f(`M${ex-10} ${ey} C${ex-4} ${ey-4} ${ex+4} ${ey-4} ${ex+10} ${ey} C${ex+4} ${ey+3} ${ex-4} ${ey+3} ${ex-10} ${ey} Z`, '#f4eee6');
    e += ell(ex+gx, ey+0.2+gy, 3.2, 2.5, '#c9a04a', 0); e += circ(ex+gx, ey+0.2+gy, 1.6, '#1a1008'); e += circ(ex+gx+1.0, ey-0.6+gy, 0.7, '#fff');
    e += ln(`M${ex-11} ${ey} C${ex-4} ${ey-5} ${ex+4} ${ey-5} ${ex+11} ${ey}`, OUT, 1.9);
    return e; };
  s += eye(618) + eye(662);
  s += ln('M 640 112 L 641 122', ASHD, 1.8);
  const BRD = '#261713', BRDH = '#4a332a', BRDD = '#120a08';
  if(beardType === 'full'){
    // Norse era: thick full beard from the cheekbones, squared off over the upper chest.
    const beard = `M 640 121 C 628 119 616 120 608 124 C 602 120 598 112 596 106 C 592 118 592 136 596 152
      C 600 172 606 190 614 202 L 620 210 L 627 206 L 633 214 L 640 209 L 647 214 L 653 206 L 660 210 L 666 202
      C 674 190 680 172 684 152 C 688 136 688 118 684 106 C 682 112 678 120 672 124 C 664 120 652 119 640 121 Z`;
    s += o(beard, BRD, 2.0);
    let bi = '';
    for(const x of [604,611,618,625,632,640,648,655,662,669,676]){
      const top = 140 + Math.abs(x-640)*0.25, bot = 204 - Math.abs(x-640)*0.35;
      bi += ln(`M${x} ${top} C${x+1} ${top+18} ${x-1} ${bot-16} ${x+0.5} ${bot}`, BRDH, 1.2);
    }
    bi += f('M 640 125 C 630 123 619 124 614 130 C 611 136 612 143 615 148 C 621 141 630 138 640 139 Z', BRDH, 'opacity=".55"');
    bi += f('M 640 125 C 650 123 661 124 666 130 C 669 136 668 143 665 148 C 659 141 650 138 640 139 Z', BRDH, 'opacity=".55"');
    s += clip(uid('fb'), beard, bi);
    s += ln('M 628 143 C 634 141 646 141 652 143', BRDD, 1.6);
    s += f('M 637 122.5 C 638.5 124.5 641.5 124.5 643 122.5 Z', ASH);
  } else {
    const beard = `M 640 123 C 632 121 622 121 615 125 C 610 130 609 140 611 150 C 612 158 615 164 619 169
      L 623 172 L 626 176 L 630 175 L 634 180 L 637 178 L 640 183 L 643 178 L 646 180 L 650 175 L 654 176 L 657 172 L 661 169
      C 665 164 668 158 669 150 C 671 140 670 130 665 125 C 658 121 648 121 640 123 Z`;
    s += o(beard, BRD, 2.0);
    let bi = '';
    for(const x of [619,624,629,634,640,646,651,656,661]){
      const top = 138 + Math.abs(x-640)*0.15, bot = 170 + (x===640?10:(Math.abs(x-640)<10?6:0));
      bi += ln(`M${x} ${top} C${x+0.8} ${top+12} ${x-0.6} ${bot-10} ${x+0.4} ${bot}`, BRDH, 1.15);
    }
    bi += f('M 640 125 C 632 123 621 124 616 129 C 613 134 613 140 616 144 C 621 138 630 135 640 136 Z', BRDH, 'opacity=".55"');
    bi += f('M 640 125 C 648 123 659 124 664 129 C 667 134 667 140 664 144 C 659 138 650 135 640 136 Z', BRDH, 'opacity=".55"');
    s += clip(uid('bd'), beard, bi);
    s += ln('M 628 140 C 634 138 646 138 652 140', BRDD, 1.6);
    s += f('M 637 122.5 C 638.5 124.5 641.5 124.5 643 122.5 Z', ASH);
  }
  const tilt = opt.tilt || 0;
  return g(`rotate(${tilt} 640 190) translate(640 158) scale(1.22) translate(-640 -158)`, s);
}

// Blade of Chaos held in a grip fist: hilt along local y, blade continues past the pinky side.
function bladeInGrip(x, y, ang, thumbX, opt={}){
  // blade drawn in hook_pro space: hilt at 0, blade pointing +y. We place it so the
  // blade exits the bottom (pinky side) of the fist unless 'up' is set.
  let s = '';
  const up = !!opt.up;
  const bAng = up ? ang + 180 : ang;
  s += g(`translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${bAng}) translate(0 ${up?20:20})`, (opt.chain===false?'':hangingChain(thumbX>0?1:-1)) + bladeOfChaos());
  s += gripFist(x, y, ang, thumbX);
  return s;
}

// ---------- shared scene bits ----------
function ashFlakes(seed, n, y0, y1, col='#d8d0c8', op=0.75){
  let r = seed*7919+13, s='';
  const rnd = () => { r = (r*16807) % 2147483647; return (r%10000)/10000; };
  for(let i=0;i<n;i++){
    const x = rnd()*1080, y = y0 + rnd()*(y1-y0), w = 3+rnd()*6, h = 2+rnd()*3.5, a = rnd()*180;
    s += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${w.toFixed(1)}" ry="${h.toFixed(1)}" fill="${col}" opacity="${(op*(0.4+rnd()*0.6)).toFixed(2)}" transform="rotate(${a.toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`;
  }
  return s;
}
function figureAt(feetY, height, cx, inner){
  const Sx = height / FIG_H_OFF;
  const tx = cx - 640*Sx, ty = (feetY - height) - VIS_CROWN*Sx;
  return g(`translate(${tx.toFixed(2)} ${ty.toFixed(2)}) scale(${Sx.toFixed(5)})`, inner);
}
function cutBottom(){
  return `<defs><linearGradient id="cutS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#140c0c" stop-opacity="0"/><stop offset=".6" stop-color="#140c0c" stop-opacity=".35"/><stop offset="1" stop-color="#140c0c" stop-opacity=".65"/></linearGradient></defs>` + rect(0, 1750, 1080, 170, 'url(#cutS)');
}

// =================== 03 · CENIZAS ===================
function bgCenizas(){
  let s = `<defs>
    <linearGradient id="skyC" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c1214"/><stop offset=".45" stop-color="#4a2420"/><stop offset=".75" stop-color="#8a3a22"/><stop offset="1" stop-color="#2a1612"/></linearGradient>
    <radialGradient id="glowC" cx=".5" cy=".62" r=".6"><stop offset="0" stop-color="#ff9a40" stop-opacity=".35"/><stop offset="1" stop-color="#ff9a40" stop-opacity="0"/></radialGradient>
    <linearGradient id="groundC" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a3c38"/><stop offset="1" stop-color="#1a1210"/></linearGradient>
  </defs>`;
  s += rect(0,0,1080,1920,'url(#skyC)');
  // smoke ovals (official graphic smoke)
  for(const [x,y,rx,ry] of [[120,170,230,72],[420,110,250,84],[760,150,240,80],[1010,240,200,66],[200,380,200,64],[620,330,230,76],[960,450,170,58]]){
    s += ell(x,y,rx,ry,'#5a3632',5,'#22140f','opacity=".82"');
    s += ell(x-rx*0.12,y-ry*0.2,rx*0.6,ry*0.48,'#7a4a40',0,OUT,'opacity=".3"');
  }
  s += rect(0,0,1080,1920,'url(#glowC)');
  // far hills, grounded to the horizon
  s += o('M-60 1260 L160 1080 L360 1220 L560 1040 L800 1210 L1000 1070 L1160 1180 L1160 1400 L-60 1400 Z', '#3a2628', 6);
  // burning village: houses and a temple standing ON the ground line (y=1330)
  const GY = 1330;
  const house = (x, w, h, roof='#8a3a2a') => {
    let c = o(`M${x} ${GY} L${x} ${GY-h} L${x+w} ${GY-h} L${x+w} ${GY} Z`, '#c8b8a8', 5);
    c += f(`M${x+w*0.55} ${GY-h+4} L${x+w-4} ${GY-h+4} L${x+w-4} ${GY-4} L${x+w*0.55} ${GY-4} Z`, '#a89484', 'opacity=".6"');
    c += o(`M${x-14} ${GY-h} L${x+w/2} ${GY-h-w*0.38} L${x+w+14} ${GY-h} Z`, roof, 5);
    c += o(`M${x+w*0.38} ${GY} L${x+w*0.38} ${GY-h*0.5} L${x+w*0.62} ${GY-h*0.5} L${x+w*0.62} ${GY} Z`, '#2a1a16', 4);
    return c;
  };
  s += house(40, 150, 120);
  s += house(250, 120, 96, '#7a3424');
  s += house(820, 170, 130);
  // temple
  s += g('translate(560 0)',
    o(`M-120 ${GY} L-120 ${GY-22} L120 ${GY-22} L120 ${GY} Z`, '#d8ccc0', 5) +
    o(`M-100 ${GY-22} L-100 ${GY-150} L100 ${GY-150} L100 ${GY-22} Z`, '#e8ded4', 5) +
    ln([-70,-35,0,35,70].map(x=>`M${x} ${GY-26} V${GY-146}`).join(' '), '#bfb2a6', 7) +
    o(`M-122 ${GY-150} L0 ${GY-214} L122 ${GY-150} Z`, '#c08a40', 5) +
    f(`M-96 ${GY-154} L0 ${GY-202} L96 ${GY-154} Z`, '#a87430'));
  // flames on the buildings, bases sitting on roofs/ground
  s += fireBank(GY, 20, 200, 150, 3);
  s += fireBank(GY-96, 236, 150, 120, 5);
  s += fireBank(GY, 440, 240, 110, 6);
  s += fireBank(GY, 800, 220, 170, 2);
  // ground
  s += o(`M-40 ${GY} L1120 ${GY} L1120 1920 L-40 1920 Z`, 'url(#groundC)', 6);
  // ash drifts and broken spears lying on the ground
  s += f('M80 1560 C200 1530 320 1540 420 1570 L420 1600 L80 1600 Z', '#6a5c56', 'opacity=".5"');
  s += f('M660 1600 C780 1570 920 1580 1040 1610 L1040 1640 L660 1640 Z', '#6a5c56', 'opacity=".5"');
  s += ln('M120 1470 L330 1440', '#5a3a26', 8) + ln('M330 1440 L352 1436', '#a8a8a8', 8);
  s += ln('M760 1500 L940 1530', '#5a3a26', 8);
  return s;
}
function kratosCenizas(){
  // His right arm (viewer-left) is raised: he stares at the back of his ash-covered hand.
  // His left arm hangs, the blade dragging on the ground.
  const AL = mkArm(-1, 46, -166);
  const AR = mkArm(1, -12, -7);
  let s = '';
  s += poseLeg(-1, 4) + poseLeg(1, -5);
  s += kratosNeck();
  s += poseArm(AL) + poseArm(AR);
  s += kratosTorso();
  s += headPro({gx:-2.6, gy:0.8, tilt:-8, sad:true, soot:true});
  s += greekBelt();
  s += kratosStrap();
  s += poseBracer(AL) + poseBracer(AR);
  // open hand at the raised wrist (back of hand to camera, thumb toward his face/midline)
  const hAng = AL.fAng + 180; // fingers continue the forearm upward
  { const hp = add(AL.wr, dirA(AL.fAng), 14); s += openHandBack(hp[0], hp[1], AL.fAng + 180, -1, ASH, 1.15); } // palm toward his face: thumb lateral (viewer-left)
  // left hand grips the blade, blade pointing down at the ground
  const gp = add(AR.wr, dirA(AR.fAng), 26);
  s += bladeInGrip(gp[0], gp[1], AR.fAng, -1);
  return s;
}
function sceneCenizas(){
  let s = bgCenizas();
  s += figureAt(1660, 1180, 540, kratosCenizas());
  s += ashFlakes(3, 140, 0, 1800, '#e0d8d0', 0.8);
  s += ashFlakes(9, 40, 0, 1800, '#ffb060', 0.7);
  s += nameTag(540, 190, 'EL FANTASMA', 'de Esparta');
  s += cutBottom();
  return s;
}


// ---------- forearm drawn IN FRONT of the torso (for arms raised across the body) ----------
function forearmFront(A, opt={}){
  const fSt = [[-14,20],[0,22],[14,22],[38,28],[66,24],[90,18],[A.fLen,15]];
  const right = fSt.map(([y,r]) => offsetPt(A.el, A.fAng, y, r));
  const left  = fSt.slice().reverse().map(([y,r]) => offsetPt(A.el, A.fAng, y, -r));
  const d = catmull(right.concat(left), true, 0.8);
  let s = o(d, opt.skin || ASH, SW);
  s += clip(uid('ff'), d, f(catmull([offsetPt(A.el,A.fAng,0,8), offsetPt(A.el,A.fAng,60,12), offsetPt(A.el,A.fAng,A.fLen,8), offsetPt(A.el,A.fAng,A.fLen,22), offsetPt(A.el,A.fAng,0,24)], true, .7), ASHS, 'opacity=".3"'));
  return s;
}

// =================== 04 · NORSE ===================
const TROU = '#3b302e', TROUS = '#2a211f', WRAP = '#6b4a34', WRAPD = '#4a3020', NBOOT = '#3a261a';
function legNorse(side, deg=0){
  const hip = side < 0 ? SK.hipL : SK.hipR, knee = side < 0 ? SK.kneeL : SK.kneeR, ankle = side < 0 ? SK.ankleL : SK.ankleR;
  const hx = hip[0], hy = hip[1], kx = knee[0], ky = knee[1], ax = ankle[0], ay = ankle[1];
  const out = side < 0 ? -1 : 1;
  const thigh = [[hx+out*24,hy-30],[hx+out*24,hy+8],[hx+out*31,hy+45],[hx+out*27,hy+105],[hx+out*18,ky-4],[hx+out*4,ky+12],[hx-out*15,ky-4],[hx-out*21,hy+105],[hx-out*23,hy+45],[hx-out*21,hy+8],[hx-out*17,hy-30]];
  const dTh = catmull(thigh, true, 0.8);
  let s = o(dTh, TROU, SW);
  s += clip(uid('nl'), dTh, f(`M${hx} ${hy-30} L${hx+out*40} ${hy-30} L${hx+out*24} ${ky+10} L${hx} ${ky+10} Z`, TROUS, 'opacity=".55"'));
  s += ln(`M${hx+out*6} ${hy+40} C${hx+out*10} ${hy+80} ${hx+out*6} ${ky-30} ${hx+out*2} ${ky-10}`, '#4e4240', 1.6);
  // shin: trouser into leather wraps, then fur-topped boot
  const wTop = ky - 6, wBot = ay - 20;
  s += o(`M${kx+out*19} ${wTop} L${ax+out*20} ${wBot} L${ax-out*18} ${wBot} L${kx-out*17} ${wTop} Z`, WRAP, 2.2);
  s += f(`M${kx+out*4} ${wTop+4} L${kx+out*18} ${wTop+4} L${ax+out*18} ${wBot-2} L${ax+out*4} ${wBot-2} Z`, WRAPD, 'opacity=".45"');
  for(let i=0;i<5;i++){ const y = wTop + 18 + i*22; s += ln(`M${kx-out*16} ${y} L${kx+out*18} ${y+12}`, WRAPD, 2.2); }
  const footY = SK.feet;
  const boot = [[ax+out*22,wBot-4],[ax+out*23,ay],[ax+out*30,ay+8],[ax+out*17,footY],[ax-out*7,footY],[ax-out*17,ay+6],[ax-out*20,wBot-4]];
  s += o(catmull(boot, true, 0.72), NBOOT, SW);
  s += o(`M${ax+out*24} ${wBot-10} C${ax+out*10} ${wBot-18} ${ax-out*10} ${wBot-18} ${ax-out*22} ${wBot-10} L${ax-out*21} ${wBot+6} C${ax-out*8} ${wBot} ${ax+out*10} ${wBot} ${ax+out*25} ${wBot+6} Z`, '#8a7766', 2.0);
  s += ln(`M${ax+out*31} ${ay+6} C${ax+out*8} ${footY+2} ${ax-out*8} ${footY+2} ${ax-out*20} ${ay+4}`, '#1a100a', 2.0);
  return deg ? g(`rotate(${deg} ${hx} ${hy})`, s) : s;
}
function norseBelt(){
  const y = SK.waistY, x0 = 556, x1 = 724, top = y-8, bot = y+34;
  let s = '';
  // leather side panels (apron), then the red centre cloth
  s += o(`M ${x0+2} ${bot-4} L ${x0-10} ${bot+118} L 616 ${bot+122} L 618 ${bot-4} Z`, '#5a3a2a', 2.3);
  s += o(`M ${x1-2} ${bot-4} L ${x1+10} ${bot+118} L 664 ${bot+122} L 662 ${bot-4} Z`, '#5a3a2a', 2.3);
  s += f(`M 590 ${bot} L 584 ${bot+118} L 600 ${bot+120} L 604 ${bot} Z`, '#3e2618', 'opacity=".5"');
  s += f(`M 690 ${bot} L 696 ${bot+118} L 712 ${bot+118} L 704 ${bot} Z`, '#3e2618', 'opacity=".5"');
  s += ln(`M ${x0-6} ${bot+108} L 614 ${bot+112} M 666 ${bot+112} L ${x1+6} ${bot+108}`, '#2e1c12', 1.4);
  s += o(`M 612 ${bot-4} L 606 ${bot+176} C 626 ${bot+184} 654 ${bot+184} 674 ${bot+176} L 668 ${bot-4} Z`, '#a3302c', 2.3);
  s += f(`M 646 ${bot} L 668 ${bot} L 674 ${bot+174} L 650 ${bot+180} Z`, '#7a201e', 'opacity=".5"');
  s += ln(`M 612 ${bot+160} C 630 ${bot+168} 650 ${bot+168} 670 ${bot+160}`, '#6a1a18', 1.6);
  // belt + round emblem
  s += o(`M ${x0} ${top} L ${x0-2} ${bot} L ${x1+2} ${bot} L ${x1} ${top} Z`, '#4a2e22', 2.3);
  s += f(`M ${x0+4} ${top+5} L ${x1-4} ${top+5} L ${x1-4} ${top+10} L ${x0+4} ${top+10} Z`, '#6a4432', 'opacity=".7"');
  s += circ(640, y+13, 17, GOLD, 2.1); s += circ(640, y+13, 11.5, '#b8862e', 1.4, '#7a5418');
  s += ln(`M 640 ${y+4} V ${y+22} M 632 ${y+8} L 648 ${y+18} M 648 ${y+8} L 632 ${y+18}`, '#5a3a10', 1.8);
  for(const sx of [584, 696]) s += rect(sx-6, y+6, 12, 14, '#8a8a8a', 1.4, 2);
  return s;
}
function norsePauldron(){
  // one leather shoulder cap hugging his LEFT shoulder (viewer-right), layered like k_118
  const cap = 'M 708 198 C 728 172 778 170 800 196 C 814 214 814 244 804 264 C 782 246 748 236 712 234 C 704 222 702 208 708 198 Z';
  let inner = '';
  inner += f('M 760 170 C 790 176 816 210 810 270 L 830 270 L 830 160 Z', '#4e2c1c', 'opacity=".45"');
  inner += f('M 700 214 C 730 196 780 200 812 232 L 812 246 C 780 216 732 212 700 228 Z', '#5a3422', 'opacity=".75"');
  inner += f('M 700 234 C 730 218 784 224 812 256 L 812 272 C 782 240 732 236 700 250 Z', '#5a3422', 'opacity=".75"');
  inner += ln('M 716 192 C 740 178 774 180 794 198', '#a8744c', 1.6, 'opacity=".9"');
  let s = o(cap, '#7a4a30', 2.4) + clip(uid('pd'), cap, inner);
  s += circ(742, 194, 3.0, '#9a9a9a', 1.2) + circ(770, 196, 3.0, '#9a9a9a', 1.2) + circ(794, 224, 3.0, '#9a9a9a', 1.2);
  return s;
}
function norseStrap(){
  const a = [700, 188], b = [716, 200], c = [586, SK.waistY+28], d = [572, SK.waistY+16];
  let s = o(`M ${a[0]} ${a[1]} L ${b[0]} ${b[1]} L ${c[0]} ${c[1]} L ${d[0]} ${d[1]} Z`, '#4a2e22', 2.2);
  s += f(`M ${a[0]+6} ${a[1]+2} L ${b[0]} ${b[1]} L ${c[0]} ${c[1]} L ${c[0]-4} ${c[1]-3} Z`, '#2e1c14', 'opacity=".45"');
  s += circ(662, 250, 11, 'none', 4.5, '#9a9a9a'); s += circ(662, 250, 11, 'none', 1.4, OUT);
  return s;
}
function leviathanAxe(){
  // local frame: handle along +y from the grip (0,0) downward; head at the TOP (negative y), edge toward -x.
  let s = '';
  s += o('M -5 -150 L 5 -150 L 6 70 L -6 70 Z', '#5a3a26', 2.0);
  s += f('M 0 -148 L 5 -148 L 6 68 L 0 68 Z', '#3e2618', 'opacity=".5"');
  for(const y of [40, 52, -110, -98]) s += ln(`M -6 ${y} L 6 ${y+6}`, '#2a1810', 2.0);
  s += o('M -8 66 L 8 66 L 7 80 L -7 80 Z', '#8a96a0', 1.8);
  // bearded axe head
  const head = 'M 6 -168 L 6 -112 L -4 -112 C -20 -112 -40 -102 -58 -82 C -66 -102 -70 -130 -66 -158 C -64 -176 -62 -188 -58 -198 C -42 -180 -22 -168 -4 -168 Z';
  s += o(head, '#a9bccb', 2.4);
  s += clip(uid('ax'), head, f('M -70 -200 C -60 -170 -60 -110 -60 -80 L -48 -80 C -50 -120 -50 -160 -58 -200 Z', '#e6eef4', 'opacity=".75"') + f('M -4 -170 L 8 -170 L 8 -110 L -4 -110 Z', '#7d93a5', 'opacity=".8"'));
  s += circ(-30, -140, 11, 'none', 2.2, '#3f6688');
  s += ln('M -30 -151 V -129 M -40 -146 L -20 -134 M -20 -146 L -40 -134', '#3f6688', 1.8);
  s += o('M -2 -176 L 8 -176 L 8 -164 L -2 -164 Z', '#5a3a26', 1.6);
  return s;
}
function kratosNorse(){
  // Right hand (viewer-left) holds the Leviathan Axe upright by his shoulder;
  // left fist (viewer-right) rests on his hip.
  const AL = mkArm(-1, 12, -168);
  const AR = mkArm(1, -40, 76, {fLen: 100});
  let s = '';
  s += legNorse(-1, 2) + legNorse(1, -2);
  s += kratosNeck();
  s += poseArm(AL, {chainMarks:false}) + poseArm(AR, {chainMarks:false});
  s += kratosTorso();
  s += norseBelt();
  s += norseStrap();
  s += norsePauldron();
  // forearm of the axe arm passes in front of the shoulder
  s += forearmFront(AL);
  s += poseBracer(AL, 'norse') + poseBracer(AR, 'norse');
  s += headPro({beard:'full', gx:0.6});
  // axe + grip (handle tilted, top leaning outward)
  const gp = add(AL.wr, dirA(AL.fAng), 22);
  s += g(`translate(${gp[0].toFixed(2)} ${gp[1].toFixed(2)}) rotate(-10)`, leviathanAxe());
  s += gripFist(gp[0], gp[1], -10, -1);
  s += poseFist(AR);
  return s;
}
function snowPine(x, baseY, h, w, dark='#2c5444', light='#3b6a56'){
  let s = o(`M${x-w*0.07} ${baseY} L${x-w*0.07} ${baseY-h*0.16} L${x+w*0.07} ${baseY-h*0.16} L${x+w*0.07} ${baseY} Z`, '#4a3428', 4);
  const tiers = 4;
  for(let i=0;i<tiers;i++){
    const tb = baseY - h*0.14 - i*h*0.2, tw = w*(1 - i*0.2), tt = tb - h*0.34;
    s += o(`M${x-tw/2} ${tb} L${x} ${tt} L${x+tw/2} ${tb} Z`, dark, 4.5);
    s += f(`M${x} ${tt+6} L${x+tw/2-6} ${tb-3} L${x+4} ${tb-3} Z`, light, 'opacity=".55"');
    s += o(`M${x} ${tt} L${x+tw*0.2} ${tt+h*0.1} L${x+tw*0.08} ${tt+h*0.08} L${x} ${tt+h*0.12} L${x-tw*0.08} ${tt+h*0.08} L${x-tw*0.2} ${tt+h*0.1} Z`, '#eef3f7', 3);
    s += o(`M${x-tw/2} ${tb} L${x-tw/2+tw*0.18} ${tb-h*0.05} L${x-tw*0.12} ${tb-h*0.02} L${x} ${tb-h*0.055} L${x+tw*0.12} ${tb-h*0.02} L${x+tw/2-tw*0.18} ${tb-h*0.05} L${x+tw/2} ${tb} Z`, '#eef3f7', 3);
  }
  return s;
}
function bgNorse(){
  const GY = 1440;
  let s = `<defs>
    <linearGradient id="skyN" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3e4e6e"/><stop offset=".5" stop-color="#7488a8"/><stop offset="1" stop-color="#b4c2d6"/></linearGradient>
    <linearGradient id="snowN" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eef3f8"/><stop offset="1" stop-color="#c3cfdc"/></linearGradient>
  </defs>`;
  s += rect(0,0,1080,1920,'url(#skyN)');
  // distant snowy mountains (bases run to the horizon band)
  s += o('M-60 1120 L120 860 L260 1010 L430 780 L600 1000 L760 820 L930 990 L1140 840 L1140 1200 L-60 1200 Z', '#8b9bb6', 6);
  for(const [x,y] of [[120,860],[430,780],[760,820],[1140,840]]) s += o(`M${x-58} ${y+86} L${x} ${y} L${x+58} ${y+86} L${x+30} ${y+70} L${x} ${y+92} L${x-30} ${y+70} Z`, '#eef3f8', 4);
  s += f('M-60 1150 L1140 1130 L1140 1300 L-60 1300 Z', '#a7b5ca');
  // far tree line (smaller, paler), trunks on the snow line
  for(const [x,h] of [[30,250],[150,300],[270,230],[820,280],[950,320],[1060,240]]) s += snowPine(x, 1250, h, h*0.62, '#5a7a78', '#6e8c88');
  // log cabin sitting on the snow
  const cx0 = 690, cw = 330, ch = 190, cy = 1300;
  s += o(`M${cx0} ${cy} L${cx0} ${cy-ch} L${cx0+cw} ${cy-ch} L${cx0+cw} ${cy} Z`, '#8a5a36', 5);
  for(let i=1;i<7;i++) s += ln(`M${cx0+4} ${cy-ch+i*27} L${cx0+cw-4} ${cy-ch+i*27}`, '#5e3a20', 3);
  for(let i=0;i<7;i++){ s += circ(cx0+cw-2, cy-ch+13+i*27, 12, '#c49464', 3); s += circ(cx0+cw-2, cy-ch+13+i*27, 5, 'none', 2, '#8a5a36'); }
  s += o(`M${cx0+40} ${cy} L${cx0+40} ${cy-110} L${cx0+110} ${cy-110} L${cx0+110} ${cy} Z`, '#4a2e1a', 4);
  s += o(`M${cx0+170} ${cy-140} L${cx0+250} ${cy-140} L${cx0+250} ${cy-80} L${cx0+170} ${cy-80} Z`, '#f0c060', 4);
  s += ln(`M${cx0+210} ${cy-140} V${cy-80} M${cx0+170} ${cy-110} H${cx0+250}`, '#5e3a20', 4);
  s += o(`M${cx0-40} ${cy-ch+6} L${cx0+cw/2} ${cy-ch-120} L${cx0+cw+40} ${cy-ch+6} Z`, '#6a4428', 5);
  s += o(`M${cx0-48} ${cy-ch+10} L${cx0+cw/2} ${cy-ch-130} L${cx0+cw+48} ${cy-ch+10} L${cx0+cw+20} ${cy-ch+18} L${cx0+cw/2} ${cy-ch-104} L${cx0-20} ${cy-ch+18} Z`, '#f2f6fa', 4);
  for(let i=0;i<9;i++){ const ix = cx0-20+i*42; s += o(`M${ix} ${cy-ch+14} L${ix+8} ${cy-ch+40} L${ix+14} ${cy-ch+14} Z`, '#dfe8f0', 2); }
  s += o(`M${cx0+250} ${cy-ch-90} L${cx0+250} ${cy-ch-150} L${cx0+290} ${cy-ch-150} L${cx0+290} ${cy-ch-58} Z`, '#7a7070', 4);
  s += ell(cx0+276, cy-ch-190, 26, 18, '#d8dee8', 0, OUT, 'opacity=".8"') + ell(cx0+300, cy-ch-236, 34, 22, '#d8dee8', 0, OUT, 'opacity=".6"');
  // snow ground
  s += o(`M-40 ${cy} C200 ${cy-14} 500 ${cy+10} 1120 ${cy-6} L1120 1920 L-40 1920 Z`, 'url(#snowN)', 5);
  // near pines, trunks planted in the snow
  s += snowPine(80, 1420, 560, 330);
  s += snowPine(250, 1360, 420, 250, '#335e4c', '#447560');
  s += snowPine(1010, 1440, 600, 350);
  s += f('M0 1600 C300 1580 700 1590 1080 1610 L1080 1920 L0 1920 Z', '#dfe7f0', 'opacity=".6"');
  return s;
}
function snowfall(seed, n){
  let r = seed*104729+7, s='';
  const rnd = () => { r = (r*16807) % 2147483647; return (r%10000)/10000; };
  for(let i=0;i<n;i++) s += circ((rnd()*1080).toFixed(1), (rnd()*1800).toFixed(1), (1.6+rnd()*3.6).toFixed(1), '#ffffff', 0, OUT, `opacity="${(0.45+rnd()*0.5).toFixed(2)}"`);
  return s;
}
function sceneNorse(){
  let s = bgNorse();
  s += f('M300 1660 C420 1640 660 1640 780 1662 C660 1684 420 1684 300 1660 Z', '#9aa8bb', 'opacity=".45"');
  s += figureAt(1660, 1160, 540, kratosNorse());
  s += snowfall(5, 120);
  s += nameTag(540, 190, 'MIDGARD', 'años después');
  s += cutBottom();
  return s;
}


// =================== 02 · SPARTA (child Kratos, Calisto, baby Deimos) ===================
const TAN = '#e2a77e', TANS = '#c48660', TANH = '#f2c29c', HAIR = '#2b1a12', HAIRH = '#4a3022';
const TUN = '#b83a2c', TUNS = '#8c281e', TUNH = '#cf5040';
const CHI = '#f1e8d8', CHIS = '#d8c9b2', TRIM = '#b33a2c';
// tapered capsule between two points (screen space)
// limbs as joint circles + trapezoid segments (always convex at the joints).
// Outline pass with a doubled stroke, then a fill pass hides every inner seam.
function _seg(a,b,ra,rb){ const dx=b[0]-a[0], dy=b[1]-a[1], L=Math.hypot(dx,dy)||1, nx=-dy/L, ny=dx/L;
  return `M${(a[0]+nx*ra).toFixed(1)} ${(a[1]+ny*ra).toFixed(1)} L${(b[0]+nx*rb).toFixed(1)} ${(b[1]+ny*rb).toFixed(1)} L${(b[0]-nx*rb).toFixed(1)} ${(b[1]-ny*rb).toFixed(1)} L${(a[0]-nx*ra).toFixed(1)} ${(a[1]-ny*ra).toFixed(1)} Z`; }
function limbN(pts, rs, fill, sw=4.5, shade=null){
  let out = '', fil = '';
  for(let i=0;i<pts.length;i++){ out += circ(pts[i][0], pts[i][1], rs[i], fill, sw*2); fil += circ(pts[i][0], pts[i][1], rs[i], fill); }
  for(let i=0;i<pts.length-1;i++){ const d=_seg(pts[i],pts[i+1],rs[i],rs[i+1]); out += o(d, fill, sw*2); fil += f(d, fill); }
  let s = out + fil;
  if(shade){ const n = pts.length-1; s += f(_seg(pts[n-1], pts[n], rs[n-1]*0.45, rs[n]*0.45), shade, 'opacity=".25"'); }
  return s;
}
function capsule(p0, p1, r0, r1, fill, sw=4){ return limbN([p0,p1],[r0,r1],fill,sw); }
function limb2(p0, p1, p2, r0, r1, r2, fill, shade=null, sw=4.5){ return limbN([p0,p1,p2],[r0,r1,r2],fill,sw,shade); }
// screen-space grip (fingers wrapped round a vertical pole); thumbX: +1 thumb on viewer-right
function poleGrip(x, y, k, thumbX, skin=TAN, shade=TANS){
  let s = '';
  const W = 17*k, H = 20*k, F = -thumbX;
  const body = `M${x-W} ${y-H+4*k} Q${x-W} ${y-H-4*k} ${x} ${y-H-4*k} Q${x+W} ${y-H-4*k} ${x+W} ${y-H+4*k} L${x+W} ${y+H-4*k} Q${x+W} ${y+H+4*k} ${x} ${y+H+4*k} Q${x-W} ${y+H+4*k} ${x-W} ${y+H-4*k} Z`;
  s += o(body, skin, 4);
  s += clip(uid('pg'), body, f(`M${x-F*2*k} ${y-H-6*k} L${x-F*(W+2)} ${y-H-6*k} L${x-F*(W+2)} ${y+H+6*k} L${x-F*2*k} ${y+H+6*k} Z`, shade, 'opacity=".35"'));
  for(const yy of [-13,-4,5,14]){
    const tx = x + F*(W-1);
    s += o(`M${tx} ${y+(yy-5)*k} C${tx+F*7*k} ${y+(yy-5)*k} ${tx+F*7*k} ${y+(yy+5)*k} ${tx} ${y+(yy+5)*k} Z`, skin, 3);
  }
  s += o(`M${x+thumbX*W} ${y-H+5*k} C${x+thumbX*(W+3*k)} ${y-H-6*k} ${x+thumbX*2*k} ${y-H-9*k} ${x-thumbX*6*k} ${y-H-1*k} C${x-thumbX*7*k} ${y-H+5*k} ${x} ${y-H+8*k} ${x+thumbX*W} ${y-H+14*k} Z`, skin, 3.4);
  return s;
}
// mitten-style hand with visible thumb, fingers pointing along angle (deg, 0 = down)
function softHand(x, y, ang, k, thumbX, skin=TAN, curl=false){
  let s = '';
  if(curl){
    // fingers curled over an edge (rim / bundle): four short finger pads on top
    s += o(`M${-16*k} ${-6*k} C${-18*k} ${10*k} ${-12*k} ${20*k} 0 ${20*k} C${12*k} ${20*k} ${18*k} ${10*k} ${16*k} ${-6*k} C${10*k} ${-14*k} ${-10*k} ${-14*k} ${-16*k} ${-6*k} Z`, skin, 3.6);
    for(const fx of [-11,-4,3,10]) s += o(`M${(fx-4)*k} ${12*k} C${(fx-4)*k} ${24*k} ${(fx+4)*k} ${24*k} ${(fx+4)*k} ${12*k} Z`, skin, 2.6);
    s += o(`M${thumbX*14*k} ${-2*k} C${thumbX*24*k} ${0} ${thumbX*24*k} ${12*k} ${thumbX*14*k} ${14*k} Z`, skin, 3);
  } else {
    s += o(`M${-14*k} 0 C${-16*k} ${18*k} ${-12*k} ${34*k} 0 ${36*k} C${12*k} ${34*k} ${16*k} ${18*k} ${14*k} 0 C${8*k} ${-6*k} ${-8*k} ${-6*k} ${-14*k} 0 Z`, skin, 3.6);
    s += ln(`M${-5*k} ${22*k} L${-5*k} ${33*k} M${2*k} ${23*k} L${2*k} ${35*k} M${8*k} ${22*k} L${8*k} ${31*k}`, TANS, 2);
    s += o(`M${thumbX*12*k} ${6*k} C${thumbX*22*k} ${8*k} ${thumbX*24*k} ${20*k} ${thumbX*16*k} ${24*k} C${thumbX*12*k} ${20*k} ${thumbX*12*k} ${14*k} ${thumbX*10*k} ${12*k} Z`, skin, 3);
  }
  return g(`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${ang})`, s);
}
// Open hand in screen space. Wrist at (x,y); fingers point along dirA(ang).
// thumbX picks the thumb side (local x). opt.bend curls the finger tips (deg, in-plane).
function realHand(x, y, ang, k, thumbX, skin=TAN, shade=TANS, opt={}){
  const bend = opt.bend || 0, sw = 3.2;
  const P = (lx, ly) => [lx*k, ly*k];
  const shapes = [];
  const cap = (a, b, ra, rb) => { shapes.push(`M${(a[0]+ra).toFixed(1)} ${a[1].toFixed(1)} A${ra} ${ra} 0 1 0 ${(a[0]-ra).toFixed(1)} ${a[1].toFixed(1)} A${ra} ${ra} 0 1 0 ${(a[0]+ra).toFixed(1)} ${a[1].toFixed(1)} Z`);
    shapes.push(`M${(b[0]+rb).toFixed(1)} ${b[1].toFixed(1)} A${rb} ${rb} 0 1 0 ${(b[0]-rb).toFixed(1)} ${b[1].toFixed(1)} A${rb} ${rb} 0 1 0 ${(b[0]+rb).toFixed(1)} ${b[1].toFixed(1)} Z`);
    shapes.push(_seg(a, b, ra, rb)); };
  // fingers: index (thumb side) .. pinky
  const fx = [11, 3.7, -3.7, -11].map(v => v*thumbX), fl = [30, 35, 33, 26], spread = [-5, -1, 3, 8].map(v => v*thumbX);
  const tips = [];
  for(let i=0;i<4;i++){
    const base = P(fx[i], 34);
    const d1 = dirA(spread[i]), L1 = fl[i]*0.55*k, L2 = fl[i]*0.45*k;
    const mid = [base[0]+d1[0]*L1, base[1]+d1[1]*L1];
    const d2 = dirA(spread[i] + bend);
    const tip = [mid[0]+d2[0]*L2, mid[1]+d2[1]*L2];
    cap(base, mid, 5.2*k, 4.9*k); cap(mid, tip, 4.9*k, 4.3*k);
    tips.push([base, mid, tip]);
  }
  // palm / back of hand
  shapes.push(`M${-15*k} ${-2*k} C${-18*k} ${12*k} ${-18*k} ${26*k} ${-16*k} ${36*k} L${16*k} ${36*k} C${18*k} ${26*k} ${18*k} ${12*k} ${15*k} ${-2*k} Z`);
  // thumb
  const t0 = P(thumbX*13, 10), t1 = opt.tuck ? P(thumbX*19, 24) : P(thumbX*24, 24), t2 = opt.tuck ? P(thumbX*17, 36) : P(thumbX*27, 37);
  cap(t0, t1, 6.4*k, 5.6*k); cap(t1, t2, 5.6*k, 4.8*k);
  let s = shapes.map(d => o(d, skin, sw*2)).join('') + shapes.map(d => f(d, skin)).join('');
  // finger separations + knuckle creases
  for(let i=0;i<3;i++){ const a = tips[i][0], b = tips[i+1][0]; const m = [(a[0]+b[0])/2, (a[1]+b[1])/2];
    const ma = [(tips[i][1][0]+tips[i+1][1][0])/2, (tips[i][1][1]+tips[i+1][1][1])/2];
    s += ln(`M${m[0].toFixed(1)} ${(m[1]+2*k).toFixed(1)} L${ma[0].toFixed(1)} ${ma[1].toFixed(1)}`, OUT, 2.0); }
  for(const [b, m] of tips) s += ln(`M${(m[0]-3*k).toFixed(1)} ${m[1].toFixed(1)} L${(m[0]+3*k).toFixed(1)} ${m[1].toFixed(1)}`, shade, 1.6);
  s += f(`M${-thumbX*2*k} ${0} L${-thumbX*15*k} ${0} L${-thumbX*16*k} ${34*k} L${-thumbX*2*k} ${34*k} Z`, shade, 'opacity=".3"');
  return g(`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${ang})`, s);
}
function bgSparta(){
  const WT = 1150, WB = 1310;
  let s = `<defs>
    <linearGradient id="skyS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5f8fc2"/><stop offset=".6" stop-color="#9cc0de"/><stop offset="1" stop-color="#d6e6ee"/></linearGradient>
    <linearGradient id="sandS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dcc292"/><stop offset="1" stop-color="#bf9c68"/></linearGradient>
  </defs>`;
  s += rect(0,0,1080,1920,'url(#skyS)');
  for(const [x,y,r] of [[160,260,60],[230,250,80],[310,268,56],[820,360,70],[900,345,92],[985,368,60]]) s += ell(x,y,r,r*0.55,'#f4f8fb',0,OUT,'opacity=".85"');
  // far mountains down to the wall line
  s += o(`M-60 ${WT} L140 900 L330 1060 L520 880 L720 1050 L900 920 L1140 1080 L1140 ${WT+10} L-60 ${WT+10} Z`, '#a9a6bd', 5);
  for(const [x,y] of [[140,900],[520,880],[900,920]]) s += o(`M${x-40} ${y+52} L${x} ${y} L${x+40} ${y+52} L${x+18} ${y+42} L${x} ${y+58} L${x-18} ${y+42} Z`, '#eef1f6', 3.5);
  // buildings standing behind the wall (their bases sit below the wall top)
  const house = (x, w, h) => o(`M${x} ${WT+20} L${x} ${WT-h} L${x+w} ${WT-h} L${x+w} ${WT+20} Z`, '#efe6da', 4.5) + f(`M${x+w*0.6} ${WT-h+4} L${x+w-4} ${WT-h+4} L${x+w-4} ${WT} L${x+w*0.6} ${WT} Z`, '#d8ccbc', 'opacity=".7"') + o(`M${x-12} ${WT-h} L${x+w/2} ${WT-h-w*0.34} L${x+w+12} ${WT-h} Z`, '#c4603e', 4.5) + o(`M${x+w*0.4} ${WT-h*0.55} L${x+w*0.6} ${WT-h*0.55} L${x+w*0.6} ${WT-h*0.25} L${x+w*0.4} ${WT-h*0.25} Z`, '#6a4a3a', 3);
  s += house(30, 150, 110);
  s += g('translate(0 0)', o(`M380 ${WT+20} L380 ${WT-30} L700 ${WT-30} L700 ${WT+20} Z`, '#e6dccd', 4.5) + o(`M400 ${WT-30} L400 ${WT-170} L680 ${WT-170} L680 ${WT-30} Z`, '#f2eadf', 4.5) + ln([430,475,520,560,605,650].map(x=>`M${x} ${WT-36} V${WT-164}`).join(' '), '#cfc3b4', 7) + o(`M380 ${WT-170} L540 ${WT-250} L700 ${WT-170} Z`, '#c4603e', 4.5) + f(`M410 ${WT-176} L540 ${WT-240} L670 ${WT-176} Z`, '#e8dccb'));
  s += house(860, 170, 120);
  // sandstone wall
  s += o(`M-40 ${WT} L1120 ${WT} L1120 ${WB} L-40 ${WB} Z`, '#d9c4a0', 5);
  s += f(`M-40 ${WT} L1120 ${WT} L1120 ${WT+18} L-40 ${WT+18} Z`, '#c8b088');
  for(let r=0;r<3;r++) for(let i=0;i<10;i++){ const x = (i*130 + (r%2)*65) - 20, y = WT+30+r*48; s += rect(x, y, 96, 32, '#cdb68e', 0, 4, 'opacity=".55"'); }
  // sand
  s += o(`M-40 ${WB} L1120 ${WB} L1120 1920 L-40 1920 Z`, 'url(#sandS)', 5);
  for(const [x,y] of [[120,1400],[480,1420],[880,1395],[200,1720],[760,1760],[980,1680],[560,1560],[90,1600]]) s += ln(`M${x} ${y} q12 -6 24 0`, '#a88456', 3);
  // straw training dummy planted in the sand (k_030)
  s += o(`M968 1690 L968 1360 L984 1360 L984 1690 Z`, '#7a5234', 4);
  s += o(`M912 1420 L1040 1420 L1040 1440 L912 1440 Z`, '#7a5234', 4);
  s += ell(976, 1330, 52, 64, '#e2c477', 4.5) + ln('M944 1300 L1008 1360 M1008 1300 L944 1360', '#a88a3e', 4);
  s += f('M940 1692 C960 1684 992 1684 1012 1692 Z', '#a88456', 'opacity=".6"');
  return s;
}
function childKratos(){
  // ~6 years old: about 4 heads tall, tan skin, dark hair, no tattoo or scar yet (lore).
  const cx = 320;
  let s = '';
  // legs
  s += capsule([cx-26,1420],[cx-30,1630], 17, 13, TAN);
  s += capsule([cx+26,1420],[cx+30,1630], 17, 13, TAN);
  s += f(`M${cx+18} 1430 L${cx+40} 1430 L${cx+40} 1620 L${cx+28} 1620 Z`, TANS, 'opacity=".35"');
  // sandals with straps
  for(const [x,sg] of [[cx-30,-1],[cx+30,1]]){
    s += o(`M${x-16} 1628 C${x-18} 1650 ${x+sg*6} 1662 ${x+sg*30} 1660 C${x+sg*34} 1650 ${x+sg*20} 1636 ${x+14} 1626 Z`, '#7a4a2c', 4);
    s += ln(`M${x-14} 1606 L${x+13} 1616 M${x-14} 1618 L${x+13} 1626`, '#5a3420', 4);
  }
  // spear arm (his right, viewer-left): upper arm down, forearm forward/up to the pole
  // tunic body
  const tun = `M${cx-68} 1212 C${cx-40} 1198 ${cx+40} 1198 ${cx+68} 1212 L${cx+76} 1300 L${cx+88} 1432 L${cx-88} 1432 L${cx-76} 1300 Z`;
  s += o(tun, TUN, 4.5);
  s += clip(uid('tun'), tun, f(`M${cx+20} 1190 L${cx+100} 1190 L${cx+100} 1440 L${cx+30} 1440 Z`, TUNS, 'opacity=".45"') +
    ln(`M${cx-40} 1350 L${cx-46} 1432 M${cx} 1350 L${cx} 1432 M${cx+40} 1350 L${cx+46} 1432`, TUNS, 3) +
    f(`M${cx-90} 1418 L${cx+90} 1418 L${cx+90} 1436 L${cx-90} 1436 Z`, '#7a1e18'));
  s += o(`M${cx-78} 1320 L${cx+78} 1320 L${cx+79} 1344 L${cx-79} 1344 Z`, '#5a3a26', 4);
  s += o(`M${cx-12} 1322 L${cx+12} 1322 L${cx+12} 1342 L${cx-12} 1342 Z`, GOLD, 3) + rect(cx-5, 1327, 10, 10, '#5a3a26', 0, 1);
  s += ln(`M${cx-40} 1214 C${cx-20} 1236 ${cx+20} 1236 ${cx+40} 1214`, TUNS, 3);
  // spear arm (his right, viewer-left): elbow out and down, forearm up to the pole
  s += limb2([cx-60, 1226], [cx-92, 1310], [cx-104, 1372], 17, 14, 12, TAN);
  // shield arm (his left, viewer-right) hangs to the shield rim
  s += limb2([cx+58, 1222], [cx+88, 1318], [cx+104, 1428], 17, 14, 12, TAN);
  // neck + head
  s += o(`M${cx-18} 1176 L${cx-18} 1206 C${cx-8} 1214 ${cx+8} 1214 ${cx+18} 1206 L${cx+18} 1176 Z`, TAN, 4);
  s += ell(cx-74, 1110, 16, 22, TAN, 4) + ell(cx+74, 1110, 16, 22, TANS, 4);
  const head = `M${cx} 1022 C${cx-56} 1022 ${cx-78} 1056 ${cx-78} 1104 C${cx-78} 1150 ${cx-46} 1188 ${cx} 1188 C${cx+46} 1188 ${cx+78} 1150 ${cx+78} 1104 C${cx+78} 1056 ${cx+56} 1022 ${cx} 1022 Z`;
  s += o(head, TAN, 4.5);
  s += clip(uid('ch'), head, f(`M${cx+20} 1010 C${cx+90} 1040 ${cx+90} 1160 ${cx+30} 1200 L${cx+100} 1200 L${cx+100} 1010 Z`, TANS, 'opacity=".4"') + ell(cx-36, 1136, 14, 8, '#e88a70', 0, OUT, 'opacity=".45"') + ell(cx+36, 1136, 14, 8, '#e88a70', 0, OUT, 'opacity=".45"'));
  // hair cap with fringe
  s += o(`M${cx-80} 1100 C${cx-86} 1040 ${cx-44} 1008 ${cx} 1008 C${cx+48} 1008 ${cx+88} 1040 ${cx+80} 1100 C${cx+70} 1080 ${cx+60} 1066 ${cx+44} 1064 L${cx+36} 1076 L${cx+22} 1060 L${cx+6} 1074 L${cx-10} 1058 L${cx-26} 1072 L${cx-40} 1060 L${cx-56} 1070 C${cx-68} 1076 ${cx-76} 1088 ${cx-80} 1100 Z`, HAIR, 4);
  s += ln(`M${cx-40} 1024 C${cx-20} 1016 ${cx+10} 1016 ${cx+30} 1024`, HAIRH, 3);
  // determined brows + eyes + nose + closed smile
  s += o(`M${cx-50} 1088 L${cx-16} 1096 L${cx-17} 1103 L${cx-51} 1095 Z`, HAIR, 0) + o(`M${cx+50} 1088 L${cx+16} 1096 L${cx+17} 1103 L${cx+51} 1095 Z`, HAIR, 0);
  for(const ex of [cx-32, cx+32]){ s += ell(ex, 1114, 10, 11, '#fbf6ee', 3) + circ(ex+1, 1116, 6.4, '#3a2214') + circ(ex+3, 1113, 2.2, '#fff'); }
  s += ln(`M${cx-2} 1124 C${cx+2} 1134 ${cx+6} 1138 ${cx-2} 1140`, TANS, 3);
  s += ln(`M${cx-16} 1160 C${cx-4} 1168 ${cx+12} 1166 ${cx+20} 1156`, '#6a3424', 3.4);
  // spear (planted in the sand) + grip on it
  const sx = cx-104;
  s += o(`M${sx-5} 1660 L${sx-5} 980 L${sx+5} 980 L${sx+5} 1660 Z`, '#8a5e3a', 3.6);
  s += o(`M${sx} 920 L${sx+14} 966 L${sx+6} 984 L${sx-6} 984 L${sx-14} 966 Z`, '#b9b9b9', 3.6) + f(`M${sx} 926 L${sx+8} 966 L${sx} 978 Z`, '#e4e4e4');
  s += poleGrip(sx, 1384, 1.0, 1);
  // round practice shield resting on the sand, his hand over the rim
  const shx = cx+124, shy = 1556, R = 92;
  s += circ(shx, shy, R, '#a8782e', 4.5) + circ(shx, shy, R-14, '#c8963e', 3) + circ(shx, shy, R-14, 'none', 0);
  s += f(`M${shx} ${shy-R+16} A${R-16} ${R-16} 0 0 1 ${shx} ${shy+R-16} Z`, '#a8782e', 'opacity=".45"');
  s += f(`M${shx} ${shy-44} L${shx-34} ${shy+40} L${shx-18} ${shy+40} L${shx} ${shy-8} L${shx+18} ${shy+40} L${shx+34} ${shy+40} Z`, '#7a2a20');
  s += softHand(cx+104, shy-R-6, 0, 1.0, -1, TAN, true);
  return s;
}
function calistoAndDeimos(){
  const cx = 690;
  let s = '';
  // feet (sandals) under the hem
  for(const [x,sg] of [[cx-40,-1],[cx+40,1]]){
    s += o(`M${x-18} 1626 C${x-20} 1650 ${x+sg*8} 1664 ${x+sg*34} 1660 C${x+sg*38} 1648 ${x+sg*22} 1632 ${x+16} 1622 Z`, TAN, 4);
    s += ln(`M${x-16} 1636 L${x+16} 1640`, '#7a4a2c', 4);
  }
  // upper arms behind the dress sleeves
  const shL = [cx-110, 786], elL = [cx-124, 912], shR = [cx+110, 786], elR = [cx+124, 912];
  // chiton
  const dress = `M${cx-104} 748 C${cx-60} 734 ${cx+60} 734 ${cx+104} 748 L${cx+96} 840 C${cx+86} 880 ${cx+84} 910 ${cx+92} 940 C${cx+120} 1100 ${cx+140} 1400 ${cx+156} 1628 L${cx-156} 1628 C${cx-140} 1400 ${cx-120} 1100 ${cx-92} 940 C${cx-84} 910 ${cx-86} 880 ${cx-96} 840 Z`;
  s += o(dress, CHI, 5);
  s += clip(uid('dr'), dress, f(`M${cx+30} 730 L${cx+180} 730 L${cx+180} 1640 L${cx+60} 1640 C${cx+70} 1300 ${cx+50} 1000 ${cx+30} 730 Z`, CHIS, 'opacity=".55"') +
    ln(`M${cx-50} 960 C${cx-60} 1200 ${cx-70} 1400 ${cx-80} 1620 M${cx+10} 960 C${cx+12} 1200 ${cx+14} 1400 ${cx+16} 1620 M${cx+60} 960 C${cx+76} 1200 ${cx+90} 1400 ${cx+100} 1620`, '#c9b89c', 3) +
    f(`M${cx-170} 1592 L${cx+170} 1592 L${cx+170} 1640 L${cx-170} 1640 Z`, TRIM) + ln(`M${cx-170} 1604 L${cx+170} 1604`, '#e0b060', 3));
  // shoulder sleeves + neckline trim + sash
  s += o(`M${cx-104} 748 C${cx-130} 752 ${cx-140} 780 ${cx-136} 806 L${cx-92} 812 Z`, CHI, 4.5) + o(`M${cx+104} 748 C${cx+130} 752 ${cx+140} 780 ${cx+136} 806 L${cx+92} 812 Z`, CHIS, 4.5);
  s += ln(`M${cx-50} 742 C${cx-24} 776 ${cx+24} 776 ${cx+50} 742`, TRIM, 6);
  s += o(`M${cx-90} 930 C${cx-30} 944 ${cx+30} 944 ${cx+90} 930 L${cx+92} 956 C${cx+30} 970 ${cx-30} 970 ${cx-92} 956 Z`, '#9a3a2a', 4);
  // neck + head
  s += o(`M${cx-22} 690 L${cx-24} 746 C${cx-10} 756 ${cx+10} 756 ${cx+24} 746 L${cx+22} 690 Z`, TAN, 4);
  s += f(`M${cx+4} 700 L${cx+22} 700 L${cx+24} 744 L${cx+6} 750 Z`, TANS, 'opacity=".4"');
  // hair back + bun
  s += circ(cx+52, 548, 34, HAIR, 4.5);
  s += o(`M${cx-66} 640 C${cx-74} 580 ${cx-50} 540 ${cx} 538 C${cx+52} 540 ${cx+76} 580 ${cx+68} 650 L${cx+60} 700 L${cx-58} 700 Z`, HAIR, 4.5);
  s += ell(cx-62, 636, 10, 16, TAN, 3.6);
  const face = `M${cx} 560 C${cx-40} 560 ${cx-58} 590 ${cx-58} 626 C${cx-58} 666 ${cx-30} 702 ${cx} 704 C${cx+30} 702 ${cx+58} 666 ${cx+58} 626 C${cx+58} 590 ${cx+40} 560 ${cx} 560 Z`;
  s += o(face, TAN, 4.2);
  s += clip(uid('fc'), face, f(`M${cx+18} 556 C${cx+64} 590 ${cx+64} 670 ${cx+26} 708 L${cx+70} 708 L${cx+70} 556 Z`, TANS, 'opacity=".38"') + ell(cx-30, 660, 12, 7, '#e88a70', 0, OUT, 'opacity=".4"') + ell(cx+30, 660, 12, 7, '#e88a70', 0, OUT, 'opacity=".4"'));
  // hair front: middle part swept to the sides
  s += o(`M${cx-60} 640 C${cx-66} 590 ${cx-40} 554 ${cx-2} 556 C${cx-20} 580 ${cx-40} 600 ${cx-56} 650 Z`, HAIR, 3.6);
  s += o(`M${cx+60} 640 C${cx+66} 590 ${cx+40} 554 ${cx+2} 556 C${cx+20} 580 ${cx+40} 600 ${cx+56} 650 Z`, HAIR, 3.6);
  // eyes looking down at the baby, soft brows, closed smile
  for(const ex of [cx-24, cx+24]){ s += ln(`M${ex-11} 630 C${ex-5} 638 ${ex+5} 638 ${ex+11} 630`, '#2a1a14', 3.6) + ln(`M${ex-13} 610 C${ex-5} 604 ${ex+5} 604 ${ex+13} 609`, HAIR, 3.4); }
  s += ln(`M${cx-2} 640 C${cx+2} 652 ${cx+5} 658 ${cx-2} 660`, TANS, 3);
  s += ln(`M${cx-14} 678 C${cx-4} 686 ${cx+8} 686 ${cx+16} 676`, '#a04030', 3.4);
  // baby Deimos in a bundle, cradled on her forearms
  const bx = cx, by = 872;
  s += g(`rotate(-8 ${bx} ${by})`,
    o(`M${bx-118} ${by-10} C${bx-118} ${by-64} ${bx+90} ${by-70} ${bx+116} ${by-20} C${bx+130} ${by+20} ${bx+80} ${by+60} ${bx} ${by+60} C${bx-80} ${by+60} ${bx-118} ${by+40} ${bx-118} ${by-10} Z`, '#f6eedf', 4.5) +
    ln(`M${bx-40} ${by-50} C${bx-10} ${by-10} ${bx+40} ${by+10} ${bx+100} ${by+10} M${bx-20} ${by+50} C${bx+10} ${by+20} ${bx+50} ${by+10} ${bx+90} ${by-30}`, '#d6c8b0', 3.4));
  const hx = cx-82, hy = 838;
  const babyHead = () => { let s = '';
  s += circ(hx, hy, 46, TANH, 4.5);
  s += clip(uid('bh'), `M${hx-46} ${hy} A46 46 0 1 0 ${hx+46} ${hy} A46 46 0 1 0 ${hx-46} ${hy} Z`, f(`M${hx+10} ${hy-50} C${hx+50} ${hy-30} ${hx+52} ${hy+30} ${hx+14} ${hy+50} L${hx+60} ${hy+50} L${hx+60} ${hy-50} Z`, TAN, 'opacity=".6"') +
    // Deimos' red birthmarks: a band over his eye and down the cheek (what Kratos copies later)
    f(`M${hx+4} ${hy-46} L${hx+16} ${hy-46} C${hx+20} ${hy-20} ${hx+20} ${hy+10} ${hx+16} ${hy+30} L${hx+6} ${hy+30} C${hx+10} ${hy+10} ${hx+10} ${hy-20} ${hx+4} ${hy-46} Z`, TAT));
  s += o(`M${hx-10} ${hy-46} C${hx-4} ${hy-62} ${hx+12} ${hy-60} ${hx+8} ${hy-46} Z`, '#7a4a2c', 3);
  s += ln(`M${hx-22} ${hy+2} C${hx-17} ${hy+8} ${hx-11} ${hy+8} ${hx-6} ${hy+2} M${hx+6} ${hy+2} C${hx+11} ${hy+8} ${hx+17} ${hy+8} ${hx+22} ${hy+2}`, '#3a2214', 3.4);
  s += ln(`M${hx-8} ${hy+22} C${hx-2} ${hy+28} ${hx+6} ${hy+28} ${hx+10} ${hy+22}`, '#a04030', 3);
  s += ell(hx-26, hy+18, 8, 5, '#f08a78', 0, OUT, 'opacity=".5"');
  return s; };
  s += babyHead();
  // baby's little hand reaching out of the blanket
  s += softHand(cx+6, 818, 200, 0.62, 1, TANH);
  s += ln(`M${cx+30} 830 C${cx+40} 860 ${cx+46} 880 ${cx+40} 900`, '#d6c8b0', 3);
  // her arms cradle him: baby's head rests in the crook of her right elbow (viewer-left),
  // that forearm runs under the bundle and the open hand cups its far end; her left hand
  // (viewer-right) lies open on top of the blanket, fingers toward his head.
  const elL2 = [cx-128, 896], wrL = [cx+44, 944];
  const elR2 = [cx+128, 906], wrR = [cx+58, 862];
  s += limb2(shL, elL2, wrL, 21, 18, 14, TAN);
  s += limb2(shR, elR2, wrR, 21, 18, 14, TAN, TANS);
  s += o(`M${cx-104} 748 C${cx-130} 752 ${cx-142} 780 ${cx-138} 808 L${cx-90} 814 Z`, CHI, 4.5) + o(`M${cx+104} 748 C${cx+130} 752 ${cx+142} 780 ${cx+138} 808 L${cx+90} 814 Z`, CHIS, 4.5);
  // cupping hand: fingers curve up around the bundle's end, thumb on the near side
  s += realHand(wrL[0]+4, wrL[1]-2, -118, 1.0, -1, TAN, TANS, {bend:-28});
  // hand resting on top: back of the hand, fingers pointing to his head
  s += realHand(wrR[0]-4, wrR[1]-2, 74, 1.0, 1, TAN, TANS, {bend:10, tuck:true});
  s += babyHead(); // head rests in the crook of her elbow, in front of the arm
  return s;
}
function sceneSparta(){
  let s = bgSparta();
  s += f('M520 1650 C600 1636 780 1636 860 1652 C780 1668 600 1668 520 1650 Z', '#a88456', 'opacity=".45"');
  s += f('M200 1652 C260 1642 380 1642 440 1654 C380 1666 260 1666 200 1652 Z', '#a88456', 'opacity=".45"');
  s += calistoAndDeimos();
  s += childKratos();
  s += nameTag(690, 450, 'CALISTO', 'tu mamá');
  s += nameTag(340, 760, 'DEIMOS', 'tu hermanito');
  s += ln('M482 770 C540 780 566 796 588 812', '#fbf6ec', 6) + ln('M482 770 C540 780 566 796 588 812', '#1c1816', 2.4);
  s += nameTag(380, 945, 'TÚ', 'en Esparta');
  return s;
}


// =================== COVER v2 ===================
function kratosCover(){
  // Blades of Chaos raised in a V beside his head (k_047): elbows out, forearms up,
  // knuckles to camera, hilt just above each fist, blades flaring slightly outward.
  const AL = mkArm(-1, 40, 176), AR = mkArm(1, -40, -176);
  const bladeAt = (A, rot) => { const h = add(A.wr, dirA(A.fAng), 52);
    return g(`translate(${h[0].toFixed(2)} ${h[1].toFixed(2)}) rotate(${rot})`, bladeOfChaos()); };
  let s = '';
  s += poseLeg(-1, 3) + poseLeg(1, -3);
  s += kratosNeck();
  s += poseArm(AL) + poseArm(AR);
  s += kratosTorso();
  s += headPro({});
  s += greekBelt();
  s += kratosStrap();
  s += poseBracer(AL) + poseBracer(AR);
  s += bladeAt(AL, 168) + bladeAt(AR, -168);
  s += poseFist(AL) + poseFist(AR);
  return s;
}
function sceneCover(){
  let s = `<defs>
    <linearGradient id="skyC" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#140c10"/><stop offset=".45" stop-color="#3a1a18"/><stop offset=".8" stop-color="#7a2a18"/><stop offset="1" stop-color="#2a1210"/></linearGradient>
    <radialGradient id="glowC" cx=".5" cy=".62" r=".55"><stop offset="0" stop-color="#ff8a3a" stop-opacity=".55"/><stop offset="1" stop-color="#ff8a3a" stop-opacity="0"/></radialGradient>
    <linearGradient id="topC" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0c0608" stop-opacity=".85"/><stop offset="1" stop-color="#0c0608" stop-opacity="0"/></linearGradient>
  </defs>`;
  s += rect(0,0,1080,1920,'url(#skyC)');
  for(const [x,y,rx,ry] of [[180,520,220,60],[820,460,260,70],[540,380,300,60],[120,820,200,50],[960,760,220,55]]) s += ell(x,y,rx,ry,'#4a2622',4,OUT,'opacity=".9"');
  s += rect(0,0,1080,1920,'url(#glowC)');
  // ground + fire wall standing on it
  const GY = 1500;
  s += o(`M-40 ${GY} L1120 ${GY} L1120 1960 L-40 1960 Z`, '#2a1a16', 5);
  s += fireBank(GY+4, -40, 1160, 330, 5);
  s += fireBank(GY+4, 20, 1060, 220, 7);
  s += f(`M-40 ${GY+40} L1120 ${GY+40} L1120 1960 L-40 1960 Z`, '#24160f');
  // Kratos
  const Sv = 1.78, tx = 540 - 640*Sv, ty = 820 - VIS_CROWN*Sv;
  s += g(`translate(${tx.toFixed(2)} ${ty.toFixed(2)}) scale(${Sv})`, kratosCover());
  // fire in front of the lower legs, sitting on the bottom edge
  s += fireBank(1924, -60, 380, 190, 11) + fireBank(1924, 760, 380, 190, 12);
  s += ashFlakes(21, 70, 0, 1900, '#ffb060', 0.8);
  s += rect(0,0,1080,760,'url(#topC)');
  // title
  const T = (y, size, txt, col) => `<text x="540" y="${y}" text-anchor="middle" font-family="Lilita,sans-serif" font-size="${size}" fill="${col}" stroke="#120b08" stroke-width="16" stroke-linejoin="round" paint-order="stroke">${txt}</text>`;
  s += T(250, 118, '¿Y SI NACIERAS', '#fbf6ec') + T(370, 118, 'COMO', '#fbf6ec') + T(590, 230, 'KRATOS?', '#FE482B');
  // pill
  s += g('translate(540 1770) rotate(-3)', rect(-330, -46, 668, 100, '#000', 0, 50, 'opacity=".35"') + rect(-336, -52, 672, 100, '#fbf6ec', 6, 50) +
    `<text x="0" y="17" text-anchor="middle" font-family="Lilita,sans-serif" font-size="52" fill="#1c1816" letter-spacing="1">EL <tspan fill="#d8312a">FANTASMA</tspan> DE ESPARTA</text>`);
  return s;
}

// =================== registry ===================
const SCENES = { sparta: sceneSparta, cenizas: sceneCenizas, norse: sceneNorse, cover: sceneCover };
function renderScene(name){
  _uid = 0;
  const fn = SCENES[name] || sceneCenizas;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="0 0 1080 1920">${fn()}</svg>`;
}
window.renderScene = renderScene;
