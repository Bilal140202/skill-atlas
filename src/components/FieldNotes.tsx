"use client";

import { AUTHOR, COMPILE_DATE } from "@/lib/atlas";
import { Reveal } from "./Reveal";

/**
 * FIELD NOTES (stratum 05) — the collector becomes author.
 * Deep case files for the two specimens authored in this house, set as
 * annotated plates on ink. All architecture claims verified against the
 * repos themselves (see /research/ytagent-analysis.md, xagent-analysis.md).
 */
export default function FieldNotes() {
  return (
    <section
      id="notes"
      data-testid="notes"
      className="stratum-invert relative px-4 py-24 md:px-6 md:py-36"
      aria-label="Field notes — authored specimens"
    >
      <div className="mb-12 flex items-center justify-between border-b border-[var(--atlas-line-invert)]">
        <p className="atlas-mono py-3">05 — Field Notes</p>
        <p className="atlas-mono hidden py-3 text-paper/70 md:block">
          the compiler&apos;s own specimens
        </p>
      </div>

      <div className="mb-16 max-w-5xl md:mb-24">
        <h2 className="atlas-display text-[clamp(2.4rem,7vw,6.5rem)]">
          The collector
          <br />
          <span className="atlas-serif normal-case text-acid">
            keeps his own drawer.
          </span>
        </h2>
        <p className="mt-6 max-w-2xl text-sm leading-relaxed text-paper/80 md:text-base">
          Mapping the ecosystem changed how {AUTHOR.name} builds. Two specimens
          in this atlas are his — acquisition agents engineered by the same
          rules the collected specimens preach: verify before trust, publish
          verdicts, depend on nothing you cannot read.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-px bg-[var(--atlas-line-invert)] lg:grid-cols-2">
        <Plate
          n="06"
          name="ytagent"
          subtitle="media acquisition, 13 methods deep"
          facts={[
            ["Architecture", "orchestrator + fallback registry"],
            ["Ingress methods", "13 (innertube → SOCKS5 farm → CI runners → cobalt)"],
            ["Ranking", "learned — truth.json / observations.jsonl"],
            ["Verification", "6 layers before a byte is trusted"],
            ["Distribution", "PyPI · ytagent-cli v0.3.0"],
          ]}
          note="Built after mapping the ecosystem's resolver chains: acquisition is not one client but a lattice of fallbacks, each failure teaching the next attempt. The verifier is the exit — nothing promotes unverified."
          link="https://github.com/Bilal140202/ytagent"
          testId="notes-ytagent"
        />
        <Plate
          n="07"
          name="xthread-agent"
          subtitle="one file, zero dependencies, atomic to the byte"
          facts={[
            ["Architecture", "single stdlib-only Python file"],
            ["Chain", "UnrollNow walk → FixTweet decode → twimg CDN"],
            ["Safety", "host allowlist · byte caps · Content-Length checks"],
            ["Promotion", "atomic .part → os.replace"],
            ["Interfaces", "CLI + enveloped manifest + MCP server"],
          ]}
          note="The frugality specimen: the whole harvester fits one file with no dependencies. Every run ends in an honest ok / partial / empty — the same verdict language the atlas's collected specimens teach."
          link="https://github.com/Bilal140202/xthread-agent"
          testId="notes-xthread"
        />
      </div>

      <p className="atlas-mono mt-10 text-paper/70">
        Architecture claims verified by direct repo inspection — atlas compiled{" "}
        {COMPILE_DATE}
      </p>
    </section>
  );
}

function Plate({
  n,
  name,
  subtitle,
  facts,
  note,
  link,
  testId,
}: {
  n: string;
  name: string;
  subtitle: string;
  facts: [string, string][];
  note: string;
  link: string;
  testId: string;
}) {
  return (
    <Reveal
      className="rv-fade bg-ink p-6 md:p-10"
      testId={testId}
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="atlas-index text-outline text-6xl text-paper/70 md:text-7xl">
            {n}
          </p>
          <h3 className="atlas-display mt-4 text-4xl md:text-5xl">{name}</h3>
          <p className="atlas-serif mt-1 text-lg text-paper/70">{subtitle}</p>
        </div>
        <span className="atlas-mono shrink-0 border border-acid px-2.5 py-1 text-acid">
          authored here
        </span>
      </div>

      <dl className="mt-8">
        {facts.map(([k, v]) => (
          <div
            key={k}
            className="grid grid-cols-1 gap-1 border-t border-[var(--atlas-line-invert)] py-3 md:grid-cols-[180px_1fr] md:gap-4"
          >
            <dt className="atlas-mono text-paper/70">{k}</dt>
            <dd className="text-sm text-paper/90">{v}</dd>
          </div>
        ))}
      </dl>

      <p className="mt-6 text-sm leading-relaxed text-paper/75">{note}</p>

      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className="atlas-mono mt-8 inline-flex items-center justify-between gap-4 border border-[var(--atlas-line-invert)] px-4 py-3 text-paper transition-colors hover:bg-paper hover:text-ink"
        data-cursor="open"
      >
        <span>inspect the specimen</span>
        <span aria-hidden="true">↗</span>
      </a>
    </Reveal>
  );
}
