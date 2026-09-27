"use client";

import { SPECIMENS, CATEGORY_COLORS, type Specimen } from "@/lib/atlas";
import { Reveal } from "./Reveal";

/**
 * SPECIMENS (stratum 04) — seven full-bleed dossier spreads.
 * Alternating editorial layout; every datum verifiable; every quote attributed.
 */
export default function Specimens() {
  return (
    <section
      id="specimens"
      data-testid="specimens"
      className="relative px-4 py-24 md:px-6 md:py-36"
      aria-label="Specimen dossiers"
    >
      <div className="mb-12 flex items-center justify-between rule-b">
        <p className="atlas-mono py-3">04 — Specimens</p>
        <p className="atlas-mono hidden py-3 text-ink/60 md:block">
          seven bodies · catalogued {new Date().getFullYear()}
        </p>
      </div>

      <div className="mb-16 max-w-5xl md:mb-24">
        <h2 className="atlas-display text-[clamp(2.4rem,7vw,6.5rem)]">
          The cabinet,
          <br />
          <span className="atlas-serif normal-case text-ink/80">
            specimen by specimen.
          </span>
        </h2>
        <p className="mt-6 max-w-2xl text-sm leading-relaxed text-ink/80 md:text-base">
          Five collected from the ecosystem&apos;s front lines; two authored in
          this house. Stars are point-in-time (fetched with the atlas); they
          measure adoption, not worth — specimen 07 has none and is still the
          most disciplined file in the drawer.
        </p>
      </div>

      <div className="flex flex-col">
        {SPECIMENS.map((s, i) => (
          <Dossier key={s.id} s={s} flip={i % 2 === 1} />
        ))}
      </div>
    </section>
  );
}

function Dossier({ s, flip }: { s: Specimen; flip: boolean }) {
  const color = CATEGORY_COLORS[s.category];
  return (
    <article
      id={`specimen-${s.id}`}
      data-testid={`specimen-${s.id}`}
      className="group relative border-t border-[var(--atlas-line)] py-16 md:py-20"
      aria-label={`Specimen ${s.index}: ${s.name}`}
    >
      {/* cropped giant index */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute top-6 select-none md:top-10 ${
          flip ? "right-0 md:right-6" : "left-0 md:left-6"
        }`}
      >
        <span
          className="atlas-index block text-[clamp(5rem,14vw,13rem)] leading-[0.75] text-ink/[0.08] transition-colors duration-500 group-hover:text-ink/[0.16]"
        >
          {s.index}
        </span>
      </div>

      <div
        className={`relative grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-6 ${
          flip ? "md:[direction:rtl]" : ""
        }`}
      >
        {/* main identity column */}
        <div className="md:[direction:ltr] md:col-span-7">
          <div className="flex flex-wrap items-center gap-3">
            <span
              className="atlas-mono inline-flex items-center gap-2 border border-[var(--atlas-line)] px-2.5 py-1"
              data-testid={`specimen-category-${s.id}`}
            >
              <span
                aria-hidden="true"
                className="inline-block h-2 w-2 rounded-full"
                style={{ background: color }}
              />
              {s.category}
            </span>
            {s.authored && (
              <span className="atlas-mono inline-flex items-center gap-2 border border-infrared bg-infrared px-2.5 py-1 text-ink">
                authored here
              </span>
            )}
            <span className="atlas-mono text-ink/70">collected · {s.owner}</span>
          </div>

          <Reveal as="h3" className="rv-line mt-5">
            <span className="atlas-display block text-[clamp(2.6rem,7.5vw,6.8rem)] transition-transform duration-500 group-hover:translate-x-2">
              {s.name}
            </span>
          </Reveal>

          <Reveal className="rv-fade mt-5 max-w-xl">
            <blockquote className="atlas-serif text-[clamp(1.15rem,2.2vw,1.7rem)] leading-snug text-ink/90">
              “{s.quote}”
              <cite className="atlas-mono mt-2 block text-[10px] not-italic text-ink/70">
                — {s.quoteSrc}
              </cite>
            </blockquote>
          </Reveal>
        </div>

        {/* data column */}
        <div className="flex flex-col md:[direction:ltr] md:col-span-5 md:pl-6">
          <Reveal className="rv-wipe rule-t">
            <dl className="grid grid-cols-2 gap-x-6 gap-y-3 pt-4">
              <Stat label="Stars" value={s.stars.toLocaleString("en-US")} testId={`specimen-stars-${s.id}`} />
              <Stat label="Language" value={s.lang} />
              <Stat label="License" value={s.license} />
              <Stat label="Last push" value={s.updated} />
            </dl>
          </Reveal>

      <div className="mt-6 border-t border-[var(--atlas-line)]">
        <dl className="mt-0">
          {s.metrics.map((m) => (
            <div
              key={m.label}
              className="flex items-baseline justify-between gap-4 border-b border-[var(--atlas-line)] py-2.5"
            >
              <dt className="atlas-mono text-ink/70">{m.label}</dt>
              <dd className="atlas-mono tabular text-right text-ink">{m.value}</dd>
            </div>
          ))}
        </dl>
      </div>

          <a
            href={s.url}
            target="_blank"
            rel="noopener noreferrer"
            className="atlas-mono mt-6 inline-flex items-center justify-between gap-4 border border-ink px-4 py-3 text-ink transition-colors hover:bg-ink hover:text-paper"
            data-cursor="open"
            data-testid={`specimen-link-${s.id}`}
          >
            <span>open repository</span>
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>

      {/* field note — full width bottom */}
      <div className="relative mt-10 grid grid-cols-1 gap-4 md:mt-10 md:grid-cols-12">
        <p className="atlas-mono text-ink/70 md:col-span-2">
          Field note
          <span aria-hidden="true" className="mt-2 block text-infrared">
            ✎
          </span>
        </p>
        <p className="max-w-3xl text-sm leading-relaxed text-ink/85 md:col-span-8 md:text-[15px]">
          {s.fieldNote}
        </p>
        <p className="atlas-mono text-ink/70 md:col-span-2 md:text-right">
          role: {s.role.toLowerCase()}
        </p>
      </div>
    </article>
  );
}

function Stat({
  label,
  value,
  testId,
}: {
  label: string;
  value: string;
  testId?: string;
}) {
  return (
    <div>
      <dt className="atlas-mono text-ink/70">{label}</dt>
      <dd className="tabular mt-1 text-lg font-medium" data-testid={testId}>
        {value}
      </dd>
    </div>
  );
}
