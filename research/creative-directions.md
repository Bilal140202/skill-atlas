# Creative Directions (5 concepts, fully specified) & Selection

## CD-01 — "SIGNAL/NOISE" (instrument panel)
- Metaphor: radio tuner / oscilloscope; work = stations; noise = raw media chaos.
- Color: near-black `#0B0B0C`, phosphor amber `#FFB000`, paper `#F4F1EA` sections, ink `#101014`.
- Type: Space Grotesk display / JetBrains Mono telemetry.
- Layout: editorial 12-col, full-bleed canvas, mono rulers.
- Motion: waveform responds to pointer+scroll; scrub = tuning; entrance = boot sequence.
- Signature: the TUNER hero (drag/scroll/click to tune between case studies).
- Mobile: dial strip + tap tuning. Content: real repos as case studies.
- Tech: Canvas2D + GSAP + Lenis. Complexity: MEDIUM. Perf risk: LOW. A11y risk: MEDIUM (gated).
- Originality: HIGH — concept emerges from the owner's real work (media agents extracting signal from noise).

## CD-02 — "STRATA" (geological archive)
- Metaphor: work as sediment layers; scroll = core sample drill.
- Color: bone, ochre, deep umber. Type: serif display + mono.
- Signature: depth-ruler scrub revealing strata cards.
- Complexity MEDIUM-HIGH; risk: pinned choreography heavy on mobile. Originality MEDIUM-HIGH (Codrops-family pattern).

## CD-03 — "MERIDIAN" (time & timezone studio)
- Metaphor: daylight bands; site theme shifts by visitor local time.
- Color: dawn paper → noon white → dusk amber → night ink.
- Signature: live time-band hero. Complexity MEDIUM; risk: identity dilution (4 palettes), gimmick-prone. Originality MEDIUM.

## CD-04 — "MONOGRAPH" (brutalist print index)
- Metaphor: engineering monograph/spec sheet; zero animation beyond fades.
- Color: white/black/red accents. Type: huge grotesk + footnotes.
- Signature: index-driven navigation, print-quality rules.
- Complexity LOW; perf risk LOW; a11y risk LOW; but "awwwards moment" weak without type star power. Originality MEDIUM.

## CD-05 — "AFTERGLOW" (phosphor persistence)
- Metaphor: CRT persistence trails; cursor & content leave decaying glow.
- Color: black + spectral decay.
- Signature: persistence-trail canvas globally.
- Complexity MEDIUM; risk: high CPU (per-frame trails), seizure-adjacent optics, battery; a11y risk HIGH. Originality MEDIUM-HIGH but off-brief risk-wise.

## Selection decision (evidence-based, not taste-based)
Selected: **CD-01 SIGNAL/NOISE.**
- Content fit: the owner's real work (ytagent, xthread-agent) is literally about extracting signal from noise → concept-authentic storytelling judges can verify (§2 CONTENT).
- Perf: Canvas2D path engine fits no-GPU CI + mobile budgets (E-08/E-16, C-03) better than CD-05's trails; fewer pins than CD-02.
- A11y: all risky parts have engineered gates (C-01, A-01) — stronger story than CD-03's time-shifting contrast matrix.
- Memorability: one-sentence test passes ("tune the frequencies of his work") — stronger than CD-04's quiet excellence.
- Originality: concept derived from owner's identity, not from a reference site (§49 gate).
Rejected-but-reusable: CD-04's print discipline → adopted for inner pages; CD-02's depth-ruler → adopted as scroll progress ruler.
