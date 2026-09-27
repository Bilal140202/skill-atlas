"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { createContext, useContext, useEffect, type ReactNode } from "react";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

gsap.registerPlugin(ScrollTrigger);

type MotionCtx = { reduced: boolean };
const Ctx = createContext<MotionCtx>({ reduced: false });
export const useMotion = () => useContext(Ctx);

/** Module-level handle — read ONLY inside event handlers/effects, never in render. */
const lenisStore: { current: Lenis | null } = { current: null };

export function getLenis() {
  return lenisStore.current;
}

/**
 * The single motion system: Lenis wraps native scroll and syncs
 * ScrollTrigger; everything else reads the same ticker.
 * Reduced-motion gate: Lenis never initializes; reveals render final state.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced) {
      document.documentElement.classList.remove("js-anim");
      gsap.globalTimeline.timeScale(100);
      ScrollTrigger.getAll().forEach((st) => st.refresh());
      return;
    }
    gsap.globalTimeline.timeScale(1);
    document.documentElement.classList.add("js-anim");

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t: number) => 1 - Math.pow(1 - t, 3.2),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });
    lenisStore.current = lenis;
    (window as unknown as { __lenis?: Lenis }).__lenis = lenis;
    document.documentElement.classList.add("lenis-active");

    const onScroll = () => ScrollTrigger.update();
    lenis.on("scroll", onScroll);

    /* Final layout gate: re-measure pins once webfonts finish loading so
       jump-targets stay valid for early interactions. */
    document.fonts?.ready.then(() => ScrollTrigger.refresh()).catch(() => undefined);

    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.off("scroll", onScroll);
      gsap.ticker.remove(raf);
      lenis.destroy();
      lenisStore.current = null;
      delete (window as unknown as { __lenis?: Lenis }).__lenis;
      document.documentElement.classList.remove("lenis-active");
    };
  }, [reduced]);

  return <Ctx.Provider value={{ reduced }}>{children}</Ctx.Provider>;
}

/** Smooth anchor scrolling that respects Lenis + reduced motion. */
export function scrollToTarget(selector: string, reduced: boolean) {
  const el = document.querySelector(selector);
  if (!el) return;
  const lenis = lenisStore.current;
  if (reduced || !lenis) {
    el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
  } else {
    lenis.scrollTo(el as HTMLElement, { duration: 1.15 });
  }
}

export default SmoothScroll;
