// ===== S13–S17: Greek ending =====
function bgDungeon(){let s=rect(0,0,1080,1920,'#2a1c1c');
  for(let y=0;y<1500;y+=110) for(let x=(y/110%2)*70-70;x<1080;x+=140) s+=rect(x+4,y+4,132,102,'#3a2826',3,6);
  s+=o('M-40 1500 L1120 1500 L1120 1960 L-40 1960 Z','#1e1414',5);
  for(const x of [120,960]) s+=fireA(0,1500,x-60,120,140,x)+rect(x-14,1300,28,200,'#4a3a30',4);
  return s;}
// ---------- S13 Deimos alive ----------
shot(61.90,66.72,(T,t)=>{
  let s=bgDungeon();
  if(T<65.44){
    const acc=eo(pr(T,63.9,.35));
    const dm=kDeimos({legs:[4,-6],dhead:{angry:T>63.6,gx:2.5,tilt:-3},L:{u:14,f:10,hand:'fist'},R:{u:-lerp(16,80,acc),f:-lerp(12,92,acc),hand:'fist'}});
    s+=place(breathe(dm,T),270,1720,920);
    s+=place(breathe(kGreek({legs:[2,-2],head:{gx:-3},L:{u:16,f:12,hand:'blade',chain:true},R:{u:-14,f:-10,hand:'blade',chain:true}}),T,640,708,.006,1.4),830,1720,960);
    s+=chip2(T,62.1,270,560,'DEIMOS','tu hermanito · vivo',300);
    s+=bubble(T,64.1,330,420,'¡NUNCA VINISTE!',120,90,50);
    return cam(s,1.03+.04*eio(t/3.5),540,1100);
  }
  // pelean juntos: side by side, guard up
  s=rect(0,0,1080,1920,'#3a1410')+embersA(T,21,70,'#ffb060',-1,120);
  for(let i=0;i<5;i++){const x=80+i*230;s+=o(`M${x-70} 1500 C${x-70} 1200 ${x+70} 1200 ${x+70} 1500 Z`,'#120808',0)+circ(x,1150,52,'#120808')+ell(x-16,1146,8,4,'#ff4a30')+ell(x+16,1146,8,4,'#ff4a30')}
  s+=o('M-40 1640 L1120 1640 L1120 1960 L-40 1960 Z','#1e0c0a',5);
  s+=place(kDeimos({legs:[8,-4],dhead:{angry:true,gx:-2},L:{u:44,f:150,hand:'fist'},R:{u:-22,f:-70,hand:'fist'}}),280,1760,880);
  s+=place(kGreek({legs:[4,-8],head:{gx:2},L:{u:22,f:40,hand:'blade',chain:true},R:{u:-34,f:-130,hand:'bladeUp',rot:160}}),810,1760,920);
  s+=flash(T,65.44,.3,'#ffd080');
  s+=chip2(T,65.6,540,330,'PELEAN JUNTOS','',320);
  return cam(s,1.0+.05*eio((T-65.44)/1.3),540,1100);
});
// ---------- S14 Thanatos ----------
shot(66.72,71.44,(T,t)=>{
  let s=rect(0,0,1080,1920,'#1c1824')+embersA(T,5,50,'#9a90b0',-1,40);
  s+=g(`translate(0 ${fx((1-eo(pr(T,66.8,.9)))*500)})`,thanatos(540,520,1.05,T));
  s+=o('M-60 1260 L200 1120 L460 1220 L700 1100 L960 1220 L1140 1140 L1140 1960 L-60 1960 Z','#120e18',5);
  const dk=pr(T,68.3,1.2);
  if(dk<1){s+=`<g opacity="${(1-dk).toFixed(2)}">`+place(kDeimos({legs:[4,-4],dhead:{gx:3},L:{u:12,f:8,hand:'fist'},R:{u:-12,f:-8,hand:'fist'}}),330,1720,880)+'</g>';}
  if(dk>0) s+=embersA(T,31,Math.round(90*Math.min(1,dk*2)),'#e8e0ff',-1,160,900,1700);
  s+=place(breathe(kGreek({legs:[3,-3],head:{gx:-3,tilt:4},L:{u:14,f:12,hand:'blade',chain:true},R:{u:-14,f:-12,hand:'blade',chain:true}}),T),790,1720,960);
  s+=chip2(T,66.9,540,170,'TÁNATOS','dios de la muerte',300);
  s+=stamp(T,69.7,540,880,'EL MARCADO ERAS TÚ','#d8312a',-6,62);
  return cam(s,1.0+.04*eio(t/4.7),540,1000);
});
// ---------- S15 Zeus kills you, you come back ----------
shot(71.44,74.28,(T,t)=>{
  let s=`<defs><linearGradient id="stm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c2440"/><stop offset="1" stop-color="#4a5a7a"/></linearGradient></defs>`+rect(0,0,1080,1920,'url(#stm)');
  s+=g(`translate(0 ${fx((1-eo(pr(T,71.5,.6)))*400)})`,zeus(560,470,.95,T));
  s+=o('M-60 1240 L240 1060 L520 1180 L800 1040 L1140 1200 L1140 1960 L-60 1960 Z','#2a3048',5)+o('M-60 1560 L1140 1540 L1140 1960 L-60 1960 Z','#1c2034',5);
  if(T<72.74) s+=place(breathe(kGreek({legs:[4,-4],head:{gx:0,gy:-3},L:{u:24,f:40,hand:'blade',chain:true},R:{u:-24,f:-40,hand:'blade',chain:true}}),T),540,1760,900);
  else if(T<73.5){const k=eo(pr(T,72.74,.4));s+=`<g opacity="${(1-k*.85).toFixed(2)}">`+place(kGreek({legs:[4,-4],head:{gx:0,gy:-3},L:{u:24,f:40,hand:'blade',chain:true},R:{u:-24,f:-40,hand:'blade',chain:true}}),540,1760,900)+'</g>';
    s+=o('M520 300 L600 700 L540 700 L640 1100 L500 640 L560 640 Z','#fff8b0',5,OUT,`opacity="${(1-k).toFixed(2)}"`);}
  else {const k=eo(pr(T,73.5,.6));s+=fireA(T,1960,140,800,300,9)+place(kGreek({legs:[4,-4],head:{gx:0,gy:-4},L:{u:30,f:150,hand:'bladeUp',rot:190},R:{u:-30,f:-150,hand:'bladeUp',rot:170}}),540,1760+lerp(700,0,k),900);}
  s+=flash(T,72.74,.45,'#fff8d0');
  s+=chip2(T,71.6,540,170,'ZEUS','rey del Olimpo',300);
  if(T<73.5) s+=stamp(T,72.8,540,1500,'TE MATA','#d8312a',-8,70);
  s+=chip2(T,73.55,820,640,'VUELVES','del Inframundo',300);
  return cam(s,1.0+.04*eio(t/2.8),540,1000);
});
// ---------- S16 Athena dies; Zeus is your father ----------
function zeusCard(T){return g('translate(0 40)',zeus(0,0,.52,T))}
shot(74.28,79.10,(T,t)=>{
  let s=bgOlympus(T)+rect(0,0,1080,1920,'#1a1430',0,0,'opacity=".55"');
  const fd=pr(T,75.0,2.0);
  s+=`<g opacity="${(1-fd*.8).toFixed(2)}">`+athena(540,620,1.05,T)+'</g>';
  s+=embersA(T,41,Math.round(80*fd),'#fff2b0',-1,90,300,1300);
  s+=chip2(T,74.4,540,240,'ATENEA','muere protegiéndote',340);
  // the "?" card from the baby scene flips to Zeus
  const fl=pr(T,77.0,.35);const sx=Math.abs(Math.cos(fl*Math.PI));
  if(T>76.4){const p=popS(T,76.4,.3);s+=g(`translate(540 1250) scale(${(p*Math.max(.02,sx)).toFixed(3)} ${p.toFixed(3)}) rotate(-4)`,rect(-170,-190,340,400,'#fbf6ec',5,10)+(fl<.5?g('scale(1.4)',qCard()):clip(uid('zc'),'M-150 -170 L150 -170 L150 150 L-150 150 Z',rect(-150,-170,300,320,'#9cc0de')+zeusCard(T)))+`<text x="0" y="190" text-anchor="middle" font-family="Lilita,sans-serif" font-size="44" fill="#120b08">${fl<.5?'TU PAPÁ':'ZEUS'}</text>`)}
  s+=stamp(T,77.4,560,1530,'ES TU PAPÁ','#d8312a',-7,76);
  return cam(s,1.0+.04*eio(t/4.8),540,1000);
});
// ---------- S17 Olympus falls, Hope ----------
shot(79.10,83.00,(T,t)=>{
  let s=bgOlympus(T)+rect(0,0,1080,1920,'#a8301c',0,0,'opacity=".35"');
  const c=eio(pr(T,79.3,1.6));
  s=s.replace(/<g><\/g>/,'');
  for(const [x,a] of [[230,-1],[820,1]]) s+=g(`rotate(${fx(a*c*24)} ${x} 1560)`,o(`M${x-36} 760 L${x-36} 1560 L${x+36} 1560 L${x+36} 760 Z`,'#e6dccd',5)+ln(`M${x-36} 1000 L${x+20} 1060 M${x+36} 1300 L${x-10} 1340`,'#8a7a70',4));
  for(let i=0;i<10;i++){const x=80+i*100,y=lerp(-200,1500,cl((T-79.4-i*.13)/1.4));s+=g(`rotate(${i*37+T*90} ${x} ${fx(y)})`,rect(x-30,y-22,60,44,'#d6cdc4',4,4))}
  const hope=pr(T,81.62,.5);
  const kr=kGreek({legs:[4,-4],head:{gx:0},L:{u:lerp(20,38,hope),f:lerp(30,118,hope),hand:hope>0?'palm':'blade',chain:true,k:1.3},R:{u:-lerp(20,38,hope),f:-lerp(30,118,hope),hand:hope>0?'palm':'blade',chain:true,k:1.3}});
  s+=place(breathe(kr,T),540,1720,980);
  if(hope>0){s+=`<defs><radialGradient id="hp"><stop offset="0" stop-color="#bfe8ff" stop-opacity=".95"/><stop offset="1" stop-color="#4ab0ff" stop-opacity="0"/></radialGradient></defs>`+circ(540,1010,lerp(40,330,eo(hope)),'url(#hp)');
    s+=embersA(T,51,60,'#bfe8ff',-1,140,600,1300);}
  s+=chip2(T,79.2,540,220,'DESTRUYES EL OLIMPO','',380);
  s+=chip2(T,81.7,540,420,'LA ESPERANZA','la liberas',320);
  return cam(s,1.0+.03*eio(t/3.9),540+Math.sin(T*30)*4*(T<81),1000);
});
