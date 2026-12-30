# Contributing to Tyche

Thanks for helping. Small fixes can go straight to a pull request. For anything bigger, please
[open an issue](https://github.com/rhoekstr/tyche/issues) first, so you don't spend time on something that won't fit.

## What fits

- **New lists**, and corrections to existing ones. [Adding a list](./Reference.md#adding-a-list) has the steps:
  a JSON file and an entry in the manifest, no code.
- **Bug fixes**, and improvements to accessibility, speed or phone layout.
- **New animations.** See [Adding an animation](./Reference.md#adding-an-animation).

## What doesn't

- Tracking, analytics, ads or accounts. Everything people save in Tyche stays in their browser.
- Anything that needs a server.
- Heavy dependencies. Tyche ships very few, so check what a package brings with it before you suggest one.

## Set up

You need Node 22.12 or later.

```sh
npm install
npm run dev      # local server
npm run lint     # oxlint, including the React hooks and compiler rules
npm test         # unit tests, once (npm run test:watch keeps them running)
npm run build    # type-check, then build
```

## How it's built

- **Preact, imported as `react`.** `vite.config.ts` and `tsconfig.app.json` point that name at `preact/compat`,
  and the linter needs it to apply its React rules. Please don't install `react`.
- **A small router of our own.** Routes are listed in `src/App.tsx`; the rest is in `src/utils/navigation.ts`, and
  `Link` and `Pages` in `src/components/layout`. A new route also needs a title and description in
  `src/utils/pageInfo.ts`, or the type-check fails.
- **Tailwind v4** for styling, with the theme in `src/index.css`.
- **Vitest** for tests. They cover logic, not components, so check anything visible in a real browser.

[Reference.md](./Reference.md) has the full picture.

## Conventions

- TypeScript throughout, with function components and hooks.
- Tailwind utilities rather than custom CSS. Design for phones first.
- In event handlers, read `e.currentTarget`, not `e.target`, which Preact leaves untyped.

## Pull requests

Branch from `main` and keep each pull request to one change. Before you open it:

- `npm run lint`, `npm test` and `npm run build` all pass. The build includes the type-check.
- New logic has a test.
- Anything visible has been checked in a browser, at phone width too.
- `Reference.md` is updated if you changed something it describes.

Contributions are released under the project's [MIT license](./LICENSE).
