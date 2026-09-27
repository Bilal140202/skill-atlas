# Typography Analysis

Evidence: muz.li 100 portfolio roundup (editorial display trend), raw.studio kinetic-type survey (Jul 2025), MDN/W3C fluid typography practice, self-hosting rule from environment report.

## System

| Role | Font | License | Delivery | Notes |
|---|---|---|---|---|
| Display | **Space Grotesk** (Variable) | OFL | self-hosted WOFF2 subset | grotesk with instrument-panel character; not Inter/Neue-Haas-default |
| Mono / metadata | **JetBrains Mono** | OFL | self-hosted WOFF2 subset | labels, coordinates, station IDs, telemetry |
| Body | Space Grotesk (400/500) | OFL | same file, different optical use | one family two roles = tight system; long-form body kept ≤ 68ch |

## Scales (fluid, tokenized)
- `--fs-display: clamp(2.75rem, 1.2rem + 6.5vw, 7.5rem)` — hero stations/headers
- `--fs-h2: clamp(1.9rem, 1.2rem + 2.6vw, 3.4rem)`
- `--fs-h3: clamp(1.15rem, 1rem + 0.8vw, 1.5rem)`
- `--fs-body: clamp(1rem, 0.95rem + 0.25vw, 1.125rem)`, line-height 1.65, measure 62–68ch
- `--fs-meta: 0.75rem` mono, letter-spacing 0.14em, uppercase — the "instrument label" layer

## Rules
T-01 Display type animates on **entrance only**; never while being read (kinetic-type survey core lesson).
T-02 Line-height display ≤ 0.95; letter-spacing −0.02em → −0.03em at display sizes.
T-03 Mono layer never decorates: every mono label carries real information (timestamps, repo stats, coordinates).
T-04 `font-display: swap` + `<link rel=preload>` for the 2 self-hosted files; `size-adjust` fallback metrics to prevent CLS.
T-05 Contrast pairs verified AA (see accessibility-analysis) — display on near-black uses phosphor amber only for ≤ 3-word accents, body always ≥ 4.5:1.
T-06 No more than 2 type families ship (weight subsets trimmed) — variable font keeps payload ≤ ~90KB total target.
