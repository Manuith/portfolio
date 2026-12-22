# Portfolio rebuild: source audit and stack recommendation

> Correction, 2026-11-20: The user’s goal is to preserve and improve the original mind-map interface. The conventional-layout proposal below was an incorrect assumption. The React map port now follows [this scope](../superpowers/specs/2026-11-20-map-port.md), with the full original source saved separately and all project media migrated.

Inspected: 2026-11-19. This report preserves the original source audit and initial framework comparison.

**Decision update, 2026-11-19:** The conversation settled on **React + Vite + TypeScript** to support reusable UI and the intended interactive portfolio. The Astro recommendation below is historical and superseded. The user authorized a runnable foundation; see the [accepted foundation scope](../superpowers/specs/2026-11-19-react-foundation-design.md). A working starter, checks, and a manual GitHub Pages workflow are now being implemented. Final map behavior and visual design remain future work.

## Destination and current repository

- Repository: <https://github.com/Manuith/portfolio>.
- Intended public URL: <https://manuith.github.io/portfolio/>.
- Local starting point: initial commit with a README and Git attributes; no application or build configuration.
- Existing public site: <https://manuith.github.io/my-portfolio/>.
- Existing source: <https://github.com/Manuith/my-portfolio>.

## Scraped material

The deployed site's JavaScript data was read in the browser and cross-checked against the public repository. [Content snapshot](./legacy-portfolio-content.json) preserves project data and original section HTML. [Asset manifest](./legacy-portfolio-assets.json) records the seven project images and two resume PDFs, their public URLs, sizes, and Git blob hashes. Images and PDFs have been inventoried, not downloaded or reviewed internally.

### Profile and background

- Electrical Engineering student with a computer science background; interests include embedded systems, automation, embedded systems, and electronics.
- Concordia University, Electrical Engineering (Co-op), 2025–present, as stated on the old site.
- Collège Lionel-Groulx, DEC in Computer Science and Mathematics, 2023–2025.

<!-- - Ecko Unltd, Sales Associate, Rosemere, QC, 2022–2023. -->

- GitHub: <https://github.com/Manuith>.
- LinkedIn: <https://www.linkedin.com/in/manith-chhun-14bba4258/>.
- Email: <mailto:chhunsmanith@gmail.com>.
- English and French resume PDFs exist in the old repository. Their currency and contents still need review before publication.

### Projects

| Project                    | Existing material                                                                                                    | Migration decision                                                                                 |
| -------------------------- | -------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| Mini Wind Energy Harvester | Arduino monitoring, brushed DC generator, resistive load testing, voltage divider, two V1 images; listed in progress | Preserve V1 evidence and distinguish completed work from planned work. Do not invent measurements. |
| Dream Game RPG             | Unity/C#, inverse kinematics, procedural limb control, collision-based combat; three images; listed completed        | Describe the author's specific contribution and retain team attribution.                           |
| EE Lab & Simulation        | LTspice, circuit analysis, theory/simulation/measurement comparison; two images; listed completed                    | Present as lab work rather than implying an independently deployed product.                        |

The wind harvester's V2 variant contains authoring instructions instead of finished copy, and both of its image entries lack a source URL. Exclude it from public pages until real content and evidence are supplied. Preserve it only in the research snapshot.

The old site lists programming, electrical engineering, frameworks/tools, and data/automation skills. Treat these as self-reported skills. Prefer showing the relevant tools beside project evidence instead of publishing a large undifferentiated icon wall.

## What needs more care

### Navigation and content hierarchy

The current portfolio places eight nodes on a canvas and uses side panels for the main content. The identity and project descriptions are absent from the initial document HTML. Visitors must discover the interaction before they can read the portfolio. The root biography and separate introduction also repeat the introductory role.

Recommended improvement: show the identity, engineering focus, selected work, and contact/resume actions immediately. Retain the circuit/engineering character through typography, restrained linework, and project imagery. An optional map can be an enhancement if the owner wants one.

### Accessibility and interaction

Canvas nodes use pointer/touch hit testing rather than semantic links or buttons. The JavaScript does not implement keyboard navigation for those nodes. Panels and the image overlay do not manage focus or expose dialog semantics. The Escape handler targets only the image overlay. A continuous animation loop renders 340 particles; the JavaScript contains no reduced-motion check. The stylesheet was not audited for reduced-motion rules.

Recommended improvement: semantic links, visible focus, keyboard-operable controls, a skip link, reduced-motion behavior, and native dialogs with focus restoration wherever modal media viewing is justified. Essential content must remain readable without JavaScript.

### Maintainability and publication

The existing JavaScript is about 80 KB across 1,644 lines and mixes content, canvas rendering, routes, markup, input handling, and state. It includes replacement wrappers around panel/image functions. The initial HTML has a generic title and no description, canonical URL, or social preview metadata. It also pulls an icon stylesheet from an unpinned `latest` URL.

Recommended improvement: keep content separate from rendering, use reusable components, generate static pages, optimize real screenshots/photos, and validate a production build under the actual repository subpath. A framework helps organize this work; it does not replace content editing or quality checks.

## Framework options

React is a UI library; Next.js is a framework built on React. They are not mutually exclusive alternatives.

| Approach                                | Fit for this project                                                                                                                              | Tradeoff                                                                                                                                             |
| --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Astro + TypeScript — recommended**    | Static portfolio, project case studies, Markdown content, minimal client JavaScript; React components can be added for specific interactive areas | Adds Astro conventions; interactive islands need deliberate boundaries.                                                                              |
| React + Vite + TypeScript               | Best if React practice or an interaction-heavy map is a primary goal                                                                              | A standard client-rendered SPA makes initial content dependent on JavaScript; static prerendering and direct-route handling require extra decisions. |
| Next.js + TypeScript with static export | Useful if learning Next.js is an explicit goal or there is a credible future move to server hosting                                               | GitHub Pages cannot provide Next.js server features; static export adds constraints that this content-focused site does not need.                    |

Astro can render the whole portfolio to HTML at build time and hydrate only selected interactive components. Start without React if the design only needs ordinary navigation and image viewing; add the official React integration when a real component benefits from React state.

Next.js is possible on GitHub Pages with `output: 'export'`, `basePath: '/portfolio'`, and directory-style static routes. Dynamic project routes must be generated at build time. Default server image optimization, Server Actions, request-time rendering, cookies, and other server-dependent behavior are unavailable in that deployment model; images need a compatible loader or disabled server optimization. Contact can use an email link; a form would need a separate service.

## Proposed first release

Assumption pending owner direction: a conventional portfolio is the primary experience, with engineering-inspired styling.

1. Home page: name and focus, selected projects, concise biography, education/experience, relevant skills, contact, and direct English/French resume links.
2. One static case-study page per project: context, personal contribution, approach, existing evidence, current status, and next steps where factual. Show missing sections only when real content is available.
3. Shared page shell: navigation, footer, consistent typography/spacing/color tokens, metadata, and responsive image handling.
4. Content layer: typed profile data and validated project content, separate from UI components. Draft work is excluded at build time.
5. Deployment: Astro static output, site origin `https://manuith.github.io`, base `/portfolio`, directory-style URLs, and GitHub Actions deployment. All page, image, PDF, canonical, and social URLs must respect the subpath.
6. A static 404 page and working direct loads for project pages; no dependence on a development server's SPA fallback.

The first release does not require a database, authentication, CMS, or hosted backend. The old site can continue running while this repository is built and reviewed.

## Release acceptance

- Type/content validation and production build pass reproducibly from a committed dependency lockfile.
- Build and checks run on pull requests; deployment runs only from the chosen release branch or a manual workflow.
- Test the built site served under `/portfolio/`, including a direct project-page visit and refresh.
- Check internal links, image/PDF existence, readable fallback content, page titles, descriptions, canonical URLs, sitemap, and social metadata.
- Review on narrow/mobile and desktop viewports for overflow, readable type, image sizing, navigation, and touch targets.
- Complete keyboard and reduced-motion checks, plus an automated accessibility scan; automated results do not replace manual inspection.
- Ensure no V2 placeholder copy, dead links, invented results, or unverified claims ship.
- Confirm resume content is current before public deployment. Download and inspect migrated assets as part of implementation.

## Setup sequence after direction is approved

1. Scaffold the selected stack and establish its Node version, lockfile, formatting, and type/content checks.
2. Configure the `/portfolio/` base path and shared URL handling before building pages.
3. Migrate and review the inventoried images/PDFs; write project content from the captured facts.
4. Build the home page and case-study template with semantic HTML and responsive styling.
5. Add focused interaction checks and validate the built output on the actual subpath.
6. Add GitHub Actions build/deploy workflows and document Settings → Pages → Source → GitHub Actions.
7. Review the finished site, deploy, and verify the public URL and direct routes.

## Primary references

- [Astro: GitHub Pages deployment and repository base paths](https://docs.astro.build/en/guides/deploy/github/)
- [Astro: islands architecture and selective interactivity](https://docs.astro.build/en/concepts/islands/)
- [Vite: static deployment and GitHub Pages configuration](https://vite.dev/guide/static-deploy.html#github-pages)
- [Next.js: static exports and unsupported server features](https://nextjs.org/docs/app/guides/static-exports)

This research stage preceded implementation. See the repository README for the current setup and deployment status.
