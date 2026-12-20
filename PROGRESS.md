# Progress: "blue hour" portfolio rebuild

Branch: `blue-hour` (from `main` d1d9fea). Brief: rebuild `reference/reference.html` as the real app.
Rules: see CLAUDE.md. Update this file after every step.

## Steps

- [x] 0. Repo at C:\Users\kolev\Desktop\portfolio, main pulled (up to date). Local branch `boundary`
      (rejected design, never pushed: origin had only `main`) deleted with its build/screenshot folders.
      `blue-hour` created from main.
- [x] 1. reference/reference.html saved verbatim. Reference shots in reference/shots/
      (hero/about/work/index/contact x 1440/390 x light/dark, reduced motion so the scene is frozen).
- [x] 2. CLAUDE.md written.
- [x] 3. App built section by section (Vite + React 19 + TS strict + Tailwind 4). Compare:
      `node scripts/shots.mjs http://localhost:5173 screenshots/app && node scripts/compare.mjs`.
      Result: 19 of 20 section shots are pixel-identical (0.00%); work-1440-light differs 0.07% only
      on the award line (deliberate contrast fix, see Decisions). Interactions compared with
      `node scripts/interact.mjs` (parallax, word weight, card hover, counter via buttons/keys/scroll).
- [x] 4. Quadrotor Virtual Lab: C:\Users\kolev\Desktop\virtual-lab (user's working copy, main = origin/main
      09a33c1, untracked thesis files present) builds cleanly; no changes, no branch. Deployed with the
      user's approval on 2026-12-20 as new Vercel project `quadrotor` from a scratch copy of dist/ only:
      https://quadrotor.vercel.app (verified: 200, 3D scene renders, no console errors; .env.local not
      served). Card links to it (commit 8a27c5e).
- [x] 5. Production polish: OG image + favicon set (scripts/assets.mjs), sitemap.xml, robots.txt,
      manifest, meta/OG tags in index.html, prerendered 404.html, vercel.json cache headers.
- [x] 6. Pass check (on `npm run preview`, http://localhost:4173):
      typecheck/lint/build clean; visual compare 19/20 identical (work-1440-light 0.07%, award colour);
      no horizontal scroll or clipping at 360/390/768/1440/1920 (scripts/check.mjs); axe 0 violations
      light/dark x 390/1440 and on 404; keyboard: all 46 focusables reachable, coral ring on each;
      reduced motion: no animations/transitions/pointer effects; Lighthouse mobile: Perf 98-100,
      A11y 100, BP 100, SEO 100, CLS 0, LCP 0.9-1.0 s (reports/lh-mobile-*.json); links: 35/36 = 200,
      LinkedIn returns 999 to automated requests; copy audit: 233/233 lines identical.
- [x] 7. Committed on blue-hour (not pushed). Scroll reveal added at the user's request (step 8).
- [x] 8. Scroll reveal: useScrollReveal + reveal() on About, Work, Index and Contact blocks; re-ran all
      checks (visual 19/20 identical, axe 0, Lighthouse mobile 99-100/100/100/100, CLS 0).
      Pushed and deployed with the user's approval on 2026-12-20: blue-hour and main at 040fb32;
      Vercel production deployment portfolio-oqd2sfzc0 Ready; live at https://victor-ella.vercel.app (verified).

## Facts found

- Vercel CLI is logged in as `ella0victor` (team "victor-ellas-projects").
- Portfolio Vercel project: `portfolio` (prj_cWBv9RIAMYuH2Rp2E1MEZPrqqLF1), git ELLA0VICTOR/portfolio,
  production branch `main`, Vite preset, output `dist`. victor-ella.vercel.app is its production alias.
  portfolio-two-sigma-92.vercel.app (the repo's homepage field) now returns 404.
- GitHub public repos: 63 (API, 2026-12-20), matches the reference copy.

## Decisions (to list in the report)

- Fonts: self-hosted the exact latin woff2 files Google Fonts serves for the reference's request
  (fontsource's build differed by ~1px in glyph advances). OFL licences in public/fonts.
- Award line colour in light mode: #d1401f instead of #ff6a48 (coral on white is 2.8:1; needs 4.5:1
  for Accessibility 100). Dark mode unchanged.
- Rail: at the end of a wide rail, Prev now moves on the first press (reference quirk: first press
  did nothing at 1440). Counter values otherwise identical to the reference.
- a11y-only markup (no visual change): role="region" on the rail, role="group" on the Stack block,
  aria-hidden on decorative SVGs, aria-live on the counter.
- 404 copy ("404", "Page not found", "Back to the portfolio") is new by necessity.

## After launch (2026-12-20)

- Live Lighthouse first showed CLS 0.06 at 412px (font swap rewrapped the hero buttons). Fixed with
  per-weight metric-matched fallback faces (7e60068). Live Lighthouse mobile after the fix:
  Performance 97-98, Accessibility 100, Best Practices 100, SEO 100, CLS 0.003, LCP 1.3-1.4 s.
- Production deployment portfolio-jzkv7ls0t is live at https://victor-ella.vercel.app; main = blue-hour.
- Suggested follow-up for the owner: set the GitHub repo's homepage field to https://victor-ella.vercel.app
  (it still points at portfolio-two-sigma-92.vercel.app, which returns 404).
