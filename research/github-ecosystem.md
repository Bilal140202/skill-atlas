# Open-Source Ecosystem Analysis (verified 2026-09-24 via GitHub API)

| Library | Stars | License | Last push | Verdict |
|---|---|---|---|---|
| DavidHDev/react-bits | 47,971 | custom (NOASSERTION) | 2026-09-23 (very active) | **Pattern reference only** — 200+ components; using 3 of 200 as a dependency is bloat; licenses need review |
| greensock/GSAP | 28,592 | free (Webflow-era) | 2026-04-13 | **ADOPT** — ScrollTrigger choreography engine, battle-tested |
| darkroomengineering/lenis | 15,987 | MIT | 2026-09-22 (very active) | **ADOPT** — zero-dep, runs on native scroll, syncs with ScrollTrigger; REQUIRES our own reduced-motion gate (issue #534) |
| tengbao/vanta | 7,057 | MIT | **2024-03-03 (stale ~2.5y)** | **REJECT** — maintenance risk + official warning: WebGL effects slow on old machines, "not all effects work on mobile" |

## Additional ecosystems scanned (via web corpus)
- **Three.js / R3F**: rejected for this project — no GPU in CI, WebGL budget unjustified for 2D concept; bundle weight (three ≈ 600KB+ min) violates budget.
- **Motion (Framer Motion)**: fine for UI springs, but we already run GSAP timelines; one motion system only (motion-analysis.md M-05).
- **View Transitions API**: not cross-browser enough for core nav (Firefox lagging); we use a GSAP transition instead.
- **Lenis/snap**: considered for section snapping; rejected — snapping fights editorial reading rhythm (contradiction C-02).
- **CSS scroll-driven animations**: promising (`animation-timeline: scroll()`), progressive-enhancement only; GSAP remains the engine for scrub precision + pinning.

## Rejected-for-now, revisit-if
- Splitting/postprocessing libs (glslify etc.) — only if WebGL path ever becomes justified.
- Media acquisition: if the site ever needs external media at runtime, adopt the architecture synthesized from ytagent/xthread-agent (media-acquisition-analysis.md) as a build-time, allowlisted, verified pipeline — never a client-side downloader.
