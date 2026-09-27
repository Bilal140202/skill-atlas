# SIGNAL/NOISE — Operations & Troubleshooting (docs/README.md)

Full project overview lives in the root README.md. This file covers operations details.

## Architecture in one screen

```
page.tsx (server; SSR content + JSON-LD)
 └─ SmoothScroll (client; reduced-motion gate → Lenis + ScrollTrigger sync)
     ├─ Boot (hydration-only boot overlay; no-JS/reduced-motion safe)
     ├─ Header (anchor nav, mobile menu w/ focus management)
     ├─ TunerHero → WaveCanvas (Canvas2D engine, tuner-store shared state)
     ├─ WorkIndex (paper band; opens station overlays)
     ├─ StationOverlay (hash #station/{id}; dialog; unknown → SignalLost)
     ├─ Capabilities / Process / AboutTelemetry / Footer
     ├─ RevealController (jump-proof entrance choreography)
     ├─ CursorProbe (fine-pointer desktops only)
     └─ ScrollRuler (orientation instrument)
```

## Build & deploy

- Dev: sandbox auto-runs `bun run dev` on :3000 (see dev.log).
- Prod: GitHub Actions (.github/workflows/deploy.yml) → `BUILD_STATIC=1 npx next build` → `out/` → Pages artifact → deploy. Base path `/signal-noise` set via env; assets are path-relative via Next config.
- If Pages shows 404s on assets: confirm `.nojekyll` (workflow adds it) and that `NEXT_PUBLIC_BASE_PATH` matches the repo name.

## Asset pipeline

- Fonts: copied from fontsource packages into `public/fonts` (OFL). Provenance + hashes: `research/asset-strategy.md`.
- OG/favicon: regenerate with `node scripts/generate-assets.mjs` (Playwright renders the brand frame).

## Animation system

- Tokens: `:root` in globals.css (easings, durations) + motion-analysis.md rules M-01..M-10.
- All scroll choreography: ScrollTrigger created in components, synced to Lenis via `lenis.on('scroll', ScrollTrigger.update)`.
- Hero scrub = sticky-in-170svh-track (no pinning) — resize-safe by construction; `invalidateOnRefresh` pattern unnecessary because no pinned measurements.

## WebGL system

- None, by decision (research/webgl-analysis.md). Canvas 2D covers desktop/mobile/low-end/reduced-motion/no-JS paths natively.

## Accessibility

- Map: research/accessibility-analysis.md. axe scans inside tests/e2e.spec.ts (0 serious/critical required).
- Reduced motion: CSS gate (globals.css) + JS gate (use-reduced-motion) + Lenis never mounts (C-01).

## Testing

- E2E: `tests/e2e.spec.ts` — 9 desktop + 9 mobile checks (render, tuner, overlays, keyboard, axe, reduced-motion).
- Visual: `tests/visual.spec.ts` — 9 viewports × 8 states; overflow assertion ≤1px.
- Videos: `scripts/capture-videos.mjs` → transcode → `qa/video-review-{desktop,mobile}.md`.

## Troubleshooting

| Symptom | Cause | Fix |
|---|---|---|
| Programmatic `scrollIntoView` fights Lenis | Lenis owns scroll position | use `window.__lenis.scrollTo(el)` or `scrollToTarget()` helper |
| Boot overlay visible forever | Hydration blocked (JS error) | check console; boot is hydration-only so no-JS never sees it |
| Fonts flash | WOFF2 missing | verify `public/fonts/*` and preload in layout |
| Canvas frozen | IO gate or reduced-motion static frame | expected behavior (M-09); scroll hero to re-trigger |
| 404.html unstyled on Pages | GitHub default 404 | in-app unknown stations use SIGNAL LOST; raw paths → default 404 (documented) |
