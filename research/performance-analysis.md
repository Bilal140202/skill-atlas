# Performance Analysis

Evidence: web.dev INP/long-tasks corpus, GSAP low-end thread, bundlephobia sizes, environment (2 vCPU CI, real users on real GPUs).

## Budgets (enforced, measured — see benchmarks/)

| Metric | Budget |
|---|---|
| LCP (lab, mid-tier mobile throttle) | < 2.0s |
| CLS | < 0.05 |
| INP (lab proxies: event-to-paint) | < 200ms |
| JS shipped (initial route) | < 160KB gz |
| CSS | < 30KB gz |
| Fonts | < 120KB total (2 files) |
| Long tasks after load | 0 > 50ms during idle |
| Canvas steady-state | 60fps desktop / ≥ 55fps mobile dev-run; DPR ≤ 1.5 mobile |

## Engineering rules
P-01 Static export (`output: 'export'`) → CDN HTML, no server cost, fastest TTFB on Pages.
P-02 Only two runtime deps: gsap (+ScrollTrigger), lenis. No Three.js, no component libraries.
P-03 Fonts self-hosted, preloaded, `swap`, metric-matched fallbacks.
P-04 Canvas: one fixed background canvas + one hero canvas max; devicePixelRatio capped (1.5 mobile / 2 desktop); draw loop gated by IntersectionObserver + visibilitychange; zero allocations per frame (pre-allocated arrays).
P-05 Images: original generated SVG/PNG-WebP only; lazy below fold; explicit dimensions.
P-06 Hydration-lite: interactive widgets are small client components; content sections are server-rendered HTML (SEO + INP win).
P-07 Third-party: none. No analytics, no CDN scripts (privacy + perf + CSP simplicity).
P-08 Measure, never claim: Playwright + CDP traces recorded into benchmarks/; Lighthouse run headless; numbers copied verbatim into report.
