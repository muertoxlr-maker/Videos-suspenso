import {createRequire} from "module";
const puppeteer=createRequire(import.meta.url)("puppeteer-core");
import http from "http";
import fs from "fs";
import path from "path";
import {fileURLToPath} from "url";
const D = path.dirname(fileURLToPath(import.meta.url));
const types = {html:"text/html", js:"text/javascript", ttf:"font/ttf", jpg:"image/jpeg", png:"image/png"};
const srv = http.createServer((q,r)=>{
  let p = decodeURIComponent(q.url.split("?")[0]);
  if(p==="/") p="/cover.html";
  const fl = path.join(D, p);
  if(!fs.existsSync(fl)){ r.writeHead(404); r.end(); return; }
  r.writeHead(200, {"Content-Type": types[fl.split(".").pop()] || "application/octet-stream"});
  fs.createReadStream(fl).pipe(r);
});
const port = 8800 + Math.floor(Math.random()*80);
await new Promise(r=>srv.listen(port,r));
const b = await puppeteer.launch({executablePath:process.env.CHROME||"/usr/bin/google-chrome", headless:"new", args:["--no-sandbox"]});
const pg = await b.newPage();
await pg.setViewport({width:1080, height:1920, deviceScaleFactor:1});
await pg.goto(`http://127.0.0.1:${port}/cover.html`, {waitUntil:"networkidle0"});
await pg.evaluate(()=>document.fonts.ready);
const out = path.join(D, "portada_vertical_v1.png");
await pg.screenshot({path:out, type:"png"});
console.log("wrote", out);
await b.close(); srv.close();
