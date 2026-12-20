// Section screenshots at 1440x900 and 390x844, light and dark.
// usage: node scripts/shots.mjs <url-or-file> <outDir>
// e.g.   node scripts/shots.mjs reference/reference.html reference/shots
//        node scripts/shots.mjs http://localhost:5173 screenshots/app
import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const [src = 'reference/reference.html', out = 'reference/shots'] = process.argv.slice(2);
const url = /^https?:/.test(src) ? src : pathToFileURL(resolve(src)).href;
mkdirSync(out, { recursive: true });

const sizes = [
  { name: '1440', width: 1440, height: 900 },
  { name: '390', width: 390, height: 844 },
];
const schemes = ['light', 'dark'];
const sections = [
  ['hero', '#top'],
  ['about', '#about'],
  ['work', '#work'],
  ['index', '#index'],
  ['contact', '#contact'],
];

const browser = await chromium.launch();
for (const s of sizes) {
  for (const scheme of schemes) {
    // reducedMotion: freeze the scene so reference and app are compared at the same frame
    const ctx = await browser.newContext({
      viewport: { width: s.width, height: s.height },
      colorScheme: scheme,
      reducedMotion: 'reduce',
      deviceScaleFactor: 1,
    });
    const page = await ctx.newPage();
    await page.goto(url, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    for (const [name, sel] of sections) {
      const el = page.locator(sel).first();
      await el.scrollIntoViewIfNeeded();
      // the clock changes every minute; pin it right before the shot so diffs stay clean
      await page.evaluate(() => {
        const c = document.getElementById('clock2') ?? document.querySelector('[data-clock]');
        if (c) c.textContent = '12:00 in Abuja';
      });
      await el.screenshot({ path: `${out}/${name}-${s.name}-${scheme}.png`, animations: 'disabled' });
    }
    await ctx.close();
  }
}
await browser.close();
console.log('saved to', out);
