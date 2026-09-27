"use client";

import { useEffect, useRef, useState } from "react";

/**
 * useInView — adds/reports first-entry into viewport (once).
 * Root margin tuned so reveals trigger slightly before full visibility.
 */
export function useInView(
  ref: React.RefObject<Element | null>,
  opts?: { margin?: string; once?: boolean }
): boolean {
  const [inView, setInView] = useState(false);
  const once = opts?.once ?? true;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- no-IO fallback for ancient browsers
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setInView(true);
            if (once) io.disconnect();
          } else if (!once) {
            setInView(false);
          }
        }
      },
      { rootMargin: opts?.margin ?? "0px 0px -12% 0px", threshold: 0.05 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, once, opts?.margin]);

  return inView;
}
