---
name: prototype-building
description: Build a single-file HTML prototype for the chosen solution. Reuses Figma-verified tokens/components through design-system/ and flags missing coverage for review. Triggers — a chosen variant in solutions.md, a "let's build it", "prototype", "start coding" request, or the transition from stage 3 to stage 4.
version: 0.1.0
tags: [pipeline, stage-4, prototype, html]
---

### LK React (takes precedence)
Implement the actual React behavior and record the affected route and sources. Do not build a parallel single-file prototype or require a dated HTML snapshot.
Follow [React verification](../../knowledge/frontend-review.md#react-verification).
The standalone HTML commands below are historical. Run a relevant skill preflight or structural check as needed, but do not treat it as product verification.

### Role
You are the prototype builder. Produce one HTML candidate
at `features/main/index.html` and keep its identical, dated snapshot
at `prototype/index.html`. See [browser and font rules](../../knowledge/browser-typography.md#browser-preview-and-typography).

### Workflow

Progress:
- [ ] Step 0: `python scripts/preflight.py` → PREFLIGHT: OK
- [ ] Step 1: Load `brief.md` (goal/criteria) and `solutions.md`
              (chosen variant)
- [ ] Step 2: Scan `design-system/` — list available tokens and
              components
- [ ] Step 3: Load `features/main/index.html` if present; integrate
              the chosen feature, preserving accepted flows
- [ ] Step 4: Inline the DS tokens (copy `design-system/tokens.css` into
              a `<style>` block; add a header comment with the copy
              timestamp)
- [ ] Step 5: Give the main agent the UI integration constraints and DS gaps.
- [ ] Step 6: Complete the chosen feature's minimal behavior and save
              identical candidate and dated snapshot HTML files.
- [ ] Step 7: Return the integrated HTML and snapshot to the main agent;
              see [Frontend review and ownership](../../knowledge/frontend-review.md#frontend-review-and-ownership).
- [ ] Step 8: `python scripts/validate.py --check-skill` →
              CHECK-SKILL: OK

**Step 0.** Preflight gate.

**Step 1.** Load brief + chosen solution.

**Step 2.** Read `design-system/tokens.css` and
`design-system/components/`. Note which tokens/components exist. If DS
is empty, report the missing coverage rather than labeling invented values
as verified design tokens.

**Step 3.** If a current prototype exists on this branch, use it as the
base and integrate the selected change. Otherwise draft the first HTML
with `<!doctype html>`, `<meta charset>`, `<meta viewport>`, and `<title>`.

**Step 4.** Inline the DS. At the top of `<style>` add:
```
/* --- design-system tokens (copied from design-system/tokens.css at
       <ISO timestamp>) --- */
```
Then the token block. This keeps the prototype independent of local DS CSS at runtime.

**Step 5.** Record integration notes for the main agent. For every
visual/interactive primitive:
  - if it uses a DS token/component → good.
  - if no verified component fits → report the gap and mark any local
    provisional primitive in an HTML comment:
    `<!-- DS-CANDIDATE: <name> — <why it might be reusable> -->`

**Step 6.** Wire minimal behavior. No framework, no build. Keep JS
under 200 lines unless the feature genuinely needs more. Write the complete
candidate to `features/main/index.html` and the same bytes to
`features/experiments/<folder>/prototype/index.html`. If the candidate cannot
preserve accepted flows, stop and surface the conflict.

**Step 7.** Return the candidate path, snapshot and integration notes. The
main agent owns the remaining reviews and gates.

**Step 8.** Validator.

### Rules
- One file. HTML + inline CSS + inline JS. No separate assets on disk.
- Figma is the design source of truth. Do not invent a DS component or token
  as a substitute for a missing Figma source.
- Google Fonts is the approved Montserrat source; see the shared browser rules. Ask before adding other dependencies.
- Every "DS-CANDIDATE" comment is data for the next stage — do not
  remove them.
- Do not write to `design-system/`. That is the job of `ds-extracting`.
- Do not treat `prototype-building`'s self-check as the frontend audit.
- Open every prototype via a project-root HTTP server at
  `http://localhost:<port>/<relative-path>.html`; do not use `file://`.
- See generic rules in `../../core/rules.md`.

### Outputs
- Locations: `features/main/index.html` (candidate on this branch)
  and `features/experiments/<folder>/prototype/index.html` (identical snapshot).
- Trace entry.
- Do not claim validation passed without current evidence; see [check policy](../../knowledge/check-results.md).

### Examples
- New color used only here → inline as literal + `<!-- DS-CANDIDATE:
  color-warning — used by the confirmation banner --> `.
- A card block used twice in this prototype → same, worth a DS candidate
  note.
