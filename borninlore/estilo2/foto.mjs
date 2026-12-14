// node foto.mjs pagina.html salida.jpg [escala]  → captura 1080x1920 de una página SVG local
import path from 'path'; import { createRequire } from 'module'; import { fileURLToPath } from 'url';
const require = createRequire(path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../proyecto_kratos/package.json'));
const puppeteer = require('puppeteer-core');
const [,, page, out, scale = '1'] = process.argv;
const b = await puppeteer.launch({ executablePath: process.env.CHROME, args: ['--no-sandbox', '--disable-gpu', '--allow-file-access-from-files'], headless: true });
const p = await b.newPage(); await p.setViewport({ width: 1080, height: 1920, deviceScaleFactor: +scale });
p.on('pageerror', (e) => console.log('ERR', e.message));
await p.goto('file://' + path.resolve(page)); await p.evaluate(() => document.fonts.ready);
await p.screenshot({ path: out, type: out.endsWith('.png') ? 'png' : 'jpeg', quality: out.endsWith('.png') ? undefined : 92 }); await b.close();
