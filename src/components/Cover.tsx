"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import ContourField from "./ContourField";
import Ticker from "./Ticker";
import { COMPILE_DATE, THESIS, AUTHOR } from "@/lib/atlas";
import { useMotion } from "./SmoothScroll";

function SplitChars({ text, className = "" }: { text: string; className?: string }) {
  return (
    <span className={`inline-block whitespace-pre ${className}`} aria-label={text} role="text">
      {text.split("").map((ch, i) => (
        <span key={i} className="inline-block overflow-hidden align-bottom" aria-hidden="true">
          <span className="cover-char inline-block will-change-transform">
            {ch === " " ? "\u00A0" : ch}
          </span>
        </span>
      ))}
    </span>
  );
}

/**
 * COVER (stratum 00) — kinetic masthead over a live survey contour field.
 */
export default function Cover() {
  const rootRef = useRef<HTMLElement>(null);
  const { reduced } = useMotion();

  useEffect(() => {
    if (reduced) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".cover-char",
        { yPercent: 118, rotate: 4 },
        {
          yPercent: 0,
          rotate: 0,
          duration: 1.1,
          ease: "expo.out",
          stagger: { each: 0.028, from: "start" },
          delay: 0.15,
        }
      );
      gsap.fromTo(
        ".cover-meta",
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power3.out", stagger: 0.08, delay: 0.9 }
      );
    }, rootRef);
    return () => ctx.revert();
  }, [reduced]);

  const tickerItems = [
    `SPECIMENS 07`,
    `SKILLS ANALYZED ${THESIS.analyzed.toLocaleString("en-US")}`,
    `VULNERABLE ${THESIS.vulnerablePct}%`,
    `LIKELY MALICIOUS ${THESIS.maliciousPct}%`,
    `COMPILED ${COMPILE_DATE}`,
    `EDITED BY ${AUTHOR.name.toUpperCase()}`,
    `SECURITY — PERCEPTION — FRUGALITY — CRAFT — TASTE — ACQUISITION`,
  ];

  return (
    <section
      ref={rootRef}
      id="cover"
      data-testid="cover"
      className="relative flex min-h-svh flex-col overflow-hidden"
      aria-label="Cover — The Skill Atlas"
    >
      {/* generative survey field */}
      <ContourField className="absolute inset-0 h-full w-full" />

      {/* masthead grid — offset below the fixed header */}
      <div className="relative z-10 mt-[42px] flex items-stretch justify-between rule-b">
        <p className="atlas-mono cover-meta px-4 py-3 md:px-6">
          Field guide N°07
        </p>
        <p className="atlas-mono cover-meta hidden px-4 py-3 md:block">
          Agent skills — a census
        </p>
        <p className="atlas-mono cover-meta px-4 py-3 md:px-6">
          {COMPILE_DATE}
        </p>
      </div>

      {/* headline block */}
      <div className="relative z-10 flex flex-1 flex-col justify-end px-4 pb-10 pt-16 md:px-6 md:pb-14">
        <h1 className="atlas-display select-none" data-testid="cover-title">
          <span className="rv-mask block text-[clamp(3.2rem,11.5vw,10.5rem)]">
            <SplitChars text="THE SKILL" />
          </span>
          <span className="block text-[clamp(3.2rem,11.5vw,10.5rem)]">
            <SplitChars text="ATLAS" />
            <span className="atlas-serif ml-[0.18em] align-top text-[clamp(1.1rem,2.6vw,2.4rem)] normal-case tracking-normal text-ink/80">
              n.
              a systematic inventory of a territory —
              here, the territory is what machines read to learn.
            </span>
          </span>
        </h1>

        <div className="mt-8 flex flex-wrap items-end justify-between gap-6 md:mt-10">
          <p className="cover-meta max-w-md text-sm leading-relaxed text-ink/80 md:text-base">
            Seven specimens from the agent-skills ecosystem — five collected,
            two authored here — catalogued, mapped, and dissected while the
            ecosystem is still young enough to fit on one page.
          </p>
          <div className="cover-meta atlas-mono flex items-center gap-3 text-ink/70">
            <span className="inline-block h-2 w-2 blink bg-infrared" aria-hidden="true" />
            <span>scroll to descend</span>
            <span aria-hidden="true">↓</span>
          </div>
        </div>
      </div>

      {/* facts ticker */}
      <Ticker items={tickerItems} className="relative z-10" />
    </section>
  );
}
