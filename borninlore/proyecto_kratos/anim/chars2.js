// ===== gods & extras (screen space) =====
function flameTongues(cx,cy,w,h,T,seed=1,cols=['#c44518','#e87828','#ffd056']){
  let s='';const n=7;
  for(let L=0;L<3;L++){let d=`M${cx-w/2} ${cy}`;const sc=1-L*.28;
    for(let i=0;i<n;i++){const x0=cx-w/2+w*i/n,x1=cx-w/2+w*(i+1)/n,m=(x0+x1)/2;const hh=h*sc*(.65+.35*Math.abs(Math.sin(i*1.7+seed)))*(1+.12*Math.sin(T*9+i*2+seed));
      d+=` C${x0+(x1-x0)*.2} ${cy-hh*.5} ${m-(x1-x0)*.2} ${cy-hh} ${m} ${cy-hh} C${m+(x1-x0)*.2} ${cy-hh} ${x1-(x1-x0)*.2} ${cy-hh*.5} ${x1} ${cy}`}
    d+=' Z';s+=L==0?o(d,cols[0],4.5):f(d,cols[L])}
  return s}
// Ares (borninlore k_022/k_065): bald, burning hair + burning beard, glowing eyes, bare chest,
// dark spiked pauldrons and a black cape. Upper body; mountains hide the rest.
function ares(cx,cy,k,T,o2={}){
  const SKN='#b0744c',SKS='#8a5636',PA='#2a2226',PAH='#3e3438',CAPE='#1c1618';
  let s='';const P=(x,y)=>[cx+x*k,cy+y*k];const pp=(...a)=>a.map(q=>`${fx(q[0])} ${fx(q[1])}`).join(' ');
  s+=o(`M${pp(P(-200,140))} C${pp(P(-300,400),P(-320,600),P(-330,760))} L${pp(P(330,760))} C${pp(P(320,600),P(300,400),P(200,140))} Z`,CAPE,5);
  s+=g(`translate(${cx} ${cy}) scale(${k})`,flameTongues(0,-58,150,120,T,1));
  const torso=`M${pp(P(-80,96))} C${pp(P(-160,104),P(-210,130),P(-214,200))} C${pp(P(-210,300),P(-180,360),P(-170,420))} L${pp(P(-160,760))} L${pp(P(160,760))} L${pp(P(170,420))} C${pp(P(180,360),P(210,300),P(214,200))} C${pp(P(210,130),P(160,104),P(80,96))} Z`;
  s+=o(torso,SKN,5)+clip(uid('at'),torso,f(`M${pp(P(30,90),P(260,90),P(260,780),P(50,780))} Z`,SKS,'opacity=".5"')+
    ln(`M${pp(P(-150,250))} C${pp(P(-100,300),P(-40,300),P(-6,280))} M${pp(P(6,280))} C${pp(P(40,300),P(100,300),P(150,250))}`,'#5a3020',5)+
    ln(`M${pp(P(0,290),P(0,520))} M${pp(P(-40,380))} C${pp(P(-20,388),P(20,388),P(40,380))} M${pp(P(-40,450))} C${pp(P(-20,458),P(20,458),P(40,450))}`,'#5a3020',4));
  for(const sg of [-1,1]){const p=P(sg*180,150);
    s+=o(`M${p[0]-80*k} ${p[1]+50*k} C${p[0]-90*k} ${p[1]-50*k} ${p[0]+90*k} ${p[1]-50*k} ${p[0]+80*k} ${p[1]+50*k} Z`,PA,5);
    for(const sx of [-50,0,50]) s+=o(`M${p[0]+(sx-14)*k} ${p[1]-26*k} L${p[0]+(sx+sg*10)*k} ${p[1]-90*k} L${p[0]+(sx+14)*k} ${p[1]-26*k} Z`,'#8a8a8a',3.5);
    s+=ln(`M${p[0]-70*k} ${p[1]+10*k} C${p[0]-30*k} ${p[1]-24*k} ${p[0]+30*k} ${p[1]-24*k} ${p[0]+70*k} ${p[1]+10*k}`,PAH,6)}
  s+=o(`M${pp(P(-40,60),P(-44,112),P(44,112),P(40,60))} Z`,SKN,4);
  const hd=`M${pp(P(0,-90))} C${pp(P(-70,-90),P(-86,-40),P(-84,10))} C${pp(P(-82,60),P(-50,90),P(0,92))} C${pp(P(50,90),P(82,60),P(84,10))} C${pp(P(86,-40),P(70,-90),P(0,-90))} Z`;
  s+=o(hd,SKN,5)+clip(uid('ah'),hd,f(`M${pp(P(20,-100),P(100,-100),P(100,100),P(30,100))} Z`,SKS,'opacity=".55"'));
  // burning beard: a flame-shaped beard hanging from the cheeks
  const w=Math.sin(T*8)*4,w2=Math.cos(T*7)*5;
  const bd=`M${pp(P(-78,20))} C${pp(P(-84,90),P(-60,150),P(-30+w,200))} L${pp(P(-18,170))} L${pp(P(0+w2,232))} L${pp(P(18,170))} L${pp(P(34-w,204))} C${pp(P(62,150),P(84,90),P(78,20))} C${pp(P(50,50),P(-50,50),P(-78,20))} Z`;
  s+=o(bd,'#e2581c',4.5)+clip(uid('ab'),bd,f(`M${pp(P(-46,60))} C${pp(P(-40,120),P(-16,160),P(0+w2*.6,196))} C${pp(P(16,160),P(40,120),P(46,60))} Z`,'#ffa830')+f(`M${pp(P(-20,80))} C${pp(P(-14,120),P(0,140),P(0,160))} C${pp(P(0,140),P(14,120),P(20,80))} Z`,'#ffe070'));
  s+=ln(`M${pp(P(-22,58))} C${pp(P(-8,64),P(8,64),P(22,58))}`,'#4a1a10',4);
  s+=o(`M${pp(P(-62,-22),P(-12,-6),P(-14,4),P(-64,-12))} Z`,'#3a2018',0)+o(`M${pp(P(62,-22),P(12,-6),P(14,4),P(64,-12))} Z`,'#3a2018',0);
  for(const ex of [-36,36]){const e=P(ex,14);s+=ell(e[0],e[1],22*k,12*k,'#ffb030',0,OUT,'opacity=".35"')+ell(e[0],e[1],14*k,7*k,'#ffd24a',2.5)}
  if(o2.arm) s+=o2.arm(P,k);
  return s;
}
// Athena: pale goddess with golden helmet and spear (ghostly glow). Upper body.
function athena(cx,cy,k,T,o2={}){
  const SK1='#eef2f6',SKS1='#c8d4e0',GLD='#e0b040',GLDD='#a87818',DR='#f6f2ea',DRS='#d8d2c4';
  let s='';const P=(x,y)=>[cx+x*k,cy+y*k];const pp=(...a)=>a.map(q=>`${fx(q[0])} ${fx(q[1])}`).join(' ');
  s+=`<defs><radialGradient id="athG"><stop offset="0" stop-color="#fff2b0" stop-opacity=".75"/><stop offset="1" stop-color="#fff2b0" stop-opacity="0"/></radialGradient></defs>`+ell(cx,cy+80*k,300*k,380*k,'url(#athG)',0);
  s+=o(`M${pp(P(-170,140))} C${pp(P(-260,400),P(-270,600),P(-280,760))} L${pp(P(280,760))} C${pp(P(270,600),P(260,400),P(170,140))} Z`,'#2a4a8a',5);
  // spear held upright in her right hand (viewer-left)
  const sx=P(-170,0)[0];
  s+=o(`M${sx-6*k} ${P(0,-330)[1]} L${sx+6*k} ${P(0,-330)[1]} L${sx+6*k} ${P(0,760)[1]} L${sx-6*k} ${P(0,760)[1]} Z`,'#8a6a3a',4)+o(`M${sx} ${P(0,-420)[1]} L${sx+22*k} ${P(0,-340)[1]} L${sx} ${P(0,-320)[1]} L${sx-22*k} ${P(0,-340)[1]} Z`,GLD,4);
  const torso=`M${pp(P(-70,90))} C${pp(P(-140,100),P(-190,130),P(-190,200))} L${pp(P(-160,720))} L${pp(P(160,720))} L${pp(P(190,200))} C${pp(P(190,130),P(140,100),P(70,90))} Z`;
  s+=o(torso,DR,5)+clip(uid('ath'),torso,f(`M${pp(P(20,90),P(220,90),P(220,740),P(40,740))} Z`,DRS,'opacity=".6"')+o(`M${pp(P(-120,170))} C${pp(P(-60,150),P(60,150),P(120,170))} L${pp(P(100,330))} C${pp(P(40,350),P(-40,350),P(-100,330))} Z`,GLD,4)+ln(`M${pp(P(-110,360))} C${pp(P(-40,380),P(40,380),P(110,360))}`,GLDD,7));
  // arms: spear arm bent up to the shaft, other arm resting forward
  const shL=P(-150,150),elL=P(-200,330),hL=[sx,P(0,300)[1]];
  s+=limbN([shL,elL,hL],[34*k,28*k,22*k],SK1,4.5);
  s+=g(`rotate(0)`,poleGrip(hL[0],hL[1],1.5*k,1,SK1,SKS1));
  const shR=P(150,150),elR=P(190,340),hR=P(130,470);
  s+=limbN([shR,elR,hR],[34*k,28*k,22*k],SK1,4.5);
  s+=realHand(hR[0],hR[1],60,1.6*k,-1,SK1,SKS1,{bend:24,tuck:true});
  for(const sg of [-1,1]){const p=P(sg*150,140);s+=o(`M${p[0]-60*k} ${p[1]+30*k} C${p[0]-60*k} ${p[1]-40*k} ${p[0]+60*k} ${p[1]-40*k} ${p[0]+60*k} ${p[1]+30*k} Z`,GLD,4)}
  // neck + head + helmet
  s+=o(`M${pp(P(-30,50),P(-32,110),P(32,110),P(30,50))} Z`,SK1,4);
  const hd=`M${pp(P(0,-80))} C${pp(P(-60,-80),P(-72,-30),P(-70,10))} C${pp(P(-68,60),P(-40,88),P(0,90))} C${pp(P(40,88),P(68,60),P(70,10))} C${pp(P(72,-30),P(60,-80),P(0,-80))} Z`;
  s+=o(hd,SK1,4.5)+clip(uid('ahd'),hd,f(`M${pp(P(20,-90),P(90,-90),P(90,100),P(30,100))} Z`,SKS1,'opacity=".5"'));
  s+=o(`M${pp(P(-80,-10))} C${pp(P(-90,-110),P(90,-110),P(80,-10))} L${pp(P(60,-20))} C${pp(P(50,-60),P(-50,-60),P(-60,-20))} Z`,'#2a4a8a',4.5);
  s+=o(`M${pp(P(-20,-100))} C${pp(P(40,-190),P(140,-170),P(170,-90))} C${pp(P(120,-120),P(60,-120),P(20,-80))} Z`,'#e0b040',4)+ln(`M${pp(P(-80,-10))} L${pp(P(-74,50))} M${pp(P(80,-10))} L${pp(P(74,50))}`,'#2a4a8a',10);
  for(const ex of [-26,26]){const e=P(ex,14);s+=ell(e[0],e[1],10*k,6*k,'#fbf6ee',2.5)+circ(e[0],e[1]+1,4*k,'#5a7aa8')}
  s+=ln(`M${pp(P(-44,-6),P(-12,-2))} M${pp(P(12,-2),P(44,-6))}`,'#8a6a3a',3.4)+ln(`M${pp(P(-12,56))} C${pp(P(-4,60),P(4,60),P(12,56))}`,'#a06060',3.4)+ln(`M${pp(P(0,20),P(4,40),P(-2,42))}`,SKS1,3);
  return s;
}
function split(str,marker){const i=str.indexOf(marker);return [str.slice(0,i),str.slice(i)]}
// barbarian king: horned helmet, fur, hammer raised overhead (screen space, feet at fy)
function barbarian(cx,fy,k,T,o2={}){
  const SKN='#c48a66',SKS='#a06a4a',FUR='#6a4a32',FURD='#4a3220',TR='#4a3a2e';
  const P=(x,y)=>[cx+x*k,fy+y*k];const pp=(...a)=>a.map(q=>`${fx(q[0])} ${fx(q[1])}`).join(' ');
  let s='';
  const sw=o2.swing||0; // 0 = raised, 1 = swung down
  // hammer behind the head (haft through both fists)
  const hA=lerp(0,-70,sw);const hp=P(10,-1110);
  s+=g(`rotate(${hA} ${fx(hp[0])} ${fx(hp[1])})`,o(`M${pp(P(0,-1500),P(20,-1500),P(20,-980),P(0,-980))} Z`,'#6a4a2c',4)+o(`M${pp(P(-90,-1640),P(110,-1640),P(110,-1470),P(-90,-1470))} Z`,'#7a7a80',5)+f(`M${pp(P(20,-1636),P(106,-1636),P(106,-1474),P(20,-1474))} Z`,'#5a5a60','opacity=".6"')+ln(`M${pp(P(-90,-1560),P(110,-1560))}`,'#4a4a50',5));
  // legs
  for(const sg of [-1,1]){s+=limbN([P(sg*60,-470),P(sg*76,-240),P(sg*80,-50)],[54*k,44*k,38*k],TR,5);
    s+=o(`M${pp(P(sg*80-46,-120),P(sg*80+46,-120),P(sg*80+sg*70,0),P(sg*80-sg*50,0))} Z`,FUR,5)}
  // arms raised to the haft
  const hands=[P(4,-1060),P(16,-1150)];
  s+=limbN([P(-150,-870),P(-200,-1020),hands[0]],[50*k,40*k,32*k],SKN,5,SKS);
  s+=limbN([P(150,-870),P(190,-1040),hands[1]],[50*k,40*k,32*k],SKN,5,SKS);
  // torso + fur
  const tor=`M${pp(P(-170,-900))} C${pp(P(-60,-930),P(60,-930),P(170,-900))} L${pp(P(150,-460),P(-150,-460))} Z`;
  s+=o(tor,SKN,5)+clip(uid('bt'),tor,f(`M${pp(P(40,-940),P(200,-940),P(200,-440),P(60,-440))} Z`,SKS,'opacity=".5"')+ln(`M${pp(P(-100,-760))} C${pp(P(-50,-730),P(-10,-735),P(0,-750))} M${pp(P(0,-750))} C${pp(P(10,-735),P(50,-730),P(100,-760))}`,'#7a4a30',4));
  s+=o(`M${pp(P(-190,-930))} C${pp(P(-120,-980),P(120,-980),P(190,-930))} L${pp(P(170,-820))} C${pp(P(80,-860),P(-80,-860),P(-170,-820))} Z`,FUR,5);
  for(let i=-160;i<=160;i+=40) s+=ln(`M${pp(P(i,-840),P(i+10,-810))}`,FURD,4);
  s+=o(`M${pp(P(-160,-500),P(160,-500),P(170,-440),P(-170,-440))} Z`,'#3a2a20',4)+circ(P(0,-470)[0],P(0,-470)[1],20*k,'#9a9a9a',3);
  s+=o(`M${pp(P(-150,-450),P(150,-450),P(160,-330),P(-160,-330))} Z`,FUR,5);
  // head, beard, horned helmet
  const hd=`M${pp(P(0,-1090))} C${pp(P(-62,-1090),P(-76,-1040),P(-74,-1000))} C${pp(P(-72,-950),P(-40,-920),P(0,-920))} C${pp(P(40,-920),P(72,-950),P(74,-1000))} C${pp(P(76,-1040),P(62,-1090),P(0,-1090))} Z`;
  s+=o(hd,SKN,5);
  s+=o(`M${pp(P(-74,-1010))} C${pp(P(-80,-930),P(-50,-860),P(0,-830))} C${pp(P(50,-860),P(80,-930),P(74,-1010))} C${pp(P(40,-980),P(-40,-980),P(-74,-1010))} Z`,'#6a3a1e',4.5);
  s+=ln(`M${pp(P(-24,-968))} C${pp(P(-8,-960),P(8,-960),P(24,-968))}`,'#2a120a',4);
  s+=o(`M${pp(P(-80,-1040))} C${pp(P(-80,-1120),P(80,-1120),P(80,-1040))} Z`,'#8a8a90',5);
  for(const sg of [-1,1]) s+=o(`M${pp(P(sg*70,-1070))} C${pp(P(sg*140,-1080),P(sg*170,-1140),P(sg*150,-1220))} C${pp(P(sg*140,-1160),P(sg*110,-1110),P(sg*76,-1100))} Z`,'#ece0c4',4);
  s+=o(`M${pp(P(-56,-1032),P(-14,-1016),P(-16,-1006),P(-58,-1022))} Z`,'#2a120a',0)+o(`M${pp(P(56,-1032),P(14,-1016),P(16,-1006),P(58,-1022))} Z`,'#2a120a',0);
  for(const ex of [-30,30]){const e=P(ex,-1002);s+=ell(e[0],e[1],9*k,7*k,'#fbf6ee',2.5)+circ(e[0],e[1],4*k,'#2a120a')}
  s+=poleGrip(hands[0][0],hands[0][1],1.7*k,-1,SKN,SKS)+poleGrip(hands[1][0],hands[1][1],1.7*k,1,SKN,SKS);
  return s;
}
function bgBattle(T){
  let s=`<defs><linearGradient id="bsk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a1c34"/><stop offset=".55" stop-color="#8a4a48"/><stop offset="1" stop-color="#e09060"/></linearGradient></defs>`+rect(0,0,1080,1920,'url(#bsk)');
  for(const [x,y,rx,ry] of [[150,300,220,60],[700,240,260,70],[400,520,240,56],[950,560,200,50]]) s+=ell(x+Math.sin(T*.3+x)*10,y,rx,ry,'#5a3038',4,OUT,'opacity=".85"');
  return s;
}
function bgBattleGround(){
  let s=o('M-60 1260 L180 1080 L420 1200 L640 1040 L900 1180 L1140 1060 L1140 1400 L-60 1400 Z','#5a322c',5);
  s+=o('M-60 1320 L1140 1300 L1140 1960 L-60 1960 Z','#3a1e1c',5);
  for(const [x,y,a] of [[120,1420,-30],[860,1380,20],[700,1500,-60],[300,1460,50]]) s+=g(`rotate(${a} ${x} ${y})`,ln(`M${x-90} ${y} L${x+90} ${y}`,'#1b1210',10)+ln(`M${x-90} ${y} L${x+90} ${y}`,'#7a5234',5));
  return s;
}
// Zeus: white hair and beard, gold laurel, toga, lightning in his raised hand (upper body behind clouds/peaks)
function zeus(cx,cy,k,T,o2={}){
  const SK='#e2c0a0',SKS='#c09a78',TG='#f6f2ea',TGS='#d8d0c2',HR='#f4f4f6',HRS='#c8ccd6',GLD='#e0b040';
  let s='';const P=(x,y)=>[cx+x*k,cy+y*k];const pp=(...a)=>a.map(q=>`${fx(q[0])} ${fx(q[1])}`).join(' ');
  s+=`<defs><radialGradient id="zG"><stop offset="0" stop-color="#cfe6ff" stop-opacity=".7"/><stop offset="1" stop-color="#cfe6ff" stop-opacity="0"/></radialGradient></defs>`+ell(cx,cy+60*k,320*k,400*k,'url(#zG)',0);
  const torso=`M${pp(P(-80,96))} C${pp(P(-160,104),P(-210,130),P(-210,200))} L${pp(P(-170,760),P(170,760),P(210,200))} C${pp(P(210,130),P(160,104),P(80,96))} Z`;
  s+=o(torso,SK,5)+clip(uid('zt'),torso,f(`M${pp(P(30,90),P(260,90),P(260,780),P(50,780))} Z`,SKS,'opacity=".5"')+
    o(`M${pp(P(-230,90),P(-120,90))} C${pp(P(0,300),P(120,420),P(240,460))} L${pp(P(240,800),P(-240,800))} Z`,TG,5)+ln(`M${pp(P(-150,200))} C${pp(P(-40,380),P(80,470),P(220,520))} M${pp(P(-170,330))} C${pp(P(-60,480),P(60,560),P(210,600))}`,TGS,6));
  // raised arm (viewer-left) with lightning bolt
  const sh=P(-170,160),el=P(-280,40),hd=P(-250,-120);
  s+=limbN([sh,el,hd],[44*k,36*k,28*k],SK,5,SKS);
  const fl=.75+.25*Math.sin(T*30);
  s+=o(`M${pp(P(-240,-430),P(-200,-300),P(-236,-296),P(-196,-150),P(-260,-110),P(-250,-60),P(-300,-200),P(-262,-204),P(-300,-330))} Z`,'#fff6a0',4,OUT,`opacity="${fl.toFixed(2)}"`);
  s+=poleGrip(hd[0],hd[1],1.8*k,1,SK,SKS);
  // other arm resting forward
  const sh2=P(170,160),el2=P(220,340),h2=P(140,460);
  s+=limbN([sh2,el2,h2],[44*k,36*k,28*k],SK,5,SKS)+realHand(h2[0],h2[1],60,1.9*k,-1,SK,SKS,{bend:28,tuck:true});
  s+=o(`M${pp(P(-40,60),P(-44,112),P(44,112),P(40,60))} Z`,SK,4);
  // hair mane behind head
  s+=o(`M${pp(P(-96,-30))} C${pp(P(-130,40),P(-120,120),P(-80,150))} L${pp(P(80,150))} C${pp(P(120,120),P(130,40),P(96,-30))} C${pp(P(90,-120),P(-90,-120),P(-96,-30))} Z`,HR,5);
  const hdp=`M${pp(P(0,-90))} C${pp(P(-70,-90),P(-86,-40),P(-84,10))} C${pp(P(-82,60),P(-50,90),P(0,92))} C${pp(P(50,90),P(82,60),P(84,10))} C${pp(P(86,-40),P(70,-90),P(0,-90))} Z`;
  s+=o(hdp,SK,5)+clip(uid('zh'),hdp,f(`M${pp(P(20,-100),P(100,-100),P(100,100),P(30,100))} Z`,SKS,'opacity=".5"'));
  s+=o(`M${pp(P(-86,-10))} C${pp(P(-70,-90),P(70,-90),P(86,-10))} C${pp(P(50,-60),P(-50,-60),P(-86,-10))} Z`,HR,4);
  const bd=`M${pp(P(-82,10))} C${pp(P(-96,120),P(-60,220),P(0,260))} C${pp(P(60,220),P(96,120),P(82,10))} C${pp(P(50,60),P(-50,60),P(-82,10))} Z`;
  s+=o(bd,HR,4.5)+clip(uid('zb'),bd,ln(`M${pp(P(-40,90))} C${pp(P(-44,150),P(-30,200),P(-10,240))} M${pp(P(30,90))} C${pp(P(34,150),P(24,200),P(10,240))}`,HRS,4));
  s+=ln(`M${pp(P(-26,62))} C${pp(P(-10,56),P(10,56),P(26,62))}`,'#6a5a5a',4);
  s+=o(`M${pp(P(-64,-22),P(-14,-10),P(-14,-2),P(-64,-12))} Z`,HRS,3)+o(`M${pp(P(64,-22),P(14,-10),P(14,-2),P(64,-12))} Z`,HRS,3);
  for(const ex of [-36,36]){const e=P(ex,14);s+=ell(e[0],e[1],22*k,12*k,'#bfe0ff',0,OUT,'opacity=".45"')+ell(e[0],e[1],13*k,7*k,'#eef8ff',2.5)}
  for(let i=-3;i<=3;i++){const p=P(i*24,-74+Math.abs(i)*6);s+=ell(p[0],p[1],14*k,8*k,GLD,2.5,OUT,`transform="rotate(${i*20} ${fx(p[0])} ${fx(p[1])})"`)}
  return s;
}
// Thanatos: dark god of death, big black wings, pale skull face, red eyes
function thanatos(cx,cy,k,T){
  let s='';const P=(x,y)=>[cx+x*k,cy+y*k];const pp=(...a)=>a.map(q=>`${fx(q[0])} ${fx(q[1])}`).join(' ');
  const fl=Math.sin(T*2)*20;
  for(const sg of [-1,1]){let w=`M${pp(P(sg*120,160))} C${pp(P(sg*300,-120+fl),P(sg*520,-200+fl),P(sg*620,-60+fl))}`;
    for(let i=0;i<5;i++) w+=` L${pp(P(sg*(600-i*90),60+i*70+fl*.5),P(sg*(560-i*90),20+i*70+fl*.5))}`;
    w+=` L${pp(P(sg*160,420))} Z`;s+=o(w,'#1a1622',5)+ln(`M${pp(P(sg*140,200))} C${pp(P(sg*300,0+fl),P(sg*450,-80+fl),P(sg*600,-60+fl))}`,'#3a3446',6)}
  const torso=`M${pp(P(-70,90))} C${pp(P(-150,100),P(-200,130),P(-200,200))} L${pp(P(-150,760),P(150,760),P(200,200))} C${pp(P(200,130),P(150,100),P(70,90))} Z`;
  s+=o(torso,'#3a3644',5)+o(`M${pp(P(-180,170))} C${pp(P(-60,200),P(60,200),P(180,170))} L${pp(P(160,760),P(-160,760))} Z`,'#22202a',4);
  const hd=`M${pp(P(0,-80))} C${pp(P(-60,-80),P(-72,-30),P(-70,10))} C${pp(P(-68,60),P(-40,88),P(0,92))} C${pp(P(40,88),P(68,60),P(70,10))} C${pp(P(72,-30),P(60,-80),P(0,-80))} Z`;
  s+=o(`M${pp(P(-30,50),P(-32,110),P(32,110),P(30,50))} Z`,'#8a8a96',4)+o(hd,'#c8c4cc',5);
  for(const sg of [-1,1]) s+=o(`M${pp(P(sg*50,-60))} C${pp(P(sg*110,-110),P(sg*120,-170),P(sg*96,-220))} C${pp(P(sg*90,-160),P(sg*70,-120),P(sg*30,-76))} Z`,'#1a1622',4);
  for(const ex of [-26,26]){const e=P(ex,6);s+=ell(e[0],e[1],18*k,14*k,'#1a1218',0)+ell(e[0],e[1],7*k,5*k,'#ff3020',0)+ell(e[0],e[1],16*k,12*k,'#ff3020',0,OUT,'opacity=".25"')}
  s+=ln(`M${pp(P(-26,58),P(26,58))} M${pp(P(-16,52),P(-16,66))} M${pp(P(0,52),P(0,66))} M${pp(P(16,52),P(16,66))}`,'#1a1218',3.5)+f(`M${pp(P(-6,26),P(6,26),P(0,40))} Z`,'#1a1218');
  return s;
}
// generic portrait bust for polaroid cards: face at (0,0), shoulders to y~200
function face(k,op={}){
  const SK=op.skin||'#e6c4a4',SKS=op.shade||'#c49e7e',HC=op.hairC||'#c8a050',BC=op.beardC||HC;
  const P=(x,y)=>[x*k,y*k];const pp=(...a)=>a.map(q=>`${fx(q[0])} ${fx(q[1])}`).join(' ');
  let s='';
  s+=o(`M${pp(P(-170,260))} C${pp(P(-170,170),P(-120,130),P(-40,120))} L${pp(P(40,120))} C${pp(P(120,130),P(170,170),P(170,260))} Z`,op.cloth||'#5a4a3a',5);
  if(op.cape) s+=o(`M${pp(P(-170,260))} C${pp(P(-170,170),P(-120,130),P(-60,124))} L${pp(P(-30,260))} Z M${pp(P(170,260))} C${pp(P(170,170),P(120,130),P(60,124))} L${pp(P(30,260))} Z`,op.cape,4);
  s+=o(`M${pp(P(-34,60),P(-36,130),P(36,130),P(34,60))} Z`,SK,4);
  if(op.longHair) s+=o(`M${pp(P(-84,-20))} C${pp(P(-110,60),P(-100,140),P(-80,180))} L${pp(P(80,180))} C${pp(P(100,140),P(110,60),P(84,-20))} Z`,HC,4.5);
  const hd=`M${pp(P(0,-86))} C${pp(P(-64,-86),P(-80,-36),P(-78,10))} C${pp(P(-76,60),P(-46,92),P(0,94))} C${pp(P(46,92),P(76,60),P(78,10))} C${pp(P(80,-36),P(64,-86),P(0,-86))} Z`;
  s+=o(hd,SK,4.5)+clip(uid('fc'),hd,f(`M${pp(P(20,-96),P(96,-96),P(96,100),P(30,100))} Z`,SKS,'opacity=".45"')+(op.paint?f(`M${pp(P(-70,-4),P(70,-4),P(70,14),P(-70,14))} Z`,op.paint,'opacity=".7"'):''));
  if(op.hair!=='bald') s+=o(`M${pp(P(-82,0))} C${pp(P(-86,-80),P(-40,-100),P(0,-100))} C${pp(P(40,-100),P(86,-80),P(82,0))} C${pp(P(60,-50),P(-60,-50),P(-82,0))} Z`,HC,4);
  if(op.beard) s+=o(`M${pp(P(-78,10))} C${pp(P(-84,110),P(-50,op.beard),P(0,op.beard+20))} C${pp(P(50,op.beard),P(84,110),P(78,10))} C${pp(P(50,60),P(-50,60),P(-78,10))} Z`,BC,4.5);
  s+=op.smile?o(`M${pp(P(-24,52))} C${pp(P(-12,72),P(12,72),P(24,52))} Z`,'#6a2a1e',3):ln(`M${pp(P(-20,58),P(20,58))}`,'#4a2a1a',3.5);
  for(const ex of [-30,30]){const e=P(ex,8);
    if(op.eyepatch&&ex<0){s+=ell(e[0],e[1],18*k,14*k,'#1a1410',0)+ln(`M${pp(P(-80,-30),P(80,-50))}`,'#1a1410',4);continue}
    s+=ell(e[0],e[1],10*k,7*k,'#fbf6ee',2.5)+circ(e[0],e[1],4.5*k,op.eyeC||'#3a2a1a')}
  s+=ln(`M${pp(P(-48,-14),P(-14,-8))} M${pp(P(14,-8),P(48,-14))}`,op.browC||'#3a2a1a',4);
  if(op.horns) for(const sg of [-1,1]) s+=o(`M${pp(P(sg*60,-70))} C${pp(P(sg*110,-110),P(sg*120,-160),P(sg*100,-200))} C${pp(P(sg*96,-150),P(sg*80,-120),P(sg*40,-86))} Z`,'#ece0c4',4);
  if(op.helmet==='sparta') s+=o(`M${pp(P(-86,10))} C${pp(P(-96,-110),P(96,-110),P(86,10))} L${pp(P(60,10),P(56,-30),P(-56,-30),P(-60,10))} Z`,'#c8963e',4.5)+o(`M${pp(P(-20,-96))} C${pp(P(-30,-170),P(60,-200),P(120,-150))} C${pp(P(80,-150),P(40,-130),P(20,-96))} Z`,'#c4302a',4);
  if(op.hat) s+=o(`M${pp(P(-150,-40))} C${pp(P(-60,-60),P(60,-60),P(150,-40))} C${pp(P(80,-70),P(60,-200),P(0,-210))} C${pp(P(-60,-200),P(-80,-70),P(-150,-40))} Z`,op.hat,4.5);
  return s;
}
function headBaldur(){ // blond hair bun + short beard over the Deimos skull
  return headDeimos({gx:1.5})+g('translate(640 158) scale(1.22) translate(-640 -158)',
    o('M 594 96 C 586 40 694 40 686 96 C 676 66 610 66 594 96 Z','#d8b060',2.4)+circ(640,46,12,'#d8b060',2.4)+
    o('M 598 124 C 606 170 674 170 682 124 C 660 146 620 146 598 124 Z','#d8b060',2.2));
}
