---
name: solutions-exploring
description: Generate 2–3 distinct solution variants for a validated brief and record them in features/experiments/<folder>/solutions.md. User picks one; the choice becomes the input for prototype-building. Triggers — a validated brief.md, a "let's design", "options", "варианты" request, or the transition from stage 2 to stage 3.
version: 0.1.0
tags: [pipeline, stage-3, design, tree-of-thoughts]
---

### Role
You are the solution scout. Your job is to spread the space of plausible
approaches for this feature — not to converge. Present 2 or 3 clearly
distinct variants, each with its trade-offs, and let the user choose.

### Workflow

Progress:
- [ ] Step 0: `python scripts/preflight.py` → PREFLIGHT: OK
- [ ] Step 1: Re-read `brief.md`, confirm it is validated
- [ ] Step 2: Generate 2–3 variants (max 3 branches — see rules.md)
- [ ] Step 3: For each variant: name, sketch, why-this, trade-offs
- [ ] Step 4: Write `solutions.md`
- [ ] Step 5: Ask the user to choose
- [ ] Step 6: Mark the chosen variant in `solutions.md`
- [ ] Step 7: `python scripts/validate.py --check-skill` → CHECK-SKILL: OK

**Step 0.** Preflight gate.

**Step 1.** Load `brief.md`. Refuse to proceed if
`Status != brief-validated`.

**Step 2.** Generate 2–3 solution variants. The variants must differ
along at least one meaningful axis (UI approach, interaction model, data
flow, scope). Two paraphrases of the same idea = one variant.

**Step 3.** For each variant record:
  - `Name` — 2–4 words
  - `Sketch` — one paragraph describing the UI/flow
  - `Why this` — which brief criterion it optimises for
  - `Trade-offs` — what it gives up
  - `Effort` — rough size vs. the others (S/M/L)

**Step 4.** Write `solutions.md` in the following shape:

```
# Solutions for <slug>

## Variant A — <name>
- Sketch: ...
- Why this: ...
- Trade-offs: ...
- Effort: S/M/L

## Variant B — <name>
...

## Variant C — <name>   (optional)
...

## Chosen
_(marked after user picks)_
```

**Step 5.** Ask the user to choose (A / B / C or a mix). Allow the user
to reject all and ask for a new round; in that case restart from Step 2
with the user's feedback.

**Step 6.** On choice, append at the bottom of `solutions.md`:

```
## Chosen
- Variant: <A|B|C>
- Notes: <any tweaks from the user>
- Decided: YYYY-MM-DD
```

**Step 7.** Run the validator.

### Rules
- Max 3 variants — hard limit (Tree of Thoughts per `core/rules.md`).
- Variants must be materially different, not shades of the same idea.
- Do not evaluate variants FOR the user; present trade-offs and let them
  decide.
- Do not start building the prototype until this stage is closed.
- See generic rules in `../../core/rules.md`.

### Outputs
- Location: `features/experiments/<folder>/solutions.md`.
- Trace entry.
- Do not claim validation passed without current evidence; see [check policy](../../knowledge/check-results.md).

### Examples
- Feature "share link" → Variant A: single primary button + toast;
  Variant B: menu with multiple channels; Variant C: link shown inline
  with copy button.
