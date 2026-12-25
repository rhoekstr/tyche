# CLAUDE.md

Canonical, version-controlled guide for working in this repo. Keep it in sync with the code and
[`Reference.md`](./Reference.md).

## What Tyche is
A decision-making **randomizer** — 27 built-in themed lists plus custom options. **React 19 +
TypeScript + Vite + Tailwind v4**, mobile-first, client-side only. Awry Labs: no tracking.
('So Random!' / Disney-randomizer lineage.)

## Build / run / test / deploy
```bash
npm install
npm run dev         # Vite dev server
npm run build       # tsc -b && vite build  (type-check gates the build)
npm run lint        # oxlint (includes the React hooks and compiler rules)
npm run test        # vitest run   (npm run test:watch for watch mode)
npm run deploy      # build → scripts/deploy.sh commits dist/ to the gh-pages branch
```
`predeploy` copies `dist/index.html` → `dist/404.html` so client-side routes survive a hard refresh on
GitHub Pages (the SPA fallback). **Keep that** if you touch routing or deploy.

## Architecture
React 19 function components; `react-router-dom` v7 for routes; **Tailwind v4** (via
`@tailwindcss/vite`) for styling; source under `src/`. Tests are **Vitest**, covering the
pure logic in `src/utils`. There is no browser simulator installed, so check components in a real browser.
The build runs `tsc -b` first — **TypeScript errors fail the build**, so keep types clean.

## Conventions
- TypeScript throughout; function components + hooks; Tailwind utilities over ad-hoc CSS. Mobile-first.
- Lint clean and tests green before deploy; the build won't pass with type errors.
- Keep dependencies few: check what a package brings with it before adding one.
- No tracking / analytics (Awry brand rule).
- Commits: branch from `main`.

## Docs
- **CLAUDE.md** (this) — orientation, build/test/deploy, conventions.
- **Reference.md** — fuller architecture / spec (keep current).
- `README.md` — short front door for visitors.
