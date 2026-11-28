import {createRequire} from "module";
const puppeteer = createRequire(import.meta.url)("puppeteer-core");
import http from "http"; import fs from "fs"; import path from "path";
import {fileURLToPath} from "url";
const D = path.dirname(fileURLToPath(import.meta.url));
// usage: node render_scene.mjs scene out.png [scene out.png ...]
const jobs = []; for(let i=2;i<process.argv.length;i+=2) jobs.push([process.argv[i], process.argv[i+1]]);
const types = {html:"text/html", js:"text/javascript", ttf:"font/ttf", jpg:"image/jpeg", png:"image/png"};
const srv = http.createServer((q,r)=>{ let p = decodeURIComponent(q.url.split("?")[0]); if(p==="/") p="/scenes.html";
  const fl = path.join(D, p); if(!fs.existsSync(fl)){ r.writeHead(404); r.end(); return; }
  r.writeHead(200, {"Content-Type": types[fl.split(".").pop()] || "application/octet-stream"}); fs.createReadStream(fl).pipe(r); });
const port = 9100 + Math.floor(Math.random()*200);
await new Promise(r=>srv.listen(port,r));
const b = await puppeteer.launch({executablePath:process.env.CHROME||"/usr/bin/google-chrome", headless:"new", args:["--no-sandbox"]});
for(const [sc,out] of jobs){
  fs.mkdirSync(path.dirname(out), {recursive:true});
  const pg = await b.newPage(); await pg.setViewport({width:1080, height:1920, deviceScaleFactor:2});
  pg.on("pageerror", e=>console.error("ERR", sc, e.message)); pg.on("console", m=>{ if(m.type()==='error') console.error('CONSOLE', m.text()); });
  await pg.goto(`http://127.0.0.1:${port}/scenes.html?scene=${sc}`, {waitUntil:"networkidle0"});
  await pg.evaluate(()=>document.fonts.ready);
  const tmp = out.replace(/\.png$/, '@2x.png'); await pg.screenshot({path:tmp, type:"png"}); await pg.close();
  console.log("wrote", tmp);
}
await b.close(); srv.close();
