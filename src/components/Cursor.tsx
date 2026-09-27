"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Reticle cursor — a crosshair that replaces the native pointer on
 * precision pointers. Expands into labeled states (DRAG / OPEN / VIEW)
 * driven by data-cursor attributes on interactive elements.
 * Disabled for touch, coarse pointers, and reduced motion (CSS handles).
 */
export default function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<string>("default");
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- client-only UI gate; deferred render would break pointer tracking
    setEnabled(true);
    document.documentElement.classList.add("reticle-on");

    const pos = { x: -100, y: -100 };
    const ring = { x: -100, y: -100 };
    let raf = 0;

    const onMove = (e: PointerEvent) => {
      pos.x = e.clientX;
      pos.y = e.clientY;
      const target = (e.target as HTMLElement | null)?.closest(
        "[data-cursor],a,button"
      ) as HTMLElement | null;
      if (!target) setMode("default");
      else setMode(target.dataset?.cursor || "point");
    };

    const tick = () => {
      ring.x += (pos.x - ring.x) * 0.22;
      ring.y += (pos.y - ring.y) * 0.22;
      const el = ref.current;
      if (el) el.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0) translate(-50%, -50%)`;
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove("reticle-on");
    };
  }, []);

  if (!enabled) return null;

  return (
    <div ref={ref} className="reticle" data-mode={mode} aria-hidden="true">
      {mode === "drag" || mode === "open" || mode === "view" ? (
        <div
          className="flex items-center justify-center rounded-full bg-acid text-ink"
          style={{ width: 64, height: 64 }}
        >
          <span className="atlas-mono text-[9px] tracking-[0.18em]">{mode}</span>
        </div>
      ) : (
        <svg width="34" height="34" viewBox="0 0 34 34" fill="none">
          <circle cx="17" cy="17" r="11" stroke="white" strokeWidth="1" opacity="0.9" />
          <line x1="17" y1="0" x2="17" y2="8" stroke="white" strokeWidth="1" />
          <line x1="17" y1="26" x2="17" y2="34" stroke="white" strokeWidth="1" />
          <line x1="0" y1="17" x2="8" y2="17" stroke="white" strokeWidth="1" />
          <line x1="26" y1="17" x2="34" y2="17" stroke="white" strokeWidth="1" />
          <circle cx="17" cy="17" r="1.4" fill="white" />
        </svg>
      )}
    </div>
  );
}
