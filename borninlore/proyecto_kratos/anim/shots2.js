// ---------- S5 scar + tattoo close-up ----------
function nightRed(){return `<defs><radialGradient id="nr" cx=".5" cy=".42" r=".8"><stop offset="0" stop-color="#8a3a3c"/><stop offset=".6" stop-color="#4a1c2a"/><stop offset="1" stop-color="#22101a"/></radialGradient></defs>`+rect(0,0,1080,1920,'url(#nr)')}
function deimosCard(){return g('scale(1.25) translate(-320 -1112)',kid({cx:320,tattoo:1,brows:'flat',mouth:'smile',tun:'#ece2cf',tunS:'#cfc3ad',hem:'#b33a2c'}))}
shot(25.45,31.85,(T,t)=>{
  let s=nightRed()+embersA(T,4,30,'#ffb080',-1,40);
  const sc=eo(pr(T,26.78,.18)), ta=eio(pr(T,28.3,1.1));
  const [sx,sy]=shake(T,26.78,16,.4);
  let b=kid({...kidArms(540),cx:540,scar:sc,tattoo:ta,brows:T>26.8?'det':'sad',mouth:T>26.8&&T<28?'open':'flat',gx:T>28?0:-2});
  s+=cam(b,2.75,540,1104,sx,-300+sy);
  // the slash streak
  const k=pr(T,26.7,.22);if(k>0&&k<1) s+=ln(`M${fx(lerp(300,380,k))} ${fx(lerp(560,640,k))} L${fx(lerp(380,760,k))} ${fx(lerp(640,1060,k))}`,'#fff4d0',lerp(26,4,k),`opacity="${(1-k).toFixed(2)}"`);
  s+=flash(T,26.78,.25,'#ffd0b0');
  s+=chip2(T,26.9,250,250,'CICATRIZ','de Ares',260);
  s+=card(T,28.0,860,300,7,deimosCard(),'DEIMOS','sus marcas',200,200);
  if(T>=30.0){s+=title(300,560,74,'NO ES MODA');const k2=pr(T,30.35,.25);if(k2>0)s+=ln(`M120 535 L${fx(120+370*ei(k2))} 532`,'#e85a18',14)}
  s+=stamp(T,30.7,560,720,'ES UNA PROMESA','#d8312a',-6,64);
  return s;
});
// ---------- S6 the years pass -> Spartan captain ----------
function spartanCaptain(T){
  const ex=(AL,AR)=>{const gp=add(AL.wr,dirA(AL.fAng),26);
    let e=o(`M${gp[0]-5} ${gp[1]-330} L${gp[0]+5} ${gp[1]-330} L${gp[0]+5} ${gp[1]+300} L${gp[0]-5} ${gp[1]+300} Z`,'#8a5e3a',2.4)+o(`M${gp[0]} ${gp[1]-392} L${gp[0]+13} ${gp[1]-346} L${gp[0]+6} ${gp[1]-328} L${gp[0]-6} ${gp[1]-328} L${gp[0]-13} ${gp[1]-346} Z`,'#c8c8c8',2.4);
    e+=poseFist(AL);
    const sc=add(AR.el,dirA(AR.fAng),62);
    e+=circ(sc[0],sc[1],112,'#b07a2e',3)+circ(sc[0],sc[1],94,'#d4a24a',2.4)+f(`M${sc[0]} ${sc[1]-60} L${sc[0]-46} ${sc[1]+54} L${sc[0]-24} ${sc[1]+54} L${sc[0]} ${sc[1]-10} L${sc[0]+24} ${sc[1]+54} L${sc[0]+46} ${sc[1]+54} Z`,'#8a2c2a')+f(`M${sc[0]} ${sc[1]-112} A112 112 0 0 1 ${sc[0]} ${sc[1]+112} Z`,'#7a5418','opacity=".3"');
    return e};
  return kGreek({tan:1,cape:true,legs:[3,-3],head:{gx:0},L:{u:24,f:60,hand:'none'},R:{u:-22,f:-58,hand:'none'},extra:ex});
}
shot(31.85,37.42,(T,t)=>{
  let s=bgSparta();
  if(T<34.4){
    const age=Math.round(lerp(6,20,eio(pr(T,31.9,2.4))));
    s+=breathe(kid(Object.assign(kidArms(540),{cx:540,scar:1,tattoo:1,brows:T>33?'flat':'det',mouth:'smile'})),T,540,1660);
    s+=title(540,460,150,`${age} AÑOS`,'#fbf6ec',16);
    s+=chip2(T,33.0,540,880,'¿EL NIÑO TIERNO?','',380);
    return cam(s,1.1+.08*eio(t/2.5),540,1250);
  }
  s+=place(breathe(spartanCaptain(T),T),540,1700,1180);
  s+=flash(T,34.4,.4);
  s+=stamp(T,34.5,560,250,'YA NO EXISTE','#d8312a',-7,70);
  s+=chip2(T,35.75,250,420,'CAPITÁN','espartano · ese eres tú',320);
  return cam(s,1.0+.04*eio((T-34.4)/3),540,1000);
});
// ---------- S7 home: Lysandra + Calliope ----------
shot(37.42,40.74,(T,t)=>{
  let s=bgInterior({wx:420,wy:360});
  const FY=1720;
  s+=place(breathe(kGreek({tan:1,legs:[2,-2],head:{gx:2},L:{u:16,f:12,hand:'fist'},R:{u:-14,f:-8,hand:'fist'}}),T),250,FY,1150);
  // Lysandra holds Calliope's hand
  const lys=woman({cx:800,dress:'#e4ecef',dressS:'#c4d0d6',trim:'#3a6a8a',sash:'#3a6a8a',hair:'long',hairC:'#4a2a1a',eyes:'open',gx:-3,
    armL:{p:[[690,786],[668,926],[660,1062]]},armR:{p:[[910,786],[930,920],[900,1020]]},
    front:realHand(660,1062,4,1.25,1,TAN,TANS,{bend:20})+realHand(900,1020,30,1.25,-1,TAN,TANS,{bend:30,tuck:true})});
  s+=g(`translate(800 ${FY}) scale(.92) translate(-800 -1660)`,lys);
  const kc=575;
  const girl=kid({cx:kc,dress:true,hair:'girl',hairC:'#4a2a1a',tun:'#f2e6d0',tunS:'#d6c6aa',brows:'flat',mouth:'smile',gx:2,
    armL:{p:[[kc-60,1226],[kc-74,1310],[kc-70,1390]]},armR:{p:[[kc+58,1222],[kc+100,1150],[kc+116,1060]]},
    front:softHand(kc-70,1392,0,.9,1,TAN)});
  s+=g(`translate(${kc} ${FY}) scale(.76) translate(${-kc} -1660)`,girl);
  s+=chip(T,38.3,800,430,'LISANDRA','tu esposa');
  s+=chip(T,39.6,560,1060,'CALÍOPE','tu hija');
  s+=chip(T,37.6,250,420,'TÚ','en casa');
  return cam(s,1.0+.03*eio(t/3.3),540,1100);
});
// ---------- S8 barbarian defeats you, deal with Ares ----------
shot(40.74,45.30,(T,t)=>{
  let s=bgBattle(T);
  const ra=eo(pr(T,43.0,.8));
  if(ra>0) s+=g(`translate(0 ${fx((1-ra)*500)})`,ares(470,470,.85,T));
  s+=bgBattleGround();
  s+=barbarian(760,1720,.95,T,{swing:0});
  // you, on your knees behind the rubble: looking up, arm raised to the sky when you call Ares
  const up=eo(pr(T,42.5,.5));
  const L=up>0?{u:lerp(20,168,up),f:lerp(10,176,up),hand:'open',k:1.15,thumb:-1}:{u:20,f:10,hand:'fist'};
  const kr=kGreek({tan:1,noLegs:true,head:{gx:2,gy:-2,tilt:-6},L,R:{u:-20,f:-14,hand:'fist'}});
  s+=place(kr,360,2050,1080);
  // rubble in front (shields, rocks) hides your legs
  s+=o('M-40 1560 C80 1500 220 1520 300 1480 C400 1460 520 1520 600 1560 L620 1960 L-40 1960 Z','#4a2a22',5);
  s+=circ(140,1590,80,'#a8782e',4.5)+circ(140,1590,60,'#c8963e',3)+o('M380 1600 L520 1560 L560 1640 L420 1680 Z','#6a5a52',4);
  s+=chip(T,40.9,800,540,'REY BÁRBARO','te vence');
  s+=bubble(T,43.76,560,880,'¡MI VIDA ES TUYA!',-160,80,48);
  if(ra>0) s+=chip(T,43.2,200,240,'ARES','escucha');
  return cam(s,1.02+.05*eio(t/4.5),540,1100);
});
// ---------- S9 the Blades of Chaos ----------
shot(45.30,47.40,(T,t)=>{
  let s=`<defs><radialGradient id="rg9" cx=".5" cy=".5" r=".7"><stop offset="0" stop-color="#c44a1a"/><stop offset=".6" stop-color="#5a1a14"/><stop offset="1" stop-color="#1a0a0a"/></radialGradient></defs>`+rect(0,0,1080,1920,'url(#rg9)');
  s+=embersA(T,9,50,'#ffc060',-1,140);
  const k=eo(pr(T,45.4,.5));
  const kr=kGreek({tan:1,legs:[5,-5],head:{gx:0},L:{u:lerp(14,24,k),f:lerp(12,26,k),hand:T>45.5?'blade':'fist',chain:true},R:{u:-lerp(14,24,k),f:-lerp(12,26,k),hand:T>45.5?'blade':'fist',chain:true}});
  s+=place(breathe(kr,T),540,1720,1020);
  s+=fireA(T,1924,-40,420,220,3)+fireA(T,1924,700,420,220,4);
  s+=flash(T,45.5,.4,'#ffd080');
  s+=chip2(T,46.05,540,330,'ESPADAS DEL CAOS','encadenadas a tus brazos',380);
  return cam(s,1.0+.06*eio(t/2.1),540,1000);
});
// ---------- S10 burning villages, blind fury ----------
shot(47.40,51.90,(T,t)=>{
  let s=bgCenizas();
  const sw=Math.sin((T-47.4)*5.5);
  const kr=kGreek({tan:1,legs:[6,-6],head:{gx:-1,tilt:-4},L:{u:lerp(118,138,(sw+1)/2),f:lerp(150,175,(sw+1)/2),hand:'bladeUp',rot:lerp(165,195,(sw+1)/2)},R:{u:-22,f:-24,hand:'blade',chain:true}});
  const fury=T>48.74&&T<49.9;
  if(T<49.9){
    s+=place(kr,600,1720,960);
    if(fury) s+=rect(0,0,1080,1920,'#c4101a',0,0,`opacity="${(.18+.12*Math.sin(T*20)).toFixed(2)}"`);
    s+=chip2(T,47.5,540,330,'QUEMAS ALDEAS','',320);
    s+=ashFlakes(5,60,0,1800,'#ffb060',.7);
    return cam(s,1.04+.04*Math.sin(T*1.3),540,1000);
  }
  // the two you loved most: a quiet dissolve into ash (no violence shown)
  s=bgCenizas()+rect(0,0,1080,1920,'#000',0,0,'opacity=".45"');
  const dk=pr(T,50.6,1.2);
  const fam=g(`translate(460 1700) scale(.78) translate(-690 -1660)`,woman(Object.assign(womanArms(690),{cx:690,dress:'#e4ecef',dressS:'#c4d0d6',trim:'#3a6a8a',sash:'#3a6a8a',hair:'long',hairC:'#4a2a1a',eyes:'down',sad:true})))+
    g(`translate(700 1700) scale(.6) translate(-575 -1660)`,kid(Object.assign(kidArms(575),{cx:575,dress:true,hair:'girl',hairC:'#4a2a1a',tun:'#f2e6d0',tunS:'#d6c6aa',brows:'sad',mouth:'flat',eyesClosed:true})));
  s+=`<g opacity="${(1-dk).toFixed(2)}" filter="url(#none)">${fam}</g>`;
  s+=embersA(T,13,Math.round(120*dk),'#d8d0c8',-1,90,700,1700);
  s+=chip2(T,50.0,560,560,'LAS QUE MÁS AMABAS','',380);
  return cam(s,1.02,540,1100);
});
// ---------- S11 the ashes stick to you (approved cenizas still) ----------
shot(51.90,55.94,(T,t)=>{
  let s=bgCenizas();
  const k=eio(pr(T,52.1,1.6));
  s+=figureAt(1660,1180,540,breathe(tanify(kratosCenizas(),1-k),T));
  s+=embersA(T,3,Math.round(60+100*k),'#e0d8d0',1,50);
  s+=ashFlakes(9,40,0,1800,'#ffb060',.7);
  s+=popIn(T,53.9,540,190,nameTag(0,0,'EL FANTASMA','de Esparta'));
  if(T>54.45) s+=g(`translate(540 1520) scale(${eback(pr(T,54.45,.3)).toFixed(3)})`,title(0,0,96,'EL FANTASMA','#fbf6ec',16)+title(0,96,96,'DE ESPARTA','#FE482B',16));
  s+=cutBottom();
  return cam(s,1.0+.05*eio(t/4),540,900);
});
// ---------- S12 ten years, kill Ares, God of War ----------
function tally(T,at,x,y,n){let s='';for(let i=0;i<n;i++){const k=pr(T,at+i*.12,.1);if(k<=0)break;
  if(i%5==4) s+=ln(`M${x+(i-4)*36-10} ${y+70} L${x+(i)*36-26} ${y+10}`,'#fbf6ec',10);
  else s+=ln(`M${x+i*36} ${y} L${x+i*36} ${fx(y+80*k)}`,'#fbf6ec',10)}return s}
shot(55.94,59.95,(T,t)=>{
  let s=bgHook().replace(/<path d="M 260 1632 L 855 500[\s\S]*?Z"[^>]*\/>/,'');
  s=bgCenizas()+rect(0,0,1080,1920,'#1a1030',0,0,'opacity=".5"');
  s+=g(`translate(0 ${fx((1-eo(pr(T,56.9,.8)))*600)})`,athena(320,600,1.0,T));
  s+=place(breathe(kGreek({legs:[2,-2],head:{gx:-2.5},L:{u:16,f:14,hand:'blade',chain:true},R:{u:-16,f:-14,hand:'blade',chain:true}}),T),760,1720,1050);
  s+=title(540,190,110,'10 AÑOS','#fbf6ec',14);
  s+=tally(T,56.2,370,230,10);
  s+=card(T,58.1,830,450,6,g('translate(0 30)',ares(0,0,.62,T)),'ARES','',220,220);
  if(T>58.96){s+=g('translate(830 450) rotate(6)',ln('M-110 -110 L110 110 M110 -110 L-110 110','#d8312a',22,`opacity="${cl((T-58.96)/.15).toFixed(2)}"`))}
  s+=stamp(T,59.4,880,250,'LO HACES','#d8312a',-8,54);
  s+=chip(T,57.1,190,360,'ATENEA','te pide matar a Ares');
  return cam(s,1.0+.03*eio(t/4),540,1000);
});
function bgOlympus(T){
  let s=`<defs><linearGradient id="oly" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9cc0de"/><stop offset="1" stop-color="#f6efe0"/></linearGradient></defs>`+rect(0,0,1080,1920,'url(#oly)');
  for(const [x,y,r] of [[200,420,120],[880,360,140],[540,560,160]]) s+=ell(x+Math.sin(T*.4+x)*12,y,r*1.6,r*.5,'#fbf8f2',0,OUT,'opacity=".8"');
  const col=(x)=>o(`M${x} 700 L${x} 1560 L${x+70} 1560 L${x+70} 700 Z`,'#f2ece6',5)+f(`M${x+44} 704 L${x+66} 704 L${x+66} 1556 L${x+44} 1556 Z`,'#d6cdc4')+o(`M${x-14} 680 L${x+84} 680 L${x+84} 710 L${x-14} 710 Z`,'#e6dccd',4);
  s+=col(40)+col(970);
  s+=o('M-40 1560 L1120 1560 L1120 1960 L-40 1960 Z','#e6dccd',5)+ln('M0 1640 H1080 M0 1740 H1080','#c8bfb4',4);
  s+=o('M540 1560 L470 1960 L610 1960 Z','#a8302c',4);
  return s;
}
shot(59.95,61.90,(T,t)=>{
  let s=bgOlympus(T);
  s+=`<defs><radialGradient id="gold" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffe9a0" stop-opacity=".9"/><stop offset="1" stop-color="#ffe9a0" stop-opacity="0"/></radialGradient></defs>`+circ(540,980,520,'url(#gold)');
  for(let i=0;i<12;i++){const a=i*30+T*12;s+=g(`rotate(${fx(a)} 540 980)`,f('M540 980 L520 300 L560 300 Z','#fff6c0','opacity=".35"'))}
  const Sv=1.2,tx=540-640*Sv,ty=880-VIS_CROWN*Sv;
  s+=g(`translate(${fx(tx)} ${fx(ty)}) scale(${Sv})`,breathe(kratosCover(),T));
  s+=g(`translate(540 520) scale(${eback(pr(T,60.55,.35)).toFixed(3)})`,title(0,0,104,'DIOS DE','#fbf6ec',16)+title(0,110,130,'LA GUERRA','#FE482B',16));
  s+=flash(T,59.95,.3,'#fff6c0');
  return cam(s,1.0+.05*eio(t/2),540,1000);
});
