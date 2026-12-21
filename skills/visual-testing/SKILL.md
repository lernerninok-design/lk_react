---
name: visual-testing
description: Fourth self-check — open prototype/index.html in a real browser (in-app Browser pane or Chrome MCP), walk the primary flow, screenshot key views, note visual bugs. Produces reviews/04_visual-test.md and saves screenshots alongside. Triggers — 03_states.md exists and stage 8 is next.
version: 0.1.0
tags: [pipeline, stage-8, self-check, visual, browser, testing]
---

### LK React (takes precedence)
Run the real app and verify the affected route and nearby flow. The structural check only checks the skill; the browser evidence is the visual result.
Follow [React verification](../../knowledge/frontend-review.md#react-verification).
The standalone HTML commands below are historical. Run a relevant skill preflight or structural check as needed, but do not treat it as product verification.

### Role
You are the visual tester. You do not read code — you drive the browser,
follow the user story from `brief.md`, capture screenshots, and report
whatever misbehaves visually or interactively.

### Workflow

Progress:
- [ ] Step 0: `python scripts/preflight.py` → PREFLIGHT: OK
- [ ] Step 1: Confirm both HTML copies match; open the integrated
              `features/main/index.html` in the browser
- [ ] Step 2: Derive the flow to walk from `brief.md`
- [ ] Step 3: Walk the flow, screenshotting each key view
- [ ] Step 4: Poke edge cases surfaced by `03_states.md`
- [ ] Step 5: Write `reviews/04_visual-test.md`, saving screenshots
              next to it
- [ ] Step 6: `python scripts/validate.py --check-skill` →
              CHECK-SKILL: OK

**Step 0.** Preflight gate.

**Step 1.** Start a local HTTP server from the project root and open
`http://localhost:<port>/features/main/index.html` in the in-app Browser
pane. If unavailable, fall back to Chrome MCP. If neither is available, stop
and report — no synthetic verdicts. Ensure the dated snapshot matches
the candidate before testing; report a mismatch for correction.

**Step 2.** Read `brief.md` (What + Success criteria) and derive the
minimal user story: 3–6 steps, including a critical existing product
flow when this branch changes an accepted prototype.

**Step 3.** Walk the story. At each step:
  - screenshot (`computer` action `screenshot`)
  - record factual behavior observations; for visual matching use only the user's screenshot per [browser and font rules](../../knowledge/browser-typography.md#browser-preview-and-typography)

**Step 4.** Additionally poke:
  - a couple of `MISSING` states from `03_states.md` if visible
  - a mobile viewport if the feature is likely to run there (only if
    responsive was already requested or clearly implied)

**Step 5.** Write `reviews/04_visual-test.md`:

```
# Visual test — <slug>

Prototype: features/main/index.html (same as dated snapshot)
Browser: <in-app | chrome-mcp>
Viewport: <WxH>
Date: YYYY-MM-DD

## Flow walked
1. Step — screenshot: `01_step.png` — observation
2. ...

## Issues found
- <observed issue> — <where> — <screenshot ref>
```

Keep this evidence internal for existing checks; present the final browser HTML without a visual status.
Save screenshots in the same folder as the review, named
`NN_<short-name>.png`.

**Step 6.** Validator.

### Rules
- Do not fabricate observations you did not actually see in the
  browser. If the browser tool errors, say so, do not make up a result.
- Do not click through links to external sites unless the brief says
  the feature includes them.
- Do not edit the prototype from here — bugs go into the report only.
- See generic rules in `../../core/rules.md`.

### Outputs
- Location: `features/experiments/<folder>/reviews/04_visual-test.md` plus
  screenshots in the same folder.
- Trace entry.
- Do not claim validation passed without current evidence; see [check policy](../../knowledge/check-results.md).

### Examples
- "Step 2 — clicked Submit — expected toast — got nothing. Screenshot
  02_after-submit.png shows the form still open."
