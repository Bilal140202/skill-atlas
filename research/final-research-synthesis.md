# Final Research Synthesis

Read order: environment-report → github-ecosystem → awwwards-analysis → contradictions → creative-directions → ADR-001.

## The decision cascade (traceable)

1. Environment (no GPU, 2 vCPU) → rendering = Canvas2D, stack = static export [E-08, C-03]
2. Lib stats + licenses → GSAP + Lenis adopted; Vanta rejected; React Bits reference-only [E-01..E-04]
3. Lenis reduced-motion gap → explicit gate + tests [C-01, E-06]
4. Jury-model audit axes → pattern whitelist with citations [creative-web-patterns]
5. Five directions evaluated → CD-01 SIGNAL/NOISE selected [creative-directions]
6. Content truthfulness → case studies = verified real repos (ytagent, xthread-agent; note: 'xagent' does not exist) [E-10..E-12]
7. Media strategy → zero runtime external media; build-time font fetch with checksums; provenance ledger [asset-strategy]
8. Delivery → repo Bilal140202/signal-noise + GitHub Pages + verification videos [E-09]

## Design system summary (full tokens in /docs)
- Color: `--bg #0B0B0C`, `--paper #F4F1EA`, `--ink #101014`, `--amber #FFB000`, `--amber-dim #B87A00`, `--line rgba(244,241,234,.14)`, semantic tokens for success/warn.
- Type scale: display clamp(2.75rem→7.5rem), h2, h3, body, meta — see typography-analysis.
- Motion tokens: M-03 easings, M-04 durations.
- Space: 4/8 base; section rhythm clamp(96px→176px).
- Shape: 0 radius (instrument), 1px lines, hairline rulers.

## Information architecture
/ (Home: boot → TUNER hero → Work index → Capabilities → Process → About/telemetry strip → Contact footer)
/work/ytagent · /work/xthread-agent (case studies, print-discipline layout per CD-04)
/404 "SIGNAL LOST"
(No blog/journal v1 — content rule: only real, verifiable content; journal would be filler at this scope. Documented non-goal.)

## What research changed (proof it wasn't decorative)
- Killed Three.js/WebGL plan (C-03) before a line of code
- Forced reduced-motion architecture (C-01) into every component contract
- Replaced "download a video for the hero" instinct with generative canvas (E-16)
- Turned 'xagent' assumption into 'xthread-agent' correction before content writing (E-11)
- Chose amber-phosphor over default dark-blue-gradient sameness (RC-04 inversion)
