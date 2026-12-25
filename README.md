# SIGNAL/NOISE

**A portfolio instrument for Bilal Ansari — tune across the frequencies of his work.**

Near-black phosphor-amber instrument panel. One canvas waveform engine. One motion system.
Zero fabricated content: every case study is a real, public repository; every metric carries its source.

Live: https://bilal140202.github.io/signal-noise/ · Owner: [@Bilal140202](https://github.com/Bilal140202)

---

## The concept

Bilal builds agents that extract clean signal from noisy media platforms (ytagent, xthread-agent).
This site is the third case study: the interface itself demonstrates the discipline. The hero is a
**tuner** — scroll to move the dial across three stations (89.1 / 103.3 / 107.7 MHz), the waveform
re-tunes with a sweep burst, and each station opens a full case study. Unknown frequencies get
**SIGNAL LOST** — the 404, on concept.

## Stack (ADR-001, research/decisions/ADR-001-stack.md)

- **Next.js (App Router) + TypeScript**, static export for GitHub Pages
- **GSAP + ScrollTrigger** — the only choreography engine
- **Lenis** — native-scroll-preserving smooth scroll, gated by `prefers-reduced-motion`
- **Canvas 2D** — the wave engine (WebGL deliberately rejected: research/webgl-analysis.md)
- Tailwind v4 tokens; self-hosted OFL fonts (Space Grotesk, JetBrains Mono — 96KB total)
- Two runtime dependencies. No trackers, no CDNs, no client-side media acquisition.

## Commands

```bash
bun install
bun run dev        # dev server on :3000 (sandbox auto-runs this)
bun run lint       # eslint
npx playwright test tests/e2e.spec.ts    # E2E (needs dev server running)
npx playwright test tests/visual.spec.ts # 9-viewport visual matrix → /visual-tests
node scripts/capture-videos.mjs          # verification videos → /qa/videos
node scripts/benchmark.mjs               # perf measurements → /benchmarks/results.json
```

### Production build (CI)

```bash
BUILD_STATIC=1 NEXT_PUBLIC_BASE_PATH=/signal-noise NEXT_PUBLIC_SITE_URL=https://bilal140202.github.io/signal-noise npx next build
# → out/ (static export, deployed by .github/workflows/deploy.yml)
```

## Repository map

| Path | What it is |
|---|---|
| `src/components/WaveCanvas.tsx` | The waveform engine (DPR-capped, zero per-frame allocs, visibility-gated) |
| `src/components/TunerHero.tsx` | The signature tuner (scroll-scrubbed dial, station crossfades) |
| `src/components/StationOverlay.tsx` | Hash-routed case studies (#station/{id}), focus-trapped dialog |
| `src/components/SignalLost.tsx` | The 404 state, on concept |
| `src/components/SmoothScroll.tsx` | Lenis + ScrollTrigger integration + reduced-motion gate (C-01) |
| `src/lib/content.ts` | Typed content — every fact carries its source |
| `research/` | 20+ evidence documents: Awwwards analysis, contradiction records, ADRs, ledger |
| `qa/` | Video reviews (desktop/mobile), security report, final QA report, videos |
| `benchmarks/` | Measured performance results (dev-floor; production is faster) |
| `tests/` | Playwright E2E + visual matrix (9 viewports) |
| `visual-tests/` | Screenshot matrix artifacts |

## Engineering rules this repo enforces

- Compositor-only animation (transform/opacity); no filters or blend in animated regions
- One `gsap.ticker`; canvas draws ride it; IntersectionObserver + visibility gates
- `prefers-reduced-motion` → no Lenis, no scrubs, static canvas frame (tested)
- WCAG 2.2 AA mapping (research/accessibility-analysis.md); axe scans in CI tests
- Body scroll lock cooperates with Lenis; overlays trap focus and restore it
- No-JS visitors get the full content (boot overlay is hydration-only)

## License

MIT © Ansari Mohammad Bilal. Fonts under SIL OFL (see research/asset-strategy.md for provenance).

---

Built and maintained with help from [Muse](https://muse.ai/join), my personal AI agent — try it via my invite (referral code `1RPZ2J`; redeem in Settings within 48 hours of joining and we both get 1 billion Muse tokens).
