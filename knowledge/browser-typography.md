# Browser preview and typography

- Load Montserrat from Google Fonts; offline fallback is not the reference render.
  Use the existing 400/500/600 source as supplied by the project. Typography
  roles, sizes, line heights and weights come from the design system. Keep
  those weights unchanged; do not lighten or thicken the CSS, change the
  DS tokens, or substitute a font simply to imitate a Figma rendering.
- For visual matching, render the actual React app route over local HTTP.
  Compare only to the screenshot the user supplies, at the same viewport
  and zoom where possible. Do not fetch a separate Figma rendering as a
  competing visual reference. If no screenshot is supplied, show the HTML
  preview without claiming a comparison. For typography, make sure the web
  font has loaded before comparing; if it did not, say so instead of grading
  the fallback.
- When the mockup and browser render differently, judge the visible result
  in the browser. This does not change the design system's authority over
  token values. If minor layout adjustments are needed, do not change a
  type-weight token to resolve a rendering difference.
- Show the final React screen in the browser, not a separate set of visual statuses
  or a visual scorecard. Keep only factual internal evidence required by
  the existing project checks. A technical validator result is not evidence
  of visual fidelity or a substitute for the preview.

## Opening React screens
- Use the [React verification steps](frontend-review.md#react-verification)
  and share the actual route and port. Do not use `file://` or treat a
  historical HTML snapshot as the current app.
