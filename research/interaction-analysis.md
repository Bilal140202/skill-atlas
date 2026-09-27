# Interaction Analysis

Evidence: Lenis README (native scroll preservation), custom-cursor practice in Lenis showcase sites, web.dev touch guidance, WCAG 2.2 target size / focus appearance.

## Language: "The Tuner"

The interface behaves like a precision instrument being operated, not a page being read.

I-01 — **Cursor (desktop ≥1024px + fine pointer only)**: small crosshair-probe that snaps/magnetizes to interactive targets and shows a frequency readout (mono, e.g. "98.1 MHz") near hero stations. Hidden on touch; native cursor preserved on text/inputs; disabled entirely under reduced motion (CSS fallback cursor stays).
I-02 — **Magnetic targets**: nav links + primary CTA attract cursor within 24px radius, max translate 6px — restrained, instrument-like, no elastic wobble.
I-03 — **Hero signature (SIGNAL/NOISE tuner)**: a live canvas waveform. Pointer position = frequency/voltage offsets; scroll scrubs between "stations" (case studies). Clicking/Enter on a station tunes it center-stage. Understandable without tutorial: stations are labeled 01/02/03, active station enlarges + title swaps.
I-04 — **Touch adaptation**: waveform becomes a swipeable/draggable dial strip; tap targets ≥ 44px (WCAG 2.5.8 AA); scrub replaced by discrete snap-scroll of station cards — same concept, native gestures.
I-05 — **Keyboard parity (mandatory)**: stations are real `<a>` cards in a list; Tab order = visual order; Enter navigates; focus-visible = amber outline + offset; skip-link first.
I-06 — **Hover states**: 160ms ease-out; underline grows from left for links; cards lift 2px + border brightens. No scale > 1.03 (no jump).
I-07 — **Press**: 120ms down-state (translateY 1px). No ripple, no glow.
I-08 — **Drag/wheel on canvas never hijacks page scroll**: hero canvas is `pointer-events` selective (stations row only); wheel always scrolls page (Lenis native).
I-09 — **Forms**: single contact CTA → mailto + copy-email button with inline "copied" confirmation (no backend on static hosting = honest, functional).
I-10 — **Error/edge states designed**: 404 page is on-concept ("SIGNAL LOST — frequency not found" with static-noise canvas) and provides nav back; every external link shows mono external glyph.
