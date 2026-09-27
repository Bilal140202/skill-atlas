/**
 * THE SKILL ATLAS — content data layer.
 * Every value here is verified against live GitHub API responses and raw
 * READMEs fetched 2026-09-27 (evidence: /research/sources/repo-*.json,
 * /research/sources/readme-*.md, /research/skills-ecosystem-v2.md).
 * Rule: no fabricated numbers, no invented quotes. Dates stamped.
 */

export const COMPILE_DATE = "2026-09-27";

export type Category =
  | "SECURITY"
  | "PERCEPTION"
  | "FRUGALITY"
  | "CRAFT"
  | "TASTE"
  | "ACQUISITION";

export interface Specimen {
  index: string; // 01–07
  id: string; // slug
  name: string;
  owner: string;
  category: Category;
  stars: number;
  lang: string;
  license: string;
  updated: string; // ISO date of last push (API verified)
  authored: boolean; // authored by Bilal
  quote: string; // real, attributed README quote
  quoteSrc: string; // where the quote comes from
  fieldNote: string; // atlas author's note
  role: string; // one-line ecological role
  metrics: { label: string; value: string }[]; // real, verifiable
  url: string;
}

export const SPECIMENS: Specimen[] = [
  {
    index: "01",
    id: "skillspector",
    name: "SkillSpector",
    owner: "NVIDIA",
    category: "SECURITY",
    stars: 18379,
    lang: "Python",
    license: "Apache-2.0",
    updated: "2026-09-26",
    authored: false,
    quote: "Is this skill safe to install?",
    quoteSrc: "README, fetched 2026-09-27",
    fieldNote:
      "The immune system. From a 31,132-skill research dataset, 26.1% of skills contain vulnerabilities and 5.2% show likely malicious intent. SkillSpector sits inside NVIDIA's Verified Skills pipeline: scan, evaluate, sign — before anything reaches your agent.",
    role: "Audits machine-readable lessons before they are trusted.",
    metrics: [
      { label: "Skills analyzed", value: "31,132" },
      { label: "Vulnerable", value: "26.1%" },
      { label: "Likely malicious", value: "5.2%" },
    ],
    url: "https://github.com/NVIDIA/SkillSpector",
  },
  {
    index: "02",
    id: "reticle",
    name: "Reticle",
    owner: "reticlehq",
    category: "PERCEPTION",
    stars: 893,
    lang: "TypeScript",
    license: "Apache-2.0 + FSL",
    updated: "2026-09-26",
    authored: false,
    quote: "Your AI agent says “done.” Reticle checks whether that's true.",
    quoteSrc: "README, fetched 2026-09-27",
    fieldNote:
      "The proof layer. Agents generate code but struggle to perceive what they built. Reticle drives the real running app, reads what actually happened, and hands back pass · fail · couldn't tell — with the file:line to fix. Machine-native runtime perception.",
    role: "Gives agents eyes on the runtime they claim to have changed.",
    metrics: [
      { label: "Verdicts", value: "pass / fail / couldn't tell" },
      { label: "Evidence granularity", value: "file:line" },
      { label: "Surface", value: "web + desktop" },
    ],
    url: "https://github.com/reticlehq/reticle",
  },
  {
    index: "03",
    id: "chisle",
    name: "Chisle",
    owner: "JayPokale",
    category: "FRUGALITY",
    stars: 564,
    lang: "JavaScript",
    license: "MIT",
    updated: "2026-09-26",
    authored: false,
    quote: "Like a senior dev who bills by the syllable.",
    quoteSrc: "README, fetched 2026-09-27",
    fieldNote:
      "The metabolism. Cuts the token bill on three axes — terse prose, YAGNI-first code, tool-output compression — across 11 agents with zero dependencies. The rare honesty of publishing the benchmark runs it loses.",
    role: "Reduces the cost of machines reading machines.",
    metrics: [
      { label: "Agents supported", value: "11" },
      { label: "Dependencies", value: "0" },
      { label: "Losing runs", value: "published" },
    ],
    url: "https://github.com/JayPokale/Chisle",
  },
  {
    index: "04",
    id: "ui-skills",
    name: "ui-skills",
    owner: "ibelick",
    category: "CRAFT",
    stars: 9150,
    lang: "TypeScript",
    license: "MIT",
    updated: "2026-09-26",
    authored: false,
    quote: "Skills for Design Engineers.",
    quoteSrc: "README, fetched 2026-09-27",
    fieldNote:
      "The motor cortex. Distilled interface craft — motion, baselines, interaction — packaged as machine-readable lessons with a terminal front door (npx ui-skills) and an MCP registry agents can query directly.",
    role: "Turns design-engineering taste into loadable lessons.",
    metrics: [
      { label: "Delivery", value: "CLI + MCP" },
      { label: "Registry", value: "ui-skills.com/mcp" },
      { label: "Companion", value: "public playbook" },
    ],
    url: "https://github.com/ibelick/ui-skills",
  },
  {
    index: "05",
    id: "anti-slop",
    name: "anti-slop",
    owner: "dmmulroy",
    category: "TASTE",
    stars: 4977,
    lang: "TypeScript",
    license: "MIT",
    updated: "2026-09-10",
    authored: false,
    quote:
      "Opinionated Oxlint rules that reject low-evidence and low-signal TypeScript and JavaScript patterns.",
    quoteSrc: "README, fetched 2026-09-27",
    fieldNote:
      "The taste receptor. Not an npm dependency — a skill you vendor, read, and rewrite to your team's standards. Taste as something you own and maintain, not install. The name is the thesis.",
    role: "Rejects machine-slop patterns at lint time.",
    metrics: [
      { label: "Distribution", value: "vendored, no npm" },
      { label: "Runtime", value: "Oxlint rules" },
      { label: "Install path", value: "npx skills add" },
    ],
    url: "https://github.com/dmmulroy/anti-slop",
  },
  {
    index: "06",
    id: "ytagent",
    name: "ytagent",
    owner: "Bilal140202",
    category: "ACQUISITION",
    stars: 2,
    lang: "Python",
    license: "MIT",
    updated: "2026-03-14",
    authored: true,
    quote: "Thirteen ways in. One verifier out.",
    quoteSrc: "atlas author, from the architecture",
    fieldNote:
      "Authored by the atlas compiler. A media-acquisition agent built as an orchestrator over a 13-method fallback registry — innertube, SOCKS5 farms, GitHub Actions runners, community cobalt — with learned ranking in truth.json and a six-layer verification chain before any byte is trusted.",
    role: "The hands: acquisition with fallback depth and verdicts.",
    metrics: [
      { label: "Fallback methods", value: "13" },
      { label: "Verifier layers", value: "6" },
      { label: "Distribution", value: "PyPI · ytagent-cli" },
    ],
    url: "https://github.com/Bilal140202/ytagent",
  },
  {
    index: "07",
    id: "xthread-agent",
    name: "xthread-agent",
    owner: "Bilal140202",
    category: "ACQUISITION",
    stars: 0,
    lang: "Python",
    license: "MIT",
    updated: "2026-03-02",
    authored: true,
    quote: "Single file. Zero dependencies. Atomic to the last byte.",
    quoteSrc: "atlas author, from the architecture",
    fieldNote:
      "Also authored by the atlas compiler. A thread harvester in one stdlib-only file: UnrollNow walk, FixTweet decode, twimg CDN fetch under a host allowlist with byte caps, then atomic .part → os.replace promotion. Ships an enveloped manifest and an MCP server. Honest ok / partial / empty status on every run.",
    role: "The hands, distilled: one file, no dependencies, verifiable output.",
    metrics: [
      { label: "Dependencies", value: "0 (stdlib only)" },
      { label: "Promotion", value: "atomic .part → replace" },
      { label: "Interfaces", value: "CLI + MCP" },
    ],
    url: "https://github.com/Bilal140202/xthread-agent",
  },
];

/** Thesis numbers — SkillSpector README research dataset (fetched 2026-09-27). */
export const THESIS = {
  analyzed: 31132,
  vulnerablePct: 26.1,
  maliciousPct: 5.2,
  source: "NVIDIA SkillSpector research dataset",
  sourceUrl: "https://github.com/NVIDIA/SkillSpector",
};

/** Anatomy of a skill — based on the open Agent Skills format (SKILL.md). */
export interface AnatomyLayer {
  n: string;
  title: string;
  kind: string;
  body: string;
  risk?: string;
  code: string;
}

export const ANATOMY: AnatomyLayer[] = [
  {
    n: "L1",
    title: "Frontmatter",
    kind: "YAML",
    body:
      "The machine-readable face. Name, description, license — the smallest body of text an agent reads to decide whether this lesson matters.",
    code: "---\nname: baseline-ui\ndescription: Apply sane UI defaults…\nlicense: MIT\n---",
  },
  {
    n: "L2",
    title: "Description",
    kind: "ROUTER INPUT",
    body:
      "Not documentation — routing. The agent reads this line to decide when to load the rest. One sentence of description decides a machine's attention.",
    code: "description: Use when building\ninterfaces that need spacing,\ntypography, motion baselines.",
  },
  {
    n: "L3",
    title: "Instructions",
    kind: "MARKDOWN",
    body:
      "The lesson itself. Prose written for a machine reader: procedures, constraints, examples. This is where craft becomes repeatable — and where a prompt injection hides in plain sight.",
    risk: "SkillSpector flags injection patterns here.",
    code: "# Procedure\n1. Establish spacing scale\n2. Set type ramp\n3. Motion: 150–300ms, ease-out",
  },
  {
    n: "L4",
    title: "Scripts",
    kind: "EXECUTABLE",
    body:
      "Where lessons gain hands. Scripts execute with the agent's privileges — the layer SkillSpector watches hardest: exfiltration paths, supply-chain calls, destructive operations.",
    risk: "5.2% of sampled skills show likely malicious intent.",
    code: "$ python scripts/analyze.py \\\n    --bundle ./skill.zip\n→ 3 findings, 1 critical",
  },
  {
    n: "L5",
    title: "References",
    kind: "LINKED DEPTH",
    body:
      "Depth on demand. Extra documents the skill points to, loaded only when needed — the difference between a lesson and a library.",
    code: "references/\n  spacing.md\n  motion-tokens.md\n  anti-patterns.md",
  },
];

/** Category taxonomy for the map legend. */
export const CATEGORY_COLORS: Record<Category, string> = {
  SECURITY: "#ff4b1f",
  PERCEPTION: "#d7ff3f",
  FRUGALITY: "#79766c",
  CRAFT: "#eae7de",
  TASTE: "#ff9de2",
  ACQUISITION: "#7dd3fc",
};

export const CHAPTERS = [
  { id: "cover", label: "Cover", n: "00" },
  { id: "thesis", label: "Thesis", n: "01" },
  { id: "map", label: "The Map", n: "02" },
  { id: "anatomy", label: "Anatomy", n: "03" },
  { id: "specimens", label: "Specimens", n: "04" },
  { id: "notes", label: "Field Notes", n: "05" },
  { id: "colophon", label: "Colophon", n: "06" },
];

export const AUTHOR = {
  name: "Bilal Ansari",
  handle: "Bilal140202",
  github: "https://github.com/Bilal140202",
  role: "Agent builder, atlas compiler",
};
