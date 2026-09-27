"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { THESIS, COMPILE_DATE } from "@/lib/atlas";
import { CountUp } from "./Reveal";
import { useMotion } from "./SmoothScroll";

gsap.registerPlugin(ScrollTrigger);

const STATEMENT =
  "Agents now learn by reading. Every skill is a lesson written for a machine — and most lessons were never audited by a person. Somebody had to map the territory.";

/**
 * THESIS (stratum 01) — scrub-revealed editorial statement + the three hard
 * numbers from the SkillSpector research dataset, set as specimen plates.
 */
export default function Thesis() {
  const rootRef = useRef<HTMLElement>(null);
  const { reduced } = useMotion();

  useEffect(() => {
    if (reduced) return;
    const ctx = gsap.context(() => {
      const words = gsap.utils.toArray<HTMLElement>(".thesis-word");
      gsap.fromTo(
        words,
        { opacity: 0.14 },
        {
          opacity: 1,
          stagger: 0.06,
          ease: "none",
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top 72%",
            end: "bottom 58%",
            scrub: 0.6,
          },
        }
      );
    }, rootRef);
    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      ref={rootRef}
      id="thesis"
      data-testid="thesis"
      className="relative px-4 py-24 md:px-6 md:py-36"
      aria-label="Thesis"
    >
      <div className="mb-10 flex items-center justify-between rule-b">
        <p className="atlas-mono py-3">01 — Thesis</p>
        <p className="atlas-mono hidden py-3 md:block">
          Plate 01 · the argument
        </p>
      </div>

      <p className="max-w-6xl text-[clamp(1.7rem,4.6vw,4rem)] font-medium leading-[1.08] tracking-[-0.02em]">
        {STATEMENT.split(" ").map((word, i) => (
          <span key={i} className="thesis-word">
            {word}{" "}
          </span>
        ))}
        <span className="atlas-serif text-[0.72em] text-ink/70">
          — this atlas is that map.
        </span>
      </p>

      {/* the three numbers, as plates */}
      <div className="mt-16 grid grid-cols-1 border-t border-[var(--atlas-line)] md:mt-24 md:grid-cols-3">
        <Plate
          label="Skills analyzed"
          value={<CountUp to={THESIS.analyzed} className="text-[clamp(2.6rem,6vw,5rem)]" />}
          sub="Research dataset size"
        />
        <Plate
          label="Contain vulnerabilities"
          value={<CountUp to={THESIS.vulnerablePct} decimals={1} suffix="%" className="text-[clamp(2.6rem,6vw,5rem)]" />}
          sub="of the sampled corpus"
        />
        <Plate
          label="Likely malicious"
          value={<CountUp to={THESIS.maliciousPct} decimals={1} suffix="%" className="text-[clamp(2.6rem,6vw,5rem)] text-infrared" />}
          sub="intent detected by scanner"
        />
      </div>

      <p className="atlas-mono mt-6 text-ink/70">
        Source: {THESIS.source} — fetched {COMPILE_DATE}
      </p>
    </section>
  );
}

function Plate({
  label,
  value,
  sub,
}: {
  label: string;
  value: React.ReactNode;
  sub: string;
}) {
  return (
    <div className="rv-fade is-in flex flex-col gap-2 border-[var(--atlas-line)] px-0 py-8 md:border-l md:px-8 md:first:border-l-0">
      <p className="atlas-mono text-ink/70">{label}</p>
      <p className="atlas-index font-medium">{value}</p>
      <p className="atlas-mono text-ink/70">{sub}</p>
    </div>
  );
}
