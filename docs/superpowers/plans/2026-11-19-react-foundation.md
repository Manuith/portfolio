# React Foundation Implementation Plan

> Historical foundation plan. The working interface now follows [the corrected mind-map port scope](../specs/2026-11-20-map-port.md).

> **For agentic workers:** Execute this small, sequential foundation inline. Review the generated application and run the verification commands before reporting completion.

**Goal:** Make the approved React + Vite + TypeScript direction runnable and ready for iterative development at `/portfolio/`.

**Architecture:** Typed local content feeds focused React components. Vite builds a single-page static site; in-page links avoid deep-route fallback requirements on GitHub Pages. The initial page is a development foundation, with final map and visual design work deferred.

**Tech Stack:** React, TypeScript, Vite, custom CSS, ESLint, Prettier, npm, GitHub Actions.

## Task 1: Tooling (sequential)

Files: `package.json`, `package-lock.json`, `tsconfig.json`, `tsconfig.node.json`, `vite.config.ts`, `eslint.config.js`, `.prettierrc.json`, `.prettierignore`, `.gitignore`, `.nvmrc`.

- [x] Install React and React DOM, then the TypeScript/Vite/ESLint/Prettier development dependencies. Resolve and record exact versions and commit the npm lockfile.
- [x] Generate TypeScript configuration with `rtk proxy npx tsc --init`, then enable strict checking, bundler module resolution, React JSX, and no emit. Use a separate no-emit Node configuration for `vite.config.ts`.
- [x] Configure Vite:

```ts
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ command, isPreview }) => ({
  plugins: [react()],
  base: command === 'serve' && !isPreview ? '/' : '/portfolio/',
}));
```

- [x] Expose `dev`, `typecheck`, `lint`, `format`, `format:check`, `check`, `build`, and `preview` npm scripts. The `check` script runs typecheck, lint, format checking, and build in sequence.

## Task 2: Working page (depends on Task 1)

Files: `index.html`, `public/favicon.svg`, `src/main.tsx`, `src/App.tsx`, `src/vite-env.d.ts`, `src/data/portfolio.ts`, `src/components/SectionHeading.tsx`, `src/components/ProjectCard.tsx`, `src/styles.css`.

- [x] Add the React entry point, local favicon, page title/description, and no-JavaScript message.
- [x] Put the original profile facts and three projects in typed data. Each project has an ID, title, discipline, status, summary, and tool list. Exclude V2 prompts and absent images.
- [x] Compose a responsive shell from the two reusable components, using semantic headings, visible keyboard focus, skip navigation, real contact links, and no nonfunctional controls.
- [x] Keep the initial styling restrained and consistent; do not add a map implementation before its behavior is designed.

## Task 3: Delivery and onboarding (depends on Task 2)

Files: `.github/workflows/check.yml`, `.github/workflows/deploy.yml`, `.vscode/tasks.json`, `README.md`, `docs/research/portfolio-rebuild.md`.

- [x] Check pull requests and main-branch pushes with `npm ci` followed by `npm run check`. A separate manually triggered workflow checks, builds, and uploads `dist` to GitHub Pages with scoped deployment permissions.
- [x] Document the installation, editing, validation, and deployment steps. Mark the earlier Astro recommendation as superseded by the approved React direction.
- [x] Add development and preview tasks, and start the development server through the task tool.

## Task 4: Verification (depends on Task 3)

- [x] Run `rtk proxy npm run check`; expect all checks to exit successfully and a production build under `dist`.
- [x] Run `rtk proxy git diff --check`; expect no whitespace errors.
- [x] Preview the production build and open `/portfolio/`; check successful JS/CSS/favicon loads and the three actual project entries.
- [x] Inspect desktop and 375px mobile viewports for readable content, overflow, links, and focus behavior. Record material limitations instead of claiming final design completion.
- [x] Report the working local URL and explain which files to edit next. Leave public deployment as an explicit manual action.
