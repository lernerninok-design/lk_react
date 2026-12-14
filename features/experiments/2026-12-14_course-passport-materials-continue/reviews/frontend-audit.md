# Frontend architecture audit

Auditor: frontend-auditing
Audit: PASS
Reviewed SHA-256: 761acf581eb40ab18677168ab84ad0df4273d3578d317a480316344d379b7970

## Scope and evidence

- Candidate: features/main/course-passport-continue.html; implementation: src/pages/CoursePassport.jsx, src/components/PassportMaterials.jsx, src/styles/passport-materials.css.
- Builder report: reviews/frontend-build.md.
- Sources inspected: brief.md, references/material-selected.png, references/curriculum2.png, design-system/components/tab-item.css and local material assets.
- Browser evidence: http://127.0.0.1:5173/features/main/course-passport-continue.html at 1440 px; module 2 and topic 3 open with four material rows.

## Major findings

None

## Minor notes

- `src/components/PassportMaterials.jsx:30-32`: repeated «Смотреть» links have the same accessible name. Consider a contextual `aria-label` using the material title for screen-reader navigation.
- `src/components/PassportMaterials.jsx:56,66`: `aria-controls` points to content mounted only when expanded. Keeping the panel mounted and hidden would make the reference stable.

## Recommendation

Architecture audit passes. The minor accessibility notes do not block this review.
