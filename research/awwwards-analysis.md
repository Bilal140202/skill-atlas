# Awwwards Ecosystem Analysis

Sources: awwwards.com (live), hireadrian.com 55-example roundup (Jan 2026), muz.li 100 portfolio roundup (2025-10), awwwards.com/awards-websites/scroll (fetched via search corpus), Lenis showcase sponsors (primary README: OFF+BRAND, oho.design, cachet.studio, edoardolunardi.dev).

## What the jury model rewards (five categories, used as audit axes)

| Category | What consistently scores | What consistently fails |
|---|---|---|
| Design | One clear art-directed idea, disciplined type system, edge-to-edge composition | Trend collage (grain + bento + blobs), template hero |
| Usability | Obvious nav, native-feel scroll, fast first paint, readable body text | Scroll hijacking, mystery interactions, 4s+ LCP |
| Creativity | A signature moment people describe in one sentence | Effects without concept ("it has lots of effects") |
| Content | Real case studies with verifiable outcomes, purposeful microcopy | Lorem ipsum, fake awards, invented stats |
| Dev quality | Semantics, ≥90s Core Web Vitals, motion that respects a11y | Layout-thrash animations, no reduced-motion path |

## Pattern level (not site level) — what we studied and adopt/avoid

ADOPT (as engineering patterns, re-invented in our own visual language):
- Preloader → first-frame choreography (counter/status line, not spinner)
- Scroll-driven section states (pinned, scrubbed) used sparingly at 1–2 anchors
- Editorial oversized display type + monospace metadata layer
- Page transition via shared element / wipe that carries concept meaning
- Cursor as an instrument (desktop only, disabled on touch)

AVOID (documented failure modes in the same corpus):
- Full-screen WebGL for decoration (perf + a11y cost, no meaning)
- Horizontal scroll on mobile
- Auto-playing sound
- Kinetic type that animates *while being read* (readability harm)

## Reference cards (pattern-level; no site is cloned)

RC-01 · **Studio/agency sites in Lenis showcase** — scroll-synced canvases pinned behind editorial type; takeaway: one canvas, many sections; avoid: per-section canvases.
RC-02 · **Kinetic-typography portfolios (raw.studio survey, Jul 2025)** — type that moves *between* reading moments, not during; takeaway: animate entrances, freeze bodies.
RC-03 · **Scroll-experience award galleries (awwwards.com)** — scrubbed progress gives "instrument" feel; takeaway: scrub must map to concept (our tuner), not to gimmick.
RC-04 · **55 award-site roundup (hireadrian 2026)** — recurring: dark editorial + single accent + monospace labels; takeaway: adopt with unusual accent (phosphor amber) to escape the default.
RC-05 · **Instrument/UI-inspired sites** — oscilloscope/terminal aesthetics; takeaway: most fail a11y contrast; ours uses amber #FFB000-family on near-black with AA-verified pairs.

## What must NOT be copied
- Any specific layout, animation sequence, composition, or choreography from a named site.
- Proprietary typefaces (we use open-licensed fonts), photography, or brand assets.
- The "awwwards look" as a checklist — our concept drives every choice instead.
