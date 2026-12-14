# Frontend build

Built SHA-256: 30770f1e8759226a8c4c0870c4db5fc300aae274f13c4995a80d0cac50cb2e9f

## Source

`brief.md`, `research/default.png`, `research/search-results.png`, existing `reference-integrated.md` and `04_visual-test.md`.

## Component hierarchy

`Library` composes shared `Topbar`, `Sidebar`, `Pagination`, `ProgramCard` and reusable `MaterialCard` instances from data.

## Design-system mapping

Shared components and tokens are recorded in `02_ds-check.md`. New library primitives remain local to the page.

## Icon mapping

`icon-map.json` records the directly referenced library icons and indexed Figma nodes. Icon verification: PASS for the previously reviewed library page at 1440 px; dynamic material type and source icons are covered in `02_ds-check.md`.

## Layout decisions

The page uses the existing shell and library-specific card, filter and recommendation styles in `src/styles/library.css`.

## Verification

Candidate and dated snapshot are byte-identical. The earlier 1440 px browser check is in `04_visual-test.md`; Vite build passed on 14 December. The new API behavior was checked through the SQLite layer; live HTTP launch was blocked by the environment.

## Audit handoff

Review the current React component composition and record the final architecture verdict separately.
