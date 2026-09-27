# Accessibility Analysis

Evidence: W3C CSS `prefers-reduced-motion` technique, web.dev animation & motion, A List Apart vestibular disorders article, MDN media feature docs (fetched Jun 2026 state), WCAG 2.2 AA criteria mapped below.

Target: **WCAG 2.2 AA** across the whole experience. The visual ambition survives through *design of motion*, not removal of it.

## Criteria mapping (the ones that could realistically fail)

| WCAG | Risk in this project | Mitigation |
|---|---|---|
| 1.2.2 / 1.4.3 Contrast | amber on near-black decorative uses | body text ≥ 4.5:1 verified pairs; amber only ≥ 3:1 large text/graphics |
| 2.1.1 Keyboard | canvas tuner looks mouse-only | stations are real links in DOM order; full keyboard path tested |
| 2.3.3 Animation from interactions | motion everywhere | reduced-motion gate (M-08) + no parallax > 8px |
| 2.4.1 Bypass blocks | SPA feel | skip-link + landmarks (header/nav/main/footer) |
| 2.4.7 Focus visible | custom aesthetic | 2px amber outline, 2px offset, never removed |
| 2.4.11 Focus not obscured | pinned elements | focus checks at every breakpoint in E2E |
| 2.5.8 Target size | dense instrument UI | ≥ 44px targets (24px AA floor exceeded deliberately) |
| 3.2.7 Accessible authentication | n/a | no auth |
| 4.1.2 / 1.1.1 | canvas meaning | canvas is `aria-hidden`; a static, equivalent text/station list is the accessible alternative |

## Motion safety protocol (vestibular, from A List Apart + web.dev)
A-01 `prefers-reduced-motion: reduce` → Lenis disabled (native scroll), scrub replaced by state jumps, entrances ≤ 80ms fades, canvas renders a single static frame, marquee/parallax off.
A-02 No flashing > 3/s anywhere (2.3.1).
A-03 Autoplay: none (no video on site by design; video-strategy applies to *verification*, not runtime).

## Screen reader contract
- Hero reads as: h1 + one-sentence value prop + station list (title, role, repo).
- Canvas visual state changes are mirrored in an `aria-live="polite"` status line ("Station 02 — xthread-agent").
- Decorative mono labels are real text, grouped with `aria-describedby` where they clarify graphics.

## Verification
Playwright a11y pass: keyboard-only walk, focus-order screenshots, axe-core scan (0 critical violations target), reduced-motion emulation run with screenshot diff.
