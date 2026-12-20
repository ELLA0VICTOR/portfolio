# Victor Ella portfolio: "blue hour"

The approved design is `reference/reference.html`. It is the visual source of truth.
Target screenshots live in `reference/shots/` (1440x900 and 390x844, light and dark, per section).
Where any instruction and the reference disagree, the reference wins, except for the
production additions listed under "Allowed additions".

## Scope rules

- Same sections, same order, same copy word for word, same colours, fonts, spacing,
  illustrations, motion and light/dark behaviour as the reference.
- Section order: Nav, Hero (skyline scene, word-reactive heading), About (facts + Stack grid),
  Selected work (sideways gallery of ten cards), More builds (index list), Contact band.
- Project order is fixed: Quil, Quits, Foresight, Argus, Quadrotor Virtual Lab, Ricochet,
  Silo, Trove, Teamfare, ZTrace.
- Do NOT add: sections, case-study pages, testimonials, a logo in the nav, italic headings,
  pill badges, gradients other than the existing sky and horizon glow, emoji, analytics,
  or any copy that is not in the reference.
- Allowed additions: SEO and Open Graph tags, an OG image (1200x630, drawn from the hero
  scene), a favicon set (monogram, never shown in the nav), sitemap.xml, robots.txt, a 404
  page in the same style, and the Quadrotor Virtual Lab "Live app" link.
- Every figure in `src/content/*.ts` carries a source comment pointing at the repo README line.

## Stack rules

- Vite + React 19 + TypeScript strict. No Tailwind (removed; pixel fidelity matters more).
- CSS is the reference CSS, split into `src/styles/*.css`. Keep its custom properties and
  `light-dark()` tokens unchanged.
- Components: Nav, Hero (+ SkylineScene), About, Work (rail with Prev/Next, arrow keys,
  scroll snap, "Project N of 10" counter), Index, Contact (live Abuja clock).
- The ten covers are in `src/covers/`, one component each, copied from the reference markup.
- Data: `src/content/projects.ts` (gallery) and `src/content/builds.ts` (index), typed.
- Motion: pointer parallax, word weight effect, car lights, blinking windows, spinning
  propellers, swaying leaves, pulsing ball. All motion off under `prefers-reduced-motion`.
- Scroll reveal (requested by the user on 2026-12-20, overriding the original "nothing hidden until
  scroll" rule): blocks marked with `reveal()` (src/lib/reveal.ts) fade and rise in after a short
  delay (useScrollReveal). It must stay progressive: the prerendered HTML shows everything, blocks
  on screen at load are never hidden, and reduced motion skips it. Check with
  `node scripts/reveal-check.mjs`.
- Fonts are self-hosted from `public/fonts/`: the exact latin woff2 files Google Fonts serves for
  the reference's font request (Fraunces opsz/wght 300-800/SOFT; Schibsted Grotesk variable 400-600).
  Family names stay "Fraunces" and "Schibsted Grotesk" so the reference CSS is unchanged.
- The home page is prerendered at build (`scripts/prerender.mjs`) and hydrated.
- Single page with hash links. Hosting: Vercel project `portfolio` (git: ELLA0VICTOR/portfolio,
  production branch `main`, live at victor-ella.vercel.app). No new accounts, no paid services.

## Commands

- `npm run dev`: dev server
- `npm run build`: typecheck, client build, SSR build, prerender (index.html + 404.html)
- `npm run preview`: serve `dist` on http://localhost:4173
- `npm run lint`, `npm run typecheck`
- `node scripts/shots.mjs <url|file> <outDir>`: section screenshots (1440/390, light/dark)
- `node scripts/compare.mjs`: side-by-side reference vs app images in `screenshots/compare/`
- `node scripts/assets.mjs`: regenerate OG image and favicons into `public/`
- `node scripts/check.mjs`, `node scripts/copy-audit.mjs`, `node scripts/interact.mjs`,
  `node scripts/reveal-check.mjs`: pass checks (run against `npm run preview`)

## Git

- Work on branch `blue-hour`. Never push, merge or deploy the portfolio without the
  user's explicit approval in chat.
