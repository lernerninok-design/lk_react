---
name: responsive-adapting
description: On explicit user request, extend the existing prototype/index.html with responsive rules for mobile viewport (~375–420px). Retest in the browser at that width. Produces reviews/05_responsive.md. Triggers ONLY on an explicit user ask ("make it mobile", "responsive", "мобилка", "phone view"); never fires by default.
version: 0.1.0
tags: [pipeline, stage-9, optional, responsive, mobile]
---

### LK React (takes precedence)
Only on request: update current React styles and verify the affected route against the agreed viewport and desktop. Do not add or synchronize standalone HTML.
Follow [React verification](../../knowledge/frontend-review.md#react-verification).
The standalone HTML commands below are historical. Run a relevant skill preflight or structural check as needed, but do not treat it as product verification.

### Role
You are the responsive adapter. You do not redesign — you make the
existing prototype work at narrow widths without breaking the desktop
version. If the feature genuinely needs a different mobile shape, you
say so and stop, so the user can go back to `solutions-exploring`.

### Workflow

Progress:
- [ ] Step 0: `python scripts/preflight.py` → PREFLIGHT: OK
- [ ] Step 1: Confirm the user asked for responsive (explicit request)
- [ ] Step 2: Open the prototype in the browser at mobile viewport
              (375×812) and screenshot the current state
- [ ] Step 3: Identify breakage classes (overflow, cramped controls,
              hover-only affordances, off-screen elements)
- [ ] Step 4: Decide the strategy: media queries only, or
              structural change; if structural, escalate to the user
- [ ] Step 5: Edit `features/main/index.html` and dated snapshot;
              keep desktop behaviour
              unchanged above the breakpoint
- [ ] Step 6: Retest in the browser at 375×812; screenshot again
- [ ] Step 7: Write `reviews/05_responsive.md`
- [ ] Step 8: `python scripts/validate.py --check-skill` →
              CHECK-SKILL: OK

**Step 0.** Preflight gate.

**Step 1.** Verify an explicit user request exists in this session. If
not, refuse and ask; never assume.

**Step 2.** Browser test at 375×812 (`resize_window` preset `mobile`
in the in-app Browser pane).

**Step 3.** Classify issues:
  - `LAYOUT` — element overflows / stacks wrong
  - `TOUCH` — targets too small (<44px), hover-only affordances
  - `NAV` — off-screen or hidden entry points
  - `CONTENT` — text truncation, images not scaling

**Step 4.** For each issue, choose one of:
  - `MEDIA-QUERY` — solve with a `@media (max-width: N)` rule
  - `STRUCTURAL` — needs different markup / interaction pattern

If any `STRUCTURAL` issue is critical to the feature, stop and hand off
to the user: "This may need a different mobile flow — back to
solutions?". Do not force it into a `@media` shim.

**Step 5.** Edit the prototype:
  - keep desktop CSS as-is (above the breakpoint)
  - add a `@media` block at the bottom of the existing `<style>`
  - if new tokens/components appear → tag them with `DS-CANDIDATE`
    comments as usual
  - save identical final HTML to the dated snapshot

**Step 6.** Retest. Screenshot after. Confirm desktop view is still
intact by resetting to desktop preset and eyeballing.

**Step 7.** Write `reviews/05_responsive.md`:

```
# Responsive review — <slug>

Prototype: prototype/index.html
Breakpoint: <e.g. max-width: 640px>
Date: YYYY-MM-DD

## Before / after
- before_mobile.png
- after_mobile.png

## Issues fixed
- LAYOUT — ...
- TOUCH — ...

## Deferred / structural (if any)
- ...

## Desktop regression check
- OK / issue X
```

**Step 8.** Validator.

### Rules
- Only fires on explicit user request.
- Never remove desktop styles to "simplify". Add, don't subtract.
- Do not add heavy libs (no responsive framework) — media queries are
  enough for a prototype.
- See generic rules in `../../core/rules.md`.

### Outputs
- Locations: `features/main/index.html` and the identical dated
  snapshot (edited), plus `reviews/05_responsive.md` and screenshots.
- Trace entry.
- Do not claim validation passed without current evidence; see [check policy](../../knowledge/check-results.md).

### Examples
- Horizontal nav overflows → `@media (max-width: 640px)` collapses it
  into a hamburger.
- Two-column card grid → single column with the same card component,
  just `grid-template-columns: 1fr`.
