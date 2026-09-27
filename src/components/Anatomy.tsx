"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ANATOMY, COMPILE_DATE } from "@/lib/atlas";
import { useMotion } from "./SmoothScroll";

gsap.registerPlugin(ScrollTrigger);

/**
 * ANATOMY (stratum 03, ink stratum) — THE SIGNATURE MOMENT.
 * A SKILL.md document dissects itself: as you scroll, its five layers
 * pull apart like an exploded technical drawing, connector wires extend,
 * and margin annotations surface in sequence. Scrubbed from a tall pinned
 * track. Static fallbacks: no-JS and reduced-motion get the fully
 * exploded plate via CSS (html:not(.js-anim) + media query in globals).
 */
export default function Anatomy() {
  const rootRef = useRef<HTMLElement>(null);
  const { reduced } = useMotion();

  useEffect(() => {
    if (reduced) {
      gsap.set(".anat-unit", { y: (i: number) => (i - 2) * (window.innerWidth < 768 ? 78 : 140) });
      gsap.set(".anat-note", { opacity: 1, y: 0 });
      gsap.set(".anat-wire", { scaleX: 1 });
      gsap.set(".anat-progress", { scaleY: 1 });
      return;
    }
    const ctx = gsap.context(() => {
      const E = window.innerWidth < 768 ? 78 : 140;
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.45,
          pin: true,
          anticipatePin: 1,
        },
      });
      tl.fromTo(
        ".anat-unit",
        { y: 0 },
        { y: (i: number) => (i - 2) * E, ease: "none", duration: 1 },
        0
      );
      tl.fromTo(
        ".anat-wire",
        { scaleX: 0 },
        { scaleX: 1, ease: "none", duration: 0.55, stagger: 0.06 },
        0.12
      );
      tl.fromTo(
        ".anat-note",
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, ease: "power2.out", duration: 0.3, stagger: 0.09 },
        0.3
      );
      tl.fromTo(
        ".anat-progress",
        { scaleY: 0 },
        { scaleY: 1, ease: "none", duration: 1 },
        0
      );
    }, rootRef);
    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      ref={rootRef}
      id="anatomy"
      data-testid="anatomy"
      className="stratum-invert relative overflow-hidden"
      aria-label="Anatomy of a skill"
    >
      <div className="anat-spacer relative">
        <div className="flex h-svh flex-col overflow-y-auto px-4 py-4 md:overflow-visible md:px-6 md:py-6">
          <div className="flex items-center justify-between border-b border-[var(--atlas-line-invert)] py-3">
            <p className="atlas-mono">03 — Anatomy</p>
            <p className="atlas-mono hidden text-paper/70 md:block">
              specimen format: SKILL.md — dissected live
            </p>
          </div>

          <div className="flex flex-1 flex-col justify-center py-6">
            <h2 className="atlas-display text-[clamp(1.8rem,4.6vw,4rem)]">
              What is a skill,
              <span className="atlas-serif normal-case text-acid"> actually?</span>
            </h2>

            <div className="mt-6 md:mt-8" data-testid="anatomy-doc">
              {/* spine ruler */}
              <div className="relative">
                <div className="absolute -left-3 top-0 hidden h-full w-px bg-[var(--atlas-line-invert)] md:block">
                  <div className="anat-progress h-full w-px origin-top bg-acid" />
                </div>
                <div className="flex flex-col gap-3">
                  {ANATOMY.map((layer, i) => (
                    <div
                      key={layer.n}
                      className="anat-unit flex flex-col will-change-transform md:flex-row md:items-stretch"
                      data-testid={`anatomy-layer-${i + 1}`}
                    >
                      {/* document strip */}
                      <div
                        className={`flex-1 border bg-ink-soft px-4 py-2.5 ${
                          layer.risk ? "border-infrared/60" : "border-[var(--atlas-line-invert)]"
                        }`}
                      >
                        <div className="flex items-baseline justify-between gap-4">
                          <p className="atlas-mono text-paper/70">
                            {layer.n} · {layer.title}
                          </p>
                          <p className="atlas-mono text-paper/70">{layer.kind}</p>
                        </div>
                        <pre className="mt-1.5 overflow-x-auto whitespace-pre text-[10px] leading-relaxed md:text-xs">
                          <code className={layer.risk ? "text-infrared" : "text-acid"}>
                            {layer.code}
                          </code>
                        </pre>
                      </div>

                      {/* connector wire */}
                      <div aria-hidden="true" className="mx-2 hidden w-10 shrink-0 self-center md:block">
                        <div className="anat-wire h-px w-full origin-left border-t border-dashed border-paper/40" />
                      </div>

                      {/* annotation */}
                      <div className="anat-note mt-1 md:mt-0 md:w-64 md:shrink-0 md:self-center">
                        <p className="text-xs leading-relaxed text-paper/85">
                          {layer.body}
                        </p>
                        {layer.risk && (
                          <p className="atlas-mono mt-1.5 text-infrared">{layer.risk}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <p className="atlas-mono mt-6 text-paper/70">
              Format: open agent-skills standard · risk figures per {COMPILE_DATE} scan data
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
