// node clip.mjs pagina.html carpeta segundos → cuadros 30 fps
import path from 'path'; import fs from 'fs'; import { createRequire } from 'module'; import { fileURLToPath } from 'url';
const require = createRequire(path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../proyecto_kratos/package.json'));
const puppeteer = require('puppeteer-core');
const [,, page, dir, secs = '5'] = process.argv; fs.mkdirSync(dir, { recursive: true });
const b = await puppeteer.launch({ executablePath: process.env.CHROME, args: ['--no-sandbox', '--disable-gpu', '--allow-file-access-from-files'], headless: true });
const p = await b.newPage(); await p.setViewport({ width: 1080, height: 1920 });
p.on('pageerror', (e) => console.log('ERR', e.message));
await p.goto('file://' + path.resolve(page)); await p.evaluate(() => document.fonts.ready);
for (let i = 0; i < +secs * 30; i++) { await p.evaluate((t) => setT(t), i / 30); await p.screenshot({ path: path.join(dir, `f_${String(i).padStart(4, '0')}.jpg`), type: 'jpeg', quality: 90 }); }
await b.close();
