// Hook still — drawn 1:1 in official k_001 space (figure 660px, crown 48, feet 708),
// then placed on 9:16 with ONE uniform scale.
// Arms tucked to ~20° and blades to ~30° from vertical (his shot is ~47°),
// so the full figure plus blades fits at ~60% of 1920. Ground line at 85%.
// Shoulders are one silhouette: traps → deltoid → arm, deltoid overlaps the torso.
// Shoulders ≈ 2× waist, with a clear pec shelf.

const SHOW_OVERLAY = false;

const CROWN_OFF = 48, FEET_OFF = 708, FIG_H_OFF = FEET_OFF - CROWN_OFF; // 660
const TARGET_H = 1152;            // 60% of 1920
const S = TARGET_H / FIG_H_OFF;   // 1.74545
const FEET_Y = 1632;              // 85% of 1920
const CROWN_Y = FEET_Y - TARGET_H; // 480
const CX = 540;
const TX = CX - 640 * S;
// Visual crown after the 1.22 head-scale around the chin (y=158): 24
const VIS_CROWN = 24;
const TY = CROWN_Y - VIS_CROWN * S;
const ARM_DEG = 20;
const BLADE_DEG = 30; // total from vertical

const OUT = '#1b1210';
const SW = 2.8; // official-space stroke; *S ≈ 3.8px in the scene
let _uid = 0;
const uid = (p='c') => p + (++_uid);

const o = (d, fill, sw=SW, stroke=OUT, extra='') =>
  `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round" ${extra}/>`;
const f = (d, fill, extra='') => `<path d="${d}" fill="${fill}" ${extra}/>`;
const ln = (d, col, sw, extra='') =>
  `<path d="${d}" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round" ${extra}/>`;
const g = (tr, s) => `<g transform="${tr}">${s}</g>`;
const circ = (cx,cy,r,fill,sw=0,stroke=OUT,extra='') =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" ${sw?`stroke="${stroke}" stroke-width="${sw}"`:''} ${extra}/>`;
const ell = (cx,cy,rx,ry,fill,sw=0,stroke=OUT,extra='') =>
  `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}" ${sw?`stroke="${stroke}" stroke-width="${sw}"`:''} ${extra}/>`;
const rect = (x,y,w,h,fill,sw=0,rx=0,extra='') =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" ${sw?`stroke="${OUT}" stroke-width="${sw}" stroke-linejoin="round"`:''} ${extra}/>`;
function clip(id, d, inner){
  return `<defs><clipPath id="${id}"><path d="${d}"/></clipPath></defs><g clip-path="url(#${id})">${inner}</g>`;
}

const ASH  = '#e4dbd1';
const ASHS = '#c9bdb1';
const ASHH = '#f3ece5';
const ASHD = '#b3a496';
const TAT  = '#c44532';
const TATD = '#9a2d22';
const BEARD= '#231815';
const STRAP= '#4a3028';
const BELT = '#5c3a2c';
const BELTD= '#3d261c';
const GOLD = '#d4a24a';
const GOLDH= '#ecc878';
const GOLDD= '#9a6a1e';
const REDS = '#8a2c2a';
const BOOT = '#6a3f28';
const BOOTC= '#c48a50';
const BLADE= '#e05628';
const BLADEH='#f4a040';
const BLADEC='#ffe07a';

function nameTag(x, y, title, sub){
  const w = 280, h = 72;
  return g(`translate(${x} ${y})`,
    rect(-w/2+5, -h/2+6, w, h, '#000', 0, 16, 'opacity=".28"')+
    rect(-w/2, -h/2, w, h, '#fbf6ec', 4.5, 16)+
    `<text x="0" y="${sub?-4:10}" text-anchor="middle" font-family="Nunito,sans-serif" font-size="28" font-weight="900" fill="#1c1816" letter-spacing="1">${title}</text>`+
    (sub?`<text x="0" y="22" text-anchor="middle" font-family="Nunito,sans-serif" font-size="16" font-weight="800" fill="#4d3319">${sub}</text>`:'')
  );
}

// ===================== BACKGROUND (scene 1080x1920) =====================
function bgHook(){
  let s = `<defs>
    <linearGradient id="skyH" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#1a1624"/>
      <stop offset=".4" stop-color="#3a3342"/>
      <stop offset=".7" stop-color="#5a4a50"/>
      <stop offset="1" stop-color="#3a2a28"/>
    </linearGradient>
    <linearGradient id="fireGlow" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#e87830" stop-opacity="0"/>
      <stop offset=".55" stop-color="#e87830" stop-opacity=".18"/>
      <stop offset="1" stop-color="#c45018" stop-opacity=".35"/>
    </linearGradient>
    <filter id="ember" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="0.5"/>
    </filter>
    <linearGradient id="groundFade" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#1a100c"/>
      <stop offset=".3" stop-color="#0e0a08"/>
      <stop offset="1" stop-color="#070606"/>
    </linearGradient>
  </defs>`;
  s += rect(0,0,1080,1920,'url(#skyH)');

  s += o('M-80 820 L200 580 L460 780 L620 520 L920 760 L1180 560 L1180 1200 L-80 1200 Z', '#6a5a62', 7);
  s += f('M200 580 L250 680 L200 780 L145 680 Z', '#d8d0cc');
  s += o('M-80 1080 L220 880 L500 1020 L780 840 L1180 960 L1180 1400 L-80 1400 Z', '#5a4a52', 0);

  // smoke: upper sky and around the head (crown ≈ y=480)
  const smokes = [
    [100, 140, 210, 70], [340, 90, 240, 84], [560, 70, 260, 90],
    [800, 110, 230, 78], [1020, 170, 190, 66],
    [80, 320, 180, 64], [300, 400, 200, 70], [560, 360, 230, 80],
    [780, 280, 180, 64], [1040, 200, 160, 56],
    [180, 520, 150, 52], [740, 500, 140, 50]
  ];
  for(const [x,y,rx,ry] of smokes){
    s += ell(x,y,rx,ry,'#7a5048', 5.5, '#2a1a18', 'opacity=".78"');
    s += ell(x-rx*0.12, y-ry*0.18, rx*0.62, ry*0.5, '#9a6a58', 0, OUT, 'opacity=".25"');
  }

  // lightning in the upper sky, stopping above the head
  s += ln('M520 30 L560 140 L510 200 L600 320 L540 380 L580 460', '#d8d0e0', 3, 'opacity=".55"');
  s += ln('M520 30 L560 140 L510 200 L600 320 L540 380 L580 460', '#fff', 1.4, 'opacity=".4"');
  s += ln('M780 60 L740 160 L790 220 L700 340', '#d8d0e0', 2.4, 'opacity=".4"');
  s += ln('M780 60 L740 160 L790 220 L700 340', '#fff', 1.1, 'opacity=".3"');

  const column = (x) => {
    let c = o(`M${x} 980 L${x} 1632 L${x+56} 1632 L${x+56} 980 Z`, '#d6cdc4', 5);
    c += f(`M${x+4} 984 L${x+16} 984 L${x+16} 1628 L${x+4} 1628 Z`, '#f2ece6');
    c += o(`M${x-6} 968 L${x+12} 990 L${x+28} 960 L${x+44} 988 L${x+62} 968 L${x+56} 1000 L${x} 1000 Z`, '#d6cdc4', 5);
    return c;
  };
  // Temple mountain: slopes to the ground, with a small FLAT summit platform
  // so the temple steps and fire sit on the rock with no sky gap.
  // Drawn BEFORE the columns so the right pillar stays in front.
  s += o('M 260 1632 L 855 500 L 1105 500 L 1650 1632 Z', '#54464e', 7);
  s += f('M 980 500 L 1105 500 L 1650 1632 L 980 1632 Z', '#3e343c', 'opacity=".32"');

  s += column(16);
  s += column(1008);

  // temple sitting on that summit
  s += g('translate(980 380) scale(0.85)',
    o('M-80 52 L-80 128 L80 128 L80 52 Z', '#f2ebe3', 4.5)+
    ln('M-52 52 V128 M-26 52 V128 M0 52 V128 M26 52 V128 M52 52 V128', '#c8bfb4', 4)+
    o('M-98 52 L0 -18 L98 52 Z', '#d4a04a', 5)+
    f('M-80 52 L0 -2 L80 52 Z', '#c48638')+
    o('M-86 128 L-86 138 L86 138 L86 128 Z', '#f2ebe3', 4)
  );
  // Fire baseline sits slightly below the platform so tongues overlap the rock.
  s += fireBank(528, 880, 200, 70, 4);
  // Thin rock-colored strip (no stroke) hides only the fire's flat baseline,
  // so it does not read as a tray or a snow shelf. Cream cap dropped.
  s += f('M 872 522 L 1090 522 L 1090 536 L 872 536 Z', '#54464e');
  s += f('M 980 522 L 1090 522 L 1090 536 L 980 536 Z', '#3e343c', 'opacity=".32"');

  // Ground line at 85%. Extra 9:16 space below is a dark falloff, not a dirt slab.
  s += o('M-40 1632 L1120 1632 L1120 1920 L-40 1920 Z', 'url(#groundFade)', 0);
  s += rect(0, 1450, 1080, 470, 'url(#fireGlow)');
  s += embers();
  return s;
}

function fireFront(){
  // Official composition: chunky connected flame-hedges on the LEFT and RIGHT,
  // drawn AFTER the figure so fire sits in front of the outer boots. Gap under the feet.
  let s = '';
  s += fireBank(1920, -50, 460, 260, 1);
  s += fireBank(1918, -10, 420, 190, 3);
  s += fireBank(1920, 660, 480, 260, 2);
  s += fireBank(1918, 700, 440, 190, 4);
  return s;
}

function fireBank(y, x0, width, h, seed){
  // Official k_001 fire: a connected zigzag hedge, chunky peaks, 3 tones, dark outlines.
  let s='', x=x0, i=seed*13;
  const tips=[];
  while(x < x0+width){
    const hh = h * (0.70 + ((i*17)%10)*0.030);
    const w = Math.max(48, (width < 250 ? 52 : 88) + (i%4)*14);
    const mid = x + w*0.5 + ((i%2)?-4:6);
    tips.push([x, mid, x+w, hh, w]);
    x += w * 0.68;
    i++;
  }
  if(!tips.length) return s;
  let d = `M${tips[0][0].toFixed(1)} ${y}`;
  for(const [a,m,b,hh,w] of tips){
    d += ` L${a.toFixed(1)} ${y} C${(a+w*0.25).toFixed(1)} ${(y-hh*0.55).toFixed(1)} ${(m-w*0.18).toFixed(1)} ${(y-hh*0.96).toFixed(1)} ${m.toFixed(1)} ${(y-hh).toFixed(1)} C${(m+w*0.18).toFixed(1)} ${(y-hh*0.96).toFixed(1)} ${(b-w*0.25).toFixed(1)} ${(y-hh*0.55).toFixed(1)} ${b.toFixed(1)} ${y}`;
  }
  d += ` L${tips.at(-1)[2].toFixed(1)} ${y} Z`;
  s += o(d, '#c44518', 5.5);          // red under + dark outline
  let d2 = `M${(tips[0][0]+8).toFixed(1)} ${y}`;
  for(const [a,m,b,hh,w] of tips){
    d2 += ` Q${m.toFixed(1)} ${(y-hh*0.78).toFixed(1)} ${(b-8).toFixed(1)} ${y}`;
  }
  d2 += ' Z';
  s += f(d2, '#e87828');              // orange mid
  let d3 = `M${(tips[0][0]+16).toFixed(1)} ${y}`;
  for(const [a,m,b,hh,w] of tips){
    d3 += ` Q${m.toFixed(1)} ${(y-hh*0.52).toFixed(1)} ${(b-16).toFixed(1)} ${y}`;
  }
  d3 += ' Z';
  s += f(d3, '#ffd056');              // yellow core
  return s;
}
function embers(){
  let s='', r=7;
  const rnd=()=>{ r=(r*16807)%2147483647; return (r%1000)/1000; };
  for(let i=0;i<36;i++){
    const x=60+rnd()*960, y=300+rnd()*1400, rad=1.4+rnd()*3.2, op=.3+rnd()*.55;
    s += circ(x,y,rad, rnd()>.5?'#f8e0a0':'#f4c070', 0, OUT, `opacity="${op.toFixed(2)}" filter="url(#ember)"`);
  }
  for(let i=0;i<8;i++){
    const x=150+rnd()*780, y=800+rnd()*800;
    s += ln(`M${x-5} ${y} L${x+5} ${y} M${x} ${y-5} L${x} ${y+5}`, '#f8e8c0', 1.6, 'opacity=".7"');
  }
  return s;
}

function rotPt(x, y, cx, cy, deg){
  const a = deg * Math.PI/180, c = Math.cos(a), s = Math.sin(a);
  const dx = x-cx, dy = y-cy;
  return [cx + dx*c - dy*s, cy + dx*s + dy*c];
}
function catmull(pts, closed=false, ten=0.85){
  if(pts.length < 2) return '';
  const P = closed
    ? [pts[pts.length-1], ...pts, pts[0], pts[1]]
    : [pts[0], ...pts, pts[pts.length-1]];
  let d = `M${P[1][0].toFixed(2)} ${P[1][1].toFixed(2)}`;
  for(let i=1;i<P.length-2;i++){
    const p0=P[i-1], p1=P[i], p2=P[i+1], p3=P[i+2];
    const b1x = p1[0] + (p2[0]-p0[0])/6*ten;
    const b1y = p1[1] + (p2[1]-p0[1])/6*ten;
    const b2x = p2[0] - (p3[0]-p1[0])/6*ten;
    const b2y = p2[1] - (p3[1]-p1[1])/6*ten;
    d += ` C${b1x.toFixed(2)} ${b1y.toFixed(2)} ${b2x.toFixed(2)} ${b2y.toFixed(2)} ${p2[0].toFixed(2)} ${p2[1].toFixed(2)}`;
  }
  if(closed) d += ' Z';
  return d;
}

// ===================== SKELETON + FIGURE =====================
// Construction: 7.5-head heroic units (U), then borninlore stylization
// with a slightly bigger head so the figure is ~5.5 heads tall.
const H = 120;              // visual head = 660/5.5
const U = 88;               // 7.5-head construction unit (660/7.5)
const SHOW_SKELETON = (typeof location !== 'undefined' && /skeleton=1/.test(location.search||''));

const SK = (() => {
  const cx = 640, crown = 48, feet = 708;
  const skullChin = 156, beardTip = 172, neck = 192;
  const shY = 214, shOff = 118;           // ~1 visual head from the centerline
  const shL = [cx-shOff, shY], shR = [cx+shOff, shY];
  const pecY = 258, waistY = 322, crotchY = 400;
  const hipY = 398, hipOff = 58;
  const hipL = [cx-hipOff, hipY], hipR = [cx+hipOff, hipY];
  const kneeY = 555, kneeOff = 62;
  const kneeL = [cx-kneeOff, kneeY], kneeR = [cx+kneeOff, kneeY];
  const ankleY = 688, ankleOff = 62;
  const ankleL = [cx-ankleOff, ankleY], ankleR = [cx+ankleOff, ankleY];
  const uLen = 118, fLen = 108, handLen = 76;
  const uAng = 18, fAng = 20;             // degrees from vertical, outward
  const bladeAng = 26, bladeLen = 168;
  const arm = (side) => {
    const sh = side < 0 ? shL : shR;
    const sgn = side < 0 ? -1 : 1;
    const u = uAng * Math.PI/180, f = fAng * Math.PI/180;
    const el = [sh[0] + sgn*uLen*Math.sin(u), sh[1] + uLen*Math.cos(u)];
    const wr = [el[0] + sgn*fLen*Math.sin(f), el[1] + fLen*Math.cos(f)];
    const b = bladeAng * Math.PI/180;
    const hilt = [wr[0] + sgn*52*Math.sin(f), wr[1] + 52*Math.cos(f)];
    // SVG rotate(+θ) sends +y down-and-left, so the left arm uses +ang.
    return {sh, el, wr, hilt, uAng: -sgn*uAng, fAng: -sgn*fAng, bladeAng: -sgn*bladeAng};
  };
  return {
    cx, crown, skullChin, beardTip, neck, shY, shL, shR, pecY, waistY, crotchY,
    hipL, hipR, kneeL, kneeR, ankleL, ankleR, feet,
    uLen, fLen, handLen, uAng, fAng, bladeAng, bladeLen,
    armL: arm(-1), armR: arm(1)
  };
})();

function limbPoly(stations){
  // stations: [y, radius] along +y. Returns a smooth closed outline.
  const right = stations.map(([y,r]) => [r, y]);
  const left  = stations.slice().reverse().map(([y,r]) => [-r, y]);
  return catmull(right.concat(left), true, 0.82);
}
function boneDir(ang){ const a = ang*Math.PI/180; return [-Math.sin(a), Math.cos(a)]; }
function bonePerp(ang){ const a = ang*Math.PI/180; return [Math.cos(a), Math.sin(a)]; }
function offsetPt(origin, ang, y, r){
  const d = boneDir(ang), p = bonePerp(ang);
  return [origin[0] + d[0]*y + p[0]*r, origin[1] + d[1]*y + p[1]*r];
}
function bentLimbPoly(sh, uAng, el, fAng, uSt, fSt){
  // One continuous arm outline from shoulder through elbow to wrist.
  const right = uSt.map(([y,r]) => offsetPt(sh, uAng, y,  r))
            .concat(fSt.map(([y,r]) => offsetPt(el, fAng, y,  r)));
  const left  = fSt.slice().reverse().map(([y,r]) => offsetPt(el, fAng, y, -r))
            .concat(uSt.slice().reverse().map(([y,r]) => offsetPt(sh, uAng, y, -r)));
  return catmull(right.concat(left), true, 0.78);
}
function armGroup(side, inner){
  const A = side < 0 ? SK.armL : SK.armR;
  // rotate so local +y follows the given signed angle-from-vertical
  const ang = (a) => a; // already signed: left negative? wait we stored signed uAng
  return {A, placeUpper: (s) => g(`translate(${A.sh[0].toFixed(2)} ${A.sh[1].toFixed(2)}) rotate(${A.uAng})`, s),
               placeFore:  (s) => g(`translate(${A.el[0].toFixed(2)} ${A.el[1].toFixed(2)}) rotate(${A.fAng})`, s),
               placeBlade: (s) => g(`translate(${A.hilt[0].toFixed(2)} ${A.hilt[1].toFixed(2)}) rotate(${A.bladeAng})`, s)};
}

function kratosHead(){
  // Scaled around the chin so the head matches official width (~2.4× shoulders).
  let s = '';
  // Ears first, tucked into the skull sides so they read as part of the head
  s += o('M 600 92 C 594 94 590 100 590 108 C 590 116 596 118 604 114 C 604 104 604 96 600 92 Z', ASH, SW);
  s += o('M 680 92 C 686 94 690 100 690 108 C 690 116 684 118 676 114 C 676 104 676 96 680 92 Z', ASHS, SW);

  const head = `M 640 48
    C 618 48 602 54 596 68
    C 591 82 592 98 596 114
    C 598 132 604 146 616 154
    C 626 160 634 160 640 160
    C 646 160 654 160 664 154
    C 676 146 682 132 684 114
    C 688 98 689 82 684 68
    C 678 54 662 48 640 48 Z`;

  let inner = '';
  inner += f('M 640 48 C 680 54 690 100 676 150 L 640 160 L 720 160 L 720 48 Z', ASHS, 'opacity=".32"');
  inner += ell(628, 76, 18, 11, ASHH, 0, OUT, 'opacity=".4"');
  // k_001: a single vertical red STRIPE over the viewer's-right eye, ~17px
  // after the 1.22 head scale (pre-scale ~14px). Cream remains at the right temple.
  // Official (post-scale): crown 647–659, forehead 650–667, eyes 654–665.
  const stripe = `M 646 48
    L 656 48
    C 661 66 663 82 663 96
    C 663 114 661 130 659 148
    L 650 148
    C 652 130 653 114 653 96
    C 653 82 651 66 646 48 Z`;
  inner += f(stripe, TAT);
  inner += f('M 654 52 L 656 52 L 663 96 L 659 148 L 656 148 L 660 96 Z', TATD, 'opacity=".35"');
  s += o(head, ASH, SW+0.2);
  s += clip(uid('hd'), head, inner);

  s += ln('M 618 72 L 622 114', '#b05048', 3.0);
  s += o('M 598 86 L 636 100 L 634 106 L 596 92 Z', BEARD, 0);
  s += o('M 682 86 L 644 100 L 646 106 L 684 92 Z', BEARD, 0);
  s += o('M 634 98 L 640 106 L 646 98 Z', BEARD, 0);

  const eye = (ex) => {
    const ey = 104;
    let e = f(`M${ex-10} ${ey} C${ex-4} ${ey-4} ${ex+4} ${ey-4} ${ex+10} ${ey} C${ex+4} ${ey+3} ${ex-4} ${ey+3} ${ex-10} ${ey} Z`, '#f4eee6');
    e += ell(ex, ey+0.2, 3.2, 2.5, '#c9a04a', 0);
    e += circ(ex, ey+0.2, 1.6, '#1a1008');
    e += circ(ex+1.0, ey-0.6, 0.7, '#fff');
    e += ln(`M${ex-11} ${ey} C${ex-4} ${ey-5} ${ex+4} ${ey-5} ${ex+11} ${ey}`, OUT, 1.9);
    return e;
  };
  s += eye(618) + eye(662);
  s += ln('M 640 112 L 641 122', ASHD, 1.8);

  // Real goatee: moustache + chin beard, dark brown with strands, mouth CLOSED.
  const BRD = '#261713', BRDH = '#4a332a', BRDD = '#120a08';
  const beard = `M 640 123
    C 632 121 622 121 615 125
    C 610 130 609 140 611 150
    C 612 158 615 164 619 169
    L 623 172 L 626 176 L 630 175 L 634 180 L 637 178 L 640 183
    L 643 178 L 646 180 L 650 175 L 654 176 L 657 172 L 661 169
    C 665 164 668 158 669 150
    C 671 140 670 130 665 125
    C 658 121 648 121 640 123 Z`;
  s += o(beard, BRD, 2.0);
  let bi = '';
  // vertical hair strands
  for(const x of [619,624,629,634,640,646,651,656,661]){
    const top = 138 + Math.abs(x-640)*0.15, bot = 170 + (x===640?10:(Math.abs(x-640)<10?6:0));
    bi += ln(`M${x} ${top} C${x+0.8} ${top+12} ${x-0.6} ${bot-10} ${x+0.4} ${bot}`, BRDH, 1.15);
  }
  // moustache lobes, slightly lighter, drooping at the corners
  bi += f('M 640 125 C 632 123 621 124 616 129 C 613 134 613 140 616 144 C 621 138 630 135 640 136 Z', BRDH, 'opacity=".55"');
  bi += f('M 640 125 C 648 123 659 124 664 129 C 667 134 667 140 664 144 C 659 138 650 135 640 136 Z', BRDH, 'opacity=".55"');
  s += clip(uid('bd'), beard, bi);
  // closed mouth: a single thin lip line under the moustache, corners turned down
  s += ln('M 628 140 C 634 138 646 138 652 140', BRDD, 1.6);
  // small skin notch under the nose so the moustache reads as hair, not a hole
  s += f('M 637 122.5 C 638.5 124.5 641.5 124.5 643 122.5 Z', ASH);
  return g('translate(640 158) scale(1.22) translate(-640 -158)', s);
}

function kratosNeck(){
  // Short, wide neck column that disappears into the traps.
  const d = `M 622 154 L 618 176 C 618 188 626 196 640 198
             C 654 196 662 188 662 176 L 658 154
             C 650 162 630 162 622 154 Z`;
  let s = o(d, ASH, SW);
  s += f('M 642 156 L 660 156 L 660 196 L 642 198 Z', ASHS, 'opacity=".35"');
  s += f('M 642 162 L 660 160 L 660 196 L 644 198 Z', TAT, 'opacity=".85"');
  return s;
}

function kratosTorso(){
  // Traced from k_001: rounded deltoids, nearly straight flanks (chest ≈ waist),
  // pec lines, small abs, red tattoo down the right trap and flank.
  const T = `M 640 186
    C 616 186 598 188 584 184
    C 560 178 528 182 518 198
    C 510 214 514 234 532 244
    C 544 249 552 254 555 266
    C 557 284 558 304 560 322
    L 720 322
    C 722 304 723 284 725 266
    C 728 254 736 249 748 244
    C 766 234 770 214 762 198
    C 752 182 720 178 696 184
    C 682 188 664 186 640 186 Z`;
  let s = o(T, ASH, SW+0.15);
  const LN = '#3a2824';
  let inner = '';
  // soft side shading
  inner += f('M 700 186 C 740 200 760 240 730 270 L 724 322 L 690 322 C 700 280 706 230 700 186 Z', ASHS, 'opacity=".45"');
  inner += f('M 560 250 C 572 270 574 300 572 322 L 560 322 Z', ASHS, 'opacity=".4"');
  // red tattoo: trap by the neck (viewer right) + vertical flank stripe
  inner += f('M 656 186 C 676 186 690 184 704 180 C 716 186 722 196 718 206 C 704 202 690 200 676 200 C 668 196 660 192 656 186 Z', TAT);
  inner += f('M 712 232 C 716 252 718 290 716 322 L 726 322 C 728 290 728 252 724 236 Z', TAT);
  // clavicles
  inner += ln('M 586 198 C 600 196 614 197 626 200', LN, 1.6);
  inner += ln('M 654 200 C 666 197 680 196 694 198', LN, 1.6);
  // pec lower lines (k_001: two arcs meeting at the sternum)
  inner += ln('M 566 236 C 580 252 604 258 636 250', LN, 1.9);
  inner += ln('M 644 250 C 676 258 700 252 714 236', LN, 1.9);
  // sternum / linea alba and abs
  inner += ln('M 640 236 L 640 312', LN, 1.4);
  inner += ln('M 622 272 C 630 275 636 275 640 273 C 644 275 650 275 658 272', LN, 1.3);
  inner += ln('M 624 294 C 631 297 636 297 640 295 C 644 297 649 297 656 294', LN, 1.3);
  // serratus hints
  inner += ln('M 566 270 C 570 274 574 276 578 276', LN, 1.2);
  inner += ln('M 714 270 C 710 274 706 276 702 276', LN, 1.2);
  s += clip(uid('ts'), T, inner);
  return s;
}

function kratosArm(side){
  // One continuous muscular arm on the skeleton: deltoid insertion → bicep →
  // elbow narrowing → thick forearm → wrist. No separate capsules, no wrist kink.
  const A = side < 0 ? SK.armL : SK.armR;
  const uSt = [
    [-22, 22],  // tucked under the deltoid, not wider than it
    [14,  26],
    [50,  36],  // bicep peak, mid-upper-arm
    [80,  29],
    [108, 22],
    [118, 21]   // elbow narrowing
  ];
  const fSt = [
    [0,   21],
    [14,  22],
    [38,  28],  // forearm swell just below the elbow
    [66,  24],
    [90,  18],
    [108, 15]   // wrist
  ];
  const d = bentLimbPoly(A.sh, A.uAng, A.el, A.fAng, uSt, fSt);
  let s = o(d, ASH, SW);
  // shade along the outer edge
  const shade = [
    offsetPt(A.sh, A.uAng, 10,  10),
    offsetPt(A.sh, A.uAng, 50,  16),
    offsetPt(A.sh, A.uAng, 100, 10),
    offsetPt(A.el, A.fAng, 40,  12),
    offsetPt(A.el, A.fAng, 100, 8),
    offsetPt(A.el, A.fAng, 100, 0),
    offsetPt(A.sh, A.uAng, 10,  0)
  ];
  s += clip(uid('ar'), d, f(catmull(shade, true, 0.7), ASHS, 'opacity=".30"'));
  // inner elbow crease so the joint reads without a second outline
  const inn = side < 0 ? 14 : -14;
  const e0 = offsetPt(A.el, A.uAng, -8, inn);
  const e1 = offsetPt(A.el, A.fAng, 10, inn);
  s += ln(`M${e0[0].toFixed(1)} ${e0[1].toFixed(1)} Q${A.el[0].toFixed(1)} ${(A.el[1]+4).toFixed(1)} ${e1[0].toFixed(1)} ${e1[1].toFixed(1)}`, ASHD, 1.8);
  if(side > 0){
    // tattoo bands on the upper arm, below the deltoid
    const band = (y0,y1) => {
      const pts = [
        offsetPt(A.sh, A.uAng, y0,  34),
        offsetPt(A.sh, A.uAng, y1,  32),
        offsetPt(A.sh, A.uAng, y1, -32),
        offsetPt(A.sh, A.uAng, y0, -34)
      ];
      return f(`M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)} L${pts[1][0].toFixed(1)} ${pts[1][1].toFixed(1)} L${pts[2][0].toFixed(1)} ${pts[2][1].toFixed(1)} L${pts[3][0].toFixed(1)} ${pts[3][1].toFixed(1)} Z`, TAT);
    };
    s += clip(uid('tb'), d, band(42, 66) + band(80, 102));
  }
  // chain burns on the forearm
  s += g(`translate(${A.el[0].toFixed(2)} ${A.el[1].toFixed(2)}) rotate(${A.fAng})`,
    g('translate(0 30)', chainMarks()));
  return s;
}

function wrappedBracer(side){
  // Same gold-stud design, wrapped at the new forearm just above the wrist.
  const A = side < 0 ? SK.armL : SK.armR;
  const y0 = 72, y1 = 104, r0 = 20, r1 = 16.5;
  return g(`translate(${A.el[0].toFixed(2)} ${A.el[1].toFixed(2)}) rotate(${A.fAng})`,
    o(`M${-r0} ${y0} L${r0} ${y0} L${r1} ${y1} L${-r1} ${y1} Z`, GOLD, 2.0) +
    f(`M${-r0} ${y0} L0 ${y0} L0 ${y1} L${-r1} ${y1} Z`, GOLDH, 'opacity=".4"') +
    [0.2,0.5,0.8].map(t => {
      const y = y0*(1-t)+y1*t;
      return circ(0, y, 3.6, GOLDH, 1.3, BELTD);
    }).join('')
  );
}

function kratosClosedFist(side){
  // Front-facing fist: knuckles toward the camera, hilt coming out of the bottom.
  const t = side < 0 ? 1 : -1;
  const A = side < 0 ? SK.armL : SK.armR;
  let s = '';
  s += o(`M-18 -2
    C-21 10 -21 28 -18 40
    C-12 50 -5 54 0 54
    C 5 54 12 50 18 40
    C 21 28 21 10 18 -2
    C 10 -12 -10 -12 -18 -2 Z`, ASH, 2.2);
  s += f('M 2 -2 L 18 6 L 16 42 L 2 52 Z', ASHS, 'opacity=".32"');
  for(const x of [-10, -3.5, 3.5, 10]) s += ell(x, 38, 4.2, 3.4, ASHH, 1.3);
  s += ln('M-10 34 Q-8 48 -5 34 M-2 35 Q0 50 2 35 M6 34 Q8 48 10 34', '#8a7a70', 1.3);
  s += o('M-18 40 C-16 52 -8 58 0 58 C 8 58 16 52 18 40 C 8 48 -8 48 -18 40 Z', ASH, 2.0);
  s += o(`M${t*8} 8
    C${t*24} 4 ${t*28} 16 ${t*24} 30
    C${t*20} 40 ${t*8} 38 ${t*6} 26
    C${t*6} 16 ${t*8} 8 ${t*8} 8 Z`, ASH, 2.0);
  return g(`translate(${A.wr[0].toFixed(2)} ${A.wr[1].toFixed(2)}) rotate(${A.fAng})`, s);
}

function greekBelt(){
  // k_001: wide dark belt with lambda and studs, then a SOLID skirt of
  // reddish-brown leather panels with red seams, gold studs and a red hem.
  const y = SK.waistY;
  const x0 = 560, x1 = 720;
  const top = y-8, bot = y+36;          // 314–358
  const sk0 = bot, sk1 = bot+76, hem = sk1+14;   // panels 358–434, hem 434–448
  const SKP = '#6e3a30', SKD = '#4e2620', SEAM = '#b83c34', HEM = '#a8302c';
  let s = '';
  // skirt (drawn first, under the belt), slight flare
  const skirt = `M ${x0} ${sk0} L ${x0-6} ${hem} L ${x1+6} ${hem} L ${x1} ${sk0} Z`;
  s += o(skirt, SKP, 2.3);
  let si = '';
  const n = 7;
  for(let i=0;i<n;i++){
    const a0 = x0 + (x1-x0)*i/n, a1 = x0 + (x1-x0)*(i+1)/n;
    const b0 = x0-6 + (x1-x0+12)*i/n, b1 = x0-6 + (x1-x0+12)*(i+1)/n;
    // fold shading on the right half of each panel
    const am = (a0+a1)/2+2, bm = (b0+b1)/2+2;
    si += f(`M${am} ${sk0} L${a1} ${sk0} L${b1} ${sk1} L${bm} ${sk1} Z`, SKD, 'opacity=".45"');
    si += ln(`M${(a0+a1)/2-4} ${sk0+6} L${(b0+b1)/2-5} ${sk1-6}`, '#8a4a3c', 1.1, 'opacity=".7"');
    if(i>0) si += ln(`M${a0} ${sk0} L${b0} ${sk1}`, SEAM, 2.6);
    si += circ((b0+b1)/2, sk1-8, 2.8, GOLD, 1.0);
  }
  // red hem band across the bottom
  si += f(`M ${x0-10} ${sk1} L ${x1+10} ${sk1} L ${x1+10} ${hem+2} L ${x0-10} ${hem+2} Z`, HEM);
  si += ln(`M ${x0-10} ${sk1} L ${x1+10} ${sk1}`, OUT, 1.8);
  si += f(`M ${x0-10} ${sk1+9} L ${x1+10} ${sk1+9} L ${x1+10} ${hem+2} L ${x0-10} ${hem+2} Z`, '#7a2220', 'opacity=".5"');
  s += clip(uid('sk'), skirt, si);
  s += o(skirt, 'none', 2.3);
  // belt band
  s += o(`M ${x0} ${top} L ${x0-2} ${bot} L ${x1+2} ${bot} L ${x1} ${top} Z`, BELT, 2.3);
  s += f(`M ${x0+6} ${top+4} L ${x0+4} ${bot-4} L ${x1-4} ${bot-4} L ${x1-6} ${top+4} Z`, '#5a3428');
  s += f(`M 690 ${top+4} L ${x1-6} ${top+4} L ${x1-4} ${bot-4} L 690 ${bot-4} Z`, BELTD, 'opacity=".35"');
  s += circ(640, y+14, 16, GOLD, 2.1);
  s += circ(640, y+14, 12, GOLDH, 0);
  s += f(`M 640 ${y+4} L 633 ${y+24} H 638 L 640 ${y+14} L 642 ${y+24} H 647 Z`, BELTD);
  for(const sx of [596, 690, 706]) s += circ(sx, y+16, 3.2, GOLD, 1.1);
  return s;
}

function kratosStrap(){
  // k_001: strap runs from the viewer-RIGHT shoulder down to the viewer-LEFT belt.
  const a = [704, 182], b = [716, 192], c = [584, SK.waistY+30], d = [570, SK.waistY+20];
  let s = o(`M ${a[0]} ${a[1]} L ${b[0]} ${b[1]} L ${c[0]} ${c[1]} L ${d[0]} ${d[1]} Z`, STRAP, 2.2);
  s += f(`M ${a[0]+6} ${a[1]+2} L ${b[0]} ${b[1]} L ${c[0]} ${c[1]} L ${c[0]-4} ${c[1]-3} Z`, '#3a241c', 'opacity=".45"');
  return s;
}

function kratosLeg(side){
  // Thigh from the hip joint (under the skirt) with a quad bulge, knee pinch, then
  // the same boot/cuff design sitting on the new ankle.
  const mir = (x) => side < 0 ? x : 1280-x;
  const hip = side < 0 ? SK.hipL : SK.hipR;
  const knee = side < 0 ? SK.kneeL : SK.kneeR;
  const ankle = side < 0 ? SK.ankleL : SK.ankleR;
  const hx = hip[0], hy = hip[1], kx = knee[0], ky = knee[1], ax = ankle[0], ay = ankle[1];
  const out = side < 0 ? -1 : 1;
  // official-like thigh: outer edge nearly vertical, slight inner taper, quad bulge
  const thigh = [
    [hx+out*22, hy-30],
    [hx+out*22, hy+8],
    [hx+out*30, hy+45],
    [hx+out*26, hy+105],
    [hx+out*16, ky-8],
    [hx+out*3,  ky+8],
    [hx-out*14, ky-8],
    [hx-out*20, hy+105],
    [hx-out*22, hy+45],
    [hx-out*20, hy+8],
    [hx-out*16, hy-30]
  ];
  const dTh = catmull(thigh, true, 0.8);
  let s = o(dTh, ASH, SW);
  s += clip(uid('lg'), dTh,
    f(`M${hx} ${hy} L${hx+out*40} ${hy} L${hx+out*20} ${ky} L${hx} ${ky} Z`, ASHS, 'opacity=".32"')
  );
  s += ln(`M${hx-out*16} ${ky-6} C${hx} ${ky+6} ${hx+out*14} ${ky-6} ${hx+out*14} ${ky-6}`, ASHD, 1.5);

  // Clothing: tan cuff and brown boot, same design, fitted to knee → ankle → sole
  const cuffTop = ky - 16, cuffBot = ky + 48;
  const cOut = 18, cIn = 16;
  const cuff = [
    [kx+out*cOut, cuffTop],[kx+out*(cOut-2), cuffBot],
    [kx-out*cIn, cuffBot],[kx-out*(cIn+2), cuffTop]
  ];
  // simpler cuff path
  s += o(`M${kx+out*cOut} ${cuffTop}
          L${kx+out*(cOut-1)} ${cuffBot}
          L${kx-out*cIn} ${cuffBot}
          L${kx-out*(cIn+1)} ${cuffTop} Z`, BOOTC, 2.0);
  s += f(`M${kx+out*4} ${cuffTop+6} L${kx+out*16} ${cuffTop+6} L${kx+out*16} ${cuffBot-4} L${kx+out*4} ${cuffBot-4} Z`, '#e0b078', 'opacity=".35"');

  const footY = SK.feet;
  const boot = [
    [kx+out*19, cuffBot],
    [ax+out*20, ay-20],
    [ax+out*22, ay],
    [ax+out*28, ay+8],
    [ax+out*16, footY],
    [ax-out*6,  footY],
    [ax-out*16, ay+6],
    [ax-out*18, ay-20],
    [kx-out*17, cuffBot]
  ];
  s += o(catmull(boot, true, 0.72), BOOT, SW);
  s += f(`M${kx} ${cuffBot} L${kx+out*19} ${cuffBot} L${ax+out*16} ${footY} L${kx} ${ay} Z`, '#4a2c1c', 'opacity=".4"');
  s += ln(`M${ax+out*30} ${ay+6} C${ax+out*8} ${footY+2} ${ax-out*8} ${footY+2} ${ax-out*20} ${ay+4}`, '#2a1810', 2.0);
  return s;
}

function hangingChain(side){
  const k = side < 0 ? 1 : -1;
  let s = ln(`M 2 8 C ${k*26} 40 ${k*40} 84 ${k*10} 124`, '#1b1210', 2.2);
  s += ell(k*16, 44, 7, 5, 'none', 1.5, '#1b1210');
  s += ell(k*26, 74, 7, 5, 'none', 1.5, '#1b1210');
  s += ell(k*18, 104, 6, 4.5, 'none', 1.5, '#1b1210');
  return s;
}
function chainMarks(){
  let s='';
  for(let i=0;i<5;i++){
    s += ell((i%2?-4:4), 4+i*10, 9, 7, 'none', 1.45, '#6a5a58', 'opacity=".75"');
  }
  return s;
}
function bladeOfChaos(){
  let s = o('M-11 -6 L11 -6 L12 8 L-12 8 Z', '#8a8a8a', 1.9);
  s += o('M-7 -4 L7 -4 L7 16 L-7 16 Z', '#5c5c5c', 1.8);
  s += f('M-4 -4 L-1 -4 L-1 16 L-4 16 Z', '#9a9a9a');
  const leaf = 'M-22 10 C-26 50 -24 100 -14 155 C-8 168 0 168 0 168 C 8 168 14 155 16 100 C 18 50 14 16 22 10 Z';
  s += o(leaf, BLADE, 2.2);
  s += f('M-12 22 C-14 60 -12 110 -6 140 C-2 155 0 160 0 160 C 4 155 8 125 10 100 C 10 60 8 28 12 22 Z', BLADEH);
  s += f('M-3 40 C-4 90 -2 130 0 155 C 2 130 3 90 3 40 Z', BLADEC, 'opacity=".8"');
  s += ln('M8 4 C16 14 14 36 2 28 C-2 22 4 8 8 4', '#2a1c18', 1.6);
  return s;
}

function kratosGear(){
  let s = '';
  s += wrappedBracer(-1) + wrappedBracer(1);
  const A = (side) => side < 0 ? SK.armL : SK.armR;
  // Blades outward and down; fists already sit on the wrist, along the forearm.
  // Blade is parented to the hilt, slightly more open than the forearm, outward.
  s += g(`translate(${A(-1).hilt[0].toFixed(2)} ${A(-1).hilt[1].toFixed(2)}) rotate(${SK.bladeAng})`,
    hangingChain(-1) + bladeOfChaos());
  s += g(`translate(${A(1).hilt[0].toFixed(2)} ${A(1).hilt[1].toFixed(2)}) rotate(${-SK.bladeAng})`,
    hangingChain(1) + bladeOfChaos());
  return s;
}

function kratosClosedFistAtWrist(side){
  return kratosClosedFist(side);
}

function drawSkeleton(){
  const j = (p, lab) =>
    circ(p[0], p[1], 5.5, '#ffe14a', 1.6, '#1a1008') +
    (lab ? `<text x="${p[0]+8}" y="${p[1]-8}" font-family="Nunito,sans-serif" font-size="13" font-weight="800" fill="#ffe14a" stroke="#1a1008" stroke-width="2.5" paint-order="stroke">${lab}</text>` : '');
  const bone = (a,b) => ln(`M${a[0]} ${a[1]} L${b[0]} ${b[1]}`, '#3cf0ff', 3.2);
  const L = SK.armL, R = SK.armR;
  let s = '';
  // spine
  const crownP = [SK.cx, SK.crown];
  s += bone(crownP, [SK.cx, SK.skullChin]);
  s += bone([SK.cx, SK.skullChin], [SK.cx, SK.neck]);
  s += bone([SK.cx, SK.neck], [SK.cx, SK.waistY]);
  s += bone([SK.cx, SK.waistY], [SK.cx, SK.crotchY]);
  s += bone(SK.shL, SK.shR);
  s += bone(SK.hipL, SK.hipR);
  // arms
  s += bone(L.sh, L.el) + bone(L.el, L.wr) + bone(L.wr, L.hilt);
  s += bone(R.sh, R.el) + bone(R.el, R.wr) + bone(R.wr, R.hilt);
  // legs
  s += bone(SK.hipL, SK.kneeL) + bone(SK.kneeL, SK.ankleL) + bone(SK.ankleL, [SK.ankleL[0], SK.feet]);
  s += bone(SK.hipR, SK.kneeR) + bone(SK.kneeR, SK.ankleR) + bone(SK.ankleR, [SK.ankleR[0], SK.feet]);
  s += j(crownP,'crown') + j([SK.cx,SK.skullChin],'chin') + j([SK.cx,SK.neck],'neck');
  s += j(SK.shL,'shL') + j(SK.shR,'shR');
  s += j(L.el,'elL') + j(R.el,'elR') + j(L.wr,'wrL') + j(R.wr,'wrR');
  s += j([SK.cx,SK.waistY],'waist') + j([SK.cx,SK.crotchY],'crotch');
  s += j(SK.hipL,'hip') + j(SK.kneeL,'knee') + j(SK.ankleL,'ankle');
  s += j(SK.hipR,'') + j(SK.kneeR,'') + j(SK.ankleR,'');
  return s;
}
function skeletonRatios(){
  const L = SK.armL;
  const lines = [
    `head ${((SK.beardTip-SK.crown)/H).toFixed(2)} H   figure ${((SK.feet-SK.crown)/H).toFixed(2)} H`,
    `upper arm ${(SK.uLen/H).toFixed(2)} H  (${(SK.uLen/U).toFixed(2)} U)   forearm ${(SK.fLen/H).toFixed(2)} H  (${(SK.fLen/U).toFixed(2)} U)`,
    `thigh ${((SK.kneeL[1]-SK.hipL[1])/H).toFixed(2)} H   shin ${((SK.ankleL[1]-SK.kneeL[1])/H).toFixed(2)} H   legs ${((SK.feet-SK.crotchY)/(SK.feet-SK.crown)).toFixed(2)} of height`,
    `elbow y=${L.el[1].toFixed(0)} (waist ${SK.waistY})   wrist y=${L.wr[1].toFixed(0)} (crotch ${SK.crotchY})`
  ];
  return lines.map((tx,i) =>
    `<text x="40" y="${86+i*28}" font-family="Nunito,sans-serif" font-size="22" font-weight="800" fill="#ffe14a" stroke="#1a1008" stroke-width="4" paint-order="stroke">${tx}</text>`
  ).join('');
}

function kratosFigure(){
  let s = '';
  s += kratosLeg(-1) + kratosLeg(1);
  s += kratosNeck();
  s += kratosArm(-1) + kratosArm(1);
  s += kratosTorso();
  s += kratosHead();
  s += greekBelt();
  s += kratosStrap();
  s += kratosGear();
  s += kratosClosedFist(-1) + kratosClosedFist(1);
  if(SHOW_SKELETON) s += drawSkeleton();
  return s;
}

function stillHookPro(){
  _uid = 0;
  let s = bgHook();
  s += g(`translate(${TX} ${TY}) scale(${S})`, kratosFigure());
  s += fireFront();
  s += nameTag(540, 180, 'KRATOS', 'de God of War');
  if(SHOW_SKELETON) s += skeletonRatios();
  s += `<defs><linearGradient id="cutH" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#1a1010" stop-opacity="0"/>
    <stop offset=".6" stop-color="#1a1010" stop-opacity=".4"/>
    <stop offset="1" stop-color="#1a1010" stop-opacity=".7"/>
  </linearGradient></defs>` + rect(0, 1750, 1080, 170, 'url(#cutH)');
  return s;
}

function renderHookPro(){
  _uid = 0;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="0 0 1080 1920">${stillHookPro()}</svg>`;
}
if(typeof window !== 'undefined') window.renderHookPro = renderHookPro;
if(typeof module !== 'undefined') module.exports = {renderHookPro, SHOW_SKELETON, SK};
