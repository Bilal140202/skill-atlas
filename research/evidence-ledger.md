# Evidence Ledger

ID | SOURCE | CLAIM | CONFIDENCE | RELEVANCE | DECISION AFFECTED | VERIFIED?
---|---|---|---|---|---|---
E-01 | GitHub API repos/darkroomengineering/lenis | 15,987★, MIT, pushed 2026-09-22 | HIGH | stack choice | ADR-001 | YES (API response)
E-02 | GitHub API repos/greensock/GSAP | 28,592★, pushed 2026-04-13 | HIGH | stack choice | ADR-001 | YES
E-03 | GitHub API repos/tengbao/vanta | 7,057★, MIT, last push 2024-03-03 (stale) | HIGH | reject Vanta | C-05 | YES
E-04 | GitHub API repos/DavidHDev/react-bits | 47,971★, active 2026-09-23, custom license | HIGH | reference-only use | ADR-001 | YES
E-05 | lenis README (raw, fetched) | runs on native scroll; sticky/anchors/a11y preserved; zero deps | HIGH | scroll model | M-06/M-10 | YES (file fetched)
E-06 | lenis issue #534 (search corpus) | reduced-motion not respected by default | HIGH | a11y | C-01 gate | PARTIAL (issue title/snippet; gate tested in build)
E-07 | gsap.com forum low-end thread | avoid blend/filters; transforms only | HIGH | motion rules | M-01 | YES (snippet)
E-08 | vanta.js.com official | WebGL effects slow on old computers; mobile gaps | HIGH | reject GL | C-03/C-05 | YES (snippet)
E-09 | GitHub API /user | owner = Bilal140202, scopes repo+workflow | HIGH | delivery | deploy plan | YES
E-10 | ytagent repo (subagent, quoted files) | fallback-registry + verifier-gate architecture; MIT; 2★ | HIGH | content truth + acquisition concepts | case-study content | YES (quoted excerpts)
E-11 | GitHub API repos/Bilal140202/xagent | 404 — repo does not exist; real repo = xthread-agent | HIGH | honesty gate | all docs refer to xthread-agent | YES
E-12 | xthread-agent repo (subagent, quoted files) | stdlib-only pipeline, SSRF host allowlist, 110 offline tests, CI 3.9–3.13, MIT | HIGH | content truth | case-study content | YES
E-13 | web.dev INP corpus | INP good < 200ms; long tasks harm responsiveness | HIGH | perf budgets | P-08 | YES (snippet)
E-14 | A List Apart vestibular article | scroll-coupled motion triggers vestibular issues | HIGH | motion safety | A-01/M-10 | YES (snippet)
E-15 | W3C reduced-motion technique | CSS-level motion suppression pattern | HIGH | a11y | A-01 | YES (snippet)
E-16 | freefrontend corpus (Jul 2026) | video backgrounds kill mobile load | MEDIUM-HIGH | media strategy | video-strategy (no runtime video) | YES (snippet)
E-17 | hireadrian 55-site roundup (Jan 2026) / muz.li 100 portfolios (Oct 2025) | dark editorial + single accent + mono labels recurring | MEDIUM | art direction | RC-04 | PARTIAL (secondary sources; used as direction, not proof)
E-18 | YouTube transcripts | exact video contents | UNKNOWN | — | none (docs-based verification used instead) | NOT VERIFIED (marked per §6 honesty rule)

Legend: YES = fetched primary/evidence; PARTIAL = secondary or snippet-level; NOT VERIFIED = explicitly unknown.
