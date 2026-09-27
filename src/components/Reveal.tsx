"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "@/lib/use-in-view";

/**
 * useInView — IntersectionObserver gate that adds `is-in` once.
 * Respects the global reduced-motion CSS (which forces final state anyway).
 */
export function Reveal({
  as: Tag = "div",
  className = "",
  children,
  delay = 0,
  testId,
}: {
  as?: "div" | "section" | "span" | "figure" | "h2" | "p";
  className?: string;
  children: React.ReactNode;
  delay?: number;
  testId?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  return (
    <Tag
      // @ts-expect-error polymorphic tag
      ref={ref}
      className={`${className} ${inView ? "is-in" : ""}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      data-testid={testId}
    >
      {children}
    </Tag>
  );
}

/** Oversized index numeral, cropped by the parent line-height. */
export function GiantIndex({ n, className = "" }: { n: string; className?: string }) {
  return (
    <span aria-hidden="true" className={`atlas-index text-outline select-none ${className}`}>
      {n}
    </span>
  );
}

/** Count-up for real numbers only. Reduced motion renders final value. */
export function CountUp({
  to,
  suffix = "",
  decimals = 0,
  duration = 1200,
  className = "",
}: {
  to: number;
  suffix?: string;
  decimals?: number;
  duration?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref);
  const [val, setVal] = useState(0);
  const done = useRef(false);

  useEffect(() => {
    if (!inView || done.current) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- reduced-motion final state
      setVal(to);
      done.current = true;
      return;
    }
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(to * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
      else done.current = true;
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to, duration]);

  const text =
    decimals > 0
      ? val.toFixed(decimals)
      : Math.round(val).toLocaleString("en-US");
  return (
    <span ref={ref} className={`tabular ${className}`}>
      {text}
      {suffix}
    </span>
  );
}
