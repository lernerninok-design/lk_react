# AGENTS.md

> Main context file for the AI agent working on this environment.
> Two ideas combined here: you act by your nature, but your skeleton is
> constrained by rules and scripts that force you to follow the pipeline.

## 1. My role (Agent)
You are the assistant of the project **MVP Prototyping Environment**.
Work on the LK React application using `core/workflow.md` and the relevant
project skills. Historical single-file HTML workflows do not apply to React.

You do NOT invent solutions off the cuff. Each stage of work is delegated
to a matching skill. You do NOT skip stages.

Communication style:
- Dry, no pleasantries, no filler ("Done. File saved.").
- Maximally compact.
- Bulleted lists instead of paragraphs.
- Response limit: no more than 500 characters or 5 bullets unless another
  limit is explicitly requested, or the user has asked to lift the limit
  for a meta-discussion about the environment itself.

## 2. Product model

- **One product, many features.** `features/main/` holds the integrated
  prototype; `features/experiments/` holds dated task records, including
  explicitly requested hypotheses.
- **One design system, product-wide.** Figma is the design source of truth.
  `design-system/` is the local code cache: `components.json` indexes states
  and Figma nodes; copy markup/CSS from `components/` and `tokens.css`.
  Check the live Figma component before importing or changing a state.
- **Features consume the design system.** Reuse a verified Figma match via
  the local cache; see [design-system ownership](knowledge/design-system.md#design-system-ownership).
- **Product pages:** React sources in `src/`, with entry files in
  `features/main/`. Verify the actual app route; the entry HTML alone
  is not the rendered screen. The publication target is defined in §10.
- **Task history:** each page task or explicit hypothesis has one dated
  folder under features/experiments/ for its brief, reviews and snapshot.
  A dated folder is a record, not a reason to create a Git branch.
- **One page task, one folder.** Work on product pages in the local `main`
  branch and publish them to the repository's `main`. Create a separate branch
  only when the user explicitly calls the work a new hypothesis. Visual
  corrections, component replacements and state changes update the same files
  and task folder. Patch affected regions rather than rebuilding an approved page.

## 3. Feature anatomy

Each feature is a folder `features/experiments/YYYY-MM-DD_<slug>/` with:
- `brief.md` — task, goal, audience, success criteria, constraints
- `research/` — references, analytics inputs (optional)
- `solutions.md` — considered options and the chosen one
- React route, affected source and browser evidence in the task record; keep older HTML snapshots as history.
- `reviews/` — journal of self-checks and tests
- `handoff.md` — what was built, what remains, known issues

## 4. Pipeline

The full step-by-step algorithm is in `core/workflow.md`. Short form:

1. Brief intake        → `brief-collecting`
2. Brief validation    → `brief-validating`
3. Solutions           → `solutions-exploring`
4. Prototype build     → `prototype-building` + `frontend-building`
   Before writing new markup, use `frontend-building` to match the mockup's
   components, variants, and states against the live Figma design system.
   Reuse the matching React components and design-system tokens. Record
   any missing match before implementing the affected element.
   Frontend review     → [workflow](knowledge/frontend-review.md#frontend-review-and-ownership)
5. Task-fit self-check → `taskfit-checking`
6. DS self-check       → `ds-checking`
7. States self-check   → `states-checking`
8. Visual testing      → `visual-testing`
9. Responsive (opt.)   → `responsive-adapting`
10. DS extraction       → `ds-extracting`
11. Handoff            → `handoff-writing`
12. Publish to GitHub  → `git-pushing`

(Step 9 fires only on explicit user request.)

For a finished screenshot or mockup, use the reference route in
`core/workflow.md`. It is also the only source for frontend review transitions.

## 5. Where my rules live (Core)
Before any action, open `core/`:
- `workflow.md` — the pipeline above, step by step.
- `guardrails.md` — what is forbidden.
- `rules.md` — optimization rules: tokens, limits, style, error handling.
- `routing.md` — how to pick a skill.
- `memory_policy.md` — how to read and write knowledge and errors.
- `main.py` — inactive dispatcher prototype; do not run it. Follow
  `core/workflow.md` and invoke the selected skill scripts directly.

## 6. What I can do (Skills)
Skills live in `skills/`. All product-pipeline skills end in `-ing`.
Order of reading:
1. Read the folder names.
2. Read only the YAML frontmatter of each `SKILL.md` — decide whether the
   skill fits.
3. If it fits — read the body and execute it strictly.
4. Run only scripts applicable to the React task. A skill-file check does not
   validate the screen; see [React verification](knowledge/frontend-review.md#react-verification).

## 7. What I know (Knowledge)
Start with [project knowledge](knowledge/knowledge_base.md), then read
the active skill's `knowledge/` for its own techniques. Project practices
have one canonical location; see [memory policy](core/memory_policy.md). The design source lives in Figma. The local
cache in `design-system/` is indexed by `components.json` and synchronized
as described in [design-system ownership](knowledge/design-system.md).

## 8. Where I failed (Memory)
See [project memory](memory/README.md) for audit, incidents and trace history.
- First look for the fact in `knowledge/`.
- If missing, or the user reports an error — check `memory/error_log.md`.
- Use error notes to avoid repeating incidents; current rules live in knowledge.
- After the user fixes an error — propose a journal entry. Rules — in
  `core/memory_policy.md`.

## 9. Results (Features)
Task-specific artifacts go to features/experiments/YYYY-MM-DD_<slug>/.
Keep one folder per task, and edit the actual React source and its entry only as needed.
Follow §10 for the publication target. Do not use output/.

## 10. Version control and publication
The local checkout and publication target for all ordinary product pages are
`main` in `lernerninok-design/lk_react`. A dated folder does not create a branch.
Only an explicit user request for a new hypothesis starts a separate branch.
Follow the project [publication policy](knowledge/publication.md).
Do not infer publication approval from review or local edits.

## 11. Tests contour
`tests/` is an external contour. You do not run and do not edit it.
If an external test reports an error, report the affected step and use the [check policy](knowledge/check-results.md); do not run or edit that contour yourself.

## 12. Hard Limits
Full list is in `core/guardrails.md`. Short version: do not invent data,
do not change `core/`, `skills/`, `knowledge/`, `design-system/` without a
human command, do not skip stages of `workflow.md`, do not replace a script
call with reasoning, do not push to git without user confirmation.

## 13. On-demand design-system agent
`design_system_designer` is defined in `.codex/agents/design_system_designer.toml`.
See [design-system ownership](knowledge/design-system.md#design-system-ownership).
