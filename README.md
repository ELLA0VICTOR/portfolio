# Victor Ella: portfolio

Personal site of Victor Ella, software engineer in Abuja, Nigeria. Live at
[victor-ella.vercel.app](https://victor-ella.vercel.app).

An illustrated Abuja skyline at blue hour, a word-reactive serif greeting, a sideways gallery of
ten projects with hand-drawn covers, an index of more builds and a contact band with a live
Abuja clock. Light and dark follow the OS; all motion stops under `prefers-reduced-motion`.

## Stack

- Vite 7, React 19, TypeScript (strict)
- Tailwind CSS 4 with the design tokens as CSS variables (`src/styles/index.css`)
- Prerendered at build (`scripts/prerender.mjs`) and hydrated; no runtime dependencies beyond React
- Self-hosted Fraunces and Schibsted Grotesk (OFL)

## Structure

```
src/
  App.tsx                 page composition
  components/             Nav, hero/ (Hero, Sky, SkylineScene), About, work/ (Work, ProjectCard),
                          BuildsIndex, Contact, NotFound, ui/ (Button, icons)
  covers/                 one component per project cover
  content/                projects.ts, builds.ts, site.ts (typed, figures carry source comments)
  hooks/                  useHeroMotion, useRail, useAbujaClock
  styles/index.css        tokens, Tailwind theme, keyframes
scripts/                  prerender, screenshots, visual compare, checks, asset generation
reference/                the approved design and its target screenshots
```

## Commands

```
npm run dev         # dev server on :5173
npm run build       # typecheck, build, prerender index.html and 404.html
npm run preview     # serve dist on :4173
npm run lint
npm run format
node scripts/shots.mjs http://localhost:4173 screenshots/app && node scripts/compare.mjs
node scripts/check.mjs      # overflow, axe, keyboard, reduced motion, 404
node scripts/assets.mjs     # OG image, favicons, manifest
```
