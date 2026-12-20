// Build step: render the page to static HTML so it paints before any JS runs.
// - dist/index.html: home, hydrated by src/main.tsx
// - dist/404.html: static 404 (no JS), served by Vercel for unknown paths
// The single stylesheet is inlined to save a render-blocking request.
import { readFileSync, writeFileSync, rmSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

const dist = 'dist';
const ssr = await import(pathToFileURL(join('dist-ssr', 'entry-server.js')).href);
let template = readFileSync(join(dist, 'index.html'), 'utf8');

// inline the CSS
const cssFile = readdirSync(join(dist, 'assets')).find((f) => f.endsWith('.css'));
if (cssFile) {
  const css = readFileSync(join(dist, 'assets', cssFile), 'utf8');
  template = template.replace(/<link rel="stylesheet"[^>]*href="\/assets\/[^"]+\.css"[^>]*>/, `<style>${css}</style>`);
}

const home = template.replace('<!--app-->', ssr.renderHome());
writeFileSync(join(dist, 'index.html'), home);

// 404: same head, no app script, noindex
const notFound = template
  .replace('<!--app-->', ssr.renderNotFound())
  .replace(/<script type="module"[^>]*><\/script>/, '')
  .replace(/<link rel="modulepreload"[^>]*>/g, '')
  .replace(
    '<title>Victor Ella portfolio</title>',
    '<title>Page not found · Victor Ella</title>\n    <meta name="robots" content="noindex" />',
  )
  .replace(/\s*<link rel="canonical"[^>]*>/, '')
  .replace(/\s*<meta property="og:url"[^>]*>/, '');
writeFileSync(join(dist, '404.html'), notFound);

rmSync('dist-ssr', { recursive: true, force: true });
console.log('prerendered dist/index.html (%d KB) and dist/404.html', Math.round(home.length / 1024));
