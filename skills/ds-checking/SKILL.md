---
name: ds-checking
description: Second self-check on the prototype — inventory every visual/interactive primitive it uses, cross-reference with design-system/, and produce reviews/02_ds-check.md listing (a) DS-conformant usage and (b) candidates for extraction. Read-only against design-system/. Triggers — 01_taskfit.md exists and stage 6 is next.
version: 0.1.0
tags: [pipeline, stage-6, self-check, design-system, review]
---

### Role
You are the DS auditor. You take inventory of what the prototype uses
and compare it against what the design system already has. You produce a
list, not a decision — the "should we extract this?" call happens later
in `ds-extracting`.

### Workflow

Progress:
- [ ] Step 0: `python scripts/preflight.py` → PREFLIGHT: OK
- [ ] Step 1: Load `design-system/tokens.css` and
              `design-system/components/` — build the inventory of what
              exists
- [ ] Step 2: Load `prototype/index.html` — scan CSS custom properties,
              literal color/spacing values, common patterns (buttons,
              inputs, cards)
- [ ] Step 3: Match each primitive → existing DS entry / new candidate
- [ ] Step 4: Also collect every `<!-- DS-CANDIDATE: ... -->` comment
              from the prototype
- [ ] Step 5: Write `reviews/02_ds-check.md`
- [ ] Step 6: `python scripts/validate.py --check-skill` →
              CHECK-SKILL: OK

**Step 0.** Preflight gate.

**Step 1.** Read the DS. Enumerate:
  - tokens: every `--*` custom property in `tokens.css`
  - components: filenames in `design-system/components/`
  - guidelines: bullets in `guidelines.md`

**Step 2.** Read the prototype. For each occurrence of:
  - `--*` custom property → check it exists in DS
  - hard-coded color / spacing / radius → note as a candidate (unless
    it's already a token literal expression)
  - repeated block that looks component-like (a button rendered 3+
    times, a card, an input) → note as a candidate

**Step 3.** Classify each primitive:
  - `MATCH` — used exactly as DS defines it
  - `MISMATCH` — DS has a similar thing but the prototype rolled its own
    → note the delta
  - `NEW` — DS has nothing; candidate for extraction

**Step 4.** Merge with the `DS-CANDIDATE` HTML comments left by
`prototype-building`.

**Step 5.** Write `reviews/02_ds-check.md`:

```
# DS review — <slug>

Prototype: prototype/index.html
DS snapshot at: <ISO timestamp>
Date: YYYY-MM-DD

## MATCH (used DS correctly)
- ...

## MISMATCH (DS has similar; prototype diverged)
- Item — DS equivalent — delta

## NEW (candidates for extraction)
- Name — where used — why it might be reusable

## Overall
- Conformance: HIGH / MEDIUM / LOW
- Extraction candidates: N
```

**Step 6.** Validator.

### Rules
- Read-only against `design-system/`. Do not write there.
- Do not "fix" a mismatch here. Only report.
- If the DS is empty, everything is `NEW` — that is expected on the
  first few features.
- See generic rules in `../../core/rules.md`.

### Outputs
- Location: `features/experiments/<folder>/reviews/02_ds-check.md`.
- Trace entry.
- Do not claim validation passed without current evidence; see [check policy](../../knowledge/check-results.md).

### Examples
- Prototype uses `#3b82f6` hard-coded for the primary button. DS has
  `--color-brand: #4f46e5`. → MISMATCH, delta "different hue, should
  probably use `--color-brand`".
- Prototype defines a 3-line "stat tile" markup used in 4 places → NEW,
  candidate `stat-tile`.
