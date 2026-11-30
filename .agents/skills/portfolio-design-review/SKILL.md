---
name: portfolio-design-review
description: Review portfolio UI changes for visual consistency, navigation, responsive layout, and interaction states. Use for a design or UX review of a working-tree or branch diff.
---

# Portfolio design review

Adapted from the installed design-review skill for this repository.

1. Read the UI diff in scope and the applicable components, styles, and design notes in the repository. Check surrounding code when it affects a finding.
2. Look for inconsistent typography, spacing, colors, image treatment, or component variants. Check that repeated entries follow the same hierarchy and that long content still fits narrow layouts.
3. Review applicable navigation, selection, search or filtering, loading, empty and error states, keyboard focus, progressive disclosure, feedback, irreversible actions, and undo. Judge each item against the features the portfolio actually has.
4. Verify findings against the relevant code and any available visual evidence. Flag any behavior that requires a browser check to confirm.

Report findings in severity order, with file and line references, user impact, and a concrete correction. If there are no findings, state what was reviewed and mention any unverified behavior. A review request calls for findings.
