# KuroTube Stage 17 — Accessibility Audit & Conformance Report

Target baseline: **WCAG 2.1 Level AA** across Web & Android WebView (`com.kurotube.app`).

---

## Summary Matrix

| Area | Guideline | Implementation & Verification | Status |
|---|---|---|---|
| **Keyboard Navigation & Skip Link** | WCAG 2.1.1 / 2.4.1 | `AppShell.tsx` includes a visually-hidden focusable `"Skip to main content"` link targeting `<main id="main-content" tabIndex={-1}>`. Native `<button>` semantics used for `Switch` (`role="switch"`), `Checkbox`, `Radio`, and category chips. | PASS |
| **Focus Ring & Modal Focus Trap** | WCAG 2.4.3 / 2.4.7 | Visible `focus-visible` cyan outlines in `src/index.css`; `Modal` in `Overlays.tsx` traps `Tab`/`Shift+Tab`, closes on `Escape`, and restores focus to the triggering element on close. Route transitions update `document.title` and move focus cleanly. | PASS |
| **Color & Contrast Themes** | WCAG 1.4.3 / 1.4.11 | Dedicated `dark`, `light`, `amoled`, and `high_contrast` themes in `src/index.css`, plus `@media (prefers-contrast: more)` and `@media (forced-colors: active)` fallbacks. Theme Studio validates contrast against AA ratios. | PASS |
| **Touch Target Sizing** | WCAG 2.5.5 / Android M3 | Interactive buttons, switches, chips, and icon controls enforce `>= 44x44px` minimum hit targets (`48dp` target in Theme/Accessibility `"Large 56px"` mode via `data-touch-target="large"`). | PASS |
| **Motion & Vestibular Safety** | WCAG 2.3.3 | Tri-state motion system (`data-motion="full" | "reduced" | "off"`) synchronised with OS `prefers-reduced-motion` and Settings -> Advanced -> Appearance. | PASS |
| **Zoom & Text Scaling** | WCAG 1.4.4 | Removed `user-scalable=no` and `maximum-scale=1.0` from `index.html`; supports 85%–200% font scaling (`--kuro-font-scale`). | PASS |
| **Video Accessibility** | WCAG 1.2.1–1.2.5 | Accessibility Player (`S11-01`), SDH captions, high-contrast subtitle presets, Audio Description ducking, and Sign Language PiP toggle integrated in `WatchPage` and Settings. | PASS |
