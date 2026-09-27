"use client";

import { useEffect, useRef } from "react";
import { useMotion } from "./SmoothScroll";

/**
 * ContourField — generative ridge-line survey on Canvas2D.
 * ~30 horizontal polylines displaced by layered value noise; the pointer
 * acts as a survey probe that locally lifts the terrain, and scroll
 * velocity adds a travelling swell. Reduced motion: one static plate.
 */
export default function ContourField({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { reduced } = useMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0;
    let h = 0;
    let raf = 0;
    let t = 0;
    const pointer = { x: 0.5, y: 0.5, active: false };
    let velocity = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = Math.max(1, Math.floor(rect.width));
      h = Math.max(1, Math.floor(rect.height));
      const bw = Math.floor(w * dpr);
      const bh = Math.floor(h * dpr);
      if (canvas.width !== bw) canvas.width = bw;
      if (canvas.height !== bh) canvas.height = bh;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    /* deterministic value noise */
    const lattice = (ix: number, iy: number) => {
      const s = Math.sin(ix * 127.1 + iy * 311.7) * 43758.5453;
      return s - Math.floor(s);
    };
    const smooth = (v: number) => v * v * (3 - 2 * v);
    const noise = (x: number, y: number) => {
      const ix = Math.floor(x);
      const iy = Math.floor(y);
      const fx = smooth(x - ix);
      const fy = smooth(y - iy);
      const a = lattice(ix, iy);
      const b = lattice(ix + 1, iy);
      const c = lattice(ix, iy + 1);
      const d = lattice(ix + 1, iy + 1);
      return a + (b - a) * fx + (c - a) * fy + (a - b - c + d) * fx * fy;
    };

    const ridge = (nx: number, lineJ: number, lines: number, time: number) => {
      const base = (lineJ + 1) / (lines + 1);
      const wob =
        noise(nx * 1.8 + lineJ * 0.13 + time * 0.018, lineJ * 0.31) * 0.085 +
        noise(nx * 4.4 - time * 0.012, lineJ * 0.71 + 5.2) * 0.032;
      let y = base + wob - 0.05;
      /* pointer probe lift */
      if (pointer.active) {
        const dx = nx - pointer.x;
        const dy = base - pointer.y;
        const d2 = dx * dx + dy * dy * 2.2;
        y -= 0.055 * Math.exp(-d2 * 30);
      }
      /* travelling swell from scroll velocity */
      y += velocity * 0.035 * Math.sin(nx * 7 - time * 1.4 + lineJ * 0.35);
      return y;
    };

    const draw = (time: number) => {
      ctx.clearRect(0, 0, w, h);
      const lines = Math.max(22, Math.floor(h / 34));
      const cols = Math.max(48, Math.floor(w / 26));

      for (let j = 0; j < lines; j++) {
        ctx.beginPath();
        for (let i = 0; i <= cols; i++) {
          const nx = i / cols;
          const y = ridge(nx, j, lines, time) * h;
          if (i === 0) ctx.moveTo(0, y);
          else ctx.lineTo(nx * w, y);
        }
        const emph = j % 5 === 0;
        ctx.strokeStyle = emph ? "rgba(19,19,17,0.30)" : "rgba(19,19,17,0.13)";
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      /* survey probe mark */
      if (pointer.active) {
        const px = pointer.x * w;
        const py = pointer.y * h;
        ctx.strokeStyle = "rgba(255,75,31,0.9)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(px, py, 3.4, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(px - 10, py);
        ctx.lineTo(px - 4, py);
        ctx.moveTo(px + 4, py);
        ctx.lineTo(px + 10, py);
        ctx.moveTo(px, py - 10);
        ctx.lineTo(px, py - 4);
        ctx.moveTo(px, py + 4);
        ctx.lineTo(px, py + 10);
        ctx.stroke();
      }
    };

    const loop = (time: number) => {
      t = time / 1000;
      velocity *= 0.92;
      draw(t);
      raf = requestAnimationFrame(loop);
    };

    resize();
    if (reduced) {
      draw(0);
      return () => undefined;
    }

    const onPointer = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = (e.clientX - rect.left) / rect.width;
      pointer.y = (e.clientY - rect.top) / rect.height;
      pointer.active = true;
    };
    const onLeave = () => {
      pointer.active = false;
    };
    const onScrollVel = () => {
      velocity = Math.min(1, velocity + 0.22);
    };

    const ro = new ResizeObserver(() => {
      const pw = canvas.width;
      const ph = canvas.height;
      resize();
      if (canvas.width !== pw || canvas.height !== ph) {
        if (reduced) draw(0);
      }
    });
    ro.observe(canvas);
    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("pointerleave", onLeave);
    window.addEventListener("wheel", onScrollVel, { passive: true });
    raf = requestAnimationFrame(loop);

    return () => {
      ro.disconnect();
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("wheel", onScrollVel);
      cancelAnimationFrame(raf);
    };
  }, [reduced]);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      aria-hidden="true"
      data-testid="contour-field"
    />
  );
}
