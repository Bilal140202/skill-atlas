# ADR-002 — Rebuild as THE SKILL ATLAS (single-page, Canvas2D, static export)

Date: 2026-09-27 · Status: ACCEPTED · Supersedes: ADR-001 scope (concept only; stack retained)

## Context

User verdict on delivered CD-01 SIGNAL/NOISE: "generic portfolio, nothing else." User supplied 5 new primary research targets forming a coherent theme (agent-skills ecosystem). Environment unchanged: 2 vCPU / 4 GB, no GPU, Playwright Chromium available, static export + GitHub Pages pipeline proven in repo `signal-noise`.

## Decision

1. **Concept:** D-5 FIELD ATLAS ("The Skill Atlas") per `research/creative-direction-v2.md`.
2. **Repository:** new repo `Bilal140202/skill-atlas`; old work remains archived at `Bilal140202/signal-noise`.
3. **Stack retained** (ADR-001): Next.js App Router static export, TS, Tailwind tokens, GSAP + ScrollTrigger, Lenis, Canvas2D only.
4. **Typography:** add Instrument Serif Italic (OFL) to the two existing OFL families.
5. **Rendering:** all generative visuals Canvas2D/DOM/SVG — no WebGL dependency anywhere.
6. **Single-route descent** with 7 strata (00–06); navigation via scroll + chapter jump-links from the map; in-app reduced-motion path mandatory.

## Consequences

- Rebuild `src/` pages/components; reuse SmoothScroll, reduced-motion hook, fonts pipeline, CI workflow, QA harness from the previous cycle.
- All facts must carry compile-date stamps; content data centralized in `src/lib/atlas.ts` for traceability to `/research/sources/`.
- The old concept's assets (og.png, icon) must be regenerated to match the new identity.

## Rejection notes

- Fake-OS / terminal-pastiche direction rejected (trope fatigue).
- WebGL/3D rejected again on verification feasibility (no GPU in env — honest engineering gate).
- Multi-route site rejected: single descent preserves narrative and matches sandbox preview constraint.
