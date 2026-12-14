# UX copy review

Editor: ux-editing
Source SHA-256: affea40a3676fd57c0ad5217b8f68976d8da58d081472bf26df63c88906b04d8
Reviewed SHA-256: affea40a3676fd57c0ad5217b8f68976d8da58d081472bf26df63c88906b04d8

## Sources

- Reference/solution: `references/notification-drawer-updated.png` and `references/failed-updated.png`.
- Terminology: user-provided «Тест не пройден», «Результат 10 из 40», «Разобрать ошибки», «Разобрать ответы».
- Target viewport: 1440 × 750 px, local HTTP preview.

## Copy changes

- Error notification title, description and CTA now match the updated reference.
- The failed-result action row for answer review is removed; its bottom CTA reads «Разобрать ответы».

## Typography check

- New labels fit the notification row and result button without overflow at 1440 px.
- No hanging short prepositions or lone final words were observed in the changed regions.
- Product copy outside the changed regions was retained.

## Open questions

None for this visual correction. The teacher-question action has no destination in the static prototype.

## Audit handoff

- Final architecture audit: PASS for the current React source in `frontend-audit.md`.
