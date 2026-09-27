# Academic / Technical Research

Primary sources fetched/cited (no decorative citations — each item changed a decision):

1. **Vestibular disorders & web animation** — A List Apart, "Accessibility for Vestibular Disorders" (accessed via corpus 2026): motion sickness triggers include large parallax + scroll-coupled movement → DECISION: parallax ≤ 8px, reduced-motion gate (A-01), no scroll-jacking (M-10).
2. **W3C CSS technique for prefers-reduced-motion** (w3.org WCAG techniques): page-level motion suppression pattern → DECISION: global gate + per-effect fallbacks, tested via emulation.
3. **web.dev — Animation & motion / INP / long tasks** (fetched corpus): INP thresholds (200ms good), long tasks > 50ms block input responsiveness → DECISION: budgets in performance-analysis.md; no >50ms tasks post-load; canvas work chunked.
4. **MDN — prefers-reduced-motion media feature** (Jun 2026 state): browser support broad (all evergreen) → DECISION: gate without JS polyfill.
5. **Typography legibility practice** (muz.li/raw.studio corpus + WCAG 1.4.8 guidance): moving/justified text harms reading; measure 45–75ch → DECISION: T-01 (animate entrances only), body measure 62–68ch, left-aligned (no justified text per system rules).
6. **Canvas2D vs WebGL performance corpus** (semisignal 2023, svggenie 2025, html5gamedevs): for path-based 2D graphics Canvas2D is competitive-to-faster and drastically simpler → DECISION: webgl-analysis (Canvas2D engine).
7. **WCAG 2.2 new criteria** (2.4.11 focus not obscured, 2.5.8 target size minimum) — from W3C quickref corpus → DECISION: a11y mapping table; 44px targets.

Confidence: HIGH on all six (primary/authoritative sources). Items that would require paywalled papers (e.g., foveation studies) were skipped rather than half-cited.
