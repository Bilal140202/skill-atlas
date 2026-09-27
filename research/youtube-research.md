# YouTube / Video-Engineering Research

Method: web corpus search (search results archived in sources/youtube-eng.json, gsap.json, portfolio-patterns.json). Note per brief §57: transcripts not retrievable in this environment → marked UNKNOWN where applicable; techniques verified against primary docs (gsap.com docs & forums) instead of video claims. No tutorial copied mechanically.

## Sources triaged

| Source | Type | Technique extracted | Verification status |
|---|---|---|---|
| GSAP docs & learning (gsap.com/demos + ScrollTrigger docs) | primary docs | scrub vs. once triggers, pin+anticipatePin, `invalidateOnRefresh` for responsive timelines, containerAnimation for horizontal-in-vertical | VERIFIED (docs) |
| GSAP forum thread "ScrollTrigger performance on low-end devices" (gsap.com, Apr 2021) | authoritative Q&A | avoid mix-blend-mode & filters in animated regions; prefer transforms; batch triggers; `fastScrollEnd`/`overlaps` pitfalls | VERIFIED (forum) |
| animation-addons.com "5 GSAP tips" (Feb 2026) | article | animate fewer elements simultaneously; combine into single timelines; avoid layout reads in onUpdate | consistent w/ primary |
| openreplay ScrollTrigger guide (Jul 2025) | article | scrub values 0.5–1.5 for physical feel; toggleActions hygiene | consistent |
| edoardolunardi.dev "Building smooth scroll in 2025 with Lenis" | practitioner | Lenis normalizes input while keeping native APIs; GSAP sync pattern | VERIFIED (lenis README) |

## Conflicting guidance found (→ contradictions.md C-02, C-04)
- Some tutorials enable Lenis snapping everywhere vs. Lenis manifesto "don't fight the platform" → we keep native snap off.
- "Add particles for depth" vs. GSAP perf guidance → particle count capped & gated; wave engine uses stroked paths (cheap) not per-point sprites.

## Applicability to this build
- Station scrubbing = one master ScrollTrigger with `scrub: 0.8`, snap disabled.
- `invalidateOnRefresh: true` on all pin/scrub timelines (resize-safe).
- Entrance timelines combined per-section (single timeline, batched staggers ≤ 8).
