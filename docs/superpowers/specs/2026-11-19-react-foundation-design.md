# React foundation

> Superseded by [the mind-map port scope](./2026-11-20-map-port.md). The editorial starter described here did not preserve the requested interface and has been replaced.

Direction accepted in the conversation on 2026-11-19: React + Vite + TypeScript, custom CSS, reusable UI components, and separate typed content for Manuith's portfolio. St-vn's portfolio was a stack reference only.

## Scope

Create a runnable foundation in the existing repository. Configure the `/portfolio/` GitHub Pages base path. Supply a compact working page with profile, selected projects, and contact links from the scraped site. This page demonstrates component boundaries and serves as a starting point; the map interaction and final visual direction remain separate work.

## Architecture

- `src/main.tsx`: React entry point and global stylesheet.
- `src/App.tsx`: compose the page from content and components.
- `src/components/SectionHeading.tsx`: consistent section labels and headings.
- `src/components/ProjectCard.tsx`: render a typed project entry.
- `src/data/portfolio.ts`: factual profile and project data with explicit types.
- `src/styles.css`: shared spacing, colors, typography, responsive layout, and focus styles.
- `public/favicon.svg`: local site icon.
- `vite.config.ts`: React integration and `/portfolio/` base.
- `.github/workflows/check.yml`: dependency install, typecheck, lint, formatting, production build.
- `.github/workflows/deploy.yml`: manually triggered GitHub Pages publication after checks pass.

Use `/` for local development and `/portfolio/` for production builds and previews. Use ordinary anchor navigation within a single page, so Pages does not need SPA rewrites. Public assets must use `import.meta.env.BASE_URL`. Do not add a router, global state library, animation library, or backend without a concrete requirement.

## Content and interaction

Show the three existing projects with factual summaries and status labels. Exclude the unfinished wind-harvester V2 material. Use the existing GitHub, LinkedIn, and email links. Resume files and project images remain inventoried for the next migration step; do not expose non-working download or gallery controls.

Use semantic HTML, native links, a skip link, visible keyboard focus, sufficient text contrast, and a layout that works at 375px and desktop widths. No artificial boot delay or animation is needed for this foundation.

## Quality and delivery

Strict TypeScript, ESLint, Prettier, an npm lockfile, and a production build establish the first checks. Verify the built output at `/portfolio/`, inspect both desktop and mobile layouts, and check browser errors. This small static starter does not need implementation-mirroring unit tests; add behavioral tests when interactive map/panel behavior is implemented.

Document Node requirements and exact local commands in the README. Add VS Code tasks for development and production preview. Do not publish during setup; provide a deliberate manual deployment workflow and instructions to enable GitHub Pages when ready.
