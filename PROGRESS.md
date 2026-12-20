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
- [ ] 4. Quadrotor Virtual Lab: C:\Users\kolev\Desktop\virtual-lab already existed (user's working copy,
      on main = origin/main 09a33c1, untracked thesis files present: never upload them).
      `npm run build` passes with no changes, so no fix branch was needed.
      Deploy plan: new Vercel project `quadrotor`, prebuilt deploy (`vercel build --prod` then
      `vercel deploy --prebuilt --prod`) so only dist output is uploaded. Expected URL
      https://quadrotor.vercel.app (currently DEPLOYMENT_NOT_FOUND = not in use). WAITING for user's yes.
      After deploy: add `live` to the lab entry in src/content/projects.ts.
- [ ] 5. Production polish (OG image, favicons, sitemap, robots, 404, meta).
- [ ] 6. Pass check.
- [ ] 7. Commit, build, preview, report. Do not push or deploy the portfolio without approval.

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
