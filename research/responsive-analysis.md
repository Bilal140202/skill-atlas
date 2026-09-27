# Responsive Analysis

Evidence: environment-report constraints, WCAG 2.5.8 target size, viewport matrix from brief §27. Strategy: mobile designed independently (interaction-analysis I-04), not a desktop shrink.

## Viewport test matrix (all must pass visual QA)

320 · 375 · 390 · 414 · 768 · 1024 · 1280 · 1440 · 1920 (+ 344×882 unusual aspect spot-check)

## Breakpoint semantics

| Range | Model |
|---|---|
| < 768 (phone) | single column; tuner = draggable dial strip; type uses fluid floor; nav = minimal bar + full-screen menu; waveform DPR capped at 1.5, idles slower |
| 768–1023 (tablet) | 2-col editorial; hybrid tuner (drag + tap) |
| ≥ 1024 (desktop) | full instrument layout; custom cursor enabled (fine pointer only); max content 1280px, full-bleed canvas background |

## Rules
R-01 Fluid type via clamp tokens — no breakpoint-jumping text sizes; verify no clipped descenders at 320px display sizes.
R-02 Grid: 4-col (phone) → 8-col (tablet) → 12-col (desktop), 24px gutter, 20–64px page inset via clamp.
R-03 Touch targets ≥ 44×44 in mobile nav, stations, footer links.
R-04 Media: no raster hero image; SVG/canvas scale losslessly. Any PNG ships with explicit width/height (CLS zero).
R-05 Orientation change: canvas resizes via ResizeObserver (debounced via rAF); no layout jank mid-transition.
R-06 Print stylesheet: strip canvas, keep content (cheap, professional).
R-07 Dark theme is the identity; no light mode (single coherent art direction — documented decision, not an omission).
