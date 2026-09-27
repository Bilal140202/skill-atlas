"use client";

import { AUTHOR, CHAPTERS, COMPILE_DATE, SPECIMENS } from "@/lib/atlas";
import Ticker from "./Ticker";

/**
 * COLOPHON (stratum 06) — method, honesty statement, and the single
 * big exit. Ends the descent; no fake footer links, no contact form.
 */
export default function Colophon() {
  const tickerItems = [
    `COMPILED ${COMPILE_DATE}`,
    "ALL FIGURES API-VERIFIED",
    "NO WEBGL — CANVAS2D ONLY",
    "WCAG 2.2 AA TARGET",
    "REDUCED-MOTION SAFE",
    "SET IN SPACE GROTESK · INSTRUMENT SERIF · JETBRAINS MONO",
  ];

  return (
    <footer
      id="colophon"
      data-testid="colophon"
      className="relative px-4 pb-0 pt-24 md:px-6 md:pt-36"
      aria-label="Colophon"
    >
      <div className="mb-12 flex items-center justify-between rule-b">
        <p className="atlas-mono py-3">06 — Colophon</p>
        <p className="atlas-mono hidden py-3 text-ink/70 md:block">end of descent</p>
      </div>

      <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
        {/* method */}
        <div className="md:col-span-5">
          <h2 className="atlas-display text-[clamp(2rem,5vw,4.2rem)]">
            How this
            <br />
            <span className="atlas-serif normal-case text-ink/80">was compiled.</span>
          </h2>
          <p className="mt-6 max-w-md text-sm leading-relaxed text-ink/80 md:text-base">
            Every number on this page was pulled from the GitHub REST API and
            the specimen READMEs on {COMPILE_DATE}, stored with the research
            corpus, and re-checked at build time. Quotes are attributed.
            Nothing is estimated, nothing is invented, nothing is live-faked
            at runtime — the atlas is a dated plate, and says so.
          </p>
          <ul className="mt-8 space-y-2">
            {SPECIMENS.map((s) => (
              <li key={s.id} className="atlas-mono flex items-baseline justify-between gap-4 rule-b">
                <span className="py-2">
                  {s.index} · {s.owner}/{s.name}
                </span>
                <span className="tabular py-2 text-ink/70">{s.stars.toLocaleString("en-US")} ★</span>
              </li>
            ))}
          </ul>
        </div>

        {/* register */}
        <div className="md:col-span-4">
          <p className="atlas-mono text-ink/70">Register</p>
          <dl className="mt-4 space-y-4">
            <div>
              <dt className="atlas-mono text-ink/70">Editor</dt>
              <dd className="mt-1 text-lg">
                {AUTHOR.name}{" "}
                <span className="atlas-serif text-ink/70">— {AUTHOR.role}</span>
              </dd>
            </div>
            <div>
              <dt className="atlas-mono text-ink/70">Compiled</dt>
              <dd className="tabular mt-1 text-lg">{COMPILE_DATE}</dd>
            </div>
            <div>
              <dt className="atlas-mono text-ink/70">Plates</dt>
              <dd className="mt-1 text-lg">
                {CHAPTERS.map((c) => c.label).join(" · ")}
              </dd>
            </div>
            <div>
              <dt className="atlas-mono text-ink/70">Rendering</dt>
              <dd className="mt-1 text-lg">
                Canvas2D verlet physics, GSAP scrub, Lenis — no WebGL anywhere,
                by design and by honesty of verification.
              </dd>
            </div>
          </dl>
        </div>

        {/* exit */}
        <div className="flex flex-col justify-between md:col-span-3">
          <p className="atlas-mono text-ink/70">Continue in the repository</p>
          <a
            href={AUTHOR.github}
            target="_blank"
            rel="noopener noreferrer"
            className="atlas-mono group mt-6 flex items-center justify-between gap-3 border border-ink px-4 py-3 text-ink transition-colors hover:bg-ink hover:text-paper"
            data-cursor="open"
            data-testid="colophon-github"
          >
            <span>github · {AUTHOR.handle}</span>
            <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
              →
            </span>
          </a>
          <p className="atlas-serif mt-10 text-2xl leading-snug text-ink/80 md:text-3xl">
            “The map is dated. The territory is still being written.”
          </p>
        </div>
      </div>

      {/* giant sign-off */}
      <div className="mt-20 md:mt-28" aria-hidden="true">
        <p className="atlas-display select-none whitespace-nowrap text-center text-[clamp(3rem,12.2vw,11rem)] leading-none text-ink/50">
          SKILL ATLAS
        </p>
      </div>

      <div className="-mx-4 md:-mx-6">
        <Ticker items={tickerItems} className="mt-0" />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 py-4">
        <p className="atlas-mono text-ink/70">
          © {new Date().getFullYear()} {AUTHOR.name}
        </p>
        <p className="atlas-mono text-ink/70">
          Descent complete — 07/07 specimens catalogued
        </p>
      </div>
    </footer>
  );
}
