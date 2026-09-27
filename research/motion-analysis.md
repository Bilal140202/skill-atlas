# Motion Analysis

Evidence: gsap.com ScrollTrigger low-end thread (Apr 2021, still canonical), animation-addons.com 5 tips (Feb 2026), openreplay ScrollTrigger guide (Jul 2025), web.dev animation & motion guidance, W3C prefers-reduced-motion technique.

## Rules adopted

M-01 — **Compositor-only animation** for continuous motion: `transform` + `opacity`. Never animate layout properties (top/left/width/height/margin). Filters and `mix-blend-mode` are banned from *animated* elements (GSAP team's own low-end advice).
M-02 — **One motion system**: GSAP timelines + ScrollTrigger own ALL choreography. CSS transitions handle micro hover/focus states. No Framer Motion, no raw RAF tween libs.
M-03 — **Easing family** (deliberate, named tokens):
- `ease-out-expo` for entrances (fast attack, long settle)
- `ease-in-out-power2` for scrubs/transitions
- `none (linear)` ONLY inside scrubbed ranges (1:1 physical feel)
- No bounce/elastic anywhere (off-concept: instruments don't bounce)
M-04 — **Duration tokens**: micro 120–200ms; entrance 500–800ms; transition 600–900ms; stagger 60–90ms, max 8 items per stagger batch.
M-05 — **RAF discipline**: exactly ONE gsap.ticker; canvas draws from the same ticker; zero bespoke RAF loops.
M-06 — **Scroll model**: Lenis wraps native scroll (keeps sticky/anchors/a11y). `lenis.on('scroll', ScrollTrigger.update)`; scrub values 0.6–1.2s to feel physical but responsive.
M-07 — **Entrance choreography**: hero = staged reveal (instrument boot: line draws → type reveals with 4% y-shift per line → metadata fades last). Content sections: 1.2 viewport-margined triggers, once:true (no re-trigger churn).
M-08 — **Reduced motion**: global `prefers-reduced-motion` gate → Lenis never initializes; ScrollTriggers render final state (`progress(1)`, no scrub); canvas renders one static composed frame; entrances become instant opacity. Verified in tests (see a11y plan).
M-09 — **No continuous ambient motion** on content sections (battery/CPU); the hero waveform idles at a calm 60fps-capable draw but pauses on `visibilitychange` and when scrolled far out of view (IntersectionObserver gate).
M-10 — **No scroll hijacking**: no snap plugin, no wheel-lock; Lenis config keeps default multipliers; keyboard/space/anchor scrolling untouched.
