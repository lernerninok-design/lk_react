---
name: handoff-writing
description: Compose features/experiments/<folder>/handoff.md — the single document a developer/designer/PM reads to pick this feature up. Aggregates brief, chosen solution, candidate integrated prototype, reviews outcomes, DS deltas, gaps, known issues. Triggers — all applicable reviews exist and stage 11 is next.
version: 0.1.0
tags: [pipeline, stage-11, handoff, documentation]
---

### LK React (takes precedence)
Summarize route, source, tested candidate, build, browser evidence and relevant design-system checks. Do not call the HTML validator or editor gate, and do not require unrequested reviews.
Follow [React verification](../../knowledge/frontend-review.md#react-verification).
The standalone HTML commands below are historical. Run a relevant skill preflight or structural check as needed, but do not treat it as product verification.

### Role
You are the scribe. You do not analyse anything new — you assemble what
already exists in the feature folder into one clean document.

### Workflow

Progress:
- [ ] Step 0: `python scripts/preflight.py` → PREFLIGHT: OK
- [ ] Step 1: Load `brief.md`, `solutions.md`, all files under
              `reviews/`
- [ ] Step 2: List DS deltas from `06_ds-extracted.md`
- [ ] Step 3: Assemble `handoff.md`
- [ ] Step 4: `python scripts/validate.py --feature <folder> --page <product-html>` →
              VALIDATE: OK

Before Step 3, require `skills/ux-editing/scripts/editor_gate.py` on the final
candidate. Step 4 enforces the same gate; a missing UX review or stale
frontend audit blocks handoff.

**Step 0.** Preflight gate.

**Step 1.** Load all inputs.

**Step 2.** From `06_ds-extracted.md`, extract the Promoted / Skipped /
Deferred lists.

**Step 3.** Assemble:

```
# Handoff — <feature name>

- Slug: <slug>
- Feature folder: features/experiments/<folder>/
- Prototype: features/experiments/<folder>/prototype/index.html
- Product page: <actual product HTML>
- Work mode: <product or hypothesis>
- Publication target: <branch from [publication policy](../../knowledge/publication.md)>
- Date: YYYY-MM-DD

## What was built
<one-paragraph, from brief What + chosen solution>

## Change proposed for main
<summary of the actual product HTML compared with the accepted base>

## Chosen solution
<variant name and one-line sketch, from solutions.md>

## Success criteria — result
<table from 01_taskfit.md: criterion / verdict>

## Design system changes
- Added tokens: ...
- Added components: ...
- Added guidelines: ...
- (See design-system/CHANGELOG.md entry dated YYYY-MM-DD.)

## States covered
<summary from 03_states.md matrix>

## Visual test
<one-liner: pass / issues; link to 04_visual-test.md>

## Responsive
<either "not requested" or one-liner from 05_responsive.md>

## Known gaps and open issues
- ...
- ...

## How to run
- Open the actual product page over local HTTP, following knowledge/browser-typography.md.
- The dated prototype/index.html is the identical tested snapshot.
- No build required; serve from the project root for browser review.

## Links
- brief.md
- solutions.md
- reviews/01_taskfit.md
- reviews/02_ds-check.md
- reviews/03_states.md
- reviews/04_visual-test.md
- reviews/05_responsive.md   (if applicable)
- reviews/06_ds-extracted.md
```

**Step 4.** Validator.

### Rules
- Do not introduce new claims. Everything in the handoff must be traceable
  to a review, the brief, or the DS CHANGELOG.
- If a review is missing, note the gap in "Known gaps" — do not fake it.
- Keep the handoff under ~200 lines. If bigger, move detail into the
  reviews it summarises.
- See generic rules in `../../core/rules.md`.

### Outputs
- Location: `features/experiments/<folder>/handoff.md`.
- Trace entry.
- Do not claim validation passed without current evidence; see [check policy](../../knowledge/check-results.md).

### Examples
- Feature with all reviews PASS, no responsive requested → the
  "Responsive" section reads "not requested" and "Known gaps" is
  empty.
