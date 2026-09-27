# Stack Comparison

Full analysis in `decisions/ADR-001-stack.md`. Summary table:

| Option | Bundle reality | A11y/scroll safety | CI fit (2 vCPU, no GPU) | Verdict |
|---|---|---|---|---|
| Next.js App Router static export | ~100KB gz runtime incl. React | native anchors/sticky preserved via Lenis | builds fast, exports to Pages | **SELECTED** |
| Astro islands | smallest JS | ScrollTrigger pinning awkward in islands | fine | rejected ( DX for this motion spec) |
| Vite vanilla TS | smallest possible | all hand-rolled (SEO/OG/sitemap) | fine | rejected (slower iteration for content) |
| Next + Three.js/R3F | +600KB min | GL fallbacks needed | SwiftShader-only in CI → untestable claims | rejected (C-03) |
| Vanta backgrounds | three.js + vanta, stale upstream | mobile gaps officially documented | no | rejected (E-03/E-08) |

The decisive factors were: honest CI verification (no GPU), the 2-dependency budget, native-scroll preservation, and concept fit (Canvas2D waveform ≈ 0 media cost vs. video/GL alternatives).
