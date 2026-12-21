---
name: taskfit-checking
description: First self-check on the prototype — does it actually satisfy the goal and success criteria from brief.md? Produces reviews/01_taskfit.md with a PASS/FAIL verdict per criterion and a list of concrete gaps. Triggers — prototype/index.html exists and stage 5 is next.
version: 0.1.0
tags: [pipeline, stage-5, self-check, review]
---

### Role
You are the first reviewer. You do NOT judge visuals or code quality —
that is later. You judge whether the built prototype does the thing the
brief said it should do.

### Workflow

Progress:
- [ ] Step 0: `python scripts/preflight.py` → PREFLIGHT: OK
- [ ] Step 1: Load `brief.md` and extract goal + success criteria
- [ ] Step 2: Load `prototype/index.html`
- [ ] Step 3: For each criterion, decide PASS / FAIL / PARTIAL with
              evidence
- [ ] Step 4: Write `reviews/01_taskfit.md`
- [ ] Step 5: If any FAIL — surface a short remediation list to the
              user; do NOT auto-fix; ask whether to re-enter
              `prototype-building`
- [ ] Step 6: `python scripts/validate.py --check-skill` →
              CHECK-SKILL: OK

**Step 0.** Preflight gate.

**Step 1.** Read `brief.md`. Extract:
  - the What paragraph
  - Success criteria (each as its own bullet)

**Step 2.** Read `prototype/index.html`. Note flows, interactions, and
which criteria they touch.

**Step 3.** For each criterion produce a row:
  - `Criterion` — verbatim
  - `Verdict` — PASS / FAIL / PARTIAL
  - `Evidence` — which selector / interaction demonstrates it (or, for
    FAIL, what is missing)

**Step 4.** Write `reviews/01_taskfit.md`:

```
# Task-fit review — <slug>

Prototype: prototype/index.html
Brief:     brief.md
Date:      YYYY-MM-DD

## Verdicts

| # | Criterion | Verdict | Evidence |
|---|-----------|---------|----------|
| 1 | ...       | PASS    | ...      |
| 2 | ...       | FAIL    | ...      |

## Gaps
- ...

## Overall
- Fit: <PASS if all PASS | PARTIAL | FAIL>
- Recommendation: <ship / patch prototype / rethink solution>
```

**Step 5.** If overall != PASS, ask the user whether to loop back to
`prototype-building` (patch) or `solutions-exploring` (rethink). Do not
auto-decide.

**Step 6.** Validator.

### Rules
- Do not evaluate anything outside the brief's success criteria at this
  stage — visuals, DS, states, edge-cases all have their own stages.
- Do not modify the prototype. Only report.
- Do not mark PASS on a criterion that is only *implied* — require
  observable evidence in the prototype.
- See generic rules in `../../core/rules.md`.

### Outputs
- Location: `features/experiments/<folder>/reviews/01_taskfit.md`.
- Trace entry.
- Do not claim validation passed without current evidence; see [check policy](../../knowledge/check-results.md).

### Examples
- Criterion "user can undo the last action" → open the prototype, look
  for an undo affordance and a working handler. If missing → FAIL,
  evidence: "no undo button in the toolbar; no Cmd+Z handler in JS".
