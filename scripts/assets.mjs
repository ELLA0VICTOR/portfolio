// Generates static assets into public/ with Playwright (run when the scene or mark changes):
//   og.png (1200x630, drawn from the hero scene), favicon.svg, favicon.ico (16+32),
//   apple-touch-icon.png (180), icon-192.png, icon-512.png, site.webmanifest
// usage: node scripts/assets.mjs
import { chromium } from 'playwright';
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const ref = readFileSync('reference/reference.html', 'utf8');
const sceneStart = ref.indexOf('<svg class="scene"');
const scene = ref.slice(sceneStart, ref.indexOf('</svg>', sceneStart) + 6);
// setContent pages can't load file:// fonts, so embed them
const fontUrl = (f) => `data:font/woff2;base64,${readFileSync(resolve('public/fonts', f)).toString('base64')}`;

// Monogram: a serif V on ultramarine with the coral dot. Drawn as paths so it needs no font.
const MARK = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
  <rect width="32" height="32" rx="7" fill="#1d2bd6"/>
  <path d="M5.6 7.5h8.2v1.3l-1.9.4 4.6 12.1 4.3-12.1-2-.4V7.5h6.4v1.3l-1.5.4-6.4 16.3h-2.1L8.8 9.2l-1.6-.4z" fill="#f7f5ef"/>
  <circle cx="25" cy="23.6" r="2.3" fill="#ff6a48"/>
</svg>`;

const OG = `<!doctype html><html><head><style>
@font-face{font-family:Fraunces;src:url(${fontUrl('fraunces.woff2')}) format('woff2');font-weight:300 800}
@font-face{font-family:'Schibsted Grotesk';src:url(${fontUrl('schibsted-grotesk.woff2')}) format('woff2');font-weight:400 600}
html,body{margin:0}
.og{position:relative;width:1200px;height:630px;overflow:hidden;color:#f7f5ef;
  background:linear-gradient(#0b1168,#2f49e4 88%);font-family:'Schibsted Grotesk',sans-serif}
.scene{position:absolute;left:0;right:0;bottom:0;width:100%;height:360px}
.stars{position:absolute;inset:0 0 40% 0;opacity:.75;background-image:radial-gradient(2px 2px at 12% 22%,#fff 50%,transparent 51%),radial-gradient(1.2px 1.2px at 31% 12%,#fff 50%,transparent 51%),radial-gradient(2.2px 2.2px at 47% 30%,#fff 50%,transparent 51%),radial-gradient(1.2px 1.2px at 63% 9%,#fff 50%,transparent 51%),radial-gradient(2px 2px at 78% 24%,#fff 50%,transparent 51%),radial-gradient(1.2px 1.2px at 91% 14%,#fff 50%,transparent 51%),radial-gradient(1px 1px at 86% 40%,#fff 50%,transparent 51%),radial-gradient(1px 1px at 22% 44%,#fff 50%,transparent 51%)}
.copy{position:absolute;left:72px;top:64px}
h1{margin:0;font:620 92px/1.02 Fraunces,serif;font-variation-settings:"SOFT" 50,"opsz" 144;letter-spacing:-.025em}
p{margin:16px 0 0 .3em;font-size:26px;font-weight:500;color:#ffd2bf}
.win-l{fill:#ffd9a8}
.car{transform:translateX(330px)}.car.b{transform:translateX(980px)}
</style></head><body><div class="og">${scene}<div class="stars"></div>
<div class="copy"><h1>Hi, I&rsquo;m<br>Victor Ella</h1><p>Software engineer</p></div></div></body></html>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });

await page.setContent(OG, { waitUntil: 'load' });
await page.evaluate(() => document.fonts.ready);
await page.locator('.og').screenshot({ path: 'public/og.png' });

async function icon(size, file, { rounded = true } = {}) {
  const svg = rounded ? MARK : MARK.replace(' rx="7"', '');
  await page.setViewportSize({ width: size, height: size });
  await page.setContent(
    `<html><body style="margin:0;background:transparent">${svg.replace('<svg ', `<svg width="${size}" height="${size}" `)}</body></html>`,
  );
  return page.locator('svg').screenshot({ path: file, omitBackground: true });
}

writeFileSync('public/favicon.svg', MARK + '\n');
await icon(180, 'public/apple-touch-icon.png', { rounded: false });
await icon(192, 'public/icon-192.png');
await icon(512, 'public/icon-512.png');
const png16 = await icon(16, 'screenshots/_icon16.png');
const png32 = await icon(32, 'screenshots/_icon32.png');
await browser.close();

// favicon.ico: an ICO container holding the two PNGs
const images = [
  [16, png16],
  [32, png32],
];
const header = Buffer.alloc(6 + 16 * images.length);
header.writeUInt16LE(0, 0);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(images.length, 4);
let offset = header.length;
images.forEach(([size, buf], i) => {
  const e = 6 + i * 16;
  header.writeUInt8(size, e);
  header.writeUInt8(size, e + 1);
  header.writeUInt8(0, e + 2);
  header.writeUInt8(0, e + 3);
  header.writeUInt16LE(1, e + 4);
  header.writeUInt16LE(32, e + 6);
  header.writeUInt32LE(buf.length, e + 8);
  header.writeUInt32LE(offset, e + 12);
  offset += buf.length;
});
writeFileSync('public/favicon.ico', Buffer.concat([header, ...images.map(([, b]) => b)]));

writeFileSync(
  'public/site.webmanifest',
  JSON.stringify(
    {
      name: 'Victor Ella',
      short_name: 'Victor Ella',
      icons: [
        { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
        { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
      ],
      theme_color: '#0b1168',
      background_color: '#0b1168',
      display: 'standalone',
    },
    null,
    2,
  ) + '\n',
);
console.log('assets written to public/');
