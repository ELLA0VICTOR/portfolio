// Drives the reference and the app identically (motion on) and compares the results:
// pointer parallax + word weight, card hover, rail counter via buttons, keys and scrolling.
// usage: node scripts/interact.mjs [appUrl=http://localhost:5173]
import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const appUrl = process.argv[2] ?? 'http://localhost:5173';
const refUrl = pathToFileURL(resolve('reference/reference.html')).href;
const out = 'screenshots/interact';
mkdirSync(out, { recursive: true });

const browser = await chromium.launch();

async function run(name, url, width) {
  const ctx = await browser.newContext({ viewport: { width, height: 900 }, colorScheme: 'light' });
  const page = await ctx.newPage();
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  const res = {};

  // hero: pointer near "Victor", let the parallax settle
  await page.mouse.move(250, 300);
  await page.mouse.move(260, 310, { steps: 5 });
  await page.waitForTimeout(1500);
  res.layerTransform = await page.evaluate(
    () => document.querySelector('[data-depth="38"]')?.getAttribute('style') ?? '',
  );
  res.wordStyles = await page.evaluate(() =>
    [...document.querySelectorAll('#name span')].map((s) => `${s.style.fontVariationSettings} | ${s.style.transform}`),
  );
  await page.locator('#top').screenshot({ path: `${out}/${name}-${width}-hero-pointer.png`, animations: 'disabled' });

  // rail counter
  const count = () => page.locator('#work p').last().textContent();
  const nextBtn = page.getByRole('button', { name: 'Next project' });
  const prevBtn = page.getByRole('button', { name: 'Previous project' });
  await page.locator('#work').scrollIntoViewIfNeeded();
  res.countStart = await count();
  for (let i = 0; i < 4; i++) {
    await nextBtn.click();
    await page.waitForTimeout(700);
  }
  res.countAfter4Next = await count();
  await prevBtn.click();
  await page.waitForTimeout(700);
  res.countAfterPrev = await count();
  // arrow keys on the focused rail
  const rail = page.getByLabel('Selected projects, scroll sideways');
  await rail.focus();
  for (let i = 0; i < 20; i++) await page.keyboard.press('ArrowRight');
  await page.waitForTimeout(1500);
  res.countEnd = await count();
  await page.keyboard.press('ArrowLeft');
  await page.waitForTimeout(900);
  res.countEndMinus1 = await count();
  // native scrolling back to the start
  await rail.evaluate((el) => el.scrollTo({ left: 0 }));
  await page.waitForTimeout(500);
  res.countAfterScrollHome = await count();

  // card hover: lift and cover drift
  const card = page.locator('article').first();
  await card.hover();
  await page.waitForTimeout(900);
  res.cardLift = await card.evaluate((el) => getComputedStyle(el).translate + ' / ' + getComputedStyle(el).transform);
  res.coverDrift = await card.evaluate((el) => getComputedStyle(el.querySelector('svg g[style]')).transform);
  await ctx.close();
  return res;
}

for (const width of [1440, 390]) {
  const ref = await run('ref', refUrl, width);
  const app = await run('app', appUrl, width);
  console.log(`\n== ${width}px`);
  for (const k of Object.keys(ref)) {
    const a = JSON.stringify(ref[k]);
    const b = JSON.stringify(app[k]);
    console.log(`${a === b ? 'same' : 'DIFF'}  ${k}\n      ref ${a}\n      app ${b}`);
  }
}
await browser.close();
