# Creative Direction v2 — THE SKILL ATLAS

Status: SELECTED (decision recorded in ADR-002). Supersedes CD-01 SIGNAL/NOISE after user verdict: "generic portfolio, nothing else."

## Post-mortem of CD-01 (why it failed the brief)

1. Structure was the standard portfolio skeleton (hero → work index → process → about → contact). Awwwards juries see 400 of these a week.
2. The theme was a coat of paint on list rows; the case studies were nav items, not an experience.
3. Signature interaction (radio tuner) was decorative, not structural — removing it changed nothing about the content model.

## The five rejected directions (v2 round, summarized)

- D-1 "Terminal OS for skills" — overdone in 2024-25 (fake-OS sites), reads as pastiche.
- D-2 "Slop detector interactive rant" — single-gag site, thin as an atlas; anti-slop is a ruleset, not a spectacle.
- D-3 "WebGL crystal vault of skills" — no GPU in build/QA env; cannot honestly verify. Rejected on feasibility.
- D-4 "Editorial magazine (long-read style)" — safe, but scroll choreography limited; weaker signature.
- **D-5 "FIELD ATLAS" — SELECTED.** Naturalist-atlas form applied to software specimens. Original subject + original form + feasible on Canvas2D.

## THE SKILL ATLAS — one-line pitch

> A field guide to the machines that teach machines: seven specimens from the agent-skills ecosystem, catalogued, mapped, and dissected — compiled by an agent-builder (Bilal Ansari) whose own two specimens sit in the same index.

## Content architecture (single continuous descent — no nav-menu portfolio)

| Stratum | Chapter | What happens | Signature tech |
|---|---|---|---|
| 00 | COVER | "THE SKILL ATLAS" kinetic type; live ticker of verified stats; generative contour field reacts to pointer | Canvas2D contour + per-char GSAP |
| 01 | THESIS | Editorial statement scrub-revealed; the three hard numbers (31,132 / 26.1% / 5.2%) as oversized specimens | ScrollTrigger scrub |
| 02 | THE MAP | Force-directed atlas of 7 specimens, draggable, hover dossiers, click → jump to chapter | Canvas2D verlet physics |
| 03 | ANATOMY | **The signature moment:** a real SKILL.md dissects itself as you scroll — layers explode apart with connector lines + margin annotations | Scroll scrub + SVG connectors |
| 04 | SPECIMENS | Seven full-bleed dossier spreads (index, taxonomy, real stats, attributed quote, field note) | clip-path reveals, bg morph |
| 05 | FIELD NOTES | The collector becomes author: deep case files for ytagent (13 methods, 6-layer verifier) and xthread-agent (atomic promote, zero-dep) | editorial layout |
| 06 | COLOPHON | Method (API-verified, dated), license audit, giant GitHub exit | — |

Background strata morph bone → ink → bone → ink across chapters (ScrollTrigger bg interpolation), giving the "descent" feel without route changes.

## Design system

- **Palette:** bone `#EAE7DE` (paper), ink `#131311`, acid `#D7FF3F` (field-marking), infrared `#FF4B1F` (alert/malicious findings), graphite `#8A877D` (annotations). No gradients; flat ink-and-paper with acid highlights.
- **Type:** Space Grotesk (display, 300–700 variable, already owned OFL) · JetBrains Mono (data/annotations, already owned OFL) · **Instrument Serif Italic** (editorial interjections — the naturalist voice; OFL, to fetch).
- **Grid:** 12-col with visible hairlines on desktop, margin coordinates (`48.85° N — ATLAS PLATE 02`), index numerals 00–07 set huge and cropped.
- **Iconography:** none (typographic marks only: ✕, →, ●, crosshair). No emoji.
- **Texture:** film-grain canvas overlay at 3-4% opacity; hairline rules at 1px; no shadows, no rounded corners (radius 0 everywhere) — printed-object feel.

## Interaction language

- Cursor becomes a **crosshair reticle** (pun intentional — Reticle is specimen 02) with context labels DRAG / OPEN / VIEW; desktop pointer-fine only.
- Magnetic pull on all exit links; 150ms ease-out; reduced-motion disables all of it.
- Numbers tick up when they enter viewport (real values only).
- Marquee ticker carries real specimen stats with compile-date stamp.

## Accessibility & honesty gates (non-negotiable)

- WCAG 2.2 AA: ink-on-bone and bone-on-ink pairs ≥ 12:1; acid used only on ink (≥ 9:1), never as text on bone.
- `prefers-reduced-motion`: physics pre-settled, reveals instant, scrubbers become static figures, cursor stays native.
- Every fact on the site traces to `/research/sources/*.json|md` or the earlier verified analyses. Compile date stamped in colophon.
- No fake testimonials, no fabricated numbers, no emoji, no lorem.

## Why this wins

- Subject is 2026-current (agent skills) and the form (naturalist atlas applied to software) is not a known trope — originality gate passed.
- The signature moment (self-dissecting skill document) is content-native: the dissection *is* the explanation.
- The site is personally authored (Bilal's two specimens in the index) — narrative closes the loop from curator to builder.
