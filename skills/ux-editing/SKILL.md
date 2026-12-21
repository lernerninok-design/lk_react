---
name: ux-editing
description: Review and refine interface copy after frontend-building and frontend-auditing, keeping wording faithful to the supplied design or approved hypothesis and fixing UX typography without inventing facts.
metadata:
  version: 0.1.0
  tags: [pipeline, ux-writing, copy, typography]
---

### LK React (takes precedence)
Edit requested copy in React sources, check the rendered states and record completion. Do not call the HTML starter, editor gate or snapshot validator. A separate UX report is not required for the user.
Follow [React verification](../../knowledge/frontend-review.md#react-verification).
The standalone HTML commands below are historical. Run a relevant skill preflight or structural check as needed, but do not treat it as product verification.

### Role

Act as a professional UX editor for the completed page. Check that interface
text matches the topic and intent of the supplied mockup or chosen solution.
Fix language and visible line breaks without changing layout architecture,
design-system tokens or the product's claims. See [Frontend review and ownership](../../knowledge/frontend-review.md#frontend-review-and-ownership) for routing.

### Workflow

Progress:
- [ ] 0. Run `python3 scripts/preflight.py`; require `PREFLIGHT: OK`.
- [ ] 1. Run `scripts/start.py --feature <folder> --page <relative-html-path>`;
      require `EDITOR-START: OK` for the requested page.
- [ ] 2. Read the approved mockup/solution, brief, visible copy and DS terms.
- [ ] 3. Apply `additional/editorial-checklist.md` to page text and line breaks.
- [ ] 4. Make only warranted copy/typography edits in the active HTML; keep
      the dated snapshot byte-identical. Record changes or `None` in
      `reviews/ux-edit.md` with source and final SHA-256 hashes.
- [ ] 5. Check the rendered page over project-root HTTP at the target viewport;
      run `scripts/validate.py --feature <folder> --page <relative-html-path>`.
- [ ] 6. Return the validated report, page path and changed/unchanged status.

**Start.** The start script records the current HTML path and hash in
`reviews/ux-edit-input.sha256` and checks that its dated snapshot matches.
No audit is run or required to start the requested copy edit.

**Edit.** Use the screenshot/Figma copy, user-supplied code, brief and product
terminology as source. Prefer the approved wording. If the reference text and
brief conflict or a factual claim is missing, report the issue instead of
inventing a replacement. Edit the text nodes and targeted nonbreaking spaces
only. Do not rewrite layout CSS, component markup, interactions or DS files.

**Verify.** Follow the checklist. For one-sentence UI copy, omit a terminal
period unless it is a quotation, abbreviation, required legal text or exact
approved wording. Keep short prepositions with the next word where a break
would hang; prevent a lone final word when the rendered target viewport shows
one. Use targeted `&nbsp;` or equivalent only when needed, and check nearby
widths so the fix does not cause overflow or awkward wrapping. Preserve
meaning, accessibility text and punctuation required by context.

**Close.** Write `ux-edit.md` using `additional/report-template.md`, including
`Source SHA-256` from the UX input record and `Reviewed SHA-256` of
the final candidate. Keep `frontend-build.md` as the builder's source record;
the editor report links that source hash to the final copy for the main agent.

### Rules

- Do not invent course names, dates, prices, credentials, promises or other
  factual details. Keep exact approved legal and branded wording.
- Do not use nonbreaking spaces everywhere or shorten copy solely to hide a
  layout defect; send structural problems to `frontend-building` through the
  user decision flow.
- Do not change approved component architecture, design tokens, visual
  geometry or behavior. Do not run or edit the project's `tests/` contour.
- Do not claim an orphan or hanging preposition was fixed without viewing
  its rendered line at the target viewport.
- Return unresolved structural findings to the main agent; do not change the layout.

### Outputs

- `reviews/ux-edit-input.sha256` (internal, page path and source hash).
- Updated candidate and byte-identical dated snapshot, or no-op review.
- `reviews/ux-edit.md` with source/final hashes, concrete changes, checks and
  unresolved questions.
- `VALIDATE: OK` for the internal record. Give the user a brief completion or blocker, not the report.

### Examples

- One-sentence card description ends with a period: remove the period after
  confirming it is ordinary UI copy, then recheck the wrapping.
- A preposition sits alone at line end: join it to the following word with a
  targeted nonbreaking space, then inspect the target viewport.
- A course card claims a credential absent from the approved source: flag the
  claim for the user instead of writing a guessed credential.
