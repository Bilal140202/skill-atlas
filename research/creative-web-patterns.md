# Creative Web Patterns — Extracted Pattern Library (with usage verdicts)

Observed across: awwwards galleries, Lenis showcase, portfolio roundups, tutorial corpus. Verdicts are for THIS project.

| Pattern | What it is | Verdict | Reason |
|---|---|---|---|
| Boot/preloader with real status | counter/label sequence tied to actual load | ADOPT (light) | on-concept "instrument boot"; hides font swap; capped ≤ 1.2s, skippable |
| Scroll-scrubbed hero canvas | canvas state driven by scroll | ADOPT | core tuner mechanic; cheap in Canvas2D |
| Pinned case-study panels | section pins while content stages in | ADOPT (1 anchor only) | budget-friendly signature; mobile degrades to stacked cards |
| Kinetic display headlines | type reveals on entrance | ADOPT (entrance-only) | readability preserved (C-04) |
| Mono metadata telemetry | coordinates, hashes, timestamps | ADOPT | all real data (repo stats) — no fake telemetry |
| Marquee tickers | looping text strip | REJECT | ambient CPU for zero meaning |
| Magnetic cursor | pointer-follow UI | ADOPT (restrained, desktop-only) | instrument probe metaphor; killed on touch/reduced-motion |
| Gradient blobs / glass / bento | trend surfaces | REJECT | anti-slop list; off-identity |
| Horizontal scroll sections | lateral galleries | REJECT | mobile risk, hijack risk (C-02 family) |
| Page transition wipe | route change choreography | ADOPT (fast 600ms) | carries "re-tuning" metaphor between pages |
| Sound | audio feedback | REJECT | autoplay ethics; no meaningful layer for it |
| Custom 404 as concept | on-brand error state | ADOPT ("SIGNAL LOST") | cheap, memorable, tested |
| Scroll progress instrument | progress as dial/needle | ADOPT (thin ruler) | orientation aid; replaces decorative scrollbars |

Every ADOPT is traceable to motion/interaction tokens (M-xx/I-xx). If a pattern cannot cite its token, it ships by exception only with a decision note.
