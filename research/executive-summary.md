# Executive Summary — Research Phase

Date: 2026-09-24 · All claims verified against primary sources or explicitly marked UNKNOWN.

## Project

Build an original, award-caliber website for **Bilal Ansari (Bilal140202)** — creative engineer and author of real agent systems (`ytagent`, `xthread-agent`). The site IS the deliverable AND the portfolio; its case studies are his own verifiable repositories. No fabricated clients, awards, or statistics.

## The one-sentence concept (selected)

> **SIGNAL/NOISE — a portfolio where the visitor tunes a living waveform across the frequencies of Bilal's work: every project is a station, and the interface itself demonstrates the craft (extracting signal from noise).**

## Verified environment constraints (Phase 0)

- No GPU in CI (SwiftShader only) → **Canvas 2D is the primary generative engine**, not WebGL.
- 2 vCPU / 4 GB → static export (`next build` once), serialized test workers.
- Playwright 1.63 + Chromium cached; FFmpeg 7.1 → video capture + transcode pipeline is proven.
- GitHub push + Pages deploy verified with owner token (scopes: repo, workflow).

## Key research findings (evidence-backed)

1. **Lenis** (16k★, MIT, active; runs on native scroll, zero deps) is safe for sticky/anchors/a11y — BUT issue #534 (Jul 2026) confirms it does **not** respect `prefers-reduced-motion` by default → we implement the kill-switch ourselves (see contradictions.md C-01).
2. **GSAP** (28.6k★, free since Webflow acquisition) + ScrollTrigger is the standard scroll choreography engine; low-end guidance from gsap.com: avoid `mix-blend-mode`, avoid filters, animate transforms only.
3. **Vanta** rejected: MIT but **stale (last push 2024-03)** + official site warns "WebGL effects are slow on older computers… not all effects work on mobile".
4. **React Bits** (48k★, active) used as a **pattern reference only** — depending on a 200-component library to use 3 effects is bloat; hand-rolled effects also avoid the "library demo" look the brief bans.
5. Kinetic typography + scroll-driven narrative is the dominant 2025–26 portfolio pattern (raw.studio, Codrops, muz.li) — adopted deliberately with readability safeguards.
6. WCAG 2.2 AA + `prefers-reduced-motion` + vestibular safety (A List Apart, web.dev) are first-class constraints, not polish.

## Decisions taken (details in /decisions)

- Stack: Next.js (App Router, static export) + TypeScript + Tailwind v4 + GSAP/ScrollTrigger + Lenis + Canvas2D. ADR-001.
- Concept: SIGNAL/NOISE (from 5 directions evaluated in creative-directions.md).
- Rendering: single fixed canvas + waveform engine, DPR-capped, RAF-batched, reduced-motion static path.
- Assets: 100% original/generated (SVG/canvas/PNG) → zero licensing risk; provenance ledger maintained.
- Delivery: repo `Bilal140202/signal-noise` + GitHub Pages live URL.

## Open risks

- 2 vCPU build times — mitigated by small dependency graph (no Three.js).
- GitHub Pages custom routing → use hash-free 404.html fallback + relative asset paths.
- Video review subjectivity → defect log with timestamps, severity, and retest status.
