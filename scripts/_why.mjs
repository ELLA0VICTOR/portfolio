import { chromium } from 'playwright';
const b = await chromium.launch();
for (const css of ['', process.argv[2] ?? '']) {
const p = await b.newPage({ viewport: { width: 412, height: 823 } });
let release;
const gate = new Promise((r) => (release = r));
await p.route('**/fonts/*.woff2', async (route) => { await gate; await route.continue(); });
if (css) await p.addInitScript((c) => { const s = document.createElement('style'); s.textContent = c; document.documentElement.appendChild(s); }, css);
await p.goto('http://localhost:4173', { waitUntil: 'domcontentloaded' });
await p.waitForTimeout(800);
const m = () => p.evaluate(() => {
  const q = (s) => document.querySelector(s);
  const box = (el) => { const r = el.getBoundingClientRect(); return [Math.round(r.top), Math.round(r.height), Math.round(r.width)]; };
  const h1 = q('#name'); const role = h1.nextElementSibling; const side = h1.parentElement.nextElementSibling;
  const lines = (el) => { const r = document.createRange(); r.selectNodeContents(el); return new Set([...r.getClientRects()].map((x) => Math.round(x.top))).size; };
  return { h1: box(h1), role: box(role), sidePara: box(side.querySelector('p')), paraLines: lines(side.querySelector('p')), btns: box(side.querySelector('div')), btnRows: new Set([...side.querySelectorAll('a')].map((a) => Math.round(a.getBoundingClientRect().top))).size };
});
console.log(css ? 'with fallbacks' : 'baseline', 'fallback', JSON.stringify(await m()));
release();
await p.waitForLoadState('networkidle'); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
console.log(css ? 'with fallbacks' : 'baseline', 'webfont ', JSON.stringify(await m()));
await p.close();
}
await b.close();
