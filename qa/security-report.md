# Security Report — SIGNAL/NOISE

Date: 2026-09-24 · Scope: the shipped website + repo hygiene. (Site has no server runtime; static export.)

## Threat model & findings

| Area | Assessment | Evidence |
|---|---|---|
| SSRF / malicious URL fetching | **N/A — zero runtime fetching.** No external media, no proxies, no API routes. The acquisition-layer lessons from ytagent/xthread-agent (allowlists, byte caps, atomic promotion) are applied at BUILD time only: fonts vendored via npm with pinned versions. | package.json (2 runtime deps), no `app/api` |
| XSS | React escapes by default. Only `dangerouslySetInnerHTML` use = JSON-LD built from static constants (no user input). No `eval`, no `innerHTML` writes. | page.tsx (jsonLd constant) |
| User input surfaces | None server-side. Client inputs: hash routing (parsed against an allowlist of station ids — unknown → SIGNAL LOST state, never injected into DOM as HTML) and copy-email button (writes constant to clipboard). | StationOverlay sync(), SignalLost |
| Hash/open-redirect | Hash only toggles in-app panels; no navigation to external origins from parsed input. External links (GitHub) are hardcoded constants with `rel="noopener noreferrer"`. | content.ts, components |
| Dependency risk | 2 runtime deps (gsap, lenis) — both MIT, actively maintained (verified 2026-09-24 via GitHub API). No transitive runtime deps of concern. Dev deps pinned by lockfile. | research/github-ecosystem.md |
| Secrets | **GitHub token never committed**: used only inline in CI-unrelated local commands; `.env` gitignored; no token in any tracked file (verified via grep before push). Users should still rotate any token shared in chat. | .gitignore (`*.env*`), repo scan |
| CSP posture | No third-party origins; fonts/images self-hosted → a strict CSP is trivial to add later. No inline scripts except Next's bootstrap + JSON-LD (acceptable for Pages). | network audit: 0 external requests |
| Clickjacking/prototype pollution/etc. | Static content site, no auth, no storage → minimal surface. Links with target=_blank carry noopener. | — |

## Verification performed
- grep for token patterns across all to-be-committed files → clean
- browser network log during E2E: no requests to non-localhost origins
- axe + console-error gates in every E2E run

## Recommendations (post-v1)
- Add `Content-Security-Policy` meta or header via Pages custom domain + Cloudflare if desired.
- Rotate the GitHub PAT shared in chat and store it in gh secrets for CI if Actions need it (current workflow needs none).
