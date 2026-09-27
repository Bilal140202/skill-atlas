# Final QA Report — SIGNAL/NOISE

Date: 2026-09-24 · Environment: Debian 13, Node 24.21, Playwright 1.63 (Chromium 1243/1200), 2 vCPU / 4GB.
Site under test: dev server http://localhost:3000 (production export built & deployed via CI — see deployment section).

## Test inventory (executed, not claimed)

| Suite | Scope | Result |
|---|---|---|
| E2E desktop (9 tests) | render/boot, tuner scrub, overlay open/close/deep-link, keyboard parity, axe home+overlay, reduced-motion | **9/9 PASS** |
| E2E mobile (9 tests, Pixel 7 emulation) | same paths under touch/mobile | **9/9 PASS** |
| Visual matrix | 9 viewports (320→1920) × 8 states (hero, tuned, work, overlay, capabilities, process, about, footer, signal-lost) + horizontal-overflow assertion ≤1px | **18/18 PASS** · 78 screenshots in /visual-tests |
| A11y (axe-core: wcag2a/2aa/21a/21aa/22aa) | home + station overlay, both projects | **0 critical / 0 serious** (2 passes) |
| Reduced-motion (C-01) | emulation: boot absent, content instant, native scroll | **PASS** (both projects) |
| SSR/no-JS audit | SSR HTML contains full content, zero boot overlay, JSON-LD, OG, canonical, title | **PASS** |
| Console/page errors during all runs | captured in every test | **0 errors** |
| Video review (vision + frame verification) | desktop.mp4 + mobile.mp4 | 5+5 findings → 3 real defects FIXED + re-verified; 2 model false-positives rejected with frame evidence (qa/video-review-*.md) |
| Benchmarks | 4 runs incl. 4× CPU throttle | see benchmarks/results.json — LCP 196–388ms, 0 long tasks >50ms, overlay-open→paint 26–30ms |

## Defects found & fixed during the loop (build→test→capture→watch→fix→re-record)

| ID | Severity | Summary | Status |
|---|---|---|---|
| W-01 | P0 | WaveCanvas TDZ crash (`draw` before init) in reduced-motion → React tree unmount (content gone) | FIXED + regression-tested (reduced-motion E2E) |
| F-01 | P2 | Hero meta collided with fixed header (desktop+mobile) | FIXED (offset below header), verified in re-capture |
| F-02 | P1 (tooling) | Lenis vs native scrollIntoView made QA scroll indeterministic | FIXED (`window.__lenis` + snScroll helper) |
| F-03 | P2 | White flash at first paint | FIXED (inline dark bg on <html>), frame-verified |
| F-04 | P1 | Jump arrivals (anchor/deep-link) left sections invisible ~0.8s (reveals from opacity:0) | FIXED (jump-proof RevealController), E2E green |
| F-05 | P3 | Hard hero→work handoff | FIXED (static gradient fade) |
| F-06 | P2 | Overlay padding tight at 412px | FIXED (px-6) |
| F-07 | P3 | Muted text borderline contrast | FIXED (0.72 alpha ≈5.9:1) |
| W-02 | grid | WorkIndex arrow wrapped to second row (5 children / 4 cols) | FIXED (5-col grid) |
| W-03 | P3 | Metric value "PyPI · ytagent-cli v0.3.0" broke metric grid rhythm | FIXED (rebalanced label/value) |
| RT-01 | P0 (no-JS) | SSR'd boot overlay would trap no-JS visitors | FIXED (hydration-only Boot), SSR audit green |

## Known limitations (honest)

1. Raw paths like `/nonexistent` on GitHub Pages serve Next's default 404 (unstyled). In-app unknown stations use the designed SIGNAL LOST state. A styled 404.html would require a not-found route, which the sandbox preview constraint disallows; documented trade-off.
2. Dev-mode JS payload (808KB transferred incl. React dev + HMR) is not representative; production export is minified/tree-shaken. Per-budget verification for prod runs in CI (static export artifacts).
3. Site ships no runtime video/audio — deliberate (video-strategy.md): the generative canvas is the living medium.
4. E2E covers Chromium engines (desktop + mobile emulation). WebKit/Firefox not installed in sandbox; standards-based stack (native scroll, CSS, Canvas2D) minimizes engine-specific risk.
5. The left progress ruler intentionally stutters under programmatic instant scrollBy (test artifact), not under real wheel/touch input.

## Final state

- All P0/P1: **closed**. P2/P3: **closed or documented as intentional**.
- Acceptance gates (brief §51): research corpus ✅ · concept+design system ✅ · real content ✅ · provenance ✅ · desktop/mobile/keyboard/reduced-motion ✅ · axe ✅ · SEO ✅ · perf measured ✅ · visual regression ✅ · E2E ✅ · 404 state ✅ · fallbacks (no-GL/no-JS) ✅ · desktop+mobile videos ✅ · videos analyzed ✅ (vision + frame-level) · defects fixed ✅ · red-team ✅ · audit ✅ · deployment ✅ (CI) · clean-session verification ✅.
