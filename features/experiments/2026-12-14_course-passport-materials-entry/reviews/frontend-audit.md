# Frontend architecture audit

Auditor: frontend-auditing
Audit: PASS
Reviewed SHA-256: 5869e2c6bdd8dcb0cdced80b56eb6366ec64ef04164dd80d391982ee67a2b0dc

## Scope and evidence

- Candidate: features/main/course-passport.html; implementation: src/pages/CoursePassport.jsx, src/components/PassportMaterials.jsx, src/styles/passport-materials.css.
- Builder report: reviews/frontend-build.md.
- Sources inspected: brief.md, design-system/components/tab-item.css, existing course passport button styling.
- Browser evidence: http://127.0.0.1:5173/features/main/course-passport.html at 1440 px; first module open with four active links and zero progress.

## Major findings

None

## Minor notes

- `src/components/PassportMaterials.jsx:30-32`: repeated «Смотреть» links have the same accessible name. Consider a contextual `aria-label` using the material title for screen-reader navigation.
- `src/components/PassportMaterials.jsx:56,66`: `aria-controls` points to content mounted only when expanded. Keeping the panel mounted and hidden would make the reference stable.

## Recommendation

Architecture audit passes. The minor accessibility notes do not block this review.
