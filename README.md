# Manuith’s portfolio

A React + TypeScript port of [the original mind-map portfolio](https://manuith.github.io/my-portfolio/), prepared for **https://manuith.github.io/portfolio/**.

The app preserves the eight-node graph, dark particle background, green node styling, profile links, mission dock, section panels, project tabs, image galleries, skills, timelines, and résumé links.

## Run locally

Use Node.js **24 or newer** and npm. CI uses Node 24.

```sh
rtk proxy npm ci
rtk proxy npm run dev
```

Open **http://localhost:5173/**. Development uses `/`; production builds and previews use `/portfolio/`.

VS Code tasks are available under **Terminal → Run Task → Portfolio: dev**. RTK follows the repository’s agent command convention; ordinary npm commands work on machines without RTK.

## Where to edit

- [src/data/projects.ts](./src/data/projects.ts): project summaries, status, tools, highlights, and image paths.
- [src/data/map.ts](./src/data/map.ts): graph labels, coordinates, and section headings.
- [src/features/panels/SectionContent.tsx](./src/features/panels/SectionContent.tsx): profile, education, experience, skills, contact, and résumés.
- [src/features/map/MapView.tsx](./src/features/map/MapView.tsx): React node controls, SVG connections, pan, zoom, and pinch.
- [src/features/map/Particles.tsx](./src/features/map/Particles.tsx): the canvas particle field, with reduced-motion and visibility handling.
- [src/features/projects/ProjectsPanel.tsx](./src/features/projects/ProjectsPanel.tsx): project tabs and details.
- [src/features/projects/Gallery.tsx](./src/features/projects/Gallery.tsx): project images and the full-size viewer.
- [src/components/Modal.tsx](./src/components/Modal.tsx): native dialogs, Escape handling, and focus restoration.
- [src/styles.css](./src/styles.css): the captured original styles, with local font-family names.
- [src/refinements.css](./src/refinements.css): React control styling, dialog adaptations, focus styles, and mobile corrections.

Start with the existing component boundaries. Keep content separate from interaction state; avoid putting the map, panels, and gallery into one large component.

## Source capture and assets

The original [HTML](./docs/research/original-site/index.html), [rendered markup](./docs/research/original-site/rendered.html), [stylesheet](./docs/research/original-site/styles.css), and [JavaScript](./docs/research/original-site/script.js) are saved separately for comparison. They are reference material and are excluded from formatting and linting.

All seven original project images and both English/French résumé PDFs have been copied into [public/assets](./public/assets). Tests compare their sizes and Git blob hashes with the original repository. The fonts and Devicon assets are served locally.

The original Prototype V2 entry contained writing prompts and missing image URLs. Its unfinished content remains in the research snapshot and is excluded from the public app.

The React port uses real buttons for graph nodes and SVG connections instead of drawing clickable labels onto the canvas. It keeps the original node coordinates and appearance while adding keyboard access. Dialogs restore focus to their triggers. The map has a reset control, and the mobile camera fits all eight nodes on screen. The simulated boot delay is omitted.

## Checks and preview

```sh
rtk proxy npm run format
rtk proxy npm run check
rtk proxy npm run preview
```

`check` runs ESLint, 12 tests for map geometry and migrated asset integrity, formatting validation, strict TypeScript checks, and a production build. Preview the generated build at **http://localhost:4173/portfolio/**.

Browser verification also covers section opening, keyboard project tabs, gallery cycling, nested Escape/focus behavior, pan/zoom/reset, direct hash links, mobile panel overflow, and reduced-motion behavior. Test touch gestures on a physical device before release.

## URLs and GitHub Pages

The app uses hash routes such as `/#/projects/dream-game-rpg`. Production links become `/portfolio/#/projects/dream-game-rpg`, so direct visits do not require server rewrites.

Use `assetUrl()` from [navigation.ts](./src/features/navigation.ts) for public images and PDFs. It reads Vite’s base path so assets work locally and under `/portfolio/`.

When the reviewed work is on `main`:

1. Open **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**.
2. Open **Actions → Deploy portfolio to GitHub Pages → Run workflow**, selecting `main`.
3. Verify **https://manuith.github.io/portfolio/** after the workflow completes.

Pull requests and pushes to `main` run checks. Deployment is manual and only accepts `main`. Nothing has been published during this work.
