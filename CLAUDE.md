# CLAUDE.md

Canonical, version-controlled guide for working in this repo. Keep it in sync with the code and
[`Reference.md`](./Reference.md).

## What Tyche is
A decision-making **randomizer** — 27 built-in themed lists plus custom options. **Preact +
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
Function components on **Preact**, imported as `react`: `vite.config.ts` and `tsconfig.app.json` both point that
name at `preact/compat`, and oxlint needs it to apply all its React rules. Don't install `react`. Routes are
listed in `src/App.tsx` and handled by a small router of our own (`src/utils/navigation.ts`, plus `Link` and
`Pages` in `src/components/layout`). **Tailwind v4** (via `@tailwindcss/vite`) for styling; source under `src/`. Tests are **Vitest**, covering the
pure logic in `src/utils`. There is no browser simulator installed, so check components in a real browser.
The build runs `tsc -b` first — **TypeScript errors fail the build**, so keep types clean.

## Conventions
- TypeScript throughout; function components + hooks; Tailwind utilities over ad-hoc CSS. Mobile-first.
- In event handlers read `e.currentTarget`, not `e.target`, which Preact leaves untyped.
- Lint clean and tests green before deploy; the build won't pass with type errors.
- Keep dependencies few: check what a package brings with it before adding one.
- No tracking / analytics (Awry brand rule).
- Commits: branch from `main`.

## Docs
- **CLAUDE.md** (this) — orientation, build/test/deploy, conventions.
- **Reference.md** — fuller architecture / spec (keep current).
- `README.md` — short front door for visitors.
