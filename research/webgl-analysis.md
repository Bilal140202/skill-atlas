# WebGL Analysis & Decision

Evidence: no `/dev/dri` in CI (SwiftShader software GL only); Vanta official warnings (slow on old machines, mobile gaps); three.js bundle weight (≈600KB+ min); GSAP low-end guidance (avoid heavy blend/paint); canvas-vs-webgl corpus (2025–26: Canvas2D faster than ever, WebGL justified for 3D/heavy particle cases only).

## Decision: Canvas 2D engine, WebGL not shipped in v1

This is NOT a silent downgrade — it is the designed architecture:

| Path | Status |
|---|---|
| Desktop path | Canvas2D waveform engine, DPR-capped 2, 60fps target |
| Mobile path | same engine, DPR 1.5, reduced particle count, idle throttle |
| Low-end path | static composed frame + CSS entrance fades only (DPR 1, RAF gated) |
| Reduced-motion path | single static frame, no animation |
| No-JS / no-canvas | full semantic content; canvas is decorative `aria-hidden` enhancement |

## Why not WebGL (documented honestly)
- Concept is 2D waveform/typography — GL adds zero meaning (brief §58: technology serves concept, not reverse).
- CI cannot even hardware-execute GL → every "verified" GL claim would be SwiftShader fiction.
- Shipping GL would add ~600KB and a context-loss/disposal class of bugs for no user value.
- If a future concept genuinely needs GL: R3F + capability probe + static fallback, ADR required.
