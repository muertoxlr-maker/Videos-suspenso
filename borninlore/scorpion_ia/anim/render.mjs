// node render.mjs <t0> <t1> <outdir> <port>   |  node render.mjs still <outdir> <port> t1 t2 ...
import http from "http"; import fs from "fs"; import path from "path"; import {fileURLToPath} from "url"; import {createRequire} from "module";
const require=createRequire(path.resolve(path.dirname(fileURLToPath(import.meta.url)),"../../proyecto_kratos/package.json")); const puppeteer=require("puppeteer-core");
const D=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"../..");const A=process.argv.slice(2);
const still=A[0]==='still';let t0,t1,out,port,list;
if(still){out=A[1];port=+A[2];list=A.slice(3).map(Number)}else{t0=+A[0];t1=+A[1];out=A[2];port=+A[3]}
fs.mkdirSync(out,{recursive:true});
const types={html:"text/html",js:"text/javascript",ttf:"font/ttf",png:"image/png",jpg:"image/jpeg",json:"application/json"};
const srv=http.createServer((q,r)=>{let p=decodeURIComponent(q.url.split("?")[0]);if(p==="/")p="/scorpion_ia/anim/anim.html";const fl=path.join(D,p);if(!fs.existsSync(fl)){r.writeHead(404);r.end();return}r.writeHead(200,{"Content-Type":types[fl.split(".").pop()]||"application/octet-stream"});fs.createReadStream(fl).pipe(r)});
await new Promise(r=>srv.listen(port,r));
const b=await puppeteer.launch({executablePath:process.env.CHROME||"/usr/bin/google-chrome",headless:"new",args:["--no-sandbox","--font-render-hinting=none","--disable-gpu"]});
const pg=await b.newPage();await pg.setViewport({width:1080,height:1920,deviceScaleFactor:+(process.env.SCALE||1)});pg.on("pageerror",e=>console.error("ERR",e.message));pg.on("console",m=>{const t=m.text();if(!/404/.test(t))console.log(t)});
await pg.goto(`http://127.0.0.1:${port}/${process.env.Q||""}`,{waitUntil:"networkidle0"});await pg.evaluate(()=>document.fonts.ready);
if(still){for(const t of list){await pg.evaluate(t=>setTime(t),t);await pg.screenshot({path:path.join(out,`s_${t.toFixed(2)}.jpg`),type:"jpeg",quality:88})}}
else{const N=Math.round((t1-t0)*30),F0=Math.round(t0*30);const tl=Date.now();
 for(let i=0;i<N;i++){const fr=F0+i;const t=fr/30;await pg.evaluate(t=>setTime(t),t);await pg.screenshot({path:path.join(out,`f_${String(fr).padStart(5,"0")}.jpg`),type:"jpeg",quality:92});
  if(i%300==0)console.log(t0,i,"/",N,((Date.now()-tl)/1000).toFixed(0)+"s")}}
await b.close();srv.close();
