# Stack Comparison & Architecture Options

## Candidate stacks for a static, animated, content-first award site

| Option | Pros | Cons | Verdict |
|---|---|---|---|
| A. Next.js (App Router) + static export | SSG/SEO/OG tooling, file routing, tiny client components, Images, known pipeline, matches team env | heavier dev-dep footprint; export constraints (no server actions) | **SELECTED** |
| B. Astro + islands | smallest JS by default | GSAP/Lenis integration fine but ScrollTrigger pinning inside islands is clunkier; two frameworks' mental model | rejected |
| C. Vite + vanilla TS | max control, tiny output | hand-roll SEO/sitemap/OG/MDX-ish content; slower to iterate content pages | rejected |
| D. Next.js + Three.js/R3F | matches "impressive" stereotype | 600KB+, GL unjustified, fails perf budget + CI constraint | rejected (see webgl-analysis) |

## ADR-001 — Stack

- **Framework**: Next.js 15+ App Router, `output: 'export'`, TypeScript strict.
- **Styling**: Tailwind (utility layer) + CSS custom-property design tokens; no component library (identity is bespoke).
- **Animation**: GSAP + ScrollTrigger (all choreography) + Lenis (scroll). One motion system (M-02).
- **Rendering**: Canvas2D generative engine (one hero canvas + one fixed background grain/pulse layer, both gated).
- **Fonts**: self-hosted Space Grotesk + JetBrains Mono (OFL), preloaded.
- **Content**: typed TS content modules (stations/projects, capabilities, process) — no CMS needed for 3 case studies; type-safe, zero-fetch.
- **SEO**: static metadata API, sitemap.ts, robots.ts, OG image, JSON-LD Person + WebSite.
- **Hosting**: GitHub Pages (static), CI via GitHub Actions (build + deploy), Lighthouse + Playwright in CI.
- **Testing**: Playwright E2E + visual screenshots + a11y scan + video capture.

Consequences: no server APIs (contact = mailto/copy — deliberate, honest); export-safe code rules (no dynamic server imports in components).
