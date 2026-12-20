// Copy audit: visible text and accessible labels of the reference vs the app, line by line.
// usage: node scripts/copy-audit.mjs [appUrl=http://localhost:4173]
import { chromium } from 'playwright';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const appUrl = process.argv[2] ?? 'http://localhost:4173';
const browser = await chromium.launch();
async function grab(url) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto(url, { waitUntil: 'networkidle' });
  const out = await page.evaluate(() => {
    const clock = document.getElementById('clock2') ?? document.querySelector('[data-clock]');
    if (clock) clock.textContent = 'HH:MM in Abuja';
    const text = document.body.innerText
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);
    const labels = [...document.querySelectorAll('[aria-label]')].map(
      (el) => `aria-label: ${el.getAttribute('aria-label')}`,
    );
    const links = [...document.querySelectorAll('a[href]')].map((a) => `href: ${a.getAttribute('href')}`);
    return [...text, ...labels, ...links];
  });
  await page.close();
  return out;
}
const ref = await grab(pathToFileURL(resolve('reference/reference.html')).href);
const app = await grab(appUrl);
const count = (arr) => arr.reduce((m, l) => m.set(l, (m.get(l) ?? 0) + 1), new Map());
const r = count(ref);
const a = count(app);
let diffs = 0;
for (const [line, n] of r)
  if ((a.get(line) ?? 0) !== n) {
    diffs++;
    console.log(`only in reference (${n} vs ${a.get(line) ?? 0}): ${line}`);
  }
for (const [line, n] of a)
  if ((r.get(line) ?? 0) !== n) {
    diffs++;
    console.log(`only in app (${n} vs ${r.get(line) ?? 0}): ${line}`);
  }
console.log(`${ref.length} reference lines, ${app.length} app lines, ${diffs} difference(s)`);
await browser.close();
