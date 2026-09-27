# Red-Team Audit — SIGNAL/NOISE

Date: 2026-09-24 · Attacker/user-adversary mindset against the built site.

## Attacks attempted & results

| # | Attack / abuse scenario | Result | Action |
|---|---|---|---|
| RT-01 | **JS disabled after first load** (and first-ever load) | SSR boot overlay would have trapped content forever | FIXED: Boot is hydration-only → no-JS visitors get full content; verified via SSR HTML audit |
| RT-02 | **Deep link to unknown station** `/#station/<garbage>` | SIGNAL LOST renders, focus-trapped, Esc closes; no injection (id never interpolated as HTML) | ✅ covered by E2E |
| RT-03 | **Refresh mid-overlay** | Hash persists → overlay reopens deterministically (E2E deep-link test) | ✅ |
| RT-04 | **Back button during/after overlay** | hashchange sync closes overlay; scroll position restored | ✅ |
| RT-05 | **Rapid tab spam / keyboard mashing** | Focus trap cycles within dialog; skip-link remains first stop; no focus loss found in E2E keyboard test | ✅ |
| RT-06 | **Instant anchor jump** (header nav / mobile menu while Lenis active) | Reveals now jump-proof (F-04); no blank sections | FIXED + E2E |
| RT-07 | **Rapid scrolling through hero** | Tuner store is frame-rate independent; needle/status update idempotent; no listener leaks (cleanup verified in code) | ✅ |
| RT-08 | **Reduced-motion flip mid-session** (OS setting change) | matchMedia listener → Lenis destroyed, native scroll resumes, scrubs render final | implemented in SmoothScroll/use-reduced-motion |
| RT-09 | **Tiny viewport (320px) & giant (1920)** | visual matrix: 0px horizontal overflow at all 9 sizes | ✅ |
| RT-10 | **Broken font/asset path** (font 404) | swap fallbacks + system stack; content unaffected; preload failure is non-fatal | by construction |
| RT-11 | **Blocked network after load** | zero external origins → site fully self-contained; offline reload still renders from cache where browser allows | by construction |
| RT-12 | **Console error harvesting during all suites** | 0 page errors / console errors across 36 runs | ✅ |
| RT-13 | **Memory pressure from canvas** | zero per-frame allocations (pre-allocated Float32Array), DPR caps, IO+visibility gates | by construction (P-04) |
| RT-14 | **Token/secret leakage in repo** | grep-audited all tracked files — clean; .env gitignored | ✅ |

## Not exploitable / not applicable
- No forms, no auth, no cookies, no storage of user data, no server runtime → XSS/CSRF/SSRF/injection surface is limited to the static DOM, covered above.

## Conclusion
Two red-team findings (RT-01, RT-06) were real defects and are fixed with regression coverage. The site is self-contained and degrades safely under every tested hostile condition.
