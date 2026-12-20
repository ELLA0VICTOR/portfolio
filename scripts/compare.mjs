// Side-by-side comparison: reference shot | app shot | diff, for every section/size/scheme.
// usage: node scripts/compare.mjs [refDir=reference/shots] [appDir=screenshots/app] [out=screenshots/compare]
// Prints the share of pixels that differ (per-channel delta > 24) and any height mismatch.
import { chromium } from 'playwright';
import { readdirSync, readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const [refDir = 'reference/shots', appDir = 'screenshots/app', out = 'screenshots/compare'] = process.argv.slice(2);
mkdirSync(out, { recursive: true });
const only = process.env.ONLY ? new RegExp(process.env.ONLY) : null;

const browser = await chromium.launch();
const page = await browser.newPage();
const rows = [];
for (const file of readdirSync(refDir).filter((f) => f.endsWith('.png'))) {
  if (only && !only.test(file)) continue;
  let app;
  try {
    app = readFileSync(join(appDir, file));
  } catch {
    rows.push({ file, error: 'missing app shot' });
    continue;
  }
  const ref = readFileSync(join(refDir, file));
  const toUrl = (b) => `data:image/png;base64,${b.toString('base64')}`;
  const result = await page.evaluate(
    async ([a, b]) => {
      const load = (src) =>
        new Promise((res) => {
          const i = new Image();
          i.onload = () => res(i);
          i.src = src;
        });
      const [ia, ib] = await Promise.all([load(a), load(b)]);
      const w = Math.max(ia.width, ib.width);
      const h = Math.max(ia.height, ib.height);
      const draw = (img) => {
        const c = document.createElement('canvas');
        c.width = w;
        c.height = h;
        const x = c.getContext('2d');
        x.fillStyle = '#f0f';
        x.fillRect(0, 0, w, h);
        x.drawImage(img, 0, 0);
        return x.getImageData(0, 0, w, h);
      };
      const da = draw(ia);
      const db = draw(ib);
      const diff = new ImageData(w, h);
      let bad = 0;
      for (let p = 0; p < da.data.length; p += 4) {
        const d = Math.max(
          Math.abs(da.data[p] - db.data[p]),
          Math.abs(da.data[p + 1] - db.data[p + 1]),
          Math.abs(da.data[p + 2] - db.data[p + 2]),
        );
        const off = d > 24;
        if (off) bad++;
        diff.data[p] = off ? 255 : da.data[p] * 0.25;
        diff.data[p + 1] = off ? 40 : da.data[p + 1] * 0.25;
        diff.data[p + 2] = off ? 80 : da.data[p + 2] * 0.25;
        diff.data[p + 3] = 255;
      }
      const gap = 24;
      const label = 28;
      const c = document.createElement('canvas');
      c.width = w * 3 + gap * 2;
      c.height = h + label;
      const x = c.getContext('2d');
      x.fillStyle = '#fff';
      x.fillRect(0, 0, c.width, c.height);
      x.fillStyle = '#000';
      x.font = '16px sans-serif';
      x.fillText('reference', 4, 20);
      x.fillText('app', w + gap + 4, 20);
      x.fillText('diff', 2 * (w + gap) + 4, 20);
      x.putImageData(da, 0, label);
      x.putImageData(db, w + gap, label);
      x.putImageData(diff, 2 * (w + gap), label);
      return {
        png: c.toDataURL('image/png'),
        pct: (bad / (w * h)) * 100,
        refH: ia.height,
        appH: ib.height,
      };
    },
    [toUrl(ref), toUrl(app)],
  );
  writeFileSync(join(out, file), Buffer.from(result.png.split(',')[1], 'base64'));
  rows.push({ file, diffPct: Number(result.pct.toFixed(2)), refH: result.refH, appH: result.appH });
}
await browser.close();
for (const r of rows) {
  if (r.error) console.log(`${r.file.padEnd(26)} ${r.error}`);
  else
    console.log(
      `${r.file.padEnd(26)} diff ${String(r.diffPct).padStart(6)}%   height ref ${r.refH} / app ${r.appH}${r.refH !== r.appH ? '  <-- height differs' : ''}`,
    );
}
writeFileSync(join(out, 'summary.json'), JSON.stringify(rows, null, 2));
