// ---------- S1 hook (approved K3 still, animated) ----------
shot(0,3.25,(T,t)=>{
  let s=bgHook();
  s+=g(`translate(${TX} ${TY}) scale(${S})`,breathe(kratosFigure(),T));
  s+=fireA(T,1920,-50,460,260,1)+fireA(T+.3,1918,-10,420,190,3)+fireA(T+.6,1920,660,480,260,2)+fireA(T+.9,1918,700,440,190,4);
  s+=embersA(T,5,26,'#ffc070',-1,90,300,1750);
  s+=chip(T,1.4,540,180,'KRATOS','de God of War');
  s+=badge(T,2.3,'GOD OF WAR');
  return cam(s,1+.06*eio(t/3.25),540,900);
});
// ---------- S2 baby in Sparta ----------
function cradle(x,y,K=1){ return g(`translate(${x} ${y}) scale(${K}) translate(${-x} ${-y})`,cradle0(x,y))}
function cradle0(x,y){ // wooden cradle standing on the floor (rockers touch y)
  let s=o(`M${x-230} ${y-60} C${x-200} ${y-10} ${x+200} ${y-10} ${x+230} ${y-60}`,'none',0);
  s+=o(`M${x-250} ${y-6} C${x-120} ${y+14} ${x+120} ${y+14} ${x+250} ${y-6} L${x+240} ${y+8} C${x+120} ${y+30} ${x-120} ${y+30} ${x-240} ${y+8} Z`,'#7a4e2c',4.5);
  s+=o(`M${x-200} ${y-200} L${x+200} ${y-200} L${x+180} ${y-30} L${x-180} ${y-30} Z`,'#a8703e',5);
  s+=f(`M${x+40} ${y-196} L${x+196} ${y-196} L${x+178} ${y-34} L${x+30} ${y-34} Z`,'#8a5a30','opacity=".5"');
  s+=o(`M${x-170} ${y-30} L${x-150} ${y+4} L${x-120} ${y+4} L${x-130} ${y-30} Z M${x+170} ${y-30} L${x+150} ${y+4} L${x+120} ${y+4} L${x+130} ${y-30} Z`,'#7a4e2c',4);
  s+=ln(`M${x-180} ${y-120} H${x+180}`,'#7a4e2c',4)+circ(x,y-120,18,'#d4a24a',3.5)+f(`M${x} ${y-132} L${x-8} ${y-110} H${x-3} L${x} ${y-120} L${x+3} ${y-110} H${x+8} Z`,'#5a3420');
  return s;
}
shot(3.25,9.75,(T,t)=>{
  let s=bgInterior();
  const rock=Math.sin(T*2.4)*1.6;
  s+=g(`rotate(${rock.toFixed(2)} 540 1500)`,babyCradle(T));
  s+=chip2(T,3.7,440,1000,'TÚ','a los 0 años',220);
  s+=checklist(T,300,330,'LO QUE TIENES',[{t:'ESPADAS',at:5.0,strike:5.55},{t:'GLORIA',at:6.15,strike:6.75},{t:'UN PAPÁ',at:7.4,strike:8.5}]);
  s+=badge(T,3.5,'ESPARTA');
  return cam(s,1.02+.04*eio(t/6.5),540,1100);
});
function babyCradle(T){return babyBundle(440,1190,1.5,{eyesOpen:T>4.1,hx:80,hy:-24,ha:200+Math.sin(T*6)*14})+cradle(540,1500,1.3)}
// ---------- S3 Calisto + Deimos (approved still, animated) ----------
function qCard(){return rect(-100,-100,200,200,'#3a3044')+o('M-60 100 C-60 30 -40 0 0 0 C40 0 60 30 60 100 Z','#1c1620',3)+circ(0,-30,40,'#1c1620',3)+`<text x="0" y="10" text-anchor="middle" font-family="Lilita,sans-serif" font-size="120" fill="#fbf6ec" stroke="#120b08" stroke-width="8" paint-order="stroke">?</text>`}
shot(9.75,17.35,(T,t)=>{
  let s=bgSparta();
  s+=f('M520 1650 C600 1636 780 1636 860 1652 C780 1668 600 1668 520 1650 Z','#a88456','opacity=".45"')+f('M200 1652 C260 1642 380 1642 440 1654 C380 1666 260 1666 200 1652 Z','#a88456','opacity=".45"');
  s+=breathe(calistoAndDeimos(),T,690,1640,.005);
  s+=breathe(childKratos(),T,320,1660,.006,1.3);
  if(T>15.6){const k=.5+.5*Math.sin((T-15.6)*7);s+=circ(608,838,58,'none',6,'#ff4a2a',`opacity="${(k*.8).toFixed(2)}"`)}
  s+=chip(T,9.95,690,450,'CALISTO','tu mamá');
  s+=chip(T,10.3,380,945,'TÚ','en Esparta');
  s+=card(T,11.5,880,250,6,qCard(),'TU PAPÁ','nadie te dice quién es',200,200);
  s+=stamp(T,13.3,870,240,'RECUÉRDALO','#d8312a',-10,50);
  s+=chip(T,15.5,330,760,'DEIMOS','tu hermanito');
  if(T>15.5) s+=ln('M472 770 C540 780 566 796 588 812','#fbf6ec',6)+ln('M472 770 C540 780 566 796 588 812','#1c1816',2.4);
  return cam(s,1+.05*eio(t/7.6),540,1000);
});
// ---------- S4a Agogé training ----------
function kidSpear(cx,T,ph){ // child thrusting a spear at the dummy (both hands on the shaft)
  const th=Math.max(0,Math.sin(ph));const dx=th*46;
  const hy=1318, hR=[cx-6+dx,hy+8], hF=[cx+96+dx,hy-2];
  const shaft=`M${cx-150+dx} ${hy+14} L${cx+420+dx} ${hy-12}`;
  let back=ln(shaft,'#1b1210',14)+ln(shaft,'#8a5e3a',8);
  const tip=[cx+420+dx,hy-12];
  back+=o(`M${tip[0]+56} ${tip[1]-2} L${tip[0]+8} ${tip[1]-16} L${tip[0]-6} ${tip[1]-8} L${tip[0]-6} ${tip[1]+6} L${tip[0]+8} ${tip[1]+12} Z`,'#b9b9b9',3.6);
  const armL={p:[[cx-60,1226],[cx-70,1318],hR]}, armR={p:[[cx+58,1222],[cx+70,1300],hF]};
  let s=kid({cx,legs:[14,-18],armL,armR,scar:0,tattoo:0,brows:'det',mouth:'flat',front:back+
    g(`rotate(-92 ${hR[0]} ${hR[1]})`,poleGrip(hR[0],hR[1],.95,-1))+g(`rotate(-92 ${hF[0]} ${hF[1]})`,poleGrip(hF[0],hF[1],.95,-1))});
  return {s,tipX:tip[0]+56};
}
function dummyAt(T,hits){let w=0;for(const h of hits){const k=T-h;if(k>0&&k<.6)w+=Math.sin(k*30)*10*(1-k/.6)}
  return g(`rotate(${w.toFixed(2)} 976 1690)`,o('M968 1690 L968 1360 L984 1360 L984 1690 Z','#7a5234',4)+o('M912 1420 L1040 1420 L1040 1440 L912 1440 Z','#7a5234',4)+ell(976,1330,52,64,'#e2c477',4.5)+ln('M944 1300 L1008 1360 M1008 1300 L944 1360','#a88a3e',4))}
shot(17.35,19.85,(T,t)=>{
  let s=bgSpartaND();
  // cover the static dummy with sky/wall-safe redraw by drawing ours on top of sand patch
  const ph=(T-17.35)*Math.PI/0.7-0.4;
  const K=kidSpear(420,T,ph);
  s+=dummyAt(T,[17.7,18.4,19.1]);
  s+=f('M220 1660 C300 1646 460 1646 540 1662 C460 1676 300 1676 220 1660 Z','#a88456','opacity=".45"');
  s+=K.s;
  s+=chip2(T,17.6,420,900,'TÚ','de niño',220);
  s+=chip2(T,19.05,700,560,'LA AGOGÉ','escuela de guerra espartana',360);
  return cam(s,1.22-.06*eio(t/2.5),620,1300);
});

function bgSpartaND(){const b=bgSparta();return b.slice(0,b.indexOf('<path d="M968 1690'))}

// ---------- S4b Ares + Athena take Deimos ----------
shot(19.85,25.45,(T,t)=>{
  const [sky,rest]=split(bgSpartaND(),'<path d="M-60 1150 L140 900');
  let s=sky;
  const dk=eo(pr(T,19.85,.6));
  s+=rect(0,0,1080,1920,'#2a0c14',0,0,`opacity="${(dk*.55).toFixed(2)}"`);
  // gods rise behind the mountains
  const ra=eo(pr(T,19.9,.9)), rb=eo(pr(T,21.9,.9));
  const palm=[610,868];
  const aresArm=()=>{const P=(x,y)=>[300+x*1.25,480+y*1.25];const sh=P(180,200),el=[520,1000],wr=[548,900];
      return limbN([sh,el,wr],[56,44,34],'#b0744c',5,'#8a5636')+realHand(wr[0],wr[1],-80,2.3,-1,'#b0744c','#8a5636',{bend:-6});};
  s+=g(`translate(0 ${fx((1-ra)*500)})`,ares(300,480,1.25,T));
  s+=g(`translate(0 ${fx((1-rb)*500)})`,athena(900,560,1.0,T));
  s+=rest;
  s+=rect(0,0,1080,1920,'#2a0c14',0,0,`opacity="${(dk*.25).toFixed(2)}"`);
  s+=g(`translate(0 ${fx((1-ra)*700)})`,aresArm());
  // Deimos carried from the sand into Ares' palm
  const lk=eio(pr(T,22.8,1.4));
  const dx=lerp(640,palm[0],lk), dy=lerp(1660,palm[1],lk), sc=lerp(.55,.34,lk);
  if(lk>0) s+=`<defs><linearGradient id="beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd890" stop-opacity=".0"/><stop offset="1" stop-color="#ffd890" stop-opacity=".55"/></linearGradient></defs>`+f(`M${dx-60} ${dy-200} L${dx+60} ${dy-200} L${dx+90} ${dy} L${dx-90} ${dy} Z`,'url(#beam)',`opacity="${(1-lk*.7).toFixed(2)}"`);
  s+=g(`translate(${fx(dx)} ${fx(dy)}) scale(${fx(sc,3)}) translate(-320 -1660)`,kid({cx:320,tattoo:1,brows:'sad',mouth:'open',tun:'#ece2cf',tunS:'#cfc3ad',hem:'#b33a2c',armL:{p:[[260,1226],[200,1180],[170,1110]]},armR:{p:[[378,1222],[440,1180],[470,1110]]}}));
  // little Kratos reaching up
  const ky=0;
  s+=kid({cx:230,tattoo:0,brows:'sad',mouth:'open',gx:3,armL:{p:[[170,1226],[150,1320],[160,1400]]},armR:{p:[[288,1222],[350,1150],[400,1080]]},
    front:realHand(400,1080,-140,1.0,-1,TAN,TANS,{bend:8})});
  s+=chip(T,19.95,300,140,'ARES','el dios de la guerra');
  s+=chip(T,21.95,860,140,'ATENEA','diosa de la sabiduría');
  s+=chip2(T,23.9,640,1010,'DEIMOS','el marcado de una profecía',340);
  if(T>19.85&&T<20.25) s+=flash(T,19.85,.4,'#ffe0c0');
  return cam(s,1+.04*eio(t/5.6),540,900);
});
