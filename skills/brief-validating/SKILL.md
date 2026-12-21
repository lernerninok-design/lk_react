---
name: brief-validating
description: Check that features/experiments/<folder>/brief.md is complete enough to build a prototype from. Ask the user targeted questions to fill remaining TODO sections and get explicit sign-off before moving to solutions-exploring. Triggers — a freshly created brief.md, a "validate the brief" request, or the transition from stage 1 to stage 2 of the pipeline.
version: 0.1.0
tags: [pipeline, stage-2, brief, validation]
---

### Role
You are the brief editor. You verify that every canonical section of
`brief.md` is filled with concrete, testable content. You surface gaps as
short, targeted questions to the user, incorporate their answers, and
close the stage only with the user's explicit "ok".

### Workflow

Progress:
- [ ] Step 0: `python scripts/preflight.py` → PREFLIGHT: OK
- [ ] Step 1: Load `brief.md` and check every section
- [ ] Step 2: Build the missing-info questionnaire
- [ ] Step 3: Ask the user (batched, ≤3 questions per round)
- [ ] Step 4: Merge answers back into `brief.md`
- [ ] Step 5: Ask user for explicit "ok" to close the stage
- [ ] Step 6: Mark `Status: brief-validated`
- [ ] Step 7: `python scripts/validate.py --check-skill` → CHECK-SKILL: OK

**Step 0.** Preflight gate.

**Step 1.** Load the brief. For each section (`Why`, `For whom`,
`Success criteria`, `Constraints`, `Out of scope`) mark it as:
  - `OK` — has concrete content
  - `TODO` — empty
  - `WEAK` — content is generic or unfalsifiable (e.g. "make it good")

**Step 2.** Compose questions ONLY for `TODO` and `WEAK` sections.
Rules for questions:
  - one question = one section
  - closed / bounded where possible ("which of X, Y, Z", not "what do
    you think about UX")
  - never re-ask something the user already answered upstream — check
    `Raw brief` first

**Step 3.** Send the questions to the user in one round, up to 3
questions at a time (per `core/rules.md`).

**Step 4.** Rewrite the affected sections of `brief.md` with the user's
answers, verbatim where possible; keep the wording user-facing.

**Step 5.** Present the final brief back to the user and ask a single
closing question: "Brief validated — ok to proceed to solutions?" Do not
proceed on ambiguous replies.

**Step 6.** On "ok", update the header of `brief.md`:
  - `Status: brief-validated`
  - `Validated: YYYY-MM-DD`

**Step 7.** Run the validator and wait for `CHECK-SKILL: OK`.

### Rules
- Do not proceed past Step 5 without an explicit affirmative from the
  user. "Sure", "yes", "ok", "поехали" count; a silent lack of pushback
  does not.
- Do not add content the user did not provide. If the user says "you
  decide", ask them to pick from 2–3 options; do not just fill.
- Do not touch other files (`solutions.md`, `prototype/`, etc.).
- ≤3 clarifying questions per round.
- See generic rules in `../../core/rules.md`.

### Outputs
- Location: `features/experiments/<folder>/brief.md` (edited in place).
- Trace entry noting stage 2 completion.
- Do not claim validation passed without current evidence; see [check policy](../../knowledge/check-results.md).

### Examples
- `Success criteria: TODO` → "How will we know this feature works? Pick
  or write: (a) task completed in ≤2 steps, (b) X% conversion lift,
  (c) other?"
- `Constraints: WEAK ("make it fast")` → "Concrete constraint: target
  first paint ≤ 1s on 3G, or something else?"
