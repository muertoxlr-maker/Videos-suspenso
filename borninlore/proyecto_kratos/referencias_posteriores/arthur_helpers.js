// ================= helpers =================
const P=place;
function FP(p,cx,feetY,h){return f2s(p,cx,feetY,h)}
function struck(T,at,sk,x,y,title,sub){const c=chip(T,at,x,y,title,sub);if(!c)return '';const k=pr(T,sk,.3);
  return c+(k>0?ln(`M${x-120} ${y} L${fx(x-120+240*ei(k))} ${y-4}`,'#e85a18',10):'')}
function checkOK(T,x,y,head,items,w=640){let s=rect(-w/2+8,-58,w,96+items.length*92,'#000',0,18,'opacity=".3"')+rect(-w/2,-66,w,96+items.length*92,'#f3e6c8',5,18);
  s+=`<text x="0" y="-6" text-anchor="middle" font-family="Lilita,sans-serif" font-size="50" fill="#3c2a1e">${head}</text>`;
  items.forEach((it,i)=>{const k=pr(T,it.at,.28);if(k<=0)return;const yy=64+i*92;
    s+=`<g opacity="${cl(k*1.5).toFixed(2)}" transform="translate(0 ${yy}) scale(${lerp(.8,1,eback(k)).toFixed(3)})">`+circ(-w/2+56,0,26,'#5ab04a',4)+ln(`M${-w/2+42} 0 L${-w/2+52} 12 L${-w/2+72} -12`,'#fff',7)+
      `<text x="${-w/2+100}" y="16" font-family="Lilita,sans-serif" font-size="44" fill="#3c2a1e">${it.t}</text></g>`});
  return g(`translate(${x} ${y})`,s)}
function check(T,at,x,y){return popIn(T,at,x,y,circ(0,0,30,'#5ab04a',5)+ln('M-14 0 L-4 12 L16 -12','#fff',8))}
function bigX(T,at,x,y,r=60){const k=pr(T,at,.2);if(k<=0)return '';const sc=lerp(1.6,1,eo(k));return `<g transform="translate(${x} ${y}) scale(${sc.toFixed(3)})" opacity="${cl(k*2).toFixed(2)}">`+ln(`M${-r} ${-r} L${r} ${r} M${r} ${-r} L${-r} ${r}`,'#1b1210',26)+ln(`M${-r} ${-r} L${r} ${r} M${r} ${-r} L${-r} ${r}`,'#e0302a',16)+'</g>'}
function glow(x,y,r,col,op=.6){const id=uid('gl');return `<defs><radialGradient id="${id}"><stop offset="0" stop-color="${col}" stop-opacity="${op}"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></radialGradient></defs><circle cx="${fx(x)}" cy="${fx(y)}" r="${fx(r)}" fill="url(#${id})"/>`}
function shadowE(x,y,w,op=.4,col='#000'){return ell(x,y,w,w*.09,col,0,OUT,`opacity="${op}"`)}
function sparkles(T,seed,n,x0,y0,w,h,col='#fff6c0'){let r=seed*7919+11,s='';const rnd=()=>{r=(r*16807)%2147483647;return (r%10000)/10000};
  for(let i=0;i<n;i++){const x=x0+rnd()*w,y=y0+rnd()*h,ph=rnd()*6,k=.5+.5*Math.sin(T*6+ph),rr=6+rnd()*10;
    s+=`<g transform="translate(${fx(x)} ${fx(y)}) scale(${fx(k,2)})" opacity="${fx(k,2)}">`+f(`M0 ${-rr} L${rr*.25} ${-rr*.25} L${rr} 0 L${rr*.25} ${rr*.25} L0 ${rr} L${-rr*.25} ${rr*.25} L${-rr} 0 L${-rr*.25} ${-rr*.25} Z`,col)+'</g>'}return s}
function sky(c1,c2,c3){const id=uid('sk');return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset=".55" stop-color="${c2}"/><stop offset="1" stop-color="${c3}"/></linearGradient></defs>`+rect(0,0,1080,1920,`url(#${id})`)}
// backgrounds
function cradle0(x,y){let s='';
  s+=o(`M${x-250} ${y-6} C${x-120} ${y+14} ${x+120} ${y+14} ${x+250} ${y-6} L${x+240} ${y+8} C${x+120} ${y+30} ${x-120} ${y+30} ${x-240} ${y+8} Z`,'#7a4e2c',4.5);
  s+=o(`M${x-200} ${y-200} L${x+200} ${y-200} L${x+180} ${y-30} L${x-180} ${y-30} Z`,'#a8703e',5)+f(`M${x+40} ${y-196} L${x+196} ${y-196} L${x+178} ${y-34} L${x+30} ${y-34} Z`,'#8a5a30','opacity=".5"');
  s+=o(`M${x-170} ${y-30} L${x-150} ${y+4} L${x-120} ${y+4} L${x-130} ${y-30} Z M${x+170} ${y-30} L${x+150} ${y+4} L${x+120} ${y+4} L${x+130} ${y-30} Z`,'#7a4e2c',4);
  s+=ln(`M${x-180} ${y-120} H${x+180}`,'#7a4e2c',4);return s}
// ================= Arthur-specific helpers =================
// screen point -> arm target in a figure's space (corrects for bodySX)
function TG(pt,cx,fy,h,sx=1){const p=s2f(pt,cx,fy,h);return [640+(p[0]-640)/sx,p[1]]}
function walkLegs(T,sp=7,amp=9){const a=Math.sin(T*sp)*amp;return [a,-a]}
function bob(T,sp=7,amp=6){return -Math.abs(Math.sin(T*sp))*amp}
function headOnly(fn,op,x,y,k){return g(`translate(${x} ${y}) scale(${k}) translate(-640 -120)`,fn(op||{}))}
function wanted(x,y,k,name,head){let s=rect(-170,-230,340,460,'#e8d4a8',5,6)+f('M -170 150 L 170 120 L 170 230 L -170 230 Z','#d4bc8c','opacity=".6"');
  s+=`<text x="0" y="-170" text-anchor="middle" font-family="Lilita,sans-serif" font-size="58" fill="#3c2414">SE BUSCA</text>`;
  s+=rect(-110,-140,220,220,'#d8c49a',4,4)+clip(uid('wp'),'M -108 -138 H108 V78 H-108 Z',g('translate(0 10) scale(1.55) translate(-640 -110)',head));
  s+=`<text x="0" y="130" text-anchor="middle" font-family="Lilita,sans-serif" font-size="40" fill="#3c2414">${name}</text><text x="0" y="190" text-anchor="middle" font-family="Lilita,sans-serif" font-size="44" fill="#8a2a1a">$ 20</text>`;
  s+=circ(0,-218,7,'#8a8a90',2.5);return g(`translate(${x} ${y}) scale(${k})`,s)}
function sheriffStar(x,y,k=1){let p='';for(let i=0;i<10;i++){const r=i%2?22:50,a=i*Math.PI/5-Math.PI/2;p+=(i?'L':'M')+fx(Math.cos(a)*r)+' '+fx(Math.sin(a)*r)+' '}
  let s=o(p+'Z','#e8c040',4);for(let i=0;i<5;i++){const a=i*2*Math.PI/5-Math.PI/2;s+=circ(Math.cos(a)*50,Math.sin(a)*50,7,'#e8c040',3)}
  return g(`translate(${x} ${y}) scale(${k})`,s+circ(0,0,14,'#c89a20',3))}
function smoke(x,y,T,at,k=1){const q=pr(T,at,1.2);if(q<=0||q>=1)return '';let s='';for(let i=0;i<4;i++){const r=(14+i*8)*k*(0.6+q),yy=y-q*90*k-i*14*k,xx=x+Math.sin(i*2+q*3)*14*k;s+=circ(xx,yy,r,'#e8e4dc',3,OUT,`opacity="${fx((1-q)*.85,2)}"`)}return s}
function muzzle(x,y,T,at,ang=0,k=1){const q=pr(T,at,.12);if(q<=0||q>=1)return '';return g(`translate(${x} ${y}) rotate(${ang}) scale(${k*(1-q*.3)})`,o('M 0 0 L 26 -14 L 20 -4 L 46 0 L 20 4 L 26 14 Z','#ffd460',3)+circ(0,0,10,'#fff6c0',0))}
function bottle(x,y,k=1,c='#4a8a5a'){return g(`translate(${x} ${y}) scale(${k})`,o('M -12 0 L 12 0 L 12 -40 C 12 -50 5 -54 5 -60 L 5 -76 L -5 -76 L -5 -60 C -5 -54 -12 -50 -12 -40 Z',c,3)+ln('M -6 -40 L -6 -8','#fff',3,'opacity=".5"'))}
function shards(x,y,T,at,c='#4a8a5a'){const q=pr(T,at,.5);if(q<=0||q>=1)return '';let s='';for(let i=0;i<7;i++){const a=i*0.9+.3,d=q*90;s+=g(`translate(${fx(x+Math.cos(a)*d)} ${fx(y-Math.sin(a)*d*0.8+q*q*120)}) rotate(${i*50+q*300})`,o('M -6 -4 L 6 -6 L 2 6 Z',c,2))}return s}
function bubbleS(T,at,x,y,txt,tx,ty,size,strikeAt){let s=bubble(T,at,x,y,txt,tx,ty,size);if(!s)return '';const k=pr(T,strikeAt||1e9,.25);if(k>0){const w=txt.length*size*.55+40;s+=ln(`M${fx(x-w/2)} ${fx(y+6)} L${fx(x-w/2+w*ei(k))} ${fx(y-6)}`,'#e85a18',12)}return s}
function vein(x,y,k=1){return g(`translate(${x} ${y}) scale(${k})`,ln('M -18 -6 C -10 -6 -6 -10 -6 -18 M 6 -18 C 6 -10 10 -6 18 -6 M 18 6 C 10 6 6 10 6 18 M -6 18 C -6 10 -10 6 -18 6','#e0302a',6))}
function hourglassI(x,y,k=1){return g(`translate(${x} ${y}) scale(${k})`,o('M -40 -60 L 40 -60 L 40 -50 L -40 -50 Z M -40 50 L 40 50 L 40 60 L -40 60 Z','#7a4a2a',3)+o('M -30 -50 L 30 -50 C 30 -20 6 -10 6 0 C 6 10 30 20 30 50 L -30 50 C -30 20 -6 10 -6 0 C -6 -10 -30 -20 -30 -50 Z','#e8f0f4',3.5)+f('M -20 40 L 20 40 L 0 18 Z','#e0b060'))}
// back-view seated silhouette of Arthur on a rock (sunrise)
function sitBack(x,y,k=1,col='#2a1a14'){let s='';
  s+=o('M -150 0 C -150 -60 -110 -90 0 -96 C 110 -90 150 -60 150 0 Z','#4a3026',4); // rock
  s+=o('M -76 -96 C -84 -150 -86 -220 -70 -262 C -60 -290 -36 -300 0 -302 C 36 -300 60 -290 70 -262 C 86 -220 84 -150 76 -96 Z',col,4); // back
  s+=o('M -70 -250 C -96 -230 -104 -190 -96 -150 L -78 -140 C -84 -180 -76 -214 -60 -236 Z M 70 -250 C 96 -230 104 -190 96 -150 L 78 -140 C 84 -180 76 -214 60 -236 Z',col,4); // arms resting forward
  s+=o('M -16 -296 L 16 -296 L 14 -318 L -14 -318 Z',col,3)+o('M -30 -320 C -32 -350 -18 -368 0 -368 C 18 -368 32 -350 30 -320 Z',col,4); // neck, head
  s+=o('M -84 -342 C -60 -352 -30 -350 0 -350 C 30 -350 60 -352 84 -342 C 70 -334 40 -334 0 -334 C -40 -334 -70 -334 -84 -342 Z',col,4)+o('M -32 -346 C -34 -380 -18 -396 0 -392 C 18 -396 34 -380 32 -346 Z',col,4); // hat
  s+=ln('M -60 -200 C -20 -190 20 -190 60 -200','#5a3a2c',3,'opacity=".7"'); // satchel strap glint
  return g(`translate(${x} ${y}) scale(${k})`,s)}
// gang silhouettes for crowds
function crowdS(x,y,k,n,col='#2a2030',seed=3){let r=seed*7919,s='';const rnd=()=>{r=(r*16807)%2147483647;return (r%10000)/10000};
  for(let i=0;i<n;i++){const xx=x+i*70*k+rnd()*20,hh=(150+rnd()*40)*k;s+=o(`M ${xx-26*k} ${y} L ${xx-30*k} ${y-hh*.7} C ${xx-28*k} ${y-hh*.85} ${xx+28*k} ${y-hh*.85} ${xx+30*k} ${y-hh*.7} L ${xx+26*k} ${y} Z`,col,3)+circ(xx,y-hh*.9,16*k,col,3)+(rnd()<.6?o(`M ${xx-30*k} ${y-hh*.96} L ${xx+30*k} ${y-hh*.96} L ${xx+14*k} ${y-hh*1.0} L ${xx+12*k} ${y-hh*1.1} L ${xx-12*k} ${y-hh*1.1} L ${xx-14*k} ${y-hh*1.0} Z`,col,3):'')}return s}
