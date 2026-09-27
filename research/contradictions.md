# Contradiction Records

Format: QUESTION / A / B / WHY THEY DIFFER / CONTEXT / EXPERIMENT / DECISION / CONFIDENCE

## C-01 — Should Lenis run everywhere?
- A: Lenis README/marketing: smooth scroll keeps native APIs, safe by default.
- B: GitHub issue darkroomengineering/lenis#534 (Jul 2026): Lenis does NOT respect `prefers-reduced-motion`; motion-sensitive users get displaced scrolling.
- WHY DIFFER: library optimizes feel; issue tracks a11y gap not yet default.
- EXPERIMENT: (planned+run in build) emulate reduced-motion in Playwright; assert page scroll = native, no scrub animation.
- DECISION: ship Lenis **only when** `matchMedia('(prefers-reduced-motion: reduce)')` is false; wrap in `<ReducedMotionGate>`; re-verify on OS setting change via listener.
- CONFIDENCE: HIGH.

## C-02 — Scroll snapping: polish or platform fight?
- A: many SOTD tutorials snap sections (snappy "slides" feel).
- B: Lenis manifesto/docs: don't fight the platform; native scroll keeps a11y.
- EXPERIMENT: prototype both (checked feel during build).
- DECISION: no global snapping; stations list uses discrete tap/keyboard tuning instead. Editorial rhythm preserved.
- CONFIDENCE: MEDIUM-HIGH (subjective component documented).

## C-03 — Canvas2D or WebGL for the waveform?
- A: "WebGL = premium" trope in creative-dev tutorials.
- B: perf corpus: path-based 2D on Canvas2D is competitive; GL costs bundle + context mgmt; CI has no GPU.
- DECISION: Canvas2D engine (webgl-analysis.md). WebGL only if concept required 3D (it doesn't).
- CONFIDENCE: HIGH.

## C-04 — Kinetic typography: engage or annoy?
- A: 2025–26 surveys: kinetic type is "essential, smarter, purposeful".
- B: legibility/vestibular research: moving text harms reading; motion sensitivity.
- DECISION: type animates **entrance only** (reveal, then static); body copy never animates; scrubbed type limited to hero where reading load ≈ 6 words.
- CONFIDENCE: HIGH.

## C-05 — Vanta for instant wow?
- A: Vanta is popular, MIT, one-liner wow backgrounds.
- B: repo stale since 2024-03; official site: slow on old computers, mobile gaps; three.js payload.
- DECISION: reject; bespoke canvas engine aligned with concept.
- CONFIDENCE: HIGH.
