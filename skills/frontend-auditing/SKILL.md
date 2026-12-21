---
name: frontend-auditing
description: Independently review a completed frontend-building page or block for major architectural layout and component defects, report findings to the user, and leave the decision to fix or accept major issues to the user.
metadata:
  version: 0.1.0
  tags: [pipeline, frontend, audit]
---

### LK React (takes precedence)
Audit the actual React route and affected modules only on explicit request. Record evidence and reviewed version; do not edit the candidate or require a matching standalone HTML snapshot.
Follow [React verification](../../knowledge/frontend-review.md#react-verification).
The standalone HTML commands below are historical. Run a relevant skill preflight or structural check as needed, but do not treat it as product verification.

### Role

Review the exact HTML delivered by `frontend-building`. Find only major defects
that compromise page architecture, reusable component structure, design-system
composition or the layout of whole sections. Report smaller defects separately
so the user can fix them. Do not edit the implementation or decide whether the
builder will fix a finding.

### Workflow

Progress:
- [ ] 0. Run `python3 scripts/preflight.py`; require `PREFLIGHT: OK`.
- [ ] 1. Read the builder report, final candidate, dated snapshot and relevant DS sources.
- [ ] 2. Check the architectural risk categories in `additional/audit-checklist.md`.
- [ ] 3. Verify each finding against specific code; inspect the page over HTTP
      only when a visual claim needs browser evidence.
- [ ] 4. Write `reviews/frontend-audit.md` with major findings and minor notes.
- [ ] 5. Run `scripts/validate.py --feature <folder> --page <relative-html-path>`.
- [ ] 6. Return the verdict, report and findings to the main agent for delivery to the user.

**Inputs.** Read `reviews/frontend-build.md`, `features/main/...` candidate,
the matching dated snapshot, the approved reference or chosen solution and the
DS components/tokens used in the audited region. Review the final code, not a
preview or an earlier diff. A changed candidate needs a new audit.

**Review.** Use the checklist. A major finding requires a concrete page-wide,
section-wide or repeated-component impact, a source location and a practical
consequence. Distinguish proven faults from uncertainty. Do not expand the
review into a pixel-perfect comparison or a list of every small spacing issue.

**Report.** Save `frontend-audit.md` using
`additional/report-template.md`. Use `Audit: PASS` when there are no major
findings, even if minor notes remain; use `Audit: ISSUES` when at least one
major finding exists. Include `Reviewed SHA-256: <hash>` of the candidate.
Every major finding states the exact file/selector or component, evidence,
impact and proposed direction; minor notes are concise and nonblocking.

The main agent owns user decisions and next steps; see [Frontend review and ownership](../../knowledge/frontend-review.md#frontend-review-and-ownership).

### Rules

- Review independently; no implementation edits, DS mutations or simulated
  user approval. Never write `Audit: PASS` with a confirmed major finding.
- Major = wrong page/component architecture or a structural fault that
  affects a whole layout region or all instances. Minor = localized visual or
  code cleanup that does not change the architecture. State uncertainty when
  the supplied evidence cannot prove either.
- Cite the candidate file and exact line/selector for each finding. Avoid
  speculative claims, invented Figma token matches and unverified browser
  assertions. Do not run or edit the project's `tests/` contour.
- A `PASS` does not certify pixel accuracy, all accessibility details or
  application behavior; it closes only this architecture audit.
- Use the current feature folder and page; preserve unrelated working files.

### Outputs

- `features/experiments/<folder>/reviews/frontend-audit.md` with a verdict,
  major findings, minor notes, evidence and exact candidate SHA-256.
- Concise summary for the main agent and `VALIDATE: OK` for the report.

### Examples

- Major: one shared card was copied into three diverging structures, making
  its states and DS styling inconsistent across the page.
- Major: a fixed-width page shell creates horizontal overflow across the
  requested viewport range.
- Minor: one card has a 2 px radius discrepancy. Report it to the user without
  sending the builder back automatically.
