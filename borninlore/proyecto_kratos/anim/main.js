const SHOTS=[];function shot(a,b,f){SHOTS.push({a,b,f})}
function setTime(T){
 const sh=SHOTS.find(s=>T>=s.a&&T<s.b)||SHOTS[SHOTS.length-1];
 _uid=0;let body=sh.f(T,T-sh.a);
 const k=T-sh.a;if(k<.2&&sh.a>0&&!sh.noPunch){const z=1+.04*(1-eo(k/.2));body=cam(body,z,540,960)}
 document.getElementById('st').innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="0 0 1080 1920"><rect width="1080" height="1920" fill="#000"/>${body}${vign(.3)}</svg>`;
}
