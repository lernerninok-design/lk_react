---
name: reference-page-building
description: Build or revise a single-file HTML page from a supplied screenshot or finished mockup. Use for reference-first pixel matching, repeated corrections to that page, later Figma design-system matching, component/state extraction, visual review and publication.
---

### LK React (takes precedence)
Use the visual comparison method with the actual React route. The standalone HTML inventory, snapshot checks and HTML phase validator below do not apply.
Follow [React verification](../../knowledge/frontend-review.md#react-verification).
The standalone HTML commands below are historical. Run a relevant skill preflight or structural check as needed, but do not treat it as product verification.

### Role
Own one reference-driven page task from visual copy through approved publication.
Follow `additional/checkpoints.md` for the detailed gates. This route replaces
the generic solution-exploration order for a finished visual reference.

### Workflow
- [ ] 0. Run `python3 scripts/preflight.py`; require `PREFLIGHT: OK`.
- [ ] 1. Save the supplied reference, target viewport and task brief in one dated
      experiment folder. Set its page-target.json once to the exact
      product HTML path, e.g. {"page": "features/main/learning-entry.html"}.
      Reuse that page, folder and working branch for every correction.
- [ ] 2. Build only the visible page in the existing candidate HTML; no actions,
      form logic or interactive states. Copy it to the experiment snapshot.
- [ ] 3. Compare the rendered HTML to the user-supplied screenshot using
      [browser and font rules](../../knowledge/browser-typography.md#browser-preview-and-typography).
- [ ] 4. Run `validate.py --phase visual --feature <folder> --page <product-html>`; share the HTTP
      link. Apply user corrections to the same HTML until visual approval.
- [ ] 5. Run `inventory.py --html <product-html>`; curate colors, typography, spacing, radii and
      components in `reviews/reference-inventory.md`.
- [ ] 6. Return the approved visual copy and inventory to the main agent
      for [Frontend review and ownership](../../knowledge/frontend-review.md#frontend-review-and-ownership).
- [ ] 7. Compare the reviewed browser page with the same supplied screenshot and validate:
      `validate.py --phase integrated --feature <folder> --page <product-html>`.
- [ ] 9. Share the updated HTTP link; iterate in place until user approval.
- [ ] 10. Attach task-fit, DS, states and browser evidence to handoff and run
       `validate.py --phase handoff --feature <folder> --page <product-html>`.
- [ ] 11. Show the selected diff; publish only after approval under the
       current repository instructions. No new task or branch per correction.

### Rules
- Figma is authoritative for components and DS token values, not the final
  browser rendering. Report missing components; never label a guessed value
  as a Figma match.
- Edit only affected elements on corrections. Preserve unrelated behavior and
  page regions. Keep the candidate and dated snapshot byte-identical.
- User approval gates separate visual, integrated and publication stages.
  Validation scripts check artifacts, not pixel fidelity or user approval.
- The main agent coordinates the shared frontend workflow.
- Use the Figma connector for node inspection and approved Figma edits; if
  access fails, stop the dependent DS step and state the blocker.

### Outputs
- The actual HTML under features/main/ and its permanent snapshot at
  features/experiments/<folder>/prototype/index.html. The experiment's
  page-target.json binds the two; no implicit login page or temporary copy.
  Select the work mode and branch under [publication policy](../../knowledge/publication.md); the validator is
  the same for both.
- `brief.md`, `reviews/reference-visual.md`,
  `reviews/reference-inventory.md`, `reviews/reference-integrated.md`,
  ordinary project reviews and `handoff.md`.
- Do not claim validation passed without current evidence; see [check policy](../../knowledge/check-results.md).

### Examples
- “Сверстай эту страницу по картинке” → visual phase first.
- “Поменяй только радиус поля” → patch the same HTML, compare again.
- “Теперь подключи компоненты из Figma” → integrate one component at a time.
