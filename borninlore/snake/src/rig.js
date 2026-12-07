// ===== Link (BotW) rig · figure space 1280x720 (cx 640, crown 48, feet 708) =====
// Loads after lib_hook.js + lib_scenes.js (copied helpers: o,f,ln,g,circ,ell,rect,clip,catmull,
// bentLimbPoly, offsetPt, dirA, add, realHand, gripFist, limbN, figureAt, nameTag).
const SKN='#e6b48c', SKNS='#c48c66', SKNH='#f4d0b0', SKNL='#9a6448'; // piel bronceada de Snake
const HAIRL='#ecc463', HAIRLS='#c99a3a', HAIRLH='#f8de92';
const TUNB='#3d6fb8', TUNBS='#2c5490', TUNBH='#5a8ad0', TUNTR='#d8e6f2', TUNTRS='#9fb8d0';
const PANT='#56677a', PANTS='#3c4a5a', LBOOT='#24262a', LBOOTS='#141518', LBOOTH='#3a3d44'; // traje de infiltración y botas negras
const LEATH='#6a4428', LEATHS='#4a2e1a', GLOVE='#7a5236', GLOVES='#5a3a24';
const MSB='#4a4aa8', MSBS='#33337a', MSG='#e8c040', STEEL='#dfe4ea', STEELS='#b4bcc8', STEELH='#ffffff';
const SHB='#2f5fa8', SHBS='#234a86', SHR='#c8ccd6', SHRS='#9aa0ae', SHC='#c43a34';
const P2=(p)=>p[0].toFixed(1)+' '+p[1].toFixed(1);
const pth=(pts)=>'M'+pts.map(P2).join(' L')+' Z';
// skeleton (lean young man, ~5.4 heads)
const LK = (()=>{const cx=640;return {cx, crown:48, chin:166, neck:200, shY:220, shL:[572,238], shR:[708,238],
  waist:338, hipY:404, hipL:[606,404], hipR:[674,404], knee:556, ankle:682, feet:708, uLen:110, fLen:100};})();
function lArm(side,u,f2,op={}){const sh=side<0?LK.shL:LK.shR;const uLen=op.uLen||LK.uLen,fLen=op.fLen||LK.fLen;
  const el=add(sh,dirA(u),uLen),wr=add(el,dirA(f2),fLen);return {side,sh,el,wr,uAng:u,fAng:f2,uLen,fLen};}
// ---------- head ----------
function linkHead(op={}){
  const gx=op.gx||0, gy=op.gy||0, hc=op.hairC||HAIRL, hs=op.hairS||HAIRLS, hh=op.hairH||HAIRLH, sk=op.skin||SKN, ss=op.shade||SKNS;
  let s='';
  // ponytail + back hair mass (behind everything of the head)
  s+=o('M 598 98 C 590 60 612 36 640 36 C 668 36 690 60 682 98 C 684 114 680 128 672 140 L 608 140 C 600 128 596 114 598 98 Z',hs,SW);
  // ears (Hylian: long, pointing up-out)
  for(const sg of [-1,1]){const x0=640+sg*40;
    const e=`M ${x0} 102 C ${x0+sg*12} 98 ${x0+sg*26} 90 ${x0+sg*40} 80 C ${x0+sg*35} 96 ${x0+sg*24} 114 ${x0+sg*4} 128 Z`;
    s+=o(e,sg<0?sk:ss,2.4)+ln(`M ${x0+sg*6} 108 C ${x0+sg*16} 102 ${x0+sg*24} 96 ${x0+sg*33} 88`,SKNL,1.4);
    if(op.earring!==false) s+=circ(x0+sg*5,130,3.2,'#4a8ad8',1.4);}
  // face
  const face='M 640 62 C 614 62 600 78 600 102 C 600 124 606 140 618 153 C 626 161 633 166 640 166 C 647 166 654 161 662 153 C 674 140 680 124 680 102 C 680 78 666 62 640 62 Z';
  let fi=f('M 646 60 C 676 70 684 110 668 160 L 700 160 L 700 60 Z',ss,'opacity=".35"')+ell(618,140,9,5,'#f0a090',0,OUT,'opacity=".35"')+ell(662,140,9,5,'#f0a090',0,OUT,'opacity=".25"');
  s+=o(face,sk,SW)+clip(uid('lf'),face,fi);
  // eyes
  const eye=(ex,sg)=>{const ey=113+gy;let e='';
    e+=o(`M ${ex-10} ${ey} C ${ex-6} ${ey-6} ${ex+6} ${ey-6} ${ex+10} ${ey-1} C ${ex+5} ${ey+5} ${ex-5} ${ey+5} ${ex-10} ${ey} Z`,'#fbf8f2',1.2);
    e+=circ(ex+gx,ey+.5,4.6,op.eyeC||'#3a78c4')+circ(ex+gx,ey+.5,2.2,'#13202e')+circ(ex+gx+1.4,ey-1,1.2,'#fff');
    e+=ln(`M ${ex-11} ${ey+.5} C ${ex-6} ${ey-7} ${ex+6} ${ey-7} ${ex+11} ${ey-1}`,OUT,2.4);
    return e;};
  if(op.eyesClosed){s+=ln('M 611 114 C 616 118 624 118 629 114 M 651 114 C 656 118 664 118 669 114',OUT,2.2);}
  else s+=eye(621,-1)+eye(659,1);
  const bA=op.brow==='det'?3:op.brow==='soft'?-2:0;
  s+=ln(`M 609 ${100-bA*.3} C 615 ${96+bA*.2} 624 ${96+bA*.6} 631 ${100+bA}`,'#a87a36',2.6)+ln(`M 671 ${100-bA*.3} C 665 ${96+bA*.2} 656 ${96+bA*.6} 649 ${100+bA}`,'#a87a36',2.6);
  s+=ln('M 641 120 C 643 128 645 132 641 134',ss,1.8);
  const mo=op.mouth||'flat';
  if(mo==='smile') s+=ln('M 632 145 C 637 149 644 149 649 144',SKNL,2);
  else if(mo==='open') s+=o('M 633 144 C 636 152 645 152 648 144 Z','#8a3a30',1.6);
  else s+=ln('M 633 146 C 637 147 643 147 647 146',SKNL,2);
  // side locks (in front of ears) + bangs + top
  s+=o('M 600 92 C 596 112 598 136 604 154 C 608 140 610 120 610 100 Z',hc,2.2)+o('M 680 92 C 684 112 682 136 676 154 C 672 140 670 120 670 100 Z',hs,2.2);
  const top='M 596 108 C 584 74 598 50 618 42 C 622 32 634 28 642 34 C 652 28 666 32 666 42 C 686 52 694 78 684 108 C 676 92 662 78 642 70 C 640 69 640 69 638 70 C 618 78 604 92 596 108 Z';
  s+=o(top,hc,SW)+clip(uid('lh'),top,f('M 652 38 C 692 50 696 90 686 108 L 700 108 L 700 38 Z',hs,'opacity=".5"')+ln('M 624 50 C 616 60 610 72 606 88 M 640 46 C 638 54 638 62 639 68 M 656 50 C 664 60 670 72 674 88',hh,2.2));
  // long bang strands framing the face (parted in the middle)
  s+=o('M 639 70 C 620 80 606 98 602 124 C 612 112 624 96 641 78 Z',hc,1.8)+o('M 633 74 C 622 86 617 98 617 112 C 623 102 630 92 639 80 Z',hh,1.4);
  s+=o('M 641 70 C 660 80 674 98 678 124 C 668 112 656 96 639 78 Z',hc,1.8)+o('M 647 74 C 658 86 663 98 663 112 C 657 102 650 92 641 80 Z',hc,1.4);
  return s;
}
function linkPony(hc=HAIRL){return o('M 660 128 C 678 138 684 158 678 178 C 672 168 664 160 654 154 Z',hc||HAIRL,2.4);}
function linkNeck(sk=SKN,ss=SKNS){return o('M 624 160 L 622 206 L 658 206 L 656 160 Z',sk,SW)+f('M 642 160 L 656 160 L 658 206 L 646 206 Z',ss,'opacity=".5"');}
// ---------- torso: Champion's tunic ----------
const TUNIC='M 560 232 C 578 216 608 206 640 204 C 672 206 702 216 720 232 C 732 242 734 256 730 272 L 714 274 C 708 300 704 326 702 342 C 708 384 714 430 718 476 C 690 486 662 488 640 488 C 618 488 590 486 562 476 C 566 430 572 384 578 342 C 576 326 572 300 566 274 L 550 272 C 546 256 548 242 560 232 Z';
function linkTunic(op={}){
  let s=o(TUNIC,TUNB,SW);
  let inner=f('M 660 196 C 720 220 724 300 710 360 C 716 410 722 450 724 490 L 760 490 L 760 196 Z',TUNBS,'opacity=".6"');
  inner+=f('M 560 220 C 580 214 596 214 604 222 C 590 250 584 290 586 330 C 576 300 568 260 560 220 Z',TUNBH,'opacity=".35"');
  // hem band with Sheikah-style pattern
  inner+=f('M 540 448 L 740 448 L 740 500 L 540 500 Z',TUNTR);
  inner+=ln('M 540 452 L 740 452',TUNBS,2)+ln('M 548 462 L 560 472 L 572 462 L 584 472 L 596 462 L 608 472 L 620 462 L 632 472 L 644 462 L 656 472 L 668 462 L 680 472 L 692 462 L 704 472 L 716 462 L 728 472',TUNBS,2.2);
  // front center seam + chest folds
  inner+=ln('M 640 214 L 640 336',TUNBS,1.8,'opacity=".7"')+ln('M 602 292 C 612 300 622 302 630 300 M 678 292 C 668 300 658 302 650 300',TUNBS,1.6,'opacity=".6"');
  inner+=ln('M 606 360 C 600 400 596 430 594 446 M 676 360 C 682 400 686 430 688 446',TUNBS,1.6,'opacity=".6"');
  s+=clip(uid('tn'),TUNIC,inner);
  // collar: layered high collar
  s+=o('M 612 196 C 620 210 660 210 668 196 L 676 206 C 664 222 616 222 604 206 Z',TUNBS,2.2)+o('M 622 200 C 630 212 650 212 658 200 L 662 206 C 652 216 628 216 618 206 Z',TUNTR,1.6);
  // diagonal sword strap (his right shoulder -> his left hip)
  s+=o('M 572 222 L 590 214 L 722 340 L 708 350 Z',LEATH,2.2)+f('M 582 218 L 590 214 L 722 340 L 716 344 Z',LEATHS,'opacity=".5"');
  s+=o('M 640 274 L 654 270 L 660 284 L 646 290 Z','#b8bec8',1.6);
  // belt + pouch
  s+=o('M 576 334 C 610 342 670 342 704 334 L 706 356 C 670 364 610 364 574 356 Z',LEATH,2.4)+f('M 640 340 L 706 334 L 706 356 L 640 362 Z',LEATHS,'opacity=".4"');
  s+=o('M 630 336 L 650 336 L 650 362 L 630 362 Z','#c8ccd4',2)+o('M 635 342 L 645 342 L 645 356 L 635 356 Z',LEATH,1.4);
  s+=o('M 676 356 L 712 352 L 716 392 C 704 398 690 398 680 394 Z',LEATH,2.2)+ln('M 678 366 L 714 362',LEATHS,1.8);
  return s;
}
function linkChest(op={}){ // bare lean torso (Shrine of Resurrection) + shorts
  const sk=SKN, ss=SKNS;
  const T='M 604 204 C 622 200 658 200 676 204 C 696 210 714 218 724 230 C 734 246 726 266 713 282 C 706 304 702 326 700 344 L 580 344 C 578 326 574 304 567 282 C 554 266 546 246 556 230 C 566 218 584 210 604 204 Z';
  let s=o(T,sk,SW);
  let inner=f('M 664 200 C 716 224 720 300 702 350 L 760 350 L 760 200 Z',ss,'opacity=".45"');
  inner+=ln('M 600 262 C 616 272 630 272 638 264 M 642 264 C 650 272 664 272 680 262',ss,2)+ln('M 640 280 L 640 334 M 624 296 C 630 298 634 298 638 296 M 642 296 C 646 298 650 298 656 296 M 626 318 C 631 320 635 320 638 318 M 642 318 C 645 320 649 320 654 318',ss,1.6,'opacity=".8"');
  inner+=circ(612,262,1.8,'#c0907a')+circ(668,262,1.8,'#c0907a')+ln('M 580 226 C 590 240 594 258 590 274 M 700 226 C 690 240 686 258 690 274 M 612 214 C 624 220 634 222 640 222 C 646 222 656 220 668 214',ss,1.8);
  s+=clip(uid('ch'),T,inner);
  // simple linen shorts
  const SH='M 578 340 L 702 340 L 712 452 L 652 456 L 640 420 L 628 456 L 568 452 Z';
  s+=o(SH,'#e8dcc4',SW)+clip(uid('sh'),SH,f('M 660 336 L 720 336 L 720 460 L 670 460 Z','#c8b898','opacity=".6"')+ln('M 580 352 L 700 352','#b8a888',2));
  return s;
}
// ---------- arms ----------
function linkArm(A,op={}){
  const bare=!!op.bare, sk=op.skin||SKN, ss=op.shade||SKNS;
  const uSt=[[-16,4],[-10,13],[2,19],[40,19.5],[90,17],[A.uLen,15.5]];
  const fSt=[[0,17],[28,19],[60,16],[A.fLen,13]];
  const d=bentLimbPoly(A.sh,A.uAng,A.el,A.fAng,uSt,fSt);
  const col=bare?sk:(op.sleeve||TUNB), colS=bare?ss:(op.sleeveS||TUNBS);
  const bendD=Math.abs(((A.fAng-A.uAng+540)%360)-180);
  if(bendD>80){ // sharp bend: rounded-joint limb so the outline never self-intersects
    const top=offsetPt(A.sh,A.uAng,-6,0);
    if(op.part==='upper') return limbN([top,A.el],[17,18],col,SW*0.6);
    let r=(op.part==='fore'?'':limbN([top,A.el],[17,18],col,SW*0.6))+limbN([A.el,A.wr],[17.5,13.5],col,SW*0.6)+ln(`M${P2(offsetPt(A.el,A.fAng,4,-15))} Q${P2(offsetPt(A.el,A.fAng,14,0))} ${P2(offsetPt(A.el,A.fAng,4,15))}`,colS,2);
    if(!bare&&op.glove!==false){const gp=offsetPt(A.el,A.fAng,58,0);r+=limbN([gp,A.wr],[16,14],op.glove||GLOVE,SW*0.6);}
    r+=ln(`M${P2(offsetPt(A.sh,A.uAng,10,0))} L${P2(offsetPt(A.el,A.uAng,-14,0))}`,colS,2,'opacity=".5"');
    return r;}
  let s=o(d,col,SW);
  const out=A.side<0?1:-1;
  const shp=[offsetPt(A.sh,A.uAng,0,12*out),offsetPt(A.sh,A.uAng,60,15*out),offsetPt(A.el,A.fAng,50,12*out),offsetPt(A.el,A.fAng,A.fLen,10*out),offsetPt(A.el,A.fAng,A.fLen,0),offsetPt(A.sh,A.uAng,0,0)];
  let inner=f(catmull(shp,true,.7),colS,'opacity=".45"');
  if(!bare){ // fabric folds + glove on the forearm
    const e0=offsetPt(A.el,A.uAng,-10,0),e1=offsetPt(A.el,A.fAng,12,0);
    inner+=ln(`M${P2(offsetPt(A.el,A.uAng,-6,-12))} Q${P2(A.el)} ${P2(offsetPt(A.el,A.fAng,8,12))}`,colS,1.6);
    const g0=offsetPt(A.el,A.fAng,58,-24),g1=offsetPt(A.el,A.fAng,58,24),g2=offsetPt(A.el,A.fAng,A.fLen+6,24),g3=offsetPt(A.el,A.fAng,A.fLen+6,-24);
    if(op.glove!==false) inner+=f(pth([g0,g1,g2,g3]),op.glove||GLOVE)+ln(`M${P2(g0)} L${P2(g1)}`,OUT,2.2);
    if(op.glove!==false) for(const t of [70,82,94]) inner+=ln(`M${P2(offsetPt(A.el,A.fAng,t,-20))} L${P2(offsetPt(A.el,A.fAng,t+4,20))}`,GLOVES,1.6);
  }
  s+=clip(uid('la'),d,inner);
  return s;
}
// relaxed fist (knuckles to camera) with skin colours
function lFist(A,skin=SKN,shade=SKNS,glove=true,gc=null){const GL=gc?gc[0]:GLOVE,GLS=gc?gc[1]:GLOVES;
  const t=thumbSign(A);let s='';const k=.92;
  s+=g(`scale(${k})`,o(`M-18 -2 C-21 10 -21 28 -18 40 C-12 50 -5 54 0 54 C 5 54 12 50 18 40 C 21 28 21 10 18 -2 C 10 -12 -10 -12 -18 -2 Z`,glove?GL:skin,2.4)+
    f(`M ${-t*2} -2 L ${-t*18} 6 L ${-t*16} 42 L ${-t*2} 52 Z`,glove?GLS:shade,'opacity=".4"')+
    o('M-18 36 C-16 50 -8 56 0 56 C 8 56 16 50 18 36 C 8 44 -8 44 -18 36 Z',skin,2.0)+
    [-10,-3.5,3.5,10].map(x=>ell(x,46,4.2,3.6,skin,1.3)).join('')+
    o(`M${t*8} 8 C${t*24} 4 ${t*28} 16 ${t*24} 30 C${t*20} 40 ${t*8} 38 ${t*6} 26 C${t*6} 16 ${t*8} 8 ${t*8} 8 Z`,skin,2.0));
  return g(`translate(${A.wr[0].toFixed(2)} ${A.wr[1].toFixed(2)}) rotate(${A.fAng})`,s);
}
// ---------- legs ----------
function linkLeg(side,deg=0,op={}){
  const hip=side<0?LK.hipL:LK.hipR, sg=side<0?-1:1;
  const kn=[hip[0]+sg*2,LK.knee], an=[hip[0]+sg*2,LK.ankle];
  let s='';
  const tr=op.bare?SKN:(op.pant||PANT), trS=op.bare?SKNS:(op.pantS||PANTS);
  // thigh + shin tapering to a slim ankle
  const d=catmull([[hip[0]-28,hip[1]-6],[hip[0]+28,hip[1]-6],[kn[0]+21,kn[1]],[an[0]+18,an[1]-60],[an[0]+14,an[1]-2],[an[0]-14,an[1]-2],[an[0]-18,an[1]-60],[kn[0]-21,kn[1]]],true,.8);
  s+=o(d,tr,SW)+clip(uid('lg'),d,f(`M ${hip[0]+(sg>0?4:6)} ${hip[1]-10} L ${hip[0]+40} ${hip[1]-10} L ${an[0]+30} ${an[1]} L ${an[0]+(sg>0?4:6)} ${an[1]} Z`,trS,'opacity=".5"'));
  if(op.bare){ s+=ln(`M ${kn[0]-10} ${kn[1]-4} C ${kn[0]-4} ${kn[1]+4} ${kn[0]+4} ${kn[1]+4} ${kn[0]+10} ${kn[1]-4}`,SKNS,1.6);}
  else { // boot shaft: calf-wide at the cuff, tapering down to the ankle
    const B=`M ${an[0]-22} 572 L ${an[0]+22} 572 C ${an[0]+23} 610 ${an[0]+19} 650 ${an[0]+15} 684 L ${an[0]-15} 684 C ${an[0]-19} 650 ${an[0]-23} 610 ${an[0]-22} 572 Z`;
    s+=o(B,LBOOT,SW)+clip(uid('bt'),B,f(`M ${an[0]+2} 560 L ${an[0]+40} 560 L ${an[0]+40} 720 L ${an[0]+4} 720 Z`,LBOOTS,'opacity=".45"'));
    s+=o(`M ${an[0]-25} 566 L ${an[0]+25} 566 L ${an[0]+23} 590 L ${an[0]-23} 590 Z`,LBOOTH,2.2)+ln(`M ${an[0]-19} 632 L ${an[0]+19} 638 M ${an[0]-17} 650 L ${an[0]+17} 656`,LBOOTS,1.8);}
  // hide the bottom outline of the shin/shaft so it tucks into the foot drawn behind it
  const yb=op.bare?682:684, y0=op.bare?672:yb-5, y1=op.bare?693:yb+4;
  const pw=op.bare?13:13.8;
  s+=f(`M ${an[0]-pw} ${y0} L ${an[0]+pw} ${y0} L ${an[0]+pw} ${y1} L ${an[0]-pw} ${y1} Z`,op.bare?SKN:LBOOT);
  if(op.bare) s+=ln(`M ${an[0]-9} 680 C ${an[0]-12} 684 ${an[0]-12} 688 ${an[0]-9} 690 M ${an[0]+10} 677 C ${an[0]+13} 681 ${an[0]+13} 685 ${an[0]+10} 687`,SKNS,1.4);
  // foot drawn upright on the ground (y 708) under the rotated ankle, behind the shin
  const r=deg*Math.PI/180, dx=an[0]-hip[0], dy=an[1]-hip[1];
  const ax=hip[0]+dx*Math.cos(r)-dy*Math.sin(r);
  return linkFoot(ax,sg,op)+g(`rotate(${deg} ${hip[0]} ${hip[1]})`,s);
}
// Foot in front view, toes turned ~12 deg outward (sg = outward screen side).
// Ankle at the bottom of the shin, heel bump behind/inside, rounded toe box, flat sole on y=708.
function linkFoot(ax,sg,op={}){
  const bare=!!op.bare, col=bare?SKN:(op.boot||LBOOT), colS=bare?SKNS:(op.bootS||LBOOTS), G=708;
  const X=(v)=>(ax+sg*v).toFixed(1);
  const w=bare?15:16.5, w2=w-2;
  const wt=w-4;
  const F=`M ${X(-wt)} 664 C ${X(-w)} 676 ${X(-20)} 690 ${X(-19.5)} 700 C ${X(-19)} ${G} ${X(-15)} ${G} ${X(-10)} ${G} L ${X(26)} ${G} C ${X(37)} ${G} ${X(41)} 701 ${X(38)} 694 C ${X(34)} 687 ${X(25)} 685 ${X(w)} 682 C ${X(w)} 676 ${X(wt)} 670 ${X(wt)} 664 Z`;
  let s=o(F,col,SW);
  let inner=f(`M ${(ax+4).toFixed(1)} 660 L ${(ax+50).toFixed(1)} 660 L ${(ax+50).toFixed(1)} 712 L ${(ax+8).toFixed(1)} 712 Z`,colS,'opacity=".4"');
  if(bare){ // ankle bones + toe hints
    inner+=ln(`M ${X(-9)} 682 C ${X(-12)} 686 ${X(-12)} 690 ${X(-9)} 692 M ${X(10)} 679 C ${X(13)} 683 ${X(13)} 687 ${X(10)} 689`,SKNS,1.4)+
      ln(`M ${X(24)} 698 L ${X(25)} ${G-2} M ${X(31)} 696 L ${X(32)} ${G-2} M ${X(37)} 697 L ${X(37)} ${G-3}`,SKNL,1.3);
  } else { // sole, toe cap seam, instep strap with buckle
    inner+=f(`M ${X(-30)} ${G-5} L ${X(50)} ${G-5} L ${X(50)} ${G+4} L ${X(-30)} ${G+4} Z`,'#3a2414');
    inner+=ln(`M ${X(18)} ${G-5} C ${X(20)} 696 ${X(28)} 690 ${X(36)} 691`,colS,1.6)+
      ln(`M ${X(-18)} 692 C ${X(-4)} 697 ${X(12)} 695 ${X(24)} 688`,LEATHS,3)+f(`M ${X(2)} 691 L ${X(8)} 691 L ${X(8)} 697 L ${X(2)} 697 Z`,'#c8ccd4');
  }
  s+=clip(uid('ft'),F,inner);
  return s;
}
// ---------- items ----------
function masterSword(len=250){ // local: grip centre (0,0), blade along +y
  let s='';
  s+=o('M -6 -34 L 6 -34 L 8 -22 L -8 -22 Z',MSB,1.8)+circ(0,-38,6,MSG,1.6); // pommel
  s+=o('M -6 -24 L 6 -24 L 6 22 L -6 22 Z',MSB,1.8)+ln('M -6 -16 L 6 -10 M -6 -4 L 6 2 M -6 8 L 6 14',MSBS,1.4);
  // winged guard
  s+=o('M -10 20 C -30 22 -44 30 -50 48 C -38 38 -26 34 -10 34 L 10 34 C 26 34 38 38 50 48 C 44 30 30 22 10 20 Z',MSB,2)+f('M 0 20 L 10 20 C 30 22 44 30 50 48 C 38 38 26 34 10 34 L 0 34 Z',MSBS,'opacity=".5"');
  s+=o('M 0 20 L 6 27 L 0 34 L -6 27 Z',MSG,1.4);
  // blade
  const b=`M -9 32 L 9 32 L 8 ${len-30} L 0 ${len} L -8 ${len-30} Z`;
  s+=o(b,STEEL,2)+f(`M 0 34 L 9 32 L 8 ${len-30} L 0 ${len} Z`,STEELS,'opacity=".6"')+ln(`M 0 40 L 0 ${len-24}`,STEELH,1.6,'opacity=".8"');
  s+=f('M -3 44 L 3 44 L 0 54 Z','#e8c040','opacity=".8"'); // triforce mark
  return s;
}
function hylianShield(k=1){ // local centre (0,0), facing camera
  const W=62*k,H=78*k;
  const sh=`M ${-W} ${-H+10*k} C ${-W} ${-H} ${-W+10*k} ${-H-6*k} 0 ${-H-8*k} C ${W-10*k} ${-H-6*k} ${W} ${-H} ${W} ${-H+10*k} C ${W} ${0} ${W*0.7} ${H*0.6} 0 ${H} C ${-W*0.7} ${H*0.6} ${-W} 0 ${-W} ${-H+10*k} Z`;
  let s=o(sh,SHR,2.6);
  const W2=W-9*k,H2=H-10*k;
  const fc=`M ${-W2} ${-H2+10*k} C ${-W2} ${-H2} ${-W2+8*k} ${-H2-5*k} 0 ${-H2-6*k} C ${W2-8*k} ${-H2-5*k} ${W2} ${-H2} ${W2} ${-H2+10*k} C ${W2} 0 ${W2*0.7} ${H2*0.6} 0 ${H2} C ${-W2*0.7} ${H2*0.6} ${-W2} 0 ${-W2} ${-H2+10*k} Z`;
  s+=o(fc,SHB,1.8)+clip(uid('shf'),fc,f(`M 0 ${-H} L ${W} ${-H} L ${W} ${H} L 0 ${H} Z`,SHBS,'opacity=".45"'));
  // triforce at top
  const T=(x,y,a)=>`M ${x} ${y-a} L ${x+a*0.9} ${y+a*0.6} L ${x-a*0.9} ${y+a*0.6} Z`;
  s+=o(T(0,-H2+16*k,9*k),MSG,1.3);
  // red Hylian crest (stylised bird): body, raised wings, tail
  const c=SHC;
  s+=o(`M 0 ${-H2+30*k} C ${8*k} ${-H2+36*k} ${10*k} ${-4*k} ${6*k} ${18*k} L 0 ${34*k} L ${-6*k} ${18*k} C ${-10*k} ${-4*k} ${-8*k} ${-H2+36*k} 0 ${-H2+30*k} Z`,c,1.4);
  for(const sg of [-1,1]) s+=o(`M ${sg*6*k} ${-6*k} C ${sg*22*k} ${-24*k} ${sg*40*k} ${-30*k} ${sg*46*k} ${-48*k} C ${sg*42*k} ${-18*k} ${sg*28*k} ${2*k} ${sg*8*k} ${8*k} Z`,c,1.4);
  s+=o(`M ${-14*k} ${22*k} L 0 ${50*k} L ${14*k} ${22*k} L 0 ${34*k} Z`,c,1.2);
  // rivets
  for(const [x,y] of [[-W+5*k,-H+16*k],[W-5*k,-H+16*k],[-W*0.6,H*0.5],[W*0.6,H*0.5]]) s+=circ(x,y,2.6*k,'#eef0f4',1);
  return s;
}
// sheathed sword on the back: only the hilt shows over his right shoulder (viewer-left)
function backHilt(){return g('translate(574 186) rotate(-30)',masterSword(250).split('<path d="M -9 32')[0]);}
// ---------- full figure ----------
function linkFigure(op={}){
  const HT=op.headScale?`translate(640 ${166+14}) scale(${op.headScale}) translate(-640 ${-166})`:'translate(0 14)';
  const L=op.L||{u:14,f:10,hand:'fist'}, R=op.R||{u:-14,f:-10,hand:'fist'};
  const AL=lArm(-1,L.u,L.f,{fLen:L.fLen,uLen:L.uLen}), AR=lArm(1,R.u,R.f,{fLen:R.fLen,uLen:R.uLen});
  const ao=Object.assign({bare:op.bare},op.armOpt||{});
  const arm=(A)=>(op.armFn||linkArm)(A,ao);
  const headFn=op.headFn||linkHead, legFn=op.legFn||linkLeg;
  let s='';
  if(op.backHilt) s+=backHilt();
  if((op.head||{}).loose) s+=g(HT,o('M 598 98 C 590 60 612 36 640 36 C 668 36 690 60 682 98 C 690 130 692 160 684 188 C 668 180 612 180 596 188 C 588 160 590 130 598 98 Z',(op.head||{}).hairS||HAIRLS,SW));
  if(op.backHair) s+=g(HT,op.backHair());
  else if((op.head||{}).pony!==false&&!op.headFn) s+=g(HT,linkPony((op.head||{}).hairC));
  if(op.behind) s+=op.behind(AL,AR);
  const lg=op.legs||[3,-3];
  s+=legFn(-1,lg[0],{bare:op.bare})+legFn(1,lg[1],{bare:op.bare});
  if(L.split) s+=(op.armFn||linkArm)(AL,Object.assign({},ao,{part:'upper'}));
  if(L.behind) s+=arm(AL);
  if(R.behind) s+=arm(AR);
  s+=linkNeck();
  s+=op.torso?op.torso():(op.bare?linkChest():linkTunic());
  if(!L.behind&&!L.front) s+=arm(AL);
  if(!R.behind&&!R.front) s+=arm(AR);
  const sx=op.bodySX||1, W=(t)=>sx===1?t:g(`translate(640 0) scale(${sx} 1) translate(-640 0)`,t);
  s=W(s);
  s+=g(HT,headFn(op.head||{}));
  let s2='';
  if(op.mid) s2+=op.mid(AL,AR);
  if(L.front) s2+=L.split?(op.armFn||linkArm)(AL,Object.assign({},ao,{part:'fore'})):arm(AL);
  if(R.front) s2+=arm(AR);
  for(const [A,h] of [[AL,L],[AR,R]]) s2+=lHand(A,h,op.bare||op.noGlove,op.gloveC);
  if(op.extra) s2+=op.extra(AL,AR);
  return s+W(s2);
}
function lHand(A,h,bare,gc){
  if(!h||h.hand==='none') return '';
  if(h.hand==='fist') return lFist(A,SKN,SKNS,!bare,gc);
  if(h.hand==='open'){const hp=add(A.wr,dirA(A.fAng),2);return realHand(hp[0],hp[1],h.ang!=null?h.ang:A.fAng,h.k||1.0,h.thumb||(A.side<0?1:-1),SKN,SKNS,{bend:h.bend||0,tuck:h.tuck});}
  if(h.hand==='sword'){ // normal grip: blade leaves the thumb side of the fist
    const gp=add(A.wr,dirA(A.fAng),24), ang=h.bladeAng!=null?h.bladeAng:A.fAng+(h.rot||0);
    const wpn=(h.weapon||masterSword)(h.len||250);
    return (h.weaponFront?'':g(`translate(${P2(gp)}) rotate(${ang})`,wpn))+gripFist(gp[0],gp[1],ang+180,h.thumb||(A.side<0?-1:1),SKN,SKNS,1.0)+(h.weaponFront?g(`translate(${P2(gp)}) rotate(${ang})`,wpn):'');}
  if(h.hand==='grip'){const gp=add(A.wr,dirA(A.fAng),24);return gripFist(gp[0],gp[1],h.ang!=null?h.ang:A.fAng+180,h.thumb||(A.side<0?-1:1),SKN,SKNS,h.k||1.0);}
  if(h.hand==='shield'){const sp=add(A.el,dirA(A.fAng),A.fLen*0.55);return g(`translate(${P2(sp)}) rotate(${h.rot||0})`,hylianShield(h.k||1));}
  return '';
}

// 2-bone IK in figure space: returns {u,f,fLen} so the wrist lands on target. bend: +1/-1 picks elbow side.
function ik(side,target,bend,uLen=LK.uLen,fLen=LK.fLen){
  const S=side<0?LK.shL:LK.shR; const dx=target[0]-S[0], dy=target[1]-S[1];
  let d=Math.hypot(dx,dy); const maxd=uLen+fLen-1;
  if(d>maxd){fLen=Math.min(fLen*1.1,Math.max(30,d-uLen+1));}
  d=Math.min(d,uLen+fLen-0.5);
  const th=Math.atan2(-dx,dy)*180/Math.PI;
  const ca=(uLen*uLen+d*d-fLen*fLen)/(2*uLen*d); const al=Math.acos(Math.max(-1,Math.min(1,ca)))*180/Math.PI;
  const u=th+bend*al; const E=add(S,dirA(u),uLen);
  const f=Math.atan2(-(target[0]-E[0]),(target[1]-E[1]))*180/Math.PI;
  return {u,f,fLen};
}
function arm(side,target,bend,extra={}){const r=ik(side,target,bend,extra.uLen,extra.fLen);return Object.assign({u:r.u,f:r.f,fLen:r.fLen},extra)}
