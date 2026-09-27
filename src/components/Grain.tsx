"use client";

import { useEffect, useRef } from "react";
import { useMotion } from "./SmoothScroll";

/**
 * Grain — full-viewport film grain on a small tiled canvas (128×128),
 * redrawn at ~12fps. Reduced motion: single static tile.
 */
export default function Grain() {
  const ref = useRef<HTMLCanvasElement>(null);
  const { reduced } = useMotion();

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const S = 128;
    canvas.width = S;
    canvas.height = S;

    const paint = () => {
      const img = ctx.createImageData(S, S);
      const d = img.data;
      for (let i = 0; i < d.length; i += 4) {
        const v = (Math.random() * 255) | 0;
        d[i] = v;
        d[i + 1] = v;
        d[i + 2] = v;
        d[i + 3] = 11; // ~4% alpha
      }
      ctx.putImageData(img, 0, 0);
    };

    paint();
    if (reduced) return;
    const id = window.setInterval(paint, 84);
    return () => window.clearInterval(id);
  }, [reduced]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[60]"
      style={{ opacity: 0.38 }}
    >
      <canvas
        ref={ref}
        className="h-full w-full"
        style={{ imageRendering: "pixelated" }}
      />
    </div>
  );
}
