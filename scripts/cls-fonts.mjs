// Measures layout shift caused by the web-font swap: font files are delayed so the page first
// paints with fallbacks. Optional CSS (argv[3]) is injected at document start to try fallbacks.
// usage: node scripts/cls-fonts.mjs [url] ["extra css"]
import { chromium } from 'playwright';
const url = process.argv[2] ?? 'http://localhost:4173';
const extra = process.argv[3] ?? '';
const browser = await chromium.launch();
const res = {};
const sizes = process.env.WIDTHS
  ? process.env.WIDTHS.split(',').map((w) => [Number(w), 844])
  : [
      [412, 823],
      [390, 844],
      [768, 1024],
      [1440, 900],
    ];
for (const [w, h] of sizes) {
  const page = await browser.newPage({ viewport: { width: w, height: h } });
  await page.route('**/fonts/*.woff2', async (route) => {
    await new Promise((r) => setTimeout(r, 1200));
    await route.continue();
  });
  await page.addInitScript((css) => {
    window.__cls = 0;
    new PerformanceObserver((l) => {
      for (const e of l.getEntries()) if (!e.hadRecentInput) window.__cls += e.value;
    }).observe({ type: 'layout-shift', buffered: true });
    if (css) {
      const s = document.createElement('style');
      s.textContent = css;
      (document.head || document.documentElement).appendChild(s);
    }
  }, extra);
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.waitForTimeout(800);
  res[w] = Number((await page.evaluate(() => window.__cls)).toFixed(4));
  await page.close();
}
await browser.close();
console.log(JSON.stringify(res));
