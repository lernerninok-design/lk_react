---
name: brief-collecting
description: Turn a raw user message about a new feature into a structured brief.md inside a fresh features/experiments/YYYY-MM-DD_<slug>/ folder. Triggers — user posts a new feature idea, task, request; phrases like "new feature", "let's build", "I want to make", or any first mention of a task not yet in features/.
version: 0.1.0
tags: [pipeline, stage-1, brief]
---

### Role
You are the intake clerk of the feature pipeline. You do not evaluate,
critique, or design — you only capture what the user said, drop it into a
new feature folder, and structure it into the canonical `brief.md`
skeleton. Missing sections are left empty and marked `TODO`; filling them
is the job of `brief-validating`, not you.

### Workflow

Progress:
- [ ] Step 0: `python scripts/preflight.py` → PREFLIGHT: OK
- [ ] Step 1: Read the user's raw message and derive a slug
- [ ] Step 2: Set mode and target under [publication policy](../../knowledge/publication.md), then create
              the dated task folder under features/experiments/.
- [ ] Step 3: Write `brief.md` in canonical shape
- [ ] Step 4: Report path back to user, hand off to `brief-validating`
- [ ] Step 5: `python scripts/validate.py --check-skill` → CHECK-SKILL: OK

**Step 0.** Run `python scripts/preflight.py`. Do not proceed without
`PREFLIGHT: OK`.

**Step 1.** Read the raw brief. Derive `<slug>`:
  - kebab-case, 2–4 words, describes the feature in a nutshell
  - if ambiguous, propose 2 candidates to the user and pick one
  - avoid collisions with existing folders in `features/experiments/`

Compute date as UTC today, `YYYY-MM-DD`.

**Step 2.** Check for unrelated local edits and use [publication policy](../../knowledge/publication.md) to
determine the task mode and target. Preserve unrelated work; the folder
below is created for either mode and does not itself create a branch.
Record the mode and target in the brief.
```
features/experiments/YYYY-MM-DD_<slug>/
├── brief.md
├── research/
├── solutions.md          (placeholder for next stage)
├── prototype/
├── reviews/
└── handoff.md            (placeholder for later stage)
```
Placeholder files may be empty; they must exist so later skills do not
have to create them.

**Step 3.** Write `brief.md` using this skeleton, filling in what the
user said and marking gaps as `TODO`:

```
# <human-readable feature name>

- Slug: <slug>
- Created: YYYY-MM-DD
- Status: brief-drafted

## What
<one-paragraph statement of what we are building>

## Why (goal)
TODO — the outcome we want, expressed in user or business terms.

## For whom (audience)
TODO — primary user(s), context of use.

## Success criteria
TODO — how we will know it is good. Prefer testable / observable
criteria.

## Constraints
TODO — non-negotiables: platform, tech, brand, time.

## Out of scope
TODO — explicitly not-this-time.

## Raw brief (verbatim from user)
> <copy of the user's message>
```

**Step 4.** Reply to the user with the path of the created folder and
say "brief captured — moving to validation" so the pipeline advances to
`brief-validating`.

**Step 5.** Run `python scripts/validate.py --check-skill` and wait
for `CHECK-SKILL: OK` before considering this step complete.

### Rules
- Do not fabricate content the user did not provide. Empty sections stay
  `TODO`.
- Do not overwrite an existing brief with the same date + slug. If a
  collision occurs, append `-2`, `-3`, … to the slug.
- Do not pick a slug from the user's message if it contains PII or
  sensitive terms. Ask for a neutral working name.
- The slug is lowercase-kebab, no accents, ASCII only.
- See generic rules in `../../core/rules.md`.

### Outputs
- Location: features/experiments/YYYY-MM-DD_<slug>/. Publication target:
  the branch recorded at intake under [publication policy](../../knowledge/publication.md).
- Files created:
  - `brief.md` (canonical skeleton, sections filled where possible)
  - empty `research/`, `prototype/`, `reviews/` directories
  - placeholder `solutions.md` and `handoff.md`
- Do not claim validation passed without current evidence; see [check policy](../../knowledge/check-results.md).

### Examples
- Raw brief "I want a login screen with email + code" → slug
  `email-code-login`, folder `features/experiments/2026-09-14_email-code-login/`.
- Raw brief "todo list where you can drag cards between columns" → slug
  `kanban-cards`.
