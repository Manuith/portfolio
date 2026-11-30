# Manith Chhun’s engineering portfolio

A portfolio built with React, TypeScript, and Vite. The homepage and project details use the same project records, with shared components and a common CSS theme.

## Run locally

Use Node.js 24 or newer and npm. CI uses Node 24.

```sh
rtk proxy npm ci
rtk proxy npm run dev
```

Development serves the site at `http://localhost:5173/`. The production build and preview use `/portfolio/`. The commands also work with npm directly when RTK is unavailable.

## Edit content and design

- Add projects and their media metadata in [src/data/projects.ts](src/data/projects.ts). The first image is the homepage cover.
- Edit the introduction, education, experience, skills, and links in [src/data/profile.ts](src/data/profile.ts). Keep project images and résumés in [public/assets](public/assets).
- Update shared colors, type, and spacing in [src/styles/theme.css](src/styles/theme.css). Reusable blocks live in [src/components](src/components).
- See [AGENTS.md](AGENTS.md) for the content workflow, reuse rules, and verification steps.

The [original content snapshot](docs/research/legacy-portfolio-content.json) and [asset manifest](docs/research/legacy-portfolio-assets.json) provide historical sources. The assets from the original portfolio are checked against that manifest.

## Verify

```sh
rtk npm run check
rtk npm run preview
```

`check` runs ESLint, content and asset checks, formatting validation, strict TypeScript checks, and a production build. In preview, open `http://localhost:4173/portfolio/`. Project links such as `/portfolio/#/projects/dream-game-rpg` work on static hosting.

## Deploy

On GitHub, select GitHub Actions under Settings → Pages → Build and deployment → Source. After the reviewed changes reach `main`, run **Deploy portfolio to GitHub Pages** from the Actions tab, selecting `main`. The workflow deploys to [manuith.github.io/portfolio](https://manuith.github.io/portfolio/).
