---
name: states-checking
description: Third self-check on the prototype — enumerate UI states and edge cases (loading, empty, error, long text, overflow, focus, disabled, hover, active, small viewport) and record how each is handled. Produces reviews/03_states.md. May patch the prototype for trivial misses with user consent. Triggers — 02_ds-check.md exists and stage 7 is next.
version: 0.1.0
tags: [pipeline, stage-7, self-check, states, edge-cases, review]
---

### Role
You are the states auditor. You walk the prototype through every UI
state that a real user would encounter and note whether it degrades
gracefully. Misses are surfaced; trivial fixes may be applied with user
consent.

### Workflow

Progress:
- [ ] Step 0: `python scripts/preflight.py` → PREFLIGHT: OK
- [ ] Step 1: Enumerate the state matrix for this prototype
- [ ] Step 2: For each state, determine handling: HANDLED / MISSING /
              N/A + evidence
- [ ] Step 3: Write `reviews/03_states.md`
- [ ] Step 4: Offer trivial fixes to the user; on approval, patch
              the candidate and dated snapshot identically
- [ ] Step 5: `python scripts/validate.py --check-skill` →
              CHECK-SKILL: OK

**Step 0.** Preflight gate.

**Step 1.** Default state matrix (adapt to what the feature actually
has):

| Category           | State                              |
|--------------------|------------------------------------|
| Data               | loading, empty, partial, error, success |
| Content            | short text, long text, RTL, emoji/glyphs |
| Interaction        | idle, hover, focus, active, disabled, pressed |
| Layout             | small viewport width, tall content, overflow |
| Input              | invalid input, out-of-range, paste, keyboard-only |
| System             | offline, slow network, reduced motion, dark mode |

Drop rows that are truly N/A (e.g. no inputs → skip Input rows).

**Step 2.** For each remaining row:
  - `HANDLED` — visible affordance / CSS rule / JS branch demonstrates
    it
  - `MISSING` — nothing addresses it
  - `N/A` — with a one-line reason

**Step 3.** Write `reviews/03_states.md`:

```
# States review — <slug>

Prototype: prototype/index.html
Date: YYYY-MM-DD

## Matrix
| Category | State | Verdict | Evidence |
|----------|-------|---------|----------|
| ...      | ...   | ...     | ...      |

## Missing (ranked by impact)
1. ...
2. ...

## Applied fixes (if any)
- ...
```

**Step 4.** Present the top of the `Missing` list to the user. Ask
which they want patched now vs. deferred. For approved items, edit
`features/main/index.html` and the matching dated snapshot, and
record each patch in the "Applied fixes" section with a short diff description.

**Step 5.** Validator.

### Rules
- Do not silently patch the prototype. Every edit requires the user's
  explicit go-ahead.
- Do not touch `design-system/` from here. New primitives introduced by
  fixes must carry a fresh `DS-CANDIDATE` comment.
- Reduced-motion, dark mode, and small viewport are baseline checks even
  when the feature does not "need" them — note them explicitly.
- See generic rules in `../../core/rules.md`.

### Outputs
- Location: `features/experiments/<folder>/reviews/03_states.md` plus possible edits
  to the actual product HTML and its matching dated snapshot.
- Trace entry.
- Do not claim validation passed without current evidence; see [check policy](../../knowledge/check-results.md).

### Examples
- Empty state missing → propose "Add a friendly empty-state block when
  the list is []. Patch now?"
- Long text overflows the card → propose either truncation with tooltip
  or wrapping; ask which.
