// Genera la imagen para redes sociales (Open Graph / X) en public/images/og-default.jpg (1200×630).
// Uso: npm run og
import { chromium } from 'playwright';
import { readFile } from 'node:fs/promises';

const OUT = 'public/images/og-default.jpg';
const b64 = async (p) => (await readFile(p)).toString('base64');
const font = await b64('public/fonts/403-doshi.woff2');
const portrait = await b64('public/images/portrait.jpg').catch(() => null);

const html = `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face { font-family: Doshi; src: url(data:font/woff2;base64,${font}) format('woff2'); }
* { margin: 0; box-sizing: border-box; }
body { width: 1200px; height: 630px; background: #0b0b0c; color: #f2f2f0;
  font-family: 'Segoe UI', system-ui, sans-serif; display: flex; overflow: hidden; }
.text { flex: 1; padding: 64px 56px 56px 72px; display: flex; flex-direction: column; justify-content: space-between; }
.mono { font-family: Consolas, 'JetBrains Mono', monospace; font-size: 22px; letter-spacing: .06em; color: #8a8a8f; text-transform: uppercase; }
.mono b { color: #1fe25c; font-weight: 400; }
h1 { font-family: Doshi, sans-serif; font-weight: 400; font-size: 132px; line-height: .86; letter-spacing: -.01em; }
h2 { font-size: 34px; font-weight: 500; line-height: 1.2; color: #f2f2f0; max-width: 18ch; margin-top: 28px; }
.tags { display: flex; gap: 10px; flex-wrap: wrap; }
.tags span { border: 1px solid rgba(242,242,240,.2); border-radius: 999px; padding: 8px 18px; font-size: 20px; }
.tags span:first-child { background: #1fe25c; color: #0b0b0c; border-color: #1fe25c; }
.photo { width: 420px; height: 630px; background: #7c5cfc; position: relative; }
.photo img { width: 100%; height: 100%; object-fit: cover; object-position: 50% 15%; mix-blend-mode: multiply; filter: grayscale(1) contrast(1.15) brightness(1.05); }
</style></head><body>
<div class="text">
  <p class="mono"><b>●</b> pryw.dev · Quito, Ecuador</p>
  <div>
    <h1>Wilson<br>Yépez</h1>
    <h2>Web Developer<br>Tech Web Alchemist</h2>
  </div>
  <div class="tags"><span>Web</span><span>Games</span><span>AR / Apps</span><span>Cybersecurity</span></div>
</div>
<div class="photo">${portrait ? `<img src="data:image/jpeg;base64,${portrait}" alt="">` : ''}</div>
</body></html>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(html, { waitUntil: 'load' });
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: OUT, type: 'jpeg', quality: 88 });
await browser.close();
console.log(`✓ ${OUT}`);
