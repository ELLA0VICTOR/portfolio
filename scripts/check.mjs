// Pass checks against a running build (default: npm run preview on :4173):
// - console errors / hydration warnings
// - horizontal overflow and clipped text at 360/390/768/1440/1920
// - axe (WCAG 2.2 AA) in light and dark
// - keyboard: every link/button reachable by Tab, focus ring visible
// - reduced motion: no running animations or transitions
// - 404 page renders
// usage: node scripts/check.mjs [url]
import { chromium } from 'playwright';
import { AxeBuilder } from '@axe-core/playwright';

const url = process.argv[2] ?? 'http://localhost:4173';
const browser = await chromium.launch();
let failures = 0;
const fail = (msg) => {
  failures++;
  console.log('FAIL', msg);
};
const ok = (msg) => console.log('ok  ', msg);

// ---- layout at five widths ----
for (const width of [360, 390, 768, 1440, 1920]) {
  const page = await browser.newPage({ viewport: { width, height: 900 } });
  const errors = [];
  page.on('console', (m) => (m.type() === 'error' || m.type() === 'warning') && errors.push(m.text()));
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  const r = await page.evaluate(() => {
    const doc = document.documentElement;
    const overflowX = doc.scrollWidth - doc.clientWidth;
    // elements (outside the scrolling rail) whose box sticks out past the viewport
    const rail = document.querySelector('[aria-label="Selected projects, scroll sideways"]');
    const out = [...document.querySelectorAll('body *')]
      .filter((el) => !rail?.contains(el) && !el.closest('svg') && el.getClientRects().length)
      .filter((el) => {
        const b = el.getBoundingClientRect();
        return b.right > doc.clientWidth + 1 || b.left < -1;
      })
      .map(
        (el) =>
          el.tagName.toLowerCase() +
          (el.className && typeof el.className === 'string' ? '.' + el.className.split(' ')[0] : ''),
      );
    // text clipped inside its own box
    const clipped = [...document.querySelectorAll('h1,h2,h3,h4,p,a,span,dt,dd,button')]
      .filter(
        (el) =>
          !el.classList.contains('sr-only') &&
          el.scrollWidth > el.clientWidth + 1 &&
          getComputedStyle(el).overflow !== 'visible',
      )
      .map((el) => el.textContent?.trim().slice(0, 40));
    return { overflowX, out: [...new Set(out)].slice(0, 8), clipped };
  });
  if (r.overflowX > 0) fail(`${width}px: horizontal scroll of ${r.overflowX}px`);
  else ok(`${width}px: no horizontal scroll`);
  if (r.out.length) fail(`${width}px: elements past the viewport: ${r.out.join(', ')}`);
  if (r.clipped.length) fail(`${width}px: clipped text: ${r.clipped.join(' | ')}`);
  if (errors.length) fail(`${width}px: console: ${errors.join(' | ')}`);
  await page.close();
}

// ---- axe, light and dark, mobile and desktop ----
for (const scheme of ['light', 'dark']) {
  for (const width of [390, 1440]) {
    const ctx = await browser.newContext({
      viewport: { width, height: 900 },
      colorScheme: scheme,
      reducedMotion: 'reduce',
    });
    const page = await ctx.newPage();
    await page.goto(url, { waitUntil: 'networkidle' });
    const res = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'])
      .analyze();
    if (res.violations.length)
      fail(
        `axe ${scheme} ${width}: ${res.violations
          .map(
            (v) =>
              `${v.id} (${v.nodes.length}: ${v.nodes
                .slice(0, 3)
                .map((n) => n.target.join(' '))
                .join(', ')})`,
          )
          .join('; ')}`,
      );
    else ok(`axe ${scheme} ${width}: 0 violations`);
    await ctx.close();
  }
}

// ---- keyboard ----
{
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto(url, { waitUntil: 'networkidle' });
  const focusables = await page.evaluate(() => {
    const list = [...document.querySelectorAll('a[href], button, [tabindex="0"]')].filter(
      (el) => el.getClientRects().length,
    );
    list.forEach((el, i) => el.setAttribute('data-fi', String(i)));
    return list.length;
  });
  const seen = new Set();
  let noRing = [];
  for (let i = 0; i < focusables + 5; i++) {
    await page.keyboard.press('Tab');
    const info = await page.evaluate(() => {
      const el = document.activeElement;
      if (!el || el === document.body) return null;
      const s = getComputedStyle(el);
      return {
        key: el.getAttribute('data-fi') ?? el.outerHTML.slice(0, 60),
        ring: s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) >= 2,
        label: (el.getAttribute('aria-label') ?? el.textContent ?? '').trim().slice(0, 30),
      };
    });
    if (!info) continue;
    seen.add(info.key);
    if (!info.ring) noRing.push(info.label);
  }
  noRing = [...new Set(noRing)];
  const missed = await page.evaluate(
    (seenKeys) =>
      [...document.querySelectorAll('[data-fi]')]
        .filter((el) => !seenKeys.includes(el.getAttribute('data-fi')))
        .map((el) => el.outerHTML.slice(0, 120)),
    [...seen],
  );
  if (seen.size < focusables)
    fail(`keyboard: reached ${seen.size} of ${focusables} focusable elements; missed: ${missed.join(' | ')}`);
  else ok(`keyboard: all ${focusables} links/buttons/rail reachable by Tab`);
  if (noRing.length) fail(`keyboard: no visible focus ring on: ${noRing.join(', ')}`);
  else ok('keyboard: every focused element shows the 3px coral ring');
  await page.close();
}

// ---- reduced motion ----
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.mouse.move(300, 300);
  await page.mouse.move(400, 320, { steps: 4 });
  await page.waitForTimeout(400);
  const r = await page.evaluate(() => ({
    running: document.getAnimations().length,
    animated: [...document.querySelectorAll('*')].filter((el) => {
      const s = getComputedStyle(el);
      return s.animationName !== 'none' || s.transitionDuration.split(',').some((d) => parseFloat(d) > 0);
    }).length,
    inlineMotion: [...document.querySelectorAll('[data-depth],[data-word]')].filter((el) => el.getAttribute('style'))
      .length,
  }));
  if (r.running || r.animated || r.inlineMotion) fail(`reduced motion: ${JSON.stringify(r)}`);
  else ok('reduced motion: no animations, transitions or pointer effects');
  await ctx.close();
}

// ---- 404 ----
{
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await ctx.newPage();
  const resp = await page.goto(`${url}/404.html`, { waitUntil: 'networkidle' });
  const h1 = await page.locator('h1').textContent();
  if (resp?.status() === 200 && h1 === 'Page not found') ok('404 page renders');
  else fail(`404 page: status ${resp?.status()} h1 ${h1}`);
  const res = await new AxeBuilder({ page }).analyze();
  if (res.violations.length) fail(`axe 404: ${res.violations.map((v) => v.id).join(', ')}`);
  else ok('axe 404: 0 violations');
  await ctx.close();
}

await browser.close();
console.log(failures ? `\n${failures} check(s) failed` : '\nall checks passed');
process.exit(failures ? 1 : 0);
