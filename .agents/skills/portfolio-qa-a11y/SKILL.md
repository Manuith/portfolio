---
name: portfolio-qa-a11y
description: Audit the running portfolio for accessibility with axe and manual keyboard, contrast, and semantic structure checks. Use for accessibility QA on pages and interactive states.
---

# Portfolio accessibility QA

Adapted from the installed qa-a11y skill for this repository.

1. Use the portfolio's actual running URL and include the relevant routes and interactive states. Check the package scripts if a local instance is needed.
2. Run the available axe integration. With axe CLI, run `npx @axe-core/cli <url> --tags wcag2a,wcag2aa,wcag21a,wcag21aa --exit`. If the automated scan cannot run, report the blocker and continue the available manual checks.
3. Verify keyboard reachability and operation, logical focus order, visible focus, and focus return for interactions that move focus. Check for traps.
4. Check heading order, landmarks, accessible names, and meaningful image alternatives. Examine contrast in context, including states and text over images, where automation cannot judge it. AA text contrast is 4.5:1 for ordinary text and 3:1 for large text.

Report the routes and states checked, issues with rule or criterion and location, and any checks that remain unverified. Record any automated violations as failures. A clean axe scan covers the rules and states exercised by the scan. Report manual findings separately.
