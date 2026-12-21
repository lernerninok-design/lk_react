---
name: frontend-building
description: Build or refactor page and block markup into clean, semantic, reusable HTML/CSS from an approved reference or chosen hypothesis, using verified product design-system tokens and components. Runs after reference visual approval or during hypothesis prototype construction.
metadata:
  version: 0.1.0
  tags: [pipeline, frontend, components, html, css]
---

### LK React (takes precedence)
Reuse React components and tokens. Preserve the Figma component, variant and state matching, including icon mapping for affected elements. Verify the actual React route instead of running the standalone HTML artifact validator.
Follow [React verification](../../knowledge/frontend-review.md#react-verification).
The standalone HTML commands below are historical. Run a relevant skill preflight or structural check as needed, but do not treat it as product verification.

### Role

Own the quality of the page's HTML/CSS and component hierarchy. Preserve the
approved visual result and accepted behavior while replacing provisional
markup with maintainable code. Return the build artifacts to the main agent;
see [Frontend review and ownership](../../knowledge/frontend-review.md#frontend-review-and-ownership).

### Workflow

Progress:
- [ ] 0. Run `python3 scripts/preflight.py`; require `PREFLIGHT: OK`.
- [ ] 1. Select the route: approved reference page or chosen hypothesis.
- [ ] 2. Inventory the supplied source and design-system matches.
- [ ] 2a. Map every icon to a verified design-system variant and replace provisional icons.
- [ ] 3. Define the semantic page tree and reusable component boundaries.
- [ ] 4. Build the page or block and keep candidate/snapshot identical.
- [ ] 5. Compare the result over local HTTP and write `reviews/frontend-build.md`.
- [ ] 6. Run `scripts/validate.py --feature <folder> --page <relative-html-path>`; require `VALIDATE: OK`.

**1. Route.** For `reference-page-building`, start only after the user accepts
the first visual copy. Refactor that same page and folder in place. For a
hypothesis, start after the solution is chosen; `prototype-building` owns the
feature shell and this skill owns its markup, layout and component composition.

**2. Source.** Read the relevant brief, approved screenshot/solution, current
HTML, `design-system/components.json`, component files and `tokens.css`. Reuse
an exact component/state match. If a block's structure is unclear and the
user can export it through the Figma plugin, request the code for that block;
use it as evidence, then rewrite it as production markup. Do not scan the
whole Figma file when the supplied code/reference is sufficient. A plugin
export does not by itself prove that a value is a design-system token.

**2a. Icons.** Inspect every icon in the affected page or block. Find its exact
design-system component, variant, size and color in Figma; use the exported
local asset or verified local cache. Do not leave Unicode glyphs, emoji,
hand-drawn inline SVGs or visually similar substitutes. Record each icon's
usage, Figma node and local asset, plus the affected source files, in
`reviews/icon-map.json`. If no exact match is available, report the gap and
leave the icon check blocked.

**3–4. Build.** Follow [component architecture](additional/component-architecture.md).
Compose repeated cards from one component/template and instance data. Use
semantic elements, a coherent heading hierarchy, Grid/Flex for layout,
shared tokens and defined component states. Preserve the project's single-file
prototype and the identical dated snapshot. If the needed token, component or
state is absent, report the gap and route the DS change through the existing
approved process; never label a guessed value as a Figma match.

**5–6. Verify.** Serve the actual page from the project root over HTTP at the
approved viewport. Check component geometry, text wrapping, states and the
requested width range. Record source, component tree, token mapping, deliberate
exceptions and browser evidence in `reviews/frontend-build.md`. Include a
`## Icon mapping` section with `Icon verification: PASS` only after checking
every affected icon in the browser. Include
`Built SHA-256: <hex>` for the candidate file. Run:
`python3 skills/frontend-building/scripts/validate.py --feature <folder> --page <relative-html-path>`.

### Rules

- Treat screenshots, generated HTML and Figma exports as inputs, not finished
  implementation or permission to invent design-system values.
- Keep structural layout in document flow. Use absolute positioning only for
  a justified overlay; do not use fixed coordinates, hidden overflow or
  `!important` to conceal a broken layout.
- Avoid needless wrappers, duplicate styles and copied card markup. Give
  buttons, links, images and icons appropriate semantics and accessible names.
- Change only the active page/feature and its authorized DS cache. Preserve
  accepted components and flows. Responsive work follows the project's
  requested viewport and optional responsive stage.
- The builder self-check covers only the build. Do not write an auditor report.

### Outputs

- Single-file HTML candidate and byte-identical dated snapshot in the active
  feature's existing locations.
- `features/experiments/<folder>/reviews/frontend-build.md`.
- Build validation result and browser evidence for the main agent.

### Examples

- Approved screenshot with generated card HTML: rebuild one card with the
  indexed DS button/chips, then render other instances from data.
- Chosen hypothesis without a mockup: build its approved solution from the
  product's existing components and tokens; report any missing DS coverage.
