// ===== Kratos rigs built ONLY from the approved parts (hook_pro.js + scenes_pro.js) =====
// arm spec: {u, f, hand:'fist'|'blade'|'bladeUp'|'open'|'none', rot, k, front, thumb}
function _hand(A,h){
  if(!h||h.hand==='none') return '';
  if(h.hand==='fist') return poseFist(A);
  if(h.hand==='blade'){const gp=add(A.wr,dirA(A.fAng),26);return bladeInGrip(gp[0],gp[1],A.fAng+(h.rot||0),h.thumb!=null?h.thumb:(A.side<0?1:-1),{chain:h.chain})}
  if(h.hand==='bladeUp'){const hp=add(A.wr,dirA(A.fAng),52);return g(`translate(${fx(hp[0],2)} ${fx(hp[1],2)}) rotate(${h.rot!=null?h.rot:A.fAng})`,bladeOfChaos())+poseFist(A)}
  if(h.hand==='open'){const hp=add(A.wr,dirA(A.fAng),14);return openHandBack(hp[0],hp[1],A.fAng+180,h.thumb||-1,ASH,h.k||1.1)}
  if(h.hand==='palm'){const hp=add(A.wr,dirA(A.fAng),8);return realHand(hp[0],hp[1],A.fAng,h.k||1.25,h.thumb||1,ASH,ASHS,{bend:h.bend||0,tuck:h.tuck})}
  return '';
}
function kCape(){ // red Spartan cape hanging behind the shoulders to the calves
  return o('M 540 200 C 520 330 500 520 486 650 C 560 668 720 668 794 650 C 780 520 760 330 740 200 Z','#a8302c',2.6)+
    f('M 650 210 C 690 330 720 520 730 660 L 794 650 C 780 520 760 330 740 200 Z','#7a2220','opacity=".55"')+
    ln('M 560 300 C 548 420 536 540 528 650 M 610 320 C 606 440 604 560 604 664 M 690 320 C 700 440 712 560 720 662','#7a2220',2,'opacity=".7"');
}
function kGreek(op={}){
  const L=op.L||{u:18,f:16,hand:'fist'}, R=op.R||{u:-18,f:-16,hand:'fist'};
  const AL=mkArm(-1,L.u,L.f,L.fLen?{fLen:L.fLen}:{}), AR=mkArm(1,R.u,R.f,R.fLen?{fLen:R.fLen}:{});
  let s='';
  if(op.cape) s+=kCape();
  if(!op.noLegs){const lg=op.legs||[2,-2]; s+=poseLeg(-1,lg[0])+poseLeg(1,lg[1]);}
  s+=kratosNeck();
  const ch=op.chains!==false;
  if(!L.front) s+=poseArm(AL,{chainMarks:ch}); else s+=poseArm(AL,{chainMarks:false});
  if(!R.front) s+=poseArm(AR,{chainMarks:ch}); else s+=poseArm(AR,{chainMarks:false});
  if(L.behind) s+=_hand(AL,L); if(R.behind) s+=_hand(AR,R);
  s+=kratosTorso();
  s+=op.headSvg!=null?op.headSvg:headPro(op.head||{});
  s+=greekBelt();
  s+=kratosStrap();
  if(L.front) s+=forearmFront(AL); if(R.front) s+=forearmFront(AR);
  s+=poseBracer(AL)+poseBracer(AR);
  if(!L.behind) s+=_hand(AL,L); if(!R.behind) s+=_hand(AR,R);
  if(op.extra) s+=op.extra(AL,AR);
  return op.tan!=null ? tanify(s,op.tan) : s;
}
function kNorse(op={}){
  const L=op.L||{u:12,f:-168,front:true,hand:'axe'}, R=op.R||{u:-40,f:76,fLen:100,hand:'fist'};
  const AL=mkArm(-1,L.u,L.f,L.fLen?{fLen:L.fLen}:{}), AR=mkArm(1,R.u,R.f,R.fLen?{fLen:R.fLen}:{});
  let s='';
  const lg=op.legs||[2,-2]; s+=legNorse(-1,lg[0])+legNorse(1,lg[1]);
  s+=kratosNeck();
  s+=poseArm(AL,{chainMarks:false})+poseArm(AR,{chainMarks:false});
  s+=kratosTorso();s+=norseBelt();s+=norseStrap();s+=norsePauldron();
  if(L.front) s+=forearmFront(AL); if(R.front) s+=forearmFront(AR);
  s+=poseBracer(AL,'norse')+poseBracer(AR,'norse');
  s+=op.headSvg!=null?op.headSvg:headPro(Object.assign({beard:'full'},op.head||{}));
  const hand=(A,h)=>{
    if(h.hand==='axe'){const gp=add(A.wr,dirA(A.fAng),22);return g(`translate(${fx(gp[0],2)} ${fx(gp[1],2)}) rotate(${h.rot!=null?h.rot:-10})`,leviathanAxe())+gripFist(gp[0],gp[1],h.rot!=null?h.rot:-10,h.thumb||-1)}
    if(h.hand==='axeDown'){const gp=add(A.wr,dirA(A.fAng),22);return g(`translate(${fx(gp[0],2)} ${fx(gp[1],2)}) rotate(${h.rot})`,leviathanAxe())+gripFist(gp[0],gp[1],h.rot,h.thumb||-1)}
    return _hand(A,h);
  };
  s+=hand(AL,L)+hand(AR,R);
  if(op.extra) s+=op.extra(AL,AR);
  return s;
}
// Deimos: same skull + birthmark band as the approved head, no beard (shaved chin), no scar
function headDeimos(opt={}){
  let s='';
  s+=o('M 600 92 C 594 94 590 100 590 108 C 590 116 596 118 604 114 C 604 104 604 96 600 92 Z',ASH,SW);
  s+=o('M 680 92 C 686 94 690 100 690 108 C 690 116 684 118 676 114 C 676 104 676 96 680 92 Z',ASHS,SW);
  const head=`M 640 48 C 618 48 602 54 596 68 C 591 82 592 98 596 114 C 598 132 604 146 616 154 C 626 160 634 160 640 160 C 646 160 654 160 664 154 C 676 146 682 132 684 114 C 688 98 689 82 684 68 C 678 54 662 48 640 48 Z`;
  let inner=f('M 640 48 C 680 54 690 100 676 150 L 640 160 L 720 160 L 720 48 Z',ASHS,'opacity=".32"')+ell(628,76,18,11,ASHH,0,OUT,'opacity=".4"');
  inner+=f('M 646 48 L 656 48 C 661 66 663 82 663 96 C 663 114 661 130 659 148 L 650 148 C 652 130 653 114 653 96 C 653 82 651 66 646 48 Z',TAT);
  inner+=f('M 600 130 C 612 150 628 158 640 158 C 652 158 668 150 680 130 L 684 160 L 596 160 Z','#8a6a58','opacity=".25"'); // stubble
  s+=o(head,ASH,SW+0.2)+clip(uid('hdd'),head,inner);
  const a=opt.angry?6:0;
  s+=o(`M 598 ${86+a*0.3} L 636 ${98+a} L 634 ${104+a} L 596 ${92+a*0.3} Z`,BEARD,0)+o(`M 682 ${86+a*0.3} L 644 ${98+a} L 646 ${104+a} L 684 ${92+a*0.3} Z`,BEARD,0);
  const eye=(ex)=>{const ey=106;let e=f(`M${ex-10} ${ey} C${ex-4} ${ey-4} ${ex+4} ${ey-4} ${ex+10} ${ey} C${ex+4} ${ey+3} ${ex-4} ${ey+3} ${ex-10} ${ey} Z`,'#f4eee6');
    e+=ell(ex+(opt.gx||0),ey+.2,3.2,2.5,'#7a5a3a',0)+circ(ex+(opt.gx||0),ey+.2,1.6,'#1a1008')+ln(`M${ex-11} ${ey} C${ex-4} ${ey-5} ${ex+4} ${ey-5} ${ex+11} ${ey}`,OUT,1.9);return e};
  s+=eye(618)+eye(662);
  s+=ln('M 640 112 L 642 124 L 636 126','#9a8070',1.8);
  s+=opt.angry?ln('M 626 140 C 634 136 646 136 654 140',OUT,2.2):ln('M 628 139 C 636 141 644 141 652 139',OUT,2.0);
  return g(`rotate(${opt.tilt||0} 640 190) translate(640 158) scale(1.22) translate(-640 -158)`,s);
}
function kDeimos(op={}){ // adult Deimos: same build, tan, birthmarks, no beard; broken shackles on the wrists
  const ex=op.extra;
  return tanify(kGreek(Object.assign({},op,{tan:undefined,headSvg:headDeimos(op.dhead||{}),extra:(AL,AR)=>{let e='';for(const A of [AL,AR]){const w=add(A.wr,dirA(A.fAng),-6);
    e+=g(`translate(${fx(w[0])} ${fx(w[1])}) rotate(${A.fAng})`,rect(-15,-8,30,16,'#5a5a60',2.5,4)+ln('M0 8 L4 26 M2 30 L-3 44','#5a5a60',4));}return e+(ex?ex(AL,AR):'')}})),1);
}
// ===== kids (screen space, built on the approved child construction; feet at y=1660) =====
const TUNA='#3f6a5a',TUNAS='#2c4c40';
function kid(op={}){
  const cx=op.cx||320, skin=op.skin||TAN, sh=op.shade||TANS, tun=op.tun||TUN, tunS=op.tunS||TUNS;
  let s='';
  const lg=op.legs||[0,0];
  const leg=(sx,deg)=>{const hip=[cx+sx,1420];const d=dirA(deg);const ft=[hip[0]+d[0]*210,hip[1]+d[1]*210];
    let r=capsule(hip,ft,17,13,skin);const sg=Math.sign(sx);
    r+=o(`M${ft[0]-16} ${ft[1]-2} C${ft[0]-18} ${ft[1]+20} ${ft[0]+sg*6} ${ft[1]+32} ${ft[0]+sg*30} ${ft[1]+30} C${ft[0]+sg*34} ${ft[1]+20} ${ft[0]+sg*20} ${ft[1]+6} ${ft[0]+14} ${ft[1]-4} Z`,op.boot||'#7a4a2c',4);
    if(!op.boot) r+=ln(`M${ft[0]-14} ${ft[1]-24} L${ft[0]+13} ${ft[1]-14} M${ft[0]-14} ${ft[1]-12} L${ft[0]+13} ${ft[1]-4}`,'#5a3420',4);
    return r};
  if(op.dress){ // girl: long dress hides legs, feet peek out
    for(const [x,sg] of [[cx-24,-1],[cx+24,1]]) s+=o(`M${x-14} 1640 C${x-16} 1656 ${x+sg*6} 1666 ${x+sg*26} 1662 C${x+sg*30} 1652 ${x+sg*18} 1640 ${x+12} 1636 Z`,'#7a4a2c',4);
  } else { s+=leg(-26,lg[0])+leg(26,lg[1]); }
  if(op.back) s+=op.back;
  // arms behind the body (drawn before the tunic) if requested
  const arm=(A)=>{let r=limb2(A.p[0],A.p[1],A.p[2],17,14,12,skin,A.shade?sh:null);return r};
  if(op.armL&&op.armL.behind) s+=arm(op.armL); if(op.armR&&op.armR.behind) s+=arm(op.armR);
  const tunD=op.dress?`M${cx-66} 1212 C${cx-40} 1198 ${cx+40} 1198 ${cx+66} 1212 L${cx+74} 1300 L${cx+104} 1644 L${cx-104} 1644 L${cx-74} 1300 Z`:`M${cx-68} 1212 C${cx-40} 1198 ${cx+40} 1198 ${cx+68} 1212 L${cx+76} 1300 L${cx+88} 1432 L${cx-88} 1432 L${cx-76} 1300 Z`;
  s+=o(tunD,tun,4.5);
  s+=clip(uid('tn'),tunD,f(`M${cx+20} 1190 L${cx+120} 1190 L${cx+120} 1660 L${cx+30} 1660 Z`,tunS,'opacity=".45"')+(op.dress?ln(`M${cx-30} 1330 L${cx-50} 1640 M${cx+10} 1330 L${cx+14} 1640 M${cx+44} 1330 L${cx+70} 1640`,tunS,3):ln(`M${cx-40} 1350 L${cx-46} 1432 M${cx} 1350 L${cx} 1432 M${cx+40} 1350 L${cx+46} 1432`,tunS,3)+f(`M${cx-90} 1418 L${cx+90} 1418 L${cx+90} 1436 L${cx-90} 1436 Z`,op.hem||'#7a1e18')));
  s+=o(`M${cx-72} 1300 L${cx+72} 1300 L${cx+74} 1318 L${cx-74} 1318 Z`,op.belt||'#5a3420',3.5);
  if(op.strap) s+=o(`M${cx+50} 1206 L${cx+66} 1214 L${cx-60} 1306 L${cx-72} 1298 Z`,'#5a3420',3.5);
  if(op.armL&&!op.armL.behind) s+=arm(op.armL); if(op.armR&&!op.armR.behind) s+=arm(op.armR);
  // neck + head
  s+=o(`M${cx-18} 1176 L${cx-18} 1206 C${cx-8} 1214 ${cx+8} 1214 ${cx+18} 1206 L${cx+18} 1176 Z`,skin,4);
  if(op.hair!=='girl') s+=ell(cx-74,1110,16,22,skin,4)+ell(cx+74,1110,16,22,sh,4);
  if(op.hair==='girl') s+=o(`M${cx-84} 1100 C${cx-96} 1170 ${cx-92} 1230 ${cx-70} 1262 L${cx+70} 1262 C${cx+92} 1230 ${cx+96} 1170 ${cx+84} 1100 Z`,op.hairC||HAIR,4);
  if(op.hair==='atreus') s+=o(`M${cx-40} 1150 C${cx-60} 1190 ${cx-66} 1230 ${cx-56} 1262 C${cx-46} 1240 ${cx-40} 1200 ${cx-30} 1176 Z`,op.hairC,3.5);
  const head=`M${cx} 1022 C${cx-56} 1022 ${cx-78} 1056 ${cx-78} 1104 C${cx-78} 1150 ${cx-46} 1188 ${cx} 1188 C${cx+46} 1188 ${cx+78} 1150 ${cx+78} 1104 C${cx+78} 1056 ${cx+56} 1022 ${cx} 1022 Z`;
  let hi=f(`M${cx+20} 1010 C${cx+90} 1040 ${cx+90} 1160 ${cx+30} 1200 L${cx+100} 1200 L${cx+100} 1010 Z`,sh,'opacity=".4"')+ell(cx-36,1136,14,8,'#e88a70',0,OUT,'opacity=".45"')+ell(cx+36,1136,14,8,'#e88a70',0,OUT,'opacity=".45"');
  if(op.tattoo){const ty=1000+200*cl(op.tattoo);hi+=clip(uid('tt'),`M${cx-100} 990 H${cx+100} V${ty} H${cx-100} Z`,f(`M${cx+20} 1000 L${cx+40} 1000 C${cx+44} 1060 ${cx+46} 1120 ${cx+40} 1200 L${cx+22} 1200 C${cx+28} 1120 ${cx+26} 1060 ${cx+20} 1000 Z`,TAT))}
  s+=o(head,skin,4.5)+clip(uid('kh'),head,hi);
  const hc=op.hairC||HAIR;
  if(op.hair==='girl') s+=o(`M${cx-82} 1104 C${cx-86} 1040 ${cx-44} 1008 ${cx} 1008 C${cx+48} 1008 ${cx+88} 1040 ${cx+82} 1104 C${cx+60} 1070 ${cx+30} 1050 ${cx} 1046 C${cx-30} 1050 ${cx-60} 1070 ${cx-82} 1104 Z`,hc,4);
  else if(op.hair==='bald'){}
  else s+=o(`M${cx-80} 1100 C${cx-86} 1040 ${cx-44} 1008 ${cx} 1008 C${cx+48} 1008 ${cx+88} 1040 ${cx+80} 1100 C${cx+70} 1080 ${cx+60} 1066 ${cx+44} 1064 L${cx+36} 1076 L${cx+22} 1060 L${cx+6} 1074 L${cx-10} 1058 L${cx-26} 1072 L${cx-40} 1060 L${cx-56} 1070 C${cx-68} 1076 ${cx-76} 1088 ${cx-80} 1100 Z`,hc,4)+ln(`M${cx-40} 1024 C${cx-20} 1016 ${cx+10} 1016 ${cx+30} 1024`,op.hairH||HAIRH,3);
  if(op.hair==='girl') s+=circ(cx,1012,6,'#e0b040',2)+ln(`M${cx-6} 1046 C${cx-20} 1058 ${cx-30} 1066 ${cx-40} 1070`,'#4a3022',2.5);
  // face
  const br=op.brows||'det';
  if(br==='det') s+=o(`M${cx-50} 1088 L${cx-16} 1096 L${cx-17} 1103 L${cx-51} 1095 Z`,hc,0)+o(`M${cx+50} 1088 L${cx+16} 1096 L${cx+17} 1103 L${cx+51} 1095 Z`,hc,0);
  else if(br==='sad') s+=o(`M${cx-50} 1096 L${cx-16} 1086 L${cx-16} 1093 L${cx-51} 1103 Z`,hc,0)+o(`M${cx+50} 1096 L${cx+16} 1086 L${cx+16} 1093 L${cx+51} 1103 Z`,hc,0);
  else s+=ln(`M${cx-48} 1092 C${cx-38} 1084 ${cx-24} 1084 ${cx-16} 1090 M${cx+48} 1092 C${cx+38} 1084 ${cx+24} 1084 ${cx+16} 1090`,hc,4);
  const gx=op.gx||0;
  if(op.eyesClosed) s+=ln(`M${cx-42} 1114 C${cx-36} 1122 ${cx-26} 1122 ${cx-20} 1114 M${cx+20} 1114 C${cx+26} 1122 ${cx+36} 1122 ${cx+42} 1114`,'#2a1a14',3.6);
  else for(const ex of [cx-32,cx+32]){s+=ell(ex,1114,10,11,'#fbf6ee',3)+circ(ex+1+gx,1116,6.4,op.eyeC||'#3a2214')+circ(ex+3+gx,1113,2.2,'#fff');}
  if(op.scar) s+=ln(`M${cx-44} 1076 L${cx-30} 1134`,'#b05048',op.scar*5);
  s+=ln(`M${cx-2} 1124 C${cx+2} 1134 ${cx+6} 1138 ${cx-2} 1140`,sh,3);
  const mo=op.mouth||'smile';
  if(mo==='smile') s+=ln(`M${cx-16} 1160 C${cx-4} 1168 ${cx+12} 1166 ${cx+20} 1156`,'#6a3424',3.4);
  else if(mo==='flat') s+=ln(`M${cx-14} 1162 L${cx+16} 1160`,'#6a3424',3.4);
  else if(mo==='open') s+=o(`M${cx-14} 1156 C${cx-10} 1172 ${cx+12} 1172 ${cx+16} 1156 Z`,'#6a2a1e',3);
  else if(mo==='frown') s+=ln(`M${cx-16} 1164 C${cx-4} 1156 ${cx+10} 1156 ${cx+18} 1164`,'#6a3424',3.4);
  if(op.front) s+=op.front;
  return s;
}
// ===== adult women (screen space, Calisto's construction) =====
function woman(op={}){
  const cx=op.cx||690, dress=op.dress||CHI, dressS=op.dressS||CHIS, trim=op.trim||TRIM, hair=op.hairC||HAIR, skin=op.skin||TAN, sk=op.shade||TANS;
  let s='';
  for(const [x,sg] of [[cx-40,-1],[cx+40,1]]){s+=o(`M${x-18} 1626 C${x-20} 1650 ${x+sg*8} 1664 ${x+sg*34} 1660 C${x+sg*38} 1648 ${x+sg*22} 1632 ${x+16} 1622 Z`,op.boot||TAN,4);if(!op.boot)s+=ln(`M${x-16} 1636 L${x+16} 1640`,'#7a4a2c',4)}
  if(op.hair==='braid') s+=o(`M${cx+30} 640 C${cx+70} 720 ${cx+80} 820 ${cx+70} 960 C${cx+60} 980 ${cx+40} 980 ${cx+40} 960 C${cx+46} 840 ${cx+40} 740 ${cx+10} 660 Z`,hair,4)+ln(`M${cx+46} 760 L${cx+70} 772 M${cx+48} 820 L${cx+72} 830 M${cx+48} 880 L${cx+70} 888`,'#3a1a10',3);
  if(op.hair==='long') s+=o(`M${cx-70} 620 C${cx-90} 720 ${cx-96} 820 ${cx-80} 900 L${cx+80} 900 C${cx+96} 820 ${cx+90} 720 ${cx+70} 620 Z`,hair,4.5);
  const arm=(A)=>limb2(A.p[0],A.p[1],A.p[2],21,18,14,skin,A.shade?sk:null);
  if(op.armL&&op.armL.behind) s+=arm(op.armL); if(op.armR&&op.armR.behind) s+=arm(op.armR);
  const dressD=`M${cx-104} 748 C${cx-60} 734 ${cx+60} 734 ${cx+104} 748 L${cx+96} 840 C${cx+86} 880 ${cx+84} 910 ${cx+92} 940 C${cx+120} 1100 ${cx+140} 1400 ${cx+156} 1628 L${cx-156} 1628 C${cx-140} 1400 ${cx-120} 1100 ${cx-92} 940 C${cx-84} 910 ${cx-86} 880 ${cx-96} 840 Z`;
  s+=o(dressD,dress,5);
  s+=clip(uid('wd'),dressD,f(`M${cx+30} 730 L${cx+180} 730 L${cx+180} 1640 L${cx+60} 1640 C${cx+70} 1300 ${cx+50} 1000 ${cx+30} 730 Z`,dressS,'opacity=".55"')+ln(`M${cx-50} 960 C${cx-60} 1200 ${cx-70} 1400 ${cx-80} 1620 M${cx+10} 960 C${cx+12} 1200 ${cx+14} 1400 ${cx+16} 1620 M${cx+60} 960 C${cx+76} 1200 ${cx+90} 1400 ${cx+100} 1620`,dressS,3)+f(`M${cx-170} 1592 L${cx+170} 1592 L${cx+170} 1640 L${cx-170} 1640 Z`,trim));
  if(op.vest) s+=o(`M${cx-96} 760 C${cx-60} 750 ${cx-30} 760 ${cx-20} 800 L${cx-30} 980 L${cx-92} 950 Z`,op.vest,4)+o(`M${cx+96} 760 C${cx+60} 750 ${cx+30} 760 ${cx+20} 800 L${cx+30} 980 L${cx+92} 950 Z`,op.vest,4);
  s+=o(`M${cx-104} 748 C${cx-130} 752 ${cx-140} 780 ${cx-136} 806 L${cx-92} 812 Z`,dress,4.5)+o(`M${cx+104} 748 C${cx+130} 752 ${cx+140} 780 ${cx+136} 806 L${cx+92} 812 Z`,dressS,4.5);
  s+=ln(`M${cx-50} 742 C${cx-24} 776 ${cx+24} 776 ${cx+50} 742`,trim,6);
  s+=o(`M${cx-90} 930 C${cx-30} 944 ${cx+30} 944 ${cx+90} 930 L${cx+92} 956 C${cx+30} 970 ${cx-30} 970 ${cx-92} 956 Z`,op.sash||'#9a3a2a',4);
  if(op.armL&&!op.armL.behind) s+=arm(op.armL); if(op.armR&&!op.armR.behind) s+=arm(op.armR);
  if(op.armL||op.armR) s+=o(`M${cx-104} 748 C${cx-130} 752 ${cx-142} 780 ${cx-138} 808 L${cx-90} 814 Z`,dress,4.5)+o(`M${cx+104} 748 C${cx+130} 752 ${cx+142} 780 ${cx+138} 808 L${cx+90} 814 Z`,dressS,4.5);
  s+=o(`M${cx-22} 690 L${cx-24} 746 C${cx-10} 756 ${cx+10} 756 ${cx+24} 746 L${cx+22} 690 Z`,skin,4);
  if(op.hair==='bun') s+=circ(cx+52,548,34,hair,4.5);
  s+=o(`M${cx-66} 640 C${cx-74} 580 ${cx-50} 540 ${cx} 538 C${cx+52} 540 ${cx+76} 580 ${cx+68} 650 L${cx+60} 700 L${cx-58} 700 Z`,hair,4.5);
  s+=ell(cx-62,636,10,16,skin,3.6);
  const face=`M${cx} 560 C${cx-40} 560 ${cx-58} 590 ${cx-58} 626 C${cx-58} 666 ${cx-30} 702 ${cx} 704 C${cx+30} 702 ${cx+58} 666 ${cx+58} 626 C${cx+58} 590 ${cx+40} 560 ${cx} 560 Z`;
  s+=o(face,skin,4.2)+clip(uid('wf'),face,f(`M${cx+18} 556 C${cx+64} 590 ${cx+64} 670 ${cx+26} 708 L${cx+70} 708 L${cx+70} 556 Z`,sk,'opacity=".38"')+ell(cx-30,660,12,7,'#e88a70',0,OUT,'opacity=".4"')+ell(cx+30,660,12,7,'#e88a70',0,OUT,'opacity=".4"')+(op.facePaint?f(`M${cx-50} 610 L${cx-20} 610 L${cx-24} 622 L${cx-52} 620 Z`,'#3a6a8a','opacity=".8"'):''));
  s+=o(`M${cx-60} 640 C${cx-66} 590 ${cx-40} 554 ${cx-2} 556 C${cx-20} 580 ${cx-40} 600 ${cx-56} 650 Z`,hair,3.6)+o(`M${cx+60} 640 C${cx+66} 590 ${cx+40} 554 ${cx+2} 556 C${cx+20} 580 ${cx+40} 600 ${cx+56} 650 Z`,hair,3.6);
  const ey=op.eyes||'down';
  for(const ex of [cx-24,cx+24]){
    if(ey==='down') s+=ln(`M${ex-11} 630 C${ex-5} 638 ${ex+5} 638 ${ex+11} 630`,'#2a1a14',3.6);
    else s+=ell(ex,628,8,9,'#fbf6ee',3)+circ(ex+(op.gx||0),630,5,'#3a2214')+circ(ex+2+(op.gx||0),627,1.8,'#fff');
    s+=ln(`M${ex-13} 610 C${ex-5} 604 ${ex+5} 604 ${ex+13} 609`,hair,3.4);}
  s+=ln(`M${cx-2} 640 C${cx+2} 652 ${cx+5} 658 ${cx-2} 660`,sk,3);
  s+=op.sad?ln(`M${cx-14} 682 C${cx-4} 676 ${cx+8} 676 ${cx+16} 682`,'#a04030',3.4):ln(`M${cx-14} 678 C${cx-4} 686 ${cx+8} 686 ${cx+16} 676`,'#a04030',3.4);
  if(op.front) s+=op.front;
  return s;
}
// baby in a bundle (screen space). x,y = head centre
function babyBundle(x,y,k=1,op={}){
  const skin=op.skin||TANH;let s='';
  s+=g(`translate(${x} ${y}) scale(${k}) rotate(${op.rot||-8})`,
    o(`M-60 -10 C-70 -60 150 -70 190 -10 C210 40 150 80 70 84 C-10 84 -56 60 -60 -10 Z`,op.blanket||'#f6eedf',4.5)+
    ln('M30 -40 C60 0 110 20 170 14 M40 70 C70 40 120 30 170 -20',op.fold||'#d6c8b0',3.4));
  const hx=x,hy=y,R=46*k;
  s+=circ(hx,hy,R,skin,4.5);
  s+=clip(uid('bb'),`M${hx-R} ${hy} A${R} ${R} 0 1 0 ${hx+R} ${hy} A${R} ${R} 0 1 0 ${hx-R} ${hy} Z`,f(`M${hx+10*k} ${hy-50*k} C${hx+50*k} ${hy-30*k} ${hx+52*k} ${hy+30*k} ${hx+14*k} ${hy+50*k} L${hx+60*k} ${hy+50*k} L${hx+60*k} ${hy-50*k} Z`,TAN,'opacity=".6"')+(op.marks?f(`M${hx+4*k} ${hy-46*k} L${hx+16*k} ${hy-46*k} C${hx+20*k} ${hy-20*k} ${hx+20*k} ${hy+10*k} ${hx+16*k} ${hy+30*k} L${hx+6*k} ${hy+30*k} C${hx+10*k} ${hy+10*k} ${hx+10*k} ${hy-20*k} ${hx+4*k} ${hy-46*k} Z`,TAT):''));
  s+=o(`M${hx-10*k} ${hy-46*k} C${hx-4*k} ${hy-62*k} ${hx+12*k} ${hy-60*k} ${hx+8*k} ${hy-46*k} Z`,op.hairC||'#3a2214',3);
  if(op.eyesOpen){for(const ex of [-15,15]) s+=circ(hx+ex*k,hy+4*k,5*k,'#2a1a14')+circ(hx+ex*k+2*k,hy+2*k,1.6*k,'#fff');}
  else s+=ln(`M${hx-22*k} ${hy+2*k} C${hx-17*k} ${hy+8*k} ${hx-11*k} ${hy+8*k} ${hx-6*k} ${hy+2*k} M${hx+6*k} ${hy+2*k} C${hx+11*k} ${hy+8*k} ${hx+17*k} ${hy+8*k} ${hx+22*k} ${hy+2*k}`,'#3a2214',3.4);
  s+=op.cry?o(`M${hx-8*k} ${hy+18*k} C${hx-6*k} ${hy+32*k} ${hx+8*k} ${hy+32*k} ${hx+10*k} ${hy+18*k} Z`,'#8a2a1e',3):ln(`M${hx-8*k} ${hy+22*k} C${hx-2*k} ${hy+28*k} ${hx+6*k} ${hy+28*k} ${hx+10*k} ${hy+22*k}`,'#a04030',3);
  s+=ell(hx-26*k,hy+18*k,8*k,5*k,'#f08a78',0,OUT,'opacity=".5"');
  if(op.hand!==false) s+=softHand(x+(op.hx||70)*k,y+(op.hy||-20)*k,op.ha||200,0.62*k,1,skin);
  return s;
}
// default relaxed arms with real hands (so nobody is armless)
function kidArms(cx,skin=TAN,extraFront=''){return {armL:{p:[[cx-62,1222],[cx-82,1310],[cx-80,1390]]},armR:{p:[[cx+62,1222],[cx+82,1310],[cx+80,1390]]},
  front:softHand(cx-80,1394,0,.9,1,skin)+softHand(cx+80,1394,0,.9,-1,skin)+extraFront}}
function womanArms(cx,skin=TAN,shade=TANS){return {armL:{p:[[cx-108,786],[cx-128,926],[cx-124,1060]]},armR:{p:[[cx+108,786],[cx+128,926],[cx+124,1060]]},
  front:realHand(cx-124,1062,4,1.25,1,skin,shade,{bend:20})+realHand(cx+124,1062,-4,1.25,-1,skin,shade,{bend:20})}}
