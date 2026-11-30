---
name: portfolio-design-system
description: Define or extend shared CSS tokens, component variants, and visual states for the portfolio. Use for consistency across pages and reusable sections.
license: MIT
---

# Portfolio design system

Website-focused fork of the UI UX Pro Max design-system skill. The token references, starter config, and helpers come from version 2.15.0 of the installed plugin.

1. Inspect the project's current styles and shared components. Reuse the existing tokens and patterns that fit the design.
2. Define shared color, typography, spacing, and layout values in CSS custom properties. Use semantic names for recurring roles and component aliases where they make a variant easier to maintain.
3. Specify shared component structure and applicable hover, focus, active, and disabled states. Keep repeated portfolio records separate from their React rendering components.
4. Check the tokens and layouts with real portfolio content at narrow and wide widths.

Read the relevant reference when extending the system.

- [Token architecture](references/token-architecture.md) explains primitive, semantic, and component layers.
- [Primitive tokens](references/primitive-tokens.md), [semantic tokens](references/semantic-tokens.md), and [component tokens](references/component-tokens.md) describe each layer.
- [Component specifications](references/component-specs.md) and [states and variants](references/states-and-variants.md) cover shared components.

The [JSON starter](templates/design-tokens-starter.json) and [CSS generator](scripts/generate-tokens.cjs) are available if the project adopts JSON as its token source. Run the generator with `--config <input.json> -o <output.css>` and review the diff. The [token checker](scripts/validate-tokens.cjs) can scan a directory with `--dir <directory>`. Treat its output as review leads and check each finding in context. Script paths are relative to this skill directory.
