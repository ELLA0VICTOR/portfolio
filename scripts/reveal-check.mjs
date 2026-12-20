// Scroll-reveal check (motion on): nothing on screen at load is hidden, blocks below the fold
// start hidden, every block is visible after scrolling through, hash links and Tab focus reveal
// their target, and reduced motion hides nothing. usage: node scripts/reveal-check.mjs [url]
import { chromium } from 'playwright';

const url = process.argv[2] ?? 'http://localhost:4173';
const browser = await chromium.launch();
let bad = 0;
const say = (cond, msg) => {
  if (!cond) bad++;
  console.log(cond ? 'ok  ' : 'FAIL', msg);
};
const state = (page) =>
  page.evaluate(() => {
    const all = [...document.querySelectorAll('[data-reveal]')];
    const vh = innerHeight;
    return {
      total: all.length,
      pending: all.filter((e) => e.classList.contains('reveal-pending')).length,
      hiddenOnScreen: all.filter((e) => {
        const r = e.getBoundingClientRect();
        return (
          r.bottom > 0 &&
          r.top < vh &&
          Number(getComputedStyle(e).opacity) < 0.99 &&
          !e.classList.contains('reveal-pending')
        );
      }).length,
      pendingAtLoadAboveFold: all.filter(
        (e) => e.classList.contains('reveal-pending') && e.getBoundingClientRect().top < vh,
      ).length,
    };
  });

for (const width of [1440, 390]) {
  const page = await browser.newPage({ viewport: { width, height: width === 390 ? 844 : 900 } });
  await page.goto(url, { waitUntil: 'networkidle' });
  const s0 = await state(page);
  say(s0.pendingAtLoadAboveFold === 0, `${width}: nothing on screen at load is hidden`);
  say(s0.pending > 0, `${width}: ${s0.pending} of ${s0.total} blocks below the fold wait to reveal`);
  for (let y = 0; y < 12000; y += 300) {
    await page.mouse.wheel(0, 300);
    await page.waitForTimeout(60);
  }
  await page.waitForTimeout(1500);
  const s1 = await state(page);
  say(s1.pending === 0, `${width}: all blocks revealed after scrolling (${s1.pending} left)`);
  await page.close();
}

{
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto(`${url}/#contact`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(1500);
  const op = await page.locator('#contact h2').evaluate((e) => getComputedStyle(e).opacity);
  say(op === '1', `hash link #contact shows its heading (opacity ${op})`);
  await page.close();
}

{
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto(url, { waitUntil: 'networkidle' });
  for (let i = 0; i < 46; i++) await page.keyboard.press('Tab');
  await page.waitForTimeout(1500);
  const info = await page.evaluate(() => {
    const el = document.activeElement;
    let n = el;
    while (n && !n.hasAttribute?.('data-reveal')) n = n.parentElement;
    return { text: el?.textContent?.trim().slice(0, 30), opacity: n ? getComputedStyle(n).opacity : '1' };
  });
  say(info.opacity === '1', `Tab focus reveals its block ("${info.text}", opacity ${info.opacity})`);
  await page.close();
}

{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  await page.goto(url, { waitUntil: 'networkidle' });
  const s = await state(page);
  say(s.pending === 0, `reduced motion: nothing hidden (${s.pending} pending)`);
  await ctx.close();
}
await browser.close();
process.exit(bad ? 1 : 0);
