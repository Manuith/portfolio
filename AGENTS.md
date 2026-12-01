# Portfolio project guidance

These rules apply throughout this repository.

## Redesign scope

Keep React, TypeScript, and Vite. The interface is being redesigned from scratch, including layout, navigation, and visual design. Reuse verified portfolio content, assets, and compatible behavior. Use established patterns from the new design as they become available.

## Before changing the project

1. **Inspect the existing implementation.** Trace the relevant entry point and read the closest components, helpers, data, styles, and callers. Use the current checkout to confirm which patterns are active.
2. **Reuse by default.** Reuse or extend the component, helper, or pattern that already owns the behavior when it fits the redesign. If a new implementation is necessary, explain the gap it addresses. For example, inspect the existing gallery and modal behavior before adding shared media viewing.
3. **Use the existing source of truth.** Read portfolio entries from the project records and shared visual values from design tokens where defined. Keep values that belong to a single component local. When multiple views need the same content or behavior, let them share the same source.
4. **Verify assumptions.** Check the repository and material supplied by the user for facts, requirements, and behavior. Ask a focused question when missing information would materially change the outcome. State any smaller assumption that affects the result. Verify project ownership and evidence before adding public claims or metrics.

## Sources of truth for the portfolio

| Change                                                                 | Where it belongs                                                                                    |
| ---------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| Projects, tools, highlights, and project media descriptions            | [src/data/projects.ts](src/data/projects.ts)                                                        |
| Introduction, education, experience, skills, contact, and résumé links | [src/data/profile.ts](src/data/profile.ts)                                                          |
| Project images and résumé files                                        | [public/assets](public/assets)                                                                      |
| Shared colors, type sizes, spacing, and layout values                  | [src/styles/theme.css](src/styles/theme.css)                                                        |
| Shared UI such as sections, cards, media, tags, timelines, and dialogs | [src/components](src/components) and its shared stylesheet                                          |
| Homepage and project-detail layout or interactions                     | [src/features/portfolio](src/features/portfolio) and [src/features/projects](src/features/projects) |

### Add or update an entry

Set `projectPresentation` in [src/portfolioSettings.ts](src/portfolioSettings.ts) to `modal` or `page` to switch the presentation of all project links. Both modes use the same project records and detail component.

1. For a project, add or update its record in `projects.ts`. Use a unique lowercase hyphenated slug and keep it stable once linked. Supply a factual summary, personal or team role, status, tools, and any supported highlights.
2. Put project images under `public/assets/images/projects/` and reference them as `assets/images/projects/filename.ext`. Supply meaningful alt text, a caption, and a media kind of `photo`, `screenshot`, or `schematic`. The first image is the card cover. Existing media components handle the presentation and the Vite base path.
3. Add education, experience, skills, or contact entries to the relevant data list. Content-only additions should change the data and applicable media files. The existing components render new entries automatically.
4. When a change needs new behavior or presentation, extend the owning component or its shared styles first. Keep feature-specific layout with the feature and use the existing theme values.

The files under `docs/research/` are historical references for verifying source material. The typed data files above feed the app.

## Before finishing

Review the diff for duplicated content, styling, or behavior and check the changed feature through its normal entry point. In the handoff, identify the existing pattern reused and explain any new shared pattern or material assumption.

Run `rtk npm run check`. For a project addition, verify its homepage card and direct `#/projects/<slug>` link on port 5173.

For visual changes, capture and inspect browser screenshots on port 5173. For interactive changes, capture the relevant active state, such as hover or an open dialog. Keep screenshots outside the repository.

When available, use `caveman:lean-build` for feature work where the existing owner of a behavior is unclear, and `doubt` to challenge a specific uncertain assumption.

## Local server

Use port 5173 for all local portfolio development, previews, browser checks, and screenshots. Reuse the portfolio server already on that port. If a server needs to be started, use `rtk npm run dev -- --port 5173 --strictPort` from this repository so Vite fails if the port is occupied. If another app owns port 5173, report the conflict and wait for it to be resolved.
