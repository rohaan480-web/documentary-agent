// Render a project's scene.html to JPEG frames with headless Chromium (Playwright).
// Usage: node render.js <projectDir> <timings.json> <outDir> [all | from:N | 0,10,20]
// The project folder is served over a local HTTP server (canvas needs same-origin images).
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), http = require('http');
const ROOT = path.resolve(process.argv[2] || '.');
const MIME = { '.geojson': 'application/json', '.html': 'text/html', '.jpg': 'image/jpeg', '.png': 'image/png', '.js': 'text/javascript', '.woff2': 'font/woff2', '.css': 'text/css', '.json': 'application/json' };
const server = http.createServer((req, res) => { const f = path.join(ROOT, decodeURIComponent(req.url.split('?')[0])); if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end(); } res.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(res); });
(async () => {
  const tm = JSON.parse(fs.readFileSync(process.argv[3], 'utf8'));
  const out = process.argv[4]; fs.mkdirSync(out, { recursive: true });
  await new Promise(r => server.listen(0, '127.0.0.1', r)); const port = server.address().port;
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
  page.on('pageerror', e => console.error('PAGE ERROR', e.message));
  page.on('console', m => console.log('console:', m.text()));
  await page.goto(`http://127.0.0.1:${port}/scene.html`);
  const n = await page.evaluate(tm => setup(tm), tm);
  const arg = process.argv[5] || 'all';
  const frames = arg === 'all' ? Array.from({ length: n }, (_, i) => i) : arg.startsWith('from:') ? Array.from({ length: n - +arg.slice(5) }, (_, i) => i + +arg.slice(5)) : arg.split(',').map(Number);
  console.log('frames', frames.length, 'of', n);
  for (const f of frames) {
    const data = await page.evaluate(f => { renderFrame(f); return document.getElementById('c').toDataURL('image/jpeg', .95); }, f);
    fs.writeFileSync(path.join(out, `f_${String(f).padStart(5, '0')}.jpg`), Buffer.from(data.split(',')[1], 'base64'));
  }
  await browser.close(); server.close();
})();
