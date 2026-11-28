// ===== S18–S28: Norse life =====
const FSK='#ecc8a6',FSKS='#c9a07e';
function atreus(cx,op={}){return kid(Object.assign(kidArms(cx),{cx,hair:'atreus',hairC:'#7a4a2a',tun:'#6a7a4a',tunS:'#4e5a36',hem:'#3a3020',belt:'#4a3020',strap:true,boot:'#5a3a24',brows:'flat',mouth:'smile',
  back:o(`M${cx+50} 1150 C${cx+140} 1240 ${cx+90} 1400 ${cx-40} 1450`,'none',0)+ln(`M${cx+50} 1150 C${cx+140} 1240 ${cx+90} 1400 ${cx-40} 1450`,'#1b1210',12)+ln(`M${cx+50} 1150 C${cx+140} 1240 ${cx+90} 1400 ${cx-40} 1450`,'#8a5a2c',7)+ln(`M${cx+50} 1150 L${cx-40} 1450`,'#e8e0d0',2.5)},op))}
function faye(cx,op={}){return woman(Object.assign(womanArms(cx,FSK,FSKS),{cx,dress:'#4a6a5a',dressS:'#34503f',trim:'#8a6a3a',sash:'#6a4a2a',hair:'braid',hairC:'#c07a3a',vest:'#6a4a2a',boot:'#5a3a24',eyes:'open',skin:FSK,shade:FSKS},op))}
function scaleAt(x,fy,k,s){return g(`translate(${x} ${fy}) scale(${k}) translate(${-x} -1660)`,s)}
function kN(op={},cx=540,fy=1700,h=1160,T=0){return place(breathe(kNorse(op),T),cx,fy,h)}
function wallStone(tint='#6a6a70'){let s=rect(0,0,1080,1920,tint);for(let y=0;y<1920;y+=120)for(let x=(y/120%2)*80-80;x<1080;x+=160)s+=rect(x+4,y+4,152,112,'none',3,8).replace('fill="none"','fill="none" opacity=".35"');return s}
// ---------- S18 years later, Midgard ----------
shot(83.00,87.56,(T,t)=>{
  let s=bgNorse();
  s+=f('M300 1660 C420 1640 660 1640 780 1662 C660 1684 420 1684 300 1660 Z','#9aa8bb','opacity=".45"');
  s+=figureAt(1660,1160,540,breathe(kratosNorse(),T));
  s+=snowA(T,3,90);
  s+=g(`translate(540 360) scale(${eback(pr(T,83.0,.35)).toFixed(3)})`,title(0,0,110,'AÑOS','#fbf6ec',16)+title(0,110,110,'DESPUÉS','#fbf6ec',16));
  s+=chip2(T,84.2,540,600,'MIDGARD','tierra de dioses nórdicos',360);
  s+=badge(T,84.3,'NORDIC');
  return cam(s,1.0+.06*eio(t/4.5),540,1000);
});
// ---------- S19 bury the blades ----------
shot(87.56,89.38,(T,t)=>{
  let s=rect(0,0,1080,1920,'#6a4428');
  for(let x=-20;x<1080;x+=150){s+=rect(x,0,146,1920,'#8a5a36',4,4)+ln(`M${x+40} 0 V1920 M${x+100} 0 V1920`,'#7a4a2c',2.5,'opacity=".6"')}
  s+=rect(250,860,580,420,'#1e140c',5,6);
  const d=eio(pr(T,87.7,.9));
  // wrapped bundle lowered by two hands
  const by=lerp(700,1080,d);
  s+=g(`rotate(-8 540 ${fx(by)})`,o(`M300 ${by-60} L780 ${by-60} C800 ${by-60} 800 ${by+60} 780 ${by+60} L300 ${by+60} C280 ${by+60} 280 ${by-60} 300 ${by-60} Z`,'#c8b894',5)+ln(`M380 ${by-60} L400 ${by+60} M520 ${by-60} L540 ${by+60} M660 ${by-60} L680 ${by+60}`,'#8a7a5a',6)+ln(`M300 ${by} L190 ${by+30}`,'#7a7a80',8));
  if(d<1){const ha=1-pr(T,88.7,.3);s+=`<g opacity="${ha.toFixed(2)}">`;
    for(const [hx,sg] of [[390,1],[700,-1]]){const hy=by-70;s+=limbN([[hx-sg*60,-40],[hx-sg*40,hy-220],[hx,hy-10]],[44,38,30],'#e4dbd1',5,'#c9bdb1')+realHand(hx,hy+4,0,2.7,sg,'#e4dbd1','#c9bdb1',{bend:40,tuck:true})}
    s+='</g>';}
  // plank slides over the hole
  const p=eo(pr(T,88.75,.45));s+=rect(lerp(-600,250,p),860,580,420,'#8a5a36',5,6)+ln(`M${fx(lerp(-560,290,p))} 900 L${fx(lerp(-80,790,p))} 900`,'#7a4a2c',3);
  s+=chip2(T,87.6,540,330,'ENTIERRAS','las Espadas del Caos',340);
  return cam(s,1.06-.04*eio(t/1.8),540,1000);
});
// ---------- S20a Faye gives you the axe ----------
shot(89.38,92.62,(T,t)=>{
  let s=bgNorse();
  const hx=330+232,hy=880;
  const fy=faye(330,{gx:3,armR:{p:[[438,786],[510,900],[hx,hy]]},front:realHand(330-124,1062,4,1.25,1,FSK,FSKS,{bend:20})+
     g(`translate(${hx} ${hy}) scale(1.7) rotate(4)`,leviathanAxe())+gripFist(hx,hy,4,1,FSK,FSKS,1.7)});
  s+=scaleAt(330,1700,.98,fy);
  s+=kN({head:{gx:-3},L:{u:14,f:30,hand:'open',k:1.1},R:{u:-16,f:-12,hand:'fist'}},790,1720,1120,T);
  s+=chip(T,90.4,330,430,'FAYE','guerrera');
  s+=chip2(T,91.5,700,520,'HACHA LEVIATÁN','',320);
  return cam(s,1.0+.04*eio(t/3.2),540,1100);
});
// ---------- S20b a son; Loki → Atreus ----------
function soldierCard(){return g('translate(0 40)',face(1.1,{skin:'#d8a27c',shade:'#b78261',hair:'bald',helmet:'sparta',smile:true,cloth:'#a8302c'}))}
shot(92.62,98.48,(T,t)=>{
  let s=bgNorse()+snowA(T,8,40);
  const cx=380;
  const fy=faye(cx,{gx:4,eyes:'down',armL:{p:[[cx-108,786],[cx-130,900],[cx-40,980]]},armR:{p:[[cx+108,786],[cx+120,910],[cx+40,960]]},
    front:babyBundle(cx-90,930,1.05,{eyesOpen:T>93.3,hairC:'#7a4a2a',rot:-6})+realHand(cx-40,982,-70,1.15,-1,FSK,FSKS,{bend:30,tuck:true})+realHand(cx+40,960,70,1.15,1,FSK,FSKS,{bend:30,tuck:true})});
  s+=scaleAt(cx,1700,.96,fy);
  s+=kN({head:{gx:-3},L:{u:12,f:-168,front:true,hand:'axe'},R:{u:-40,f:76,fLen:100,hand:'fist'}},810,1720,1100,T);
  s+=chip(T,92.8,560,560,'TU HIJO','');
  // name board
  if(T>93.3){const k=popS(T,93.3,.3);let b=rect(-230,-70,460,300,'#f3e6c8',5,18)+`<text x="0" y="-12" text-anchor="middle" font-family="Lilita,sans-serif" font-size="44" fill="#3c2a1e">SU NOMBRE</text>`;
    b+=`<text x="0" y="66" text-anchor="middle" font-family="Lilita,sans-serif" font-size="72" fill="#3c2a1e">LOKI</text>`;
    const sk=pr(T,95.3,.3);if(sk>0)b+=ln(`M-110 44 L${fx(-110+220*ei(sk))} 40`,'#e85a18',14);
    if(T>96.1)b+=g(`translate(0 170) scale(${eback(pr(T,96.1,.3)).toFixed(3)})`,`<text x="0" y="0" text-anchor="middle" font-family="Lilita,sans-serif" font-size="80" fill="#d8312a" stroke="#120b08" stroke-width="6" paint-order="stroke">ATREUS</text>`);
    s+=g(`translate(540 300) scale(${k.toFixed(3)})`,b);}
  s+=card(T,97.1,840,560,7,soldierCard(),'SOLDADO','sonriente',200,200);
  return cam(s,1.0+.04*eio(t/5.8),540,1100);
});
// ---------- S21 Faye dies; to the peak ----------
function fayeCard(){return g('translate(0 30)',face(1.0,{skin:FSK,shade:FSKS,hairC:'#c07a3a',longHair:true,cloth:'#4a6a5a',eyeC:'#3a5a4a',browC:'#8a4a2a'}))}
function mountainPeak(T){let s=o('M120 1260 L540 420 L960 1260 Z','#8b9bb6',6)+o('M430 640 L540 420 L650 640 L600 610 L540 660 L480 610 Z','#eef3f8',5);
  s+=ln('M540 420 L540 340','#3a2a20',6)+o('M540 340 L600 360 L540 380 Z','#c4302a',3);return s}
shot(98.48,103.24,(T,t)=>{
  let s=`<defs><linearGradient id="skP" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a5a7a"/><stop offset="1" stop-color="#c3cfdc"/></linearGradient></defs>`+rect(0,0,1080,1920,'url(#skP)');
  s+=mountainPeak(T)+o('M-40 1300 C300 1260 700 1290 1120 1270 L1120 1960 L-40 1960 Z','#e6edf4',5);
  for(const [x,h] of [[60,420],[1020,460]]) s+=snowPine(x,1460,h,h*.6);
  s+=kN({head:{gx:3},L:{u:14,f:10,hand:'fist'},R:{u:-14,f:-30,hand:'open',k:1.05}},640,1720,1080,T);
  // ash pouch hanging from your belt hand
  s+=scaleAt(320,1720,.72,atreus(320,{gx:3}));
  if(T<100.6){const fk=pr(T,99.4,1.0);s+=`<g opacity="${(1-fk).toFixed(2)}">`+card(T,98.5,540,560,-5,fayeCard(),'FAYE','muere',240,240)+'</g>';}
  s+=chip2(T,100.2,540,240,'SU ÚLTIMO DESEO','esparcir sus cenizas',360);
  s+=stamp(T,102.6,780,560,'LA CIMA','#d8312a',-6,64);
  return cam(s,1.0+.04*eio(t/4.7),540,1000);
});
// ---------- S22a Baldur ----------
function baldurCard(){return g('translate(0 30)',face(1.0,{skin:'#e6c4a4',hairC:'#d8b060',beard:150,cloth:'#5a5a60',eyeC:'#4a6a8a'}))}
function freyaCard(){return g('translate(0 30)',face(1.0,{skin:'#f0d2b4',hairC:'#e8c870',longHair:true,paint:'#3a6a8a',cloth:'#3a5a3a',eyeC:'#4a6a8a'}))}
shot(103.24,108.38,(T,t)=>{
  let s=bgNorse()+rect(0,0,1080,1920,'#1a2030',0,0,'opacity=".25"');
  const hit=pr(T,107.72,.35),rec=hit>0?Math.sin(Math.min(1,hit)*Math.PI)*1:0;
  const [sx,sy]=shake(T,107.72,18,.4);
  s+=g(`rotate(${fx(-10*rec)} 640 1720)`,kN({head:{gx:-3,tilt:hit>0?8:0},L:{u:14,f:-168,front:true,hand:'axe'},R:{u:-30,f:-40,hand:'fist'}},680,1720,1080,T));
  if(T>107.5){const k=eo(pr(T,107.5,.22));const fxp=lerp(-200,600,k);
    s+=limbN([[-80,1180],[fxp-170,1010],[fxp,950]],[52,44,36],'#e6c4a4',5,'#c49e7e')+ln(`M${fx(fxp-260)} 1060 L${fx(fxp-200)} 1030 M${fx(fxp-240)} 1080 L${fx(fxp-180)} 1048`,'#3a6a9a',6)+poseFistAt(fxp,950);}
  s+=card(T,103.3,270,520,-6,baldurCard(),'BALDUR','hijo de Freya',220,220);
  s+=card(T,104.4,800,440,6,freyaCard(),'FREYA','diosa que te ayuda',200,200);
  s+=stamp(T,106.4,300,760,'NO SIENTE NADA','#d8312a',-7,52);
  s+=flash(T,107.72,.25,'#fff');
  return cam(s,1.02+.03*eio(t/5),540,1050,sx,sy);
});
function poseFistAt(x,y){return g(`translate(${x} ${y}) scale(2.4)`,o('M-16 -20 C0 -26 20 -22 26 -8 C30 6 24 20 8 22 C-8 24 -20 16 -22 2 C-24 -10 -22 -16 -16 -20 Z','#e6c4a4',2.2)+ln('M4 -22 C10 -10 10 8 4 20 M16 -16 C22 -4 22 10 16 18','#a07a5a',1.6)+o('M-18 -6 C-8 -12 4 -10 8 -2 C2 2 -10 4 -18 2 Z','#d4b090',1.8))}
// ---------- S22b Mímir ----------
function mimirFace(){return face(1.0,{skin:'#d6b494',shade:'#b49274',hairC:'#c0602a',beard:170,beardC:'#c0602a',horns:true,eyeC:'#3a8ad0',cloth:'#4a3a2a'})}
shot(108.38,110.52,(T,t)=>{
  let s=bgNorse()+rect(0,0,1080,1920,'#203020',0,0,'opacity=".25"');
  s+=o('M640 1700 C660 1300 640 900 660 300 L960 300 C940 900 960 1300 1000 1700 Z','#5a4030',6)+ln('M720 400 C710 800 720 1200 700 1650 M900 400 C890 800 900 1200 940 1650','#3e2a1e',5);
  s+=g('translate(810 880) scale(1.5)',mimirFace());
  for(const y of [1110,1190]) s+=ln(`M620 ${y} C700 ${y+40} 920 ${y-30} 1020 ${y+10}`,'#3e2a1e',22)+ln(`M620 ${y} C700 ${y+40} 920 ${y-30} 1020 ${y+10}`,'#6a4a34',12);
  s+=kN({head:{gx:3},L:{u:14,f:-168,front:true,hand:'axe'},R:{u:-14,f:-10,hand:'fist'}},300,1720,1040,T);
  s+=chip2(T,108.4,800,520,'MÍMIR','el más sabio',300);
  s+=bubble(T,109.1,800,380,'¡CÓRTAME LA CABEZA!',-60,90,40);
  return cam(s,1.0+.04*eio(t/2.1),540,1000);
});
// ---------- S22c Faye was a giant (mural) ----------
shot(110.52,112.38,(T,t)=>{
  let s=wallStone('#7a7672');
  s+=o('M540 300 C460 300 430 360 440 420 C450 470 490 500 540 500 C590 500 630 470 640 420 C650 360 620 300 540 300 Z','#c0602a',4,OUT,'opacity=".85"');
  s+=o('M430 520 C500 500 580 500 650 520 L760 1240 L320 1240 Z','#3a6a5a',4,OUT,'opacity=".85"')+ln('M600 330 C680 420 690 560 660 700','#c07a3a',18,'opacity=".85"');
  s+=ln('M440 560 L300 820 M640 560 L800 760','#c0a080',30,'opacity=".85"');
  for(const [x,y] of [[200,1220],[880,1220],[760,1240]]) s+=circ(x,y-60,14,'#8a3a2a',0,OUT,'opacity=".8"')+ln(`M${x} ${y-46} L${x} ${y}`,'#8a3a2a',10,'opacity=".8"');
  s+=o('M-40 1440 L1120 1440 L1120 1960 L-40 1960 Z','#4a4440',5);
  s+=kN({head:{gx:0,gy:-4},L:{u:10,f:6,hand:'axeDown',rot:182},R:{u:-14,f:-10,hand:'fist'}},360,1760,820,T);
  s+=scaleAt(720,1760,.6,atreus(720,{gx:0}));
  s+=chip2(T,110.6,540,200,'FAYE ERA UNA GIGANTE','',400);
  return cam(s,1.0+.05*eio(t/1.9),540,900);
});
// ---------- S23 Fimbulvetr, Thor and Odin, Ragnarök ----------
function thorCard(){return g('translate(0 30)',face(1.0,{skin:'#e0b090',hairC:'#c0502a',beard:170,beardC:'#c0502a',cloth:'#3a3a40',eyeC:'#4a6a8a'}))}
function odinCard(){return g('translate(0 30)',face(1.0,{skin:'#d6bca4',hairC:'#e8e8ea',beard:180,beardC:'#e8e8ea',eyepatch:true,hat:'#2a2a34',cloth:'#2a2a34',eyeC:'#4a6a8a'}))}
shot(112.38,118.06,(T,t)=>{
  let s=bgNorse()+rect(0,0,1080,1920,'#c8d4e4',0,0,'opacity=".45"')+snowA(T,13,160)+snowA(T,17,120);
  s+=kN({head:{gx:0},legs:[8,-8],L:{u:30,f:-150,front:true,hand:'axe',rot:-30},R:{u:-30,f:-60,hand:'fist'}},540,1740,1000,T);
  s+=title(540,260,96,'FIMBULVETR','#eaf2fa',14,`opacity="${cl((T-113)/.3).toFixed(2)}"`);
  s+=card(T,114.1,250,560,-6,thorCard(),'THOR','',200,200);
  s+=card(T,114.74,830,560,6,odinCard(),'ODÍN','',200,200);
  if(T>115.4){const k=popS(T,115.4,.3);let b=rect(-260,-60,520,190,'#f3e6c8',5,18)+`<text x="0" y="-4" text-anchor="middle" font-family="Lilita,sans-serif" font-size="40" fill="#3c2a1e">RAGNAROK</text>`;
    b+=`<text x="0" y="80" text-anchor="middle" font-family="Lilita,sans-serif" font-size="64" fill="#3c2a1e">LO EVITAS</text>`;
    const sk=pr(T,116.9,.3);if(sk>0)b+=ln(`M-170 58 L${fx(-170+340*ei(sk))} 54`,'#e85a18',14);
    s+=g(`translate(540 890) scale(${k.toFixed(3)})`,b);}
  s+=stamp(T,117.2,560,1050,'LO EMPIEZAS','#d8312a',-7,64);
  return cam(s,1.0+.03*eio(t/5.7),540,1000);
});
// ---------- S24 Asgard burns ----------
function asgard(T){let s='';for(const [x,w,h] of [[120,120,560],[300,160,760],[520,200,920],[760,150,700],[940,130,520]]){
  s+=o(`M${x-w/2} 1300 L${x-w/2} ${1300-h} L${x} ${1300-h-120} L${x+w/2} ${1300-h} L${x+w/2} 1300 Z`,'#c89a3a',5)+f(`M${x+w/6} ${1300-h} L${x+w/2} ${1300-h} L${x+w/2} 1300 L${x+w/6} 1300 Z`,'#9a6a1e','opacity=".6"');
  for(let i=0;i<3;i++) s+=rect(x-14,1300-h+60+i*140,28,60,'#3a2a14',3,6);}return s}
shot(118.06,121.60,(T,t)=>{
  let s=`<defs><linearGradient id="ags" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a1018"/><stop offset="1" stop-color="#d0602a"/></linearGradient></defs>`+rect(0,0,1080,1920,'url(#ags)');
  s+=asgard(T)+fireA(T,1320,-40,1160,420,6)+embersA(T,61,90,'#ffc060',-1,140);
  s+=o('M-40 1300 L1120 1300 L1120 1960 L-40 1960 Z','#3a1e14',5);
  s+=kN({head:{gx:0,gy:-2},legs:[6,-6],L:{u:22,f:24,hand:'axeDown',rot:196},R:{u:-28,f:-52,hand:'fist'}},540,1760,1060,T);
  s+=card(T,118.1,800,420,6,odinCard(),'ODÍN','',200,200);
  if(T>118.6) s+=g('translate(800 420) rotate(6)',ln('M-100 -100 L100 100 M100 -100 L-100 100','#d8312a',22,`opacity="${cl((T-118.6)/.15).toFixed(2)}"`));
  s+=chip2(T,119.2,280,300,'ASGARD ARDE','',300);
  s+=stamp(T,120.45,560,470,'NO MUERES','#2a8a3a',-6,70);
  return cam(s,1.0+.04*eio(t/3.5),540,1000);
});
// ---------- S25 another mural: a god of hope ----------
shot(121.60,124.68,(T,t)=>{
  let s=wallStone('#7a7672');
  const ml=g('translate(540 360) scale(1.1)',`<g opacity=".85">`+o('M0 0 C-50 0 -64 40 -60 80 C-56 120 -30 140 0 140 C30 140 56 120 60 80 C64 40 50 0 0 0 Z','#e4dbd1',4)+ln('M14 0 L14 140','#c4302a',10)+o('M-90 160 L90 160 L120 520 L-120 520 Z','#6a4a32',4)+ln('M-90 180 L-200 340 M90 180 L200 340','#e4dbd1',28)+`</g>`);
  s+=`<defs><radialGradient id="hpm"><stop offset="0" stop-color="#bfe8ff" stop-opacity=".8"/><stop offset="1" stop-color="#4ab0ff" stop-opacity="0"/></radialGradient></defs>`+circ(540,560,360,'url(#hpm)');
  s+=ml;
  for(let i=0;i<6;i++){const x=200+i*136;s+=circ(x,1010,16,'#8a3a2a',0,OUT,'opacity=".8"')+o(`M${x-20} 1030 L${x+20} 1030 L${x+30} 1090 L${x-30} 1090 Z`,'#8a3a2a',0,OUT,'opacity=".8"')}
  s+=o('M-40 1440 L1120 1440 L1120 1960 L-40 1960 Z','#4a4440',5);
  s+=kN({head:{gx:0,gy:-4},L:{u:14,f:-168,front:true,hand:'axe'},R:{u:-62,f:-128,hand:'open',k:1.15,thumb:1}},540,1760,760,T);
  s+=chip2(T,121.7,540,200,'OTRO MURAL DE FAYE','',380);
  s+=g(`translate(540 1560) scale(${eback(pr(T,123.9,.35)).toFixed(3)})`,title(0,0,84,'UN DIOS DE','#fbf6ec',14)+title(0,92,100,'ESPERANZA','#6ac8ff',14));
  return cam(s,1.0+.05*eio(t/3.1),540,900);
});
// ---------- S26 let Atreus go ----------
shot(124.68,126.14,(T,t)=>{
  let s=bgNorse()+snowA(T,23,60);
  const w=eio(pr(T,124.7,1.4));
  s+=scaleAt(lerp(700,820,w),1600,lerp(.62,.5,w),atreus(lerp(700,820,w),{gx:-3,mouth:'smile'}));
  const wave=Math.sin(T*9)*8;
  s+=kN({head:{gx:3},L:{u:14,f:-168,front:true,hand:'axe'},R:{u:-120+wave,f:-160+wave,hand:'open',k:1.15,thumb:1}},360,1740,1080,T);
  s+=chip2(T,124.8,700,700,'DEJAS IR A ATREUS','',360);
  return cam(s,1.0+.03*eio(t/1.4),540,1000);
});
// ---------- S27 Valhalla ----------
shot(126.14,129.10,(T,t)=>{
  let s=`<defs><linearGradient id="vh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a2410"/><stop offset="1" stop-color="#c88a3a"/></linearGradient></defs>`+rect(0,0,1080,1920,'url(#vh)');
  for(const x of [100,300,780,980]) s+=rect(x-40,300,80,1300,'#8a5a2a',5,6)+rect(x-50,280,100,40,'#c89a3a',4,6);
  for(const [x,y] of [[200,700],[880,700],[200,1100],[880,1100]]) s+=circ(x,y,60,'#a8782e',5)+circ(x,y,24,'#e0b040',4);
  s+=`<defs><radialGradient id="vg2"><stop offset="0" stop-color="#ffe9a0" stop-opacity=".8"/><stop offset="1" stop-color="#ffe9a0" stop-opacity="0"/></radialGradient></defs>`+circ(540,900,500,'url(#vg2)');
  s+=o('M-40 1600 L1120 1600 L1120 1960 L-40 1960 Z','#4a2e14',5);
  s+=kN({head:{gx:0,gy:2},L:{u:12,f:8,hand:'axeDown',rot:184},R:{u:-12,f:-8,hand:'fist'}},540,1740,1100,T);
  s+=chip2(T,126.4,540,240,'VALHALLA','',300);
  s+=g(`translate(540 420) scale(${eback(pr(T,127.9,.35)).toFixed(3)})`,title(0,0,90,'ACEPTAS SER','#fbf6ec',14)+title(0,110,120,'DIOS DE LA GUERRA','#FE482B',14,'textLength="980" lengthAdjust="spacingAndGlyphs"'));
  return cam(s,1.0+.04*eio(t/3),540,1000);
});
// ---------- S28 closing: father and son ----------
shot(129.10,137.80,(T,t)=>{
  let s=bgNorse()+snowA(T,29,70);
  const cx=380,fy=1720,h=1120;
  const AR=mkArm(1,-26,-2);const hp=f2s(add(AR.wr,dirA(AR.fAng),6),cx,fy,h);
  const kk=cl((fy-hp[1]+8)/438,.6,.95),kc=hp[0]+62*kk;   // kid's shoulder right under your palm
  s+=scaleAt(kc,fy,kk,atreus(kc,{gx:-3}));
  s+=kN({head:{gx:3},L:{u:12,f:-168,front:true,hand:'axe'},R:{u:-26,f:-2,hand:'palm',k:1.2}},cx,fy,h,T);
  const L=(txt,at,i)=>{const k=pr(T,at,.3);if(k<=0)return '';return g(`translate(80 ${300+i*120}) scale(${eback(k).toFixed(3)})`,circ(30,-16,30,'#5ac85a',4)+ln('M14 -16 L26 -2 L46 -32','#fff',8)+title(0,0,0,'')+`<text x="80" y="0" font-family="Lilita,sans-serif" font-size="60" fill="#fbf6ec" stroke="#120b08" stroke-width="12" paint-order="stroke">${txt}</text>`)};
  s+=title(540,180,72,'NADA MAL PARA UN BEBÉ','#fbf6ec',14,`opacity="${cl((T-129.1)/.3).toFixed(2)}"`);
  s+=L('MATASTE UN PANTEÓN',131.96,0)+L('LO PERDISTE TODO ×2',133.5,1)+L('APRENDISTE A SER PAPÁ',135.5,2);
  s+=rect(0,0,1080,1920,'#000',0,0,`opacity="${cl((T-137.1)/.6).toFixed(2)}"`);
  return cam(s,1.0+.06*eio(t/8.7),540,1100);
});
