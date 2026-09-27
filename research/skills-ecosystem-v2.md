# Research — The Agent Skills Ecosystem (Round 2, user-supplied targets)

Date: 2026-09-27 · Method: GitHub REST API (metadata + raw READMEs), token-authenticated, stored in `/research/sources/`.
Mandate: user supplied 5 repositories as primary research targets. All claims below verified against live API responses on 2026-09-27.

## The five user-named repositories (verified)

| Repo | ★ | Lang | License | What it actually is |
|---|---|---|---|---|
| NVIDIA/SkillSpector | 18,379 | Python | Apache-2.0 | Security scanner for AI agent skills. Detects vulns, malicious patterns, prompt injection, data exfiltration, supply-chain risk in Claude Code / Codex / MCP skills **before install**. |
| reticlehq/reticle | 893 | TypeScript | Apache-2.0 + FSL | "Your AI agent says 'done.' Reticle checks whether that's true." Drives the real running app, returns **pass · fail · couldn't tell** + `file:line`. Machine-native runtime perception ("Jev-style"), proof layer, Playwright-MCP. |
| JayPokale/Chisle | 564 | JavaScript | MIT | Cuts agent token bills on three axes: terse prose, YAGNI-first code, tool-output compression. Works with 11 agents. **Zero deps. Publishes the benchmark runs it loses.** |
| ibelick/ui-skills | 9,150 | TypeScript | MIT | "Skills for Design Engineers." Curated registry with CLI (`npx ui-skills get baseline-ui`), MCP endpoint (`ui-skills.com/mcp`), and a public Playbook. |
| dmmulroy/anti-slop | 4,977 | TypeScript | MIT | Opinionated Oxlint rules rejecting "low-evidence and low-signal" TS/JS patterns. **Vendored by design — no npm package.** Distributed as an agent skill. |

## Hard, citable numbers (from SkillSpector README, fetched 2026-09-27)

- Research dataset: **31,132 skills analyzed**
- **26.1%** of skills contain vulnerabilities
- **5.2%** show likely malicious intent
- SkillSpector is part of the **NVIDIA Verified Skills pipeline** (scan → evaluate → sign → publish to NVIDIA skills catalog)

These three numbers are the editorial spine of the site: agents now learn by reading files that mostly nobody has audited.

## The pattern that binds all five + Bilal's two

Every specimen is a **governance layer over machine-reading**:

1. **SkillSpector** — audit *before* trust (security stratum)
2. **Reticle** — audit *after* generation (perception/proof stratum)
3. **Chisle** — reduce the *cost* of machine reading (frugality stratum)
4. **ui-skills** — codify *craft* into machine-readable lessons (craft stratum)
5. **anti-slop** — codify *taste*, vendored, fork-owned (quality stratum)
6. **Bilal140202/ytagent** — acquisition: 13-method resolver chain, learned ranking, 6-layer verifier (★2, Python, MIT)
7. **Bilal140202/xthread-agent** — acquisition: stdlib-only harvester, atomic promote, envelope manifest, MCP server (★0, Python, MIT)

Thesis for the site: *the skills ecosystem is a nervous system forming around agents — sensors (Reticle), immune system (SkillSpector), metabolism (Chisle), motor cortex (ui-skills), taste (anti-slop), and hands (ytagent, xthread-agent).* An atlas is the honest form: field guide, specimens, dossiers, map.

## Content licensing audit (for the site's quotes)

- All README excerpts used on the site are short quotes, attributed, linked; licenses permit (Apache-2.0/MIT docs; quotation with attribution is standard fair use and each dossier links to source).
- Star counts / dates are point-in-time facts; the site must stamp its compile date (2026-09-27) next to numbers. This is the honest-atlas rule.

## Implications for design

1. **Form = field guide / naturalist atlas**, not dashboard, not portfolio. Latin-ish taxonomy, index numbers 01–07, margin annotations, strata.
2. Real data everywhere; every number carries its collection date.
3. The map is a force system (7 bodies), draggable — Canvas2D, no WebGL needed.
4. Signature interaction: scroll-driven **dissection of a skill** (exploded SKILL.md) — the site's memorable moment.
5. Tone: precise, dry, slightly wry (Chisle's "senior dev who bills by the syllable" sets the register). No hype words.
