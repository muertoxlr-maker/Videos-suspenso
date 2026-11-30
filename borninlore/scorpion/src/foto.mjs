// node foto.mjs <salida.png> <funcion> [escala=1]  → foto de un still (sirve la carpeta borninlore/)
import http from "http"; import fs from "fs"; import path from "path"; import {fileURLToPath} from "url"; import {createRequire} from "module";
const require=createRequire(path.resolve(path.dirname(fileURLToPath(import.meta.url)),"../../proyecto_kratos/package.json"));const puppeteer=require("puppeteer-core");
const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"../..");const [out,fn="stillScHook",sc="1"]=process.argv.slice(2);
const types={html:"text/html",js:"text/javascript",ttf:"font/ttf"};
const srv=http.createServer((q,r)=>{const p=path.join(ROOT,decodeURIComponent(q.url.split("?")[0]));if(!fs.existsSync(p)){r.writeHead(404);r.end();return}r.writeHead(200,{"Content-Type":types[p.split(".").pop()]||"application/octet-stream"});fs.createReadStream(p).pipe(r)});
await new Promise(r=>srv.listen(0,r));const port=srv.address().port;
const b=await puppeteer.launch({executablePath:process.env.CHROME||"/opt/pw-browsers/chromium-1243/chrome-linux64/chrome",headless:"new",args:["--no-sandbox","--font-render-hinting=none","--disable-gpu"]});
const pg=await b.newPage();await pg.setViewport({width:1080,height:1920,deviceScaleFactor:+sc});pg.on("pageerror",e=>console.error("ERR",e.message));
await pg.goto(`http://127.0.0.1:${port}/scorpion/src/view.html?s=${fn}`,{waitUntil:"networkidle0"});await pg.evaluate(()=>document.fonts.ready);
await pg.screenshot({path:out});await b.close();srv.close();
