# Frontend build

- Candidate: `features/main/learning-continue.html`; React entry reused without modifying the background page markup.
- Component tree: `LearningContinue` → `Topbar`, `NotificationDrawer` → notification rows.
- Figma: header badge `36655:47592`; notification new/read/hover `87780:1854`, `87780:1841`, `87780:1869`.
- Hover: `#f5f6fa80` from live Figma, applied only to notification rows.
- Icon mapping: new/read bells and menu dots use exported Figma SVGs. Close X is CSS based on supplied drawer code and remains an icon-verification gap.
- Browser: at 1440 × 750, drawer opened and closed; hover, Important filter, Read all checked.
- Built SHA-256: affea40a3676fd57c0ad5217b8f68976d8da58d081472bf26df63c88906b04d8
