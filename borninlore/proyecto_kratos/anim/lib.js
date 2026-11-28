// ---------- timing / easing ----------
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const lerp=(a,b,t)=>a+(b-a)*t;
const eo=t=>1-Math.pow(1-cl(t),3);
const ei=t=>Math.pow(cl(t),3);
const eio=t=>{t=cl(t);return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2};
const eback=t=>{t=cl(t);const c1=1.70158,c3=c1+1;return 1+c3*Math.pow(t-1,3)+c1*Math.pow(t-1,2)};
const pr=(T,a,d)=>cl((T-a)/d);
const fx=(n,d=1)=>(+n).toFixed(d);
function cam(body,z,cx=540,cy=960,dx=0,dy=0){return `<g transform="translate(${fx(cx+dx)} ${fx(cy+dy)}) scale(${z.toFixed(4)}) translate(${-cx} ${-cy})">${body}</g>`}
function shake(T,at,amp=10,dur=.35){const k=pr(T,at,dur);if(k<=0||k>=1)return [0,0];const a=amp*(1-k);return [Math.sin(T*90)*a,Math.cos(T*77)*a*.7]}
function popS(T,at,d=.28){return eback(pr(T,at,d))}
function popIn(T,at,x,y,inner,d=.28){const s=popS(T,at,d);if(s<=0.001)return '';return `<g transform="translate(${fx(x)} ${fx(y)}) scale(${s.toFixed(3)})" opacity="${cl(s*1.4).toFixed(2)}">${inner}</g>`}
function fadeIn(T,at,inner,d=.3){const k=pr(T,at,d);if(k<=0)return '';return `<g opacity="${k.toFixed(2)}">${inner}</g>`}
function fadeOut(T,at,inner,d=.3){const k=1-pr(T,at,d);if(k<=0)return '';return `<g opacity="${k.toFixed(2)}">${inner}</g>`}
// name chip (approved nameTag), centred at 0,0 then popped at x,y
function chip(T,at,x,y,title,sub){return popIn(T,at,x,y,nameTag(0,0,title,sub))}
function chipW(title,sub,w){ // wider chip for long names
  const h=72; return rect(-w/2+5,-h/2+6,w,h,'#000',0,16,'opacity=".28"')+rect(-w/2,-h/2,w,h,'#fbf6ec',4.5,16)+
  `<text x="0" y="${sub?-4:10}" text-anchor="middle" font-family="Nunito,sans-serif" font-size="28" font-weight="900" fill="#1c1816" letter-spacing="1">${title}</text>`+
  (sub?`<text x="0" y="22" text-anchor="middle" font-family="Nunito,sans-serif" font-size="16" font-weight="800" fill="#4d3319">${sub}</text>`:'');}
function chip2(T,at,x,y,title,sub,w=320){return popIn(T,at,x,y,chipW(title,sub,w))}
// stamp: big rotated rubber stamp
function stamp(T,at,x,y,text,col='#d8312a',rot=-8,size=70){
  const k=pr(T,at,.22);if(k<=0)return '';const sc=lerp(1.5,1,eo(k)),r=lerp(rot-4,rot,eo(k));
  const w=text.length*size*0.62+60,h=size*1.45;
  return `<g transform="translate(${x} ${y}) rotate(${r}) scale(${sc.toFixed(3)})" opacity="${cl(k*2).toFixed(2)}">`+
   rect(-w/2,-h/2,w,h,'#fbf6ec',0,14,'opacity=".9"')+`<rect x="${-w/2+6}" y="${-h/2+6}" width="${w-12}" height="${h-12}" rx="10" fill="none" stroke="${col}" stroke-width="7"/>`+
   `<text x="0" y="${size*0.36}" text-anchor="middle" font-family="Lilita,sans-serif" font-size="${size}" fill="${col}" letter-spacing="2">${text}</text></g>`;}
// big Lilita title with stroke
function title(x,y,size,txt,col='#fbf6ec',sw=14,extra=''){return `<text x="${x}" y="${y}" text-anchor="middle" font-family="Lilita,sans-serif" font-size="${size}" fill="${col}" stroke="#120b08" stroke-width="${sw}" stroke-linejoin="round" paint-order="stroke" ${extra}>${txt}</text>`}
// parchment checklist (CJ-style): items appear and get struck
function checklist(T,x,y,head,items){ // items: [{t, at, strike}]
  let s=rect(-250,-60,500,90+items.length*86,'#000',0,18,'opacity=".3"').replace('x="-250"','x="-244"');
  s=rect(-256,-66,500,90+items.length*86,'#f3e6c8',5,18);
  s+=`<text x="-6" y="-8" text-anchor="middle" font-family="Lilita,sans-serif" font-size="48" fill="#3c2a1e">${head}</text>`;
  items.forEach((it,i)=>{const yy=60+i*86;const k=pr(T,it.at,.25);if(k<=0)return;
    let r=`<g opacity="${cl(k*1.5).toFixed(2)}" transform="translate(0 ${yy}) scale(${lerp(.85,1,eo(k)).toFixed(3)})">`;
    r+=circ(-196,0,22,'#f8dcb0',4)+`<text x="-156" y="16" font-family="Lilita,sans-serif" font-size="46" fill="#3c2a1e">${it.t}</text>`;
    const sk=pr(T,it.strike,.3);if(sk>0){r+=ln(`M-206 -2 L${fx(-206+400*ei(sk))} -6`,'#e85a18',12)}
    if(sk>=1) r+=ln('M-206 -14 L-186 14 M-186 -14 L-206 14','#c43a1a',6);
    r+='</g>';s+=r;});
  return g(`translate(${x} ${y})`,s);}
// photo card (polaroid) with arbitrary inner drawn in a 300x300 box
function card(T,at,x,y,rot,inner,label,sub,w=300,h=300){
  const k=pr(T,at,.3);if(k<=0)return '';const sc=eback(k);
  let s=rect(-w/2-18+8,-h/2-18+10,w+36,h+96,'#000',0,8,'opacity=".35"')+rect(-w/2-18,-h/2-18,w+36,h+96,'#fbf6ec',5,8);
  s+=clip(uid('cd'),`M${-w/2} ${-h/2} H${w/2} V${h/2} H${-w/2} Z`,inner)+`<rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" fill="none" stroke="#1b1210" stroke-width="4"/>`;
  s+=`<text x="0" y="${h/2+44}" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="34" fill="#1c1816">${label}</text>`;
  if(sub)s+=`<text x="0" y="${h/2+68}" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="800" font-size="18" fill="#4d3319">${sub}</text>`;
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${sc.toFixed(3)})">${s}</g>`;}
function flash(T,at,d=.35,col='#fff'){const k=pr(T,at,d);if(k<=0||k>=1)return '';return rect(0,0,1080,1920,col,0,0,`opacity="${(1-k).toFixed(2)}"`)}
function blackIn(T,at,d){const k=pr(T,at,d);return k>=1?'':rect(0,0,1080,1920,'#000',0,0,`opacity="${(1-k).toFixed(2)}"`)}
function blackOut(T,at,d){const k=pr(T,at,d);return k<=0?'':rect(0,0,1080,1920,'#000',0,0,`opacity="${k.toFixed(2)}"`)}
// ash -> tan recolour of a figure SVG string (Spartan years, before the ashes)
const TANK={'#e4dbd1':'#d7a27c','#c9bdb1':'#b78261','#f3ece5':'#e8bd98','#b3a496':'#9a6a4c','#8a7a70':'#7a4e36','#a8988c':'#8e5e44','#9a8a80':'#84563e'};
function tanify(s,k=1){if(k>=1)return s.replace(/#(e4dbd1|c9bdb1|f3ece5|b3a496|8a7a70|a8988c|9a8a80)/gi,m=>TANK[m.toLowerCase()]);if(k<=0)return s;
  return s.replace(/#(e4dbd1|c9bdb1|f3ece5|b3a496|8a7a70|a8988c|9a8a80)/gi,m=>mixHex(m.toLowerCase(),TANK[m.toLowerCase()],k));}
function mixHex(a,b,t){const p=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));const A=p(a),B=p(b);return '#'+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,'0')).join('')}
// flickering fire: fireBank squashed around its baseline
function fireA(T,y,x0,w,h,seed){const sy=1+.09*Math.sin(T*11+seed*1.7)+.04*Math.sin(T*23+seed);return `<g transform="translate(0 ${y}) scale(1 ${sy.toFixed(3)}) translate(0 ${-y})">${fireBank(y,x0,w,h,seed)}</g>`}
// rising embers / falling ash with time
function embersA(T,seed,n,col='#ffb060',dir=-1,speed=60,y0=0,y1=1920){let r=seed*7919+3,s='';const rnd=()=>{r=(r*16807)%2147483647;return (r%10000)/10000};
  for(let i=0;i<n;i++){const x=rnd()*1080+Math.sin(T*.7+i)*20,base=rnd()*(y1-y0),sp=speed*(.5+rnd());let y=y0+((base+dir*T*sp)%(y1-y0)+(y1-y0))%(y1-y0);const rr=2+rnd()*4;
    s+=`<ellipse cx="${fx(x)}" cy="${fx(y)}" rx="${fx(rr)}" ry="${fx(rr*.7)}" fill="${col}" opacity="${fx(.35+rnd()*.5,2)}"/>`}return s}
function snowA(T,seed,n){return embersA(T,seed,n,'#ffffff',1,70)}
function vign(a=.35){return `<defs><radialGradient id="vg" cx=".5" cy=".48" r=".75"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="${a}"/></radialGradient></defs><rect width="1080" height="1920" fill="url(#vg)"/>`}
// corner badge (Cinzel small caps)
function badge(T,at,txt){const k=pr(T,at,.3);if(k<=0)return '';const w=txt.length*17+44;
  return `<g opacity="${cl(k*1.5).toFixed(2)}" transform="translate(${1040-w} 70)">`+rect(0,0,w,54,'#1c1814',3,8).replace(`stroke="${OUT}"`,'stroke="#e8d5a0"')+`<text x="${w/2}" y="36" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="24" fill="#e8d5a0" letter-spacing="3">${txt}</text></g>`}
// speech bubble
function bubble(T,at,x,y,txt,tx,ty,size=46){const k=popS(T,at,.25);if(k<=0.01)return '';const w=txt.length*size*.55+70,h=size*1.9;
  return `<g transform="translate(${x} ${y}) scale(${k.toFixed(3)})">`+o(`M${-w/2+24} ${-h/2} H${w/2-24} Q${w/2} ${-h/2} ${w/2} ${-h/2+24} V${h/2-24} Q${w/2} ${h/2} ${w/2-24} ${h/2} H${tx+30} L${tx} ${ty} L${tx-10} ${h/2} H${-w/2+24} Q${-w/2} ${h/2} ${-w/2} ${h/2-24} V${-h/2+24} Q${-w/2} ${-h/2} ${-w/2+24} ${-h/2} Z`,'#fbf6ec',5)+
   `<text x="0" y="${size*.36}" text-anchor="middle" font-family="Lilita,sans-serif" font-size="${size}" fill="#1c1816">${txt}</text></g>`}
// figure-space group placed on screen: feet at (cx,feetY), visible height h
function place(inner,cx,feetY,h,flip=false){const Sx=h/FIG_H_OFF;const tx=cx-640*Sx*(flip?-1:1),ty=(feetY-h)-VIS_CROWN*Sx;return `<g transform="translate(${fx(tx,2)} ${fx(ty,2)}) scale(${flip?-Sx:Sx} ${Sx})">${inner}</g>`}
// breathing idle around the feet
function breathe(inner,T,ax=640,ay=708,amp=.006,ph=0){const s=1+amp*Math.sin(T*2.2+ph);return `<g transform="translate(${ax} ${ay}) scale(${(2-s).toFixed(4)} ${s.toFixed(4)}) translate(${-ax} ${-ay})">${inner}</g>`}
function f2s(p,cx,feetY,h){const Sx=h/FIG_H_OFF;return [cx-640*Sx+p[0]*Sx,(feetY-h)-VIS_CROWN*Sx+p[1]*Sx]}
// Greek interior (k_013 style): flat wall, greek-key band, plank floor, small window
function bgInterior(o2={}){
  let s=rect(0,0,1080,1920,o2.wall||'#dcc69e');
  s+=rect(0,0,1080,140,'#c9b085');
  // window with a tiny Sparta landscape
  const wx=o2.wx||700,wy=o2.wy||420;
  s+=rect(wx-6,wy-6,272,232,'#8e663e',5,6)+rect(wx+10,wy+10,240,200,'#9cc0de',4,2)+o(`M${wx+10} ${wy+170} L${wx+80} ${wy+90} L${wx+130} ${wy+140} L${wx+190} ${wy+80} L${wx+250} ${wy+150} L${wx+250} ${wy+210} L${wx+10} ${wy+210} Z`,'#a9a6bd',3)+rect(wx+10,wy+180,240,30,'#d9c4a0',0)+ln(`M${wx+130} ${wy+10} V${wy+210}`,'#8e663e',6);
  // greek key frieze
  s+=rect(0,880,1080,70,'#b54a3a',0);
  let k='';for(let x=-20;x<1100;x+=70) k+=ln(`M${x} 935 V895 H${x+50} V925 H${x+20} V910`,'#f0dcc0',6);
  s+=k+ln('M0 880 H1080 M0 950 H1080','#1b1210',4);
  s+=rect(0,950,1080,560,o2.wall2||'#cfb88e');
  // floor
  s+=o('M-20 1500 L1100 1500 L1100 1940 L-20 1940 Z','#c4a06a',5);
  for(let y=1560;y<1920;y+=70) s+=ln(`M0 ${y} H1080`,'#8e663e',3);
  for(let i=0;i<14;i++){const y=1500+Math.floor(i/3)*70,x=(i*233)%1080;s+=ln(`M${x} ${y} V${y+70}`,'#8e663e',3)}
  return s;
}
