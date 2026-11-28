// ===================== RDR2 supporting cast (own faces + builds), code-drawn =====================
const FACE_LY='M 640 58 C 616 58 603 75 603 100 C 603 126 607 148 614 162 C 621 176 631 184 640 184 C 649 184 659 176 666 162 C 673 148 677 126 677 100 C 677 75 664 58 640 58 Z';
const FACE_JO='M 640 57 C 614 57 600 74 600 99 C 600 122 602 140 607 153 C 612 166 621 176 631 181 L 649 181 C 659 176 668 166 673 153 C 678 140 680 122 680 99 C 680 74 666 57 640 57 Z';
const FACE_MI='M 640 58 C 613 58 599 76 599 101 C 599 125 603 144 611 158 C 619 171 630 179 640 179 C 650 179 661 171 669 158 C 677 144 681 125 681 101 C 681 76 667 58 640 58 Z';
const FACE_W2='M 640 64 C 617 64 604 80 604 103 C 604 124 609 141 619 153 C 626 161 633 166 640 166 C 647 166 654 161 661 153 C 671 141 676 124 676 103 C 676 80 663 64 640 64 Z';
const FACE_KID='M 640 62 C 614 62 600 78 600 102 C 600 124 604 140 611 152 C 618 163 629 170 640 170 C 651 170 662 163 669 152 C 676 140 680 124 680 102 C 680 78 666 62 640 62 Z';
function faceBase(F,shOp=.4){return o(F,SKN,SW)+clip(uid('fb'),F,f('M 652 52 C 690 70 690 130 672 190 L 720 190 L 720 52 Z',SKNS,`opacity="${shOp}"`))}
function mouthW(op,y,x0=631,x1=649,col=SKNL){const mo=op.mouth||'flat';
  if(mo==='none') return '';
  if(mo==='open') return o(`M ${x0+1} ${y-1} C ${x0+4} ${y+8} ${x1-4} ${y+8} ${x1-1} ${y-1} Z`,'#5a2a22',1.6);
  if(mo==='smile') return ln(`M ${x0} ${y-1} C ${x0+6} ${y+4} ${x1-6} ${y+4} ${x1} ${y-2}`,col,2.1);
  if(mo==='sneer') return ln(`M ${x0} ${y+1} C ${x0+6} ${y+2} ${x1-6} ${y} ${x1+1} ${y-4}`,col,2.1);
  if(mo==='frown') return ln(`M ${x0+1} ${y+2} C ${x0+6} ${y-2} ${x1-6} ${y-2} ${x1-1} ${y+2}`,col,2.1);
  return ln(`M ${x0} ${y} C ${x0+6} ${y+1} ${x1-6} ${y+1} ${x1} ${y}`,col,2.1);}
function browT(op,def=1.5){return op.brow==='sad'?-4:op.brow==='angry'?5:op.brow==='det'?3:def}
// ---------- generic hats ----------
function slouchHat(c='#2e2622',cs='#1a1410'){let s='';
  const cr='M 606 88 C 604 64 612 46 640 44 C 668 46 676 64 674 88 Z';
  s+=o(cr,c,SW)+clip(uid('sh'),cr,f('M 650 40 C 676 52 680 72 676 92 L 700 92 L 700 40 Z',cs,'opacity=".6"')+ln('M 626 52 C 630 50 634 50 638 52','#5a4a40',1.4));
  s+=o('M 606 78 L 674 78 L 675 88 L 605 88 Z','#4a2a20',2);
  s+=o('M 558 96 C 566 84 600 86 640 86 C 680 86 714 84 722 96 C 716 106 698 104 680 100 C 660 96 620 96 600 100 C 582 104 564 106 558 96 Z',c,SW)+ln('M 590 99 L 598 97 M 690 97 L 698 99','#5a4a40',1.2);
  return s;}
function plainHat(c,cs,band){return cowboyHat(c,cs,band)}
function micahHat(){let s='';const c='#d9c9a2',cs='#b5a37a';
  const cr='M 606 86 C 605 68 608 54 616 46 C 624 42 632 44 640 48 C 648 44 656 42 664 46 C 672 54 675 68 674 86 Z';
  s+=o(cr,c,SW)+clip(uid('mh'),cr,f('M 650 40 C 676 52 682 70 678 90 L 700 90 L 700 40 Z',cs,'opacity=".6"')+ln('M 640 50 C 639 60 639 70 640 78',cs,2));
  s+=o('M 606 76 L 674 76 L 675 86 L 605 86 Z','#5a4430',2);
  s+=o('M 536 92 C 546 82 600 84 640 84 C 680 84 734 82 744 92 C 738 102 700 101 670 98 C 650 96 630 96 610 98 C 580 101 542 102 536 92 Z',c,SW)+clip(uid('mb'),'M 536 92 C 546 82 600 84 640 84 C 680 84 734 82 744 92 C 738 102 700 101 670 98 C 650 96 630 96 610 98 C 580 101 542 102 536 92 Z',f('M 640 80 L 750 80 L 750 106 L 640 106 Z',cs,'opacity=".5"'));
  return s;}
// ---------- Lyle Morgan: gaunt, greasy dark hair, droopy moustache, shifty eyes, battered black hat ----------
function lyleHead(op={}){let s='';const ey=116+(op.gy||0)*.4, gx=op.gx!=null?op.gx:3;
  s+=o('M 604 88 C 592 104 592 126 598 146 L 606 134 L 606 150 L 614 128 L 612 92 Z M 676 88 C 688 104 688 126 682 146 L 674 134 L 674 150 L 666 128 L 668 92 Z','#2a2018',2);
  s+=wEars(38,104,30)+faceBase(FACE_LY,.45);
  s+=clip(uid('lf'),FACE_LY,ln('M 610 132 C 614 144 618 152 624 156 M 670 132 C 666 144 662 152 656 156',SKNS,1.4));
  s+=stubbleTex(FACE_LY,'M 600 128 C 610 146 624 152 640 152 C 656 152 670 146 680 128 L 690 196 L 590 196 Z','#3a2a20',380,23,.45);
  const bt=browT(op,3);s+=wBrow(-1,ey-12,'#2a2018',3.8,bt,22,1)+wBrow(1,ey-13,'#2a2018',3.8,bt-1,22,2);
  const eo={gx,w:8.6,h:3.2,iris:'#5a4a30',ir:3.3,bags:true,droop:1.6,closed:!!op.eyesClosed,deep:true};
  s+=wEye(621,ey,-1,eo)+wEye(659,ey,1,eo)+noseA(110,145,6,SKNS);
  s+=o('M 622 152 C 630 146 650 146 658 152 C 662 158 662 166 658 172 C 655 164 648 158 640 158 C 632 158 625 164 622 172 C 618 166 618 158 622 152 Z','#2a2018',1.4);
  s+=mouthW(Object.assign({mouth:'sneer'},op),165,632,648);
  s+=slouchHat();return s;}
// ---------- John Marston: kid (12, skinny, shaggy black hair) / adult (long black hair, face scars) ----------
function johnKidHead(op={}){let s='';const ey=114+(op.gy||0)*.4, gx=op.gx||0;
  s+=wEars(39,102,28)+faceBase(FACE_KID,.36);
  s+=wBrow(-1,ey-12,'#1a1614',3,browT(op,-1),21,2)+wBrow(1,ey-12,'#1a1614',3,browT(op,-1),21,2);
  const eo={gx,w:9.2,h:4.4,iris:'#3a2a1e',ir:3.9,closed:!!op.eyesClosed};
  s+=wEye(620,ey,-1,eo)+wEye(660,ey,1,eo)+noseA(108,137,4.8,SKNS)+mouthW(op,151,633,647);
  const top='M 596 116 C 586 92 590 64 606 52 L 600 42 L 616 46 L 618 34 L 632 42 L 640 30 L 650 42 L 664 36 L 664 48 L 680 48 C 692 66 694 94 684 116 L 680 98 L 674 104 L 670 86 L 660 96 L 652 80 L 642 94 L 632 80 L 624 94 L 616 84 L 610 100 L 604 94 Z';
  s+=o(top,'#1e1a18',SW)+clip(uid('jk'),top,ln('M 614 58 C 610 70 608 82 610 94 M 640 44 L 640 70 M 664 56 C 668 68 670 80 668 94','#4e4642',1.6));return s;}
function johnHead(op={}){let s='';const ey=116+(op.gy||0)*.4, gx=op.gx||0, HC='#1e1a18';
  s+=o('M 600 92 C 588 120 588 160 596 196 L 610 186 L 612 120 Z M 680 92 C 692 120 692 160 684 196 L 670 186 L 668 120 Z',HC,2)+ln('M 594 130 C 592 150 594 170 598 188 M 686 130 C 688 150 686 170 682 188','#4e4642',1.4);
  s+=wEars(41,104,31)+faceBase(FACE_JO,.42);
  s+=stubbleTex(FACE_JO,'M 598 126 C 606 142 622 149 640 149 C 658 149 674 142 682 126 L 690 196 L 590 196 Z','#2a2220',420,31,.5);
  s+=clip(uid('js'),FACE_JO,ln('M 606 118 L 626 142 M 610 114 L 630 138 M 614 112 L 632 132','#b0705e',2.2,'opacity=".9"')); // the three scars
  const bt=browT(op,2);s+=wBrow(-1,ey-12,HC,4,bt,24,1.5)+wBrow(1,ey-12,HC,4,bt,24,1.5);
  const eo={gx,w:9,h:3.5,iris:'#4a3a2a',ir:3.6,deep:true,droop:1.2,closed:!!op.eyesClosed};
  s+=wEye(620,ey,-1,eo)+wEye(660,ey,1,eo)+noseA(110,143,6,SKNS);
  s+=o('M 626 151 C 632 147 648 147 654 151 C 656 155 655 158 652 160 C 648 157 644 156 640 157 C 636 156 632 157 628 160 C 625 158 624 155 626 151 Z',HC,1.2);
  s+=mouthW(op,164,631,649);
  if(op.hat!==false) s+=cowboyHat('#4a4440','#2e2a28','#1e1a18');return s;}
// ---------- Micah Bell: long reddish-blond hair, scraggly goatee, beady close-set eyes, sneer, cream hat ----------
function micahHead(op={}){let s='';const ey=116+(op.gy||0)*.4, gx=op.gx||0, HC='#b8864e', HS='#8e6236';
  s+=o('M 600 90 C 586 120 586 168 596 206 L 612 194 L 614 120 Z M 680 90 C 694 120 694 168 684 206 L 668 194 L 666 120 Z',HC,2)+ln('M 592 130 C 590 156 592 180 598 198 M 688 130 C 690 156 688 180 682 198',HS,1.5);
  s+=wEars(41,104,30)+faceBase(FACE_MI,.4);
  s+=clip(uid('mi'),FACE_MI,ell(616,138,8,4,'#e08070',0,OUT,'opacity=".35"')+ell(664,138,8,4,'#e08070',0,OUT,'opacity=".25"'));
  s+=wBrow(-1,ey-11,HS,3.2,browT(op,4),20,0)+wBrow(1,ey-11,HS,3.2,browT(op,4),20,0);
  const eo={gx,w:7.4,h:3,iris:'#6a7a5a',ir:2.8,droop:1.4,closed:!!op.eyesClosed};
  s+=wEye(624,ey,-1,eo)+wEye(656,ey,1,eo)+noseA(110,141,5.5,SKNS);
  s+=o('M 626 150 C 632 147 648 147 654 150 C 656 154 654 156 650 155 C 646 154 642 154 640 155 C 638 154 634 154 630 155 C 626 156 624 154 626 150 Z',HC,1.2);
  s+=o('M 632 166 C 634 176 638 184 640 186 C 642 184 646 176 648 166 C 644 168 636 168 632 166 Z',HC,1.2)+ln('M 636 170 L 638 180 M 644 170 L 642 180',HS,1);
  s+=mouthW(Object.assign({mouth:'sneer'},op),160,632,648);
  if(op.hat!==false) s+=micahHat();return s;}
// ---------- Mary Linton: refined, auburn updo with curls, earrings ----------
function maryHead(op={}){let s='';const ey=114+(op.gy||0)*.4, gx=op.gx||0, HC='#9a5a34', HS='#7a4224';
  s+=circ(640,44,20,HC,SW)+o('M 600 100 C 594 122 598 140 606 150 L 614 120 Z M 680 100 C 686 122 682 140 674 150 L 666 120 Z',HC,2);
  s+=wEars(36,106,25)+faceBase(FACE_W2,.3)+clip(uid('my'),FACE_W2,ell(616,140,8,4.5,'#e8907a',0,OUT,'opacity=".3"')+ell(664,140,8,4.5,'#e8907a',0,OUT,'opacity=".2"'));
  s+=circ(604,134,2.6,'#e8d8a0',1)+circ(676,134,2.6,'#e8d8a0',1);
  s+=wBrow(-1,ey-13,HS,2,browT(op,-1),21,3.5)+wBrow(1,ey-13,HS,2,browT(op,-1),21,3.5);
  const eo={gx,w:9.4,h:4.4,iris:'#4a6a8a',ir:3.8,lash:true,lid:2.5,droop:.2,closed:!!op.eyesClosed};
  s+=wEye(621,ey,-1,eo)+wEye(659,ey,1,eo)+ln('M 641 120 C 643 128 645 133 643 136',SKNS,1.6)+ln('M 636 137 C 639 139 642 139 645 137',SKNL,1.5);
  if((op.mouth||'smile')==='frown') s+=ln('M 632 150 C 636 147 644 147 648 150','#a04a40',2.2); else s+=o('M 632 148 C 635 145 638 146 640 147 C 642 146 645 145 648 148 C 645 153 635 153 632 148 Z','#c0605a',1.2);
  const top='M 600 112 C 592 74 612 50 640 50 C 668 50 688 74 680 112 C 674 92 662 80 646 76 C 640 86 626 90 612 88 C 606 94 602 102 600 112 Z';
  s+=o(top,HC,SW)+clip(uid('mt'),top,f('M 650 44 C 690 56 692 92 684 112 L 700 112 L 700 44 Z',HS,'opacity=".55"')+ln('M 646 54 C 640 62 640 70 646 76 M 626 58 C 616 66 610 78 608 90 M 664 58 C 674 66 680 80 682 96',HS,1.5));
  s+=ln('M 606 112 C 600 118 602 126 606 130 M 674 112 C 680 118 678 126 674 130',HC,2.4);return s;}
// ---------- Eliza: kind, dark-brown hair in a low bun, waitress ----------
function elizaHead(op={}){let s='';const ey=114+(op.gy||0)*.4, gx=op.gx||0, HC='#3a2618', HS='#24160e';
  s+=ell(640,62,26,14,HC,SW)+wEars(37,106,25)+faceBase(FACE_W2,.3)+clip(uid('el'),FACE_W2,ell(616,141,8,4.5,'#e8907a',0,OUT,'opacity=".35"')+ell(664,141,8,4.5,'#e8907a',0,OUT,'opacity=".25"'));
  s+=wBrow(-1,ey-13,HC,2.4,browT(op,-1.5),21,3)+wBrow(1,ey-13,HC,2.4,browT(op,-1.5),21,3);
  const eo={gx,w:9.4,h:4.6,iris:'#5a3a24',ir:4,lash:true,lid:2.5,droop:.2,closed:!!op.eyesClosed};
  s+=wEye(621,ey,-1,eo)+wEye(659,ey,1,eo)+ln('M 641 120 C 643 128 645 133 643 136',SKNS,1.6)+ln('M 636 137 C 639 139 642 139 645 137',SKNL,1.5);
  s+=o('M 632 148 C 635 145 638 146 640 147 C 642 146 645 145 648 148 C 645 154 635 154 632 148 Z','#b85a50',1.2);
  const top='M 600 114 C 592 72 612 52 640 52 C 668 52 688 72 680 114 C 676 96 666 82 640 80 C 616 82 604 96 600 114 Z';
  s+=o(top,HC,SW)+clip(uid('et'),top,ln('M 640 54 C 638 64 638 72 640 80 M 622 60 C 612 70 606 84 604 100 M 658 60 C 668 70 674 84 676 100','#5a3e28',1.5));return s;}
// ---------- Sadie Adler: blonde, hair pulled back with loose strands, steely blue eyes ----------
function sadieHead(op={}){let s='';const ey=114+(op.gy||0)*.4, gx=op.gx||0, HC='#e0bc6a', HS='#b89040';
  s+=o('M 612 70 C 596 90 600 140 616 170 C 628 186 640 190 650 196 C 640 176 632 150 632 120 Z',HC,2); // tied tail behind
  s+=wEars(37,105,26)+faceBase(FACE_W2,.32);
  s+=wBrow(-1,ey-12,HS,2.8,browT(op,3),21,1.5)+wBrow(1,ey-12,HS,2.8,browT(op,3),21,1.5);
  const eo={gx,w:9.2,h:4,iris:'#4a7aa6',ir:3.7,lash:true,lid:2.6,droop:.6,closed:!!op.eyesClosed};
  s+=wEye(621,ey,-1,eo)+wEye(659,ey,1,eo)+ln('M 641 120 C 643 128 645 134 643 137',SKNS,1.6)+ln('M 636 138 C 639 140 642 140 645 138',SKNL,1.5);
  s+=mouthW(op,150,633,647,'#a04a44');
  const top='M 600 112 C 592 74 612 50 640 50 C 668 50 688 74 680 112 C 676 92 664 80 640 78 C 620 80 606 92 600 112 Z';
  s+=o(top,HC,SW)+clip(uid('sa'),top,f('M 650 44 C 690 56 692 92 684 112 L 700 112 L 700 44 Z',HS,'opacity=".5"')+ln('M 618 60 C 630 54 650 54 664 60 M 612 74 C 628 66 652 66 670 74',HS,1.5));
  s+=ln('M 604 104 C 600 116 602 128 606 136 M 676 104 C 680 116 678 126 674 132',HC,2.2);return s;}
// ---------- Thomas Downes: frail, pale, sunken eyes, thinning dark hair, moustache ----------
function downesHead(op={}){let s='';const ey=116+(op.gy||0)*.4, gx=op.gx||0;
  s+=wEars(36,104,31)+faceBase(FACE_HO,.45);
  s+=clip(uid('dw'),FACE_HO,ln('M 612 132 C 615 146 620 154 626 158 M 668 132 C 665 146 660 154 654 158',SKNS,1.7)+ell(621,124,12,5,'#8a6a7a',0,OUT,'opacity=".35"')+ell(659,124,12,5,'#8a6a7a',0,OUT,'opacity=".35"'));
  s+=wBrow(-1,ey-12,'#4a3a30',2.6,browT(op,-3),21,2)+wBrow(1,ey-12,'#4a3a30',2.6,browT(op,-3),21,2);
  const eo={gx,w:8.6,h:3.6,iris:'#5a5a4a',ir:3.3,bags:true,deep:true,droop:1.8,closed:!!op.eyesClosed};
  s+=wEye(621,ey,-1,eo)+wEye(659,ey,1,eo)+noseA(110,146,5.5,SKNS);
  s+=o('M 626 152 C 632 148 648 148 654 152 C 656 156 654 159 650 158 C 646 156 643 156 640 157 C 637 156 634 156 630 158 C 626 159 624 156 626 152 Z','#4a3a30',1.2);
  s+=mouthW(op,166,632,648);
  const top='M 606 100 C 600 74 616 60 640 60 C 664 60 680 74 674 100 C 670 90 666 84 660 82 L 652 74 C 644 72 636 72 628 74 L 620 82 C 614 84 610 90 606 100 Z';
  s+=o(top,'#4a3a30',SW)+ln('M 624 66 C 632 63 648 63 656 66','#6a5a50',1.4);return s;}
// ---------- Edith Downes: worn, stern, brown hair in a bun ----------
function edithHead(op={}){let s='';const ey=115+(op.gy||0)*.4, gx=op.gx||0, HC='#6a4a30';
  s+=circ(640,50,18,HC,SW)+wEars(36,106,26)+faceBase(FACE_W2,.36);
  s+=clip(uid('ed'),FACE_W2,ln('M 618 130 C 620 140 624 146 628 150 M 662 130 C 660 140 656 146 652 150',SKNS,1.3));
  s+=wBrow(-1,ey-13,'#4a3020',2.4,browT(op,2),21,1.5)+wBrow(1,ey-13,'#4a3020',2.4,browT(op,2),21,1.5);
  const eo={gx,w:9,h:3.9,iris:'#6a5a3a',ir:3.6,lash:true,lid:2.5,bags:true,droop:.8,closed:!!op.eyesClosed};
  s+=wEye(621,ey,-1,eo)+wEye(659,ey,1,eo)+ln('M 641 120 C 643 128 645 133 643 136',SKNS,1.6)+ln('M 636 137 C 639 139 642 139 645 137',SKNL,1.5);
  s+=mouthW(Object.assign({mouth:'frown'},op),150,633,647,'#a0564a');
  const top='M 600 112 C 592 72 612 52 640 52 C 668 52 688 72 680 112 C 676 94 664 82 640 80 C 616 82 604 94 600 112 Z';
  s+=o(top,HC,SW)+ln('M 640 54 L 640 80',`#4a3020`,1.6);return s;}
// ---------- bodies ----------
const WARM=SKINMAP('#efc8a4','#d0a07c','#a87454','#f6dcc0');
function westMan(op,head,t,arm,pant,skin){const fig=linkFigure(Object.assign({headFn:head,torso:shirtTorso(Object.assign({pant:pant[0],pantS:pant[1],noPockets:true,detail:true},t)),legFn:westLeg(pant[0],pant[1]),armFn:westArm,
  armOpt:Object.assign({glove:false},arm),noGlove:true},op));return skin?recol(fig,skin):fig}
function lyle(op={}){return westMan(Object.assign({bodySX:.94,headScale:.95},op),lyleHead,{c:'#8a6a5a',cs:'#6a4e42',coat:'#3e3028',coatS:'#2a201a',vest:'#5a2a22',vestS:'#3a1a14'},{sleeve:'#3e3028',sleeveS:'#2a201a'},['#4a3e34','#2e261e'],TANMAP)}
function johnKid(op={}){return westMan(Object.assign({bodySX:.82,headScale:1.2},op),johnKidHead,{c:'#a89a80',cs:'#887a62',suspenders:true},{sleeve:'#a89a80',sleeveS:'#887a62'},['#5a4a3a','#3e3226'],WARM)}
function john(op={}){return westMan(Object.assign({bodySX:1.02,headScale:.94},op),johnHead,{c:'#3e4e6a',cs:'#2c3a52',vest:'#5a4632',vestS:'#3e3020',vestH:'#7a6450'},{sleeve:'#3e4e6a',sleeveS:'#2c3a52',sleeveH:'#5a6a86',rolled:true},['#3a342e','#24201c'],WARM)}
function micah(op={}){return westMan(Object.assign({bodySX:1.0,headScale:.95},op),micahHead,{c:'#c8b898',cs:'#a8987a',coat:'#d0bc94',coatS:'#a89670',vest:'#6a3a24',vestS:'#4a2614',gunbelt:true},{sleeve:'#d0bc94',sleeveS:'#a89670'},['#4a3a2e','#2e241c'])}
function downes(op={}){return westMan(Object.assign({bodySX:.86,headScale:.97},op),downesHead,{c:'#d8ccb4',cs:'#b8aa90',suspenders:true},{sleeve:'#d8ccb4',sleeveS:'#b8aa90'},['#5a4a3a','#3e3226'],PALEMAP)}
function sadie(op={}){return westMan(Object.assign({bodySX:.88,headScale:.98},op),sadieHead,{c:'#5a6a7a',cs:'#3e4e5e',coat:'#2e2a28',coatS:'#1a1816',gunbelt:true},{sleeve:'#2e2a28',sleeveS:'#1a1816'},['#4a3e34','#2e261e'])}
function dressW(op,head,c,cs,trim,belt,skin){const fig=linkFigure(Object.assign({bodySX:.88,headFn:head,torso:robeTorso(c,cs,trim,{belt}),legFn:robeFeet('#3a2a1e','#22160e'),armFn:westArm,armOpt:{sleeve:c,sleeveS:cs,glove:false},noGlove:true},op));return skin?recol(fig,skin):fig}
function mary(op={}){return dressW(op,maryHead,'#6a7aa6','#4e5c86','#e8e0d0','#3e4a6a')}
function eliza(op={}){return dressW(op,elizaHead,'#5a3e3a','#3e2a26','#efe6d4','#efe6d4',WARM)}
function edith(op={}){return dressW(op,edithHead,'#6a5a48','#4a3e30',null,'#3a2e22')}
// small kid Arthur (~7) and toddler Isaac reuse the teen-Arthur face at child proportions
function kidArthur(op={}){return teenArthur(Object.assign({headScale:1.32,bodySX:.86},op))}
function isaacHead(op={}){let s='';const ey=114, gx=op.gx||0;
  s+=wEars(38,104,26)+faceBase(FACE_KID,.3)+clip(uid('is'),FACE_KID,ell(616,140,9,5,'#f0907a',0,OUT,'opacity=".4"')+ell(664,140,9,5,'#f0907a',0,OUT,'opacity=".3"'));
  const eo={gx,w:8.6,h:5,iris:'#4f7fa6',ir:4.2,closed:!!op.eyesClosed};s+=wEye(621,ey,-1,eo)+wEye(659,ey,1,eo);
  s+=wBrow(-1,ey-13,'#a07850',2,-1,18,2)+wBrow(1,ey-13,'#a07850',2,-1,18,2)+ln('M 637 132 C 639 134 642 134 644 132',SKNS,1.6)+mouthW(Object.assign({mouth:'smile'},op),146,634,646);
  const top='M 602 104 C 596 74 614 56 640 56 C 666 56 684 74 678 104 C 672 90 660 82 646 80 L 650 72 L 638 78 L 632 70 L 628 80 C 616 84 606 92 602 104 Z';
  s+=o(top,'#c09868',SW);return s;}
function isaac(op={}){return westMan(Object.assign({bodySX:.8,headScale:1.5},op),isaacHead,{c:'#d8c8a8',cs:'#b8a888',noPockets:true},{sleeve:'#d8c8a8',sleeveS:'#b8a888'},['#6a5a4a','#4a3e32'],WARM)}
// ---------- props ----------
function rifle(len=240){return o(`M -6 -40 L 8 -40 L 10 30 L -8 30 Z`,'#7a4a2a',2)+o(`M -4 30 L 6 30 L 5 ${len} L -3 ${len} Z`,'#3a3a40',2)+o('M -10 -40 C -14 -70 -8 -96 6 -100 L 14 -96 C 6 -80 6 -60 8 -40 Z','#7a4a2a',2)+o('M 6 20 C 16 24 18 34 10 40 L 6 34 Z','#3a3a40',1.6)}
function graveCross(x,y,k=1,c='#8a6a48'){return g(`translate(${x} ${y}) scale(${k})`,o('M -9 -150 L 9 -150 L 9 0 L -9 0 Z',c,4)+o('M -50 -112 L 50 -112 L 50 -94 L -50 -94 Z',c,4)+o('M -70 0 C -40 -24 40 -24 70 0 Z','#6a5038',4)+ln('M -4 -140 L -4 -10 M -42 -103 L 42 -103','#6a4e34',2))}
function gallows(x,y,k=1){let s=o('M -160 0 L -160 -480 L 60 -480 L 60 -456 L -136 -456 L -136 0 Z','#6a4a30',5)+o('M -136 -400 L -80 -456 L -66 -446 L -124 -386 Z','#6a4a30',4)+o('M -220 0 L 140 0 L 140 -120 L -220 -120 Z','#7a5638',5);
  for(let x2=-200;x2<140;x2+=40) s+=ln(`M ${x2} -120 V0`,'#5a3e28',3);
  s+=ln('M 30 -456 L 30 -330','#c8a868',5)+o('M 14 -330 C 14 -300 46 -300 46 -330 C 46 -350 14 -350 14 -330 Z','none',5,'#c8a868');return g(`translate(${x} ${y}) scale(${k})`,s)}
function ferry(x,y,k=1){let s=o('M -420 0 L 420 0 L 380 70 L -380 70 Z','#e8e2d4',5)+o('M -380 -110 L 360 -110 L 360 0 L -380 0 Z','#f4efe2',5)+o('M -320 -200 L 260 -200 L 260 -110 L -320 -110 Z','#efe8d8',5);
  for(let i=0;i<14;i++) s+=rect(-360+i*50,-90,30,40,'#5a7aa6',3,4);for(let i=0;i<10;i++) s+=rect(-300+i*54,-182,28,36,'#5a7aa6',3,4);
  s+=o('M -120 -330 L -80 -330 L -80 -200 L -120 -200 Z','#2a2420',4)+o('M 20 -330 L 60 -330 L 60 -200 L 20 -200 Z','#2a2420',4)+o('M -134 -344 L -66 -344 L -66 -326 L -134 -326 Z M 6 -344 L 74 -344 L 74 -326 L 6 -326 Z','#c8a040',3);
  s+=o('M 330 -120 C 330 -200 460 -200 460 -120 L 460 40 L 330 40 Z','#b83a2a',5)+ln('M 340 -60 H450 M 340 -10 H450','#7a2418',4);
  s+=ln('M -400 -110 H360 M -320 -200 H260','#c8a040',4);return g(`translate(${x} ${y}) scale(${k})`,s)}
function bank(x,y,k=1){let s=o('M -300 0 L 300 0 L 300 -420 L -300 -420 Z','#c8b49a',5)+o('M -330 -420 L 330 -420 L 300 -480 L -300 -480 Z','#a89478',5);
  for(const xx of [-220,-110,0,110,220]) s+=o(`M ${xx-18} 0 L ${xx+18} 0 L ${xx+14} -400 L ${xx-14} -400 Z`,'#efe6d4',4);
  s+=`<text x="0" y="-436" text-anchor="middle" font-family="Lilita,sans-serif" font-size="40" fill="#3c2a1e">BANCO DE SAINT DENIS</text>`;
  s+=rect(-60,-180,120,180,'#5a3a24',4,4);return g(`translate(${x} ${y}) scale(${k})`,s)}
function farmhouse(x,y,k=1){let s=o('M -220 0 L 220 0 L 220 -220 L -220 -220 Z','#9a7a5a',5)+o('M -250 -210 L 0 -340 L 250 -210 Z','#5a4030',5);
  for(let yy=-200;yy<0;yy+=24) s+=ln(`M -220 ${yy} H220`,'#7a5a40',2.4);
  s+=rect(-40,-130,80,130,'#4a3020',4,3)+rect(-170,-160,80,70,'#e8c878',4,3)+rect(90,-160,80,70,'#e8c878',4,3)+ln('M -130 -160 V-90 M 130 -160 V-90','#4a3020',4);
  return g(`translate(${x} ${y}) scale(${k})`,s)}
function heartS(x,y,k=1,col='#e0403a',broken=0){const H='M 0 30 C -60 -10 -50 -60 -14 -56 C 0 -54 0 -40 0 -36 C 0 -40 0 -54 14 -56 C 50 -60 60 -10 0 30 Z';
  if(!broken) return g(`translate(${x} ${y}) scale(${k})`,o(H,col,4)+ln('M -26 -34 C -32 -28 -32 -20 -28 -14','#fff',4,'opacity=".6"'));
  const b=broken;return g(`translate(${x} ${y}) scale(${k})`,g(`translate(${-14*b} ${6*b}) rotate(${-14*b})`,`<clipPath id="hl"><path d="M -80 -80 L 2 -80 L -6 -36 L 6 -12 L -4 10 L 2 40 L -80 40 Z"/></clipPath><g clip-path="url(#hl)">${o(H,col,4)}</g>`)+g(`translate(${14*b} ${6*b}) rotate(${14*b})`,`<clipPath id="hr"><path d="M 80 -80 L 2 -80 L -6 -36 L 6 -12 L -4 10 L 2 40 L 80 40 Z"/></clipPath><g clip-path="url(#hr)">${o(H,col,4)}</g>`))}
function ratIcon(x,y,k=1){let s=o('M -60 10 C -60 -30 -10 -44 30 -30 C 50 -24 66 -8 70 6 L 52 10 C 40 26 -40 30 -60 10 Z','#8a8890',4)+circ(-20,-34,14,'#b8b6be',4)+circ(10,-36,14,'#b8b6be',4)+circ(58,0,4,'#1b1210')+circ(70,6,5,'#f0a0a0',2)+ln('M -60 10 C -100 20 -110 50 -80 60','#c88a8a',5)+ln('M 64 4 L 90 -4 M 64 8 L 92 10','#1b1210',1.6);return g(`translate(${x} ${y}) scale(${k})`,s)}
function money(x,y,k=1){return g(`translate(${x} ${y}) scale(${k})`,o('M -40 -20 L 40 -20 L 40 20 L -40 20 Z','#8ac070',3.5)+circ(0,0,12,'#6aa050',2.5)+`<text x="0" y="7" text-anchor="middle" font-family="Lilita,sans-serif" font-size="20" fill="#2a4a20">$</text>`)}
