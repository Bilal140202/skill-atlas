"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { SPECIMENS, CATEGORY_COLORS, type Specimen } from "@/lib/atlas";
import { scrollToTarget, useMotion } from "./SmoothScroll";

/**
 * Edges between specimens — real thematic relationships, not decoration.
 * Each edge is a claim the colophon can defend.
 */
const EDGES: [string, string, string][] = [
  ["skillspector", "anti-slop", "reject bad lessons"],
  ["reticle", "skillspector", "trust: before / after"],
  ["ui-skills", "anti-slop", "standards"],
  ["chisle", "ui-skills", "frugal lessons"],
  ["ytagent", "xthread-agent", "same author"],
  ["reticle", "ytagent", "verdict on acquisition"],
];

interface Node {
  s: Specimen;
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
}

/**
 * ATLAS MAP (stratum 02, ink stratum) — a force-directed territory of the
 * seven specimens on Canvas2D verlet physics. Nodes are draggable; hover
 * opens a dossier; click descends to the specimen chapter. A keyboard-
 * accessible list mirrors the map beneath it.
 * Reduced motion: physics pre-settled once, static plate, still clickable.
 *
 * Canvas hygiene: bitmap width/height are only reassigned when they truly
 * change (reassignment clears the bitmap); the canvas is absolutely
 * positioned inside a fixed-height track so element resizes can never
 * feed back into the ResizeObserver.
 */
export default function AtlasMap() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const nodesRef = useRef<Node[]>([]);
  const activeRef = useRef<Specimen | null>(null);
  const [active, setActiveState] = useState<Specimen | null>(null);
  const [hot, setHot] = useState<string | null>(null);
  const { reduced } = useMotion();

  const setActive = useCallback((s: Specimen | null) => {
    activeRef.current = s;
    setActiveState(s);
  }, []);

  /* build nodes once */
  useEffect(() => {
    if (nodesRef.current.length) return;
    nodesRef.current = SPECIMENS.map((s, i) => {
      const angle = (i / SPECIMENS.length) * Math.PI * 2;
      return {
        s,
        x: 500 + Math.cos(angle) * 190,
        y: 320 + Math.sin(angle) * 140,
        vx: 0,
        vy: 0,
        r: 16 + Math.min(20, Math.log10(Math.max(10, s.stars)) * 7),
      };
    });
  }, []);

  /* physics + render */
  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 800;
    let h = 480;
    let raf = 0;
    let running = true;
    const drag = { node: null as Node | null, x: 0, y: 0 };
    const hover = { id: null as string | null };

    const resize = () => {
      const rect = wrap.getBoundingClientRect();
      w = Math.max(320, rect.width);
      h = Math.max(320, rect.height);
      const bw = Math.floor(w * dpr);
      const bh = Math.floor(h * dpr);
      /* reassigning width/height clears the bitmap — only when changed */
      if (canvas.width !== bw) canvas.width = bw;
      if (canvas.height !== bh) canvas.height = bh;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const nodeById = (id: string) => nodesRef.current.find((n) => n.s.id === id);

    const physics = () => {
      const nodes = nodesRef.current;
      /* repulsion */
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i];
          const b = nodes[j];
          let dx = b.x - a.x;
          let dy = b.y - a.y;
          let d2 = dx * dx + dy * dy;
          if (d2 < 1) {
            dx = Math.random() - 0.5;
            dy = Math.random() - 0.5;
            d2 = 1;
          }
          const minD = a.r + b.r + 90;
          if (d2 < minD * minD) {
            const d = Math.sqrt(d2);
            const f = ((minD - d) / minD) * 0.6;
            const fx = (dx / d) * f;
            const fy = (dy / d) * f;
            a.vx -= fx;
            a.vy -= fy;
            b.vx += fx;
            b.vy += fy;
          }
        }
      }
      /* springs */
      for (const [aId, bId] of EDGES) {
        const a = nodeById(aId);
        const b = nodeById(bId);
        if (!a || !b) continue;
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const d = Math.max(1, Math.hypot(dx, dy));
        const rest = 250;
        const f = ((d - rest) / d) * 0.014;
        a.vx += dx * f;
        a.vy += dy * f;
        b.vx -= dx * f;
        b.vy -= dy * f;
      }
      /* centering + integration */
      for (const n of nodes) {
        n.vx += (w / 2 - n.x) * 0.0016;
        n.vy += (h / 2 - n.y) * 0.0016;
        if (drag.node === n) {
          n.x = drag.x;
          n.y = drag.y;
          n.vx = 0;
          n.vy = 0;
          continue;
        }
        n.vx *= 0.86;
        n.vy *= 0.86;
        n.x += n.vx;
        n.y += n.vy;
        n.x = Math.max(n.r + 10, Math.min(w - n.r - 10, n.x));
        n.y = Math.max(n.r + 10, Math.min(h - n.r - 10, n.y));
      }
    };

    const draw = () => {
      const activeNow = activeRef.current;
      ctx.clearRect(0, 0, w, h);
      /* graticule */
      ctx.strokeStyle = "rgba(234,231,222,0.07)";
      ctx.lineWidth = 1;
      const step = 56;
      ctx.beginPath();
      for (let x = step; x < w; x += step) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
      }
      for (let y = step; y < h; y += step) {
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
      }
      ctx.stroke();

      const nodes = nodesRef.current;

      /* edges */
      for (const [aId, bId, label] of EDGES) {
        const a = nodeById(aId);
        const b = nodeById(bId);
        if (!a || !b) continue;
        const emph =
          hover.id === aId ||
          hover.id === bId ||
          (activeNow && (activeNow.id === aId || activeNow.id === bId));
        ctx.strokeStyle = emph ? "rgba(215,255,63,0.9)" : "rgba(234,231,222,0.22)";
        ctx.lineWidth = emph ? 1.4 : 1;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
        if (emph) {
          const mx = (a.x + b.x) / 2;
          const my = (a.y + b.y) / 2;
          ctx.font = "10px 'JetBrains Mono', monospace";
          ctx.fillStyle = "rgba(215,255,63,0.95)";
          ctx.textAlign = "center";
          ctx.fillText(label, mx, my - 6);
        }
      }

      /* nodes */
      for (const n of nodes) {
        const isHot = hover.id === n.s.id || (activeNow && activeNow.id === n.s.id);
        const color = CATEGORY_COLORS[n.s.category];
        if (isHot) {
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.r + 12, 0, Math.PI * 2);
          ctx.strokeStyle = color;
          ctx.lineWidth = 1;
          ctx.stroke();
          ctx.beginPath();
          for (const [dx1, dy1, dx2, dy2] of [
            [0, -(n.r + 16), 0, -(n.r + 8)],
            [0, n.r + 8, 0, n.r + 16],
            [-(n.r + 16), 0, -(n.r + 8), 0],
            [n.r + 8, 0, n.r + 16, 0],
          ]) {
            ctx.moveTo(n.x + dx1, n.y + dy1);
            ctx.lineTo(n.x + dx2, n.y + dy2);
          }
          ctx.stroke();
        }
        /* body */
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = isHot ? color : "rgba(234,231,222,0.07)";
        ctx.fill();
        ctx.strokeStyle = color;
        ctx.lineWidth = isHot ? 2.4 : 1.6;
        ctx.stroke();
        /* authored / center mark */
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.s.authored ? 3 : 2, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.fill();
        /* label */
        ctx.font = `${isHot ? "500 " : ""}11px 'JetBrains Mono', monospace`;
        ctx.fillStyle = isHot ? "#eae7de" : "rgba(234,231,222,0.85)";
        ctx.textAlign = "center";
        ctx.fillText(`${n.s.index} · ${n.s.name}`, n.x, n.y + n.r + 18);
      }
    };

    const tick = () => {
      if (!running) return;
      if (!reduced) physics();
      draw();
      raf = requestAnimationFrame(tick);
    };

    resize();
    if (reduced) {
      for (let i = 0; i < 240; i++) physics();
      draw();
    } else {
      for (let i = 0; i < 120; i++) physics(); // settle before first paint
      raf = requestAnimationFrame(tick);
    }

    const ro = new ResizeObserver(() => {
      const prevW = canvas.width;
      const prevH = canvas.height;
      resize();
      if (canvas.width !== prevW || canvas.height !== prevH) {
        /* bitmap was reset — repaint immediately to avoid a blank frame */
        if (reduced) draw();
      }
    });
    ro.observe(wrap);

    /* pause offscreen (perf gate) */
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting && !running) {
            running = true;
            raf = requestAnimationFrame(tick);
          } else if (!e.isIntersecting && running) {
            running = false;
            cancelAnimationFrame(raf);
          }
        }
      },
      { rootMargin: "80px" }
    );
    io.observe(wrap);

    /* pointer interaction */
    const pick = (mx: number, my: number): Node | null => {
      for (let i = nodesRef.current.length - 1; i >= 0; i--) {
        const n = nodesRef.current[i];
        if ((mx - n.x) ** 2 + (my - n.y) ** 2 <= (n.r + 14) ** 2) return n;
      }
      return null;
    };
    const toLocal = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      return { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };
    const onDown = (e: PointerEvent) => {
      const p = toLocal(e);
      const n = pick(p.x, p.y);
      if (n) {
        drag.node = n;
        drag.x = p.x;
        drag.y = p.y;
        canvas.setPointerCapture(e.pointerId);
        setActive(n.s);
      }
    };
    const onMove = (e: PointerEvent) => {
      const p = toLocal(e);
      if (drag.node) {
        drag.x = p.x;
        drag.y = p.y;
        return;
      }
      const n = pick(p.x, p.y);
      const id = n ? n.s.id : null;
      if (id !== hover.id) {
        hover.id = id;
        setHot(id);
        if (n) setActive(n.s);
      }
    };
    const onUp = (e: PointerEvent) => {
      if (drag.node) {
        canvas.releasePointerCapture?.(e.pointerId);
        drag.node = null;
      } else {
        const p = toLocal(e);
        const n = pick(p.x, p.y);
        if (n) {
          setActive(n.s);
          scrollToTarget(`#specimen-${n.s.id}`, false);
        }
      }
    };
    const onLeave = () => {
      hover.id = null;
      setHot(null);
    };

    canvas.addEventListener("pointerdown", onDown);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerup", onUp);
    canvas.addEventListener("pointerleave", onLeave);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerup", onUp);
      canvas.removeEventListener("pointerleave", onLeave);
    };
  }, [reduced, setActive]);

  const onJump = useCallback(
    (id: string, reducedMotion: boolean) => {
      scrollToTarget(`#specimen-${id}`, reducedMotion);
    },
    []
  );

  const rm = reduced;

  return (
    <section
      id="map"
      data-testid="map"
      className="stratum-invert relative px-4 py-24 md:px-6 md:py-36"
      aria-label="The map — specimen territories"
    >
      <div className="mb-10 flex items-center justify-between border-b border-[var(--atlas-line-invert)]">
        <p className="atlas-mono py-3">02 — The Map</p>
        <p className="atlas-mono hidden py-3 text-paper/70 md:block">
          drag bodies · hover for dossiers · click to descend
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_340px]">
        <div
          ref={wrapRef}
          className="relative h-[420px] border border-[var(--atlas-line-invert)] md:h-[560px]"
          data-cursor="drag"
          data-testid="map-canvas-wrap"
        >
          <canvas
            ref={canvasRef}
            className="absolute inset-0 block h-full w-full touch-none"
            aria-label="Interactive force map of the seven specimens. A text list with the same content follows."
            role="img"
            data-testid="map-canvas"
          />
        </div>

        {/* dossier panel */}
        <aside
          className="flex flex-col border border-[var(--atlas-line-invert)]"
          aria-live="polite"
          data-testid="map-dossier"
        >
          {active ? (
            <div className="flex h-full flex-col p-6">
              <p className="atlas-mono text-paper/70">
                Specimen {active.index} — {active.category}
              </p>
              <h3 className="atlas-display mt-3 text-3xl">
                {active.name}
                <span className="atlas-serif ml-2 text-lg normal-case text-paper/70">
                  {active.owner}
                </span>
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-paper/80">{active.role}</p>
              <dl className="mt-6 space-y-2 border-t border-[var(--atlas-line-invert)] pt-4">
                {active.metrics.map((m) => (
                  <div key={m.label} className="flex items-baseline justify-between gap-4">
                    <dt className="atlas-mono text-paper/70">{m.label}</dt>
                    <dd className="atlas-mono tabular text-acid">{m.value}</dd>
                  </div>
                ))}
              </dl>
              <button
                type="button"
                onClick={() => onJump(active.id, rm)}
                className="atlas-mono mt-auto border border-[var(--atlas-line-invert)] px-5 py-3 text-acid transition-colors hover:bg-acid hover:text-ink"
                data-cursor="open"
                data-testid="map-descend"
              >
                Descend to dossier ↓
              </button>
            </div>
          ) : (
            <div className="flex h-full flex-col items-start justify-center gap-4 p-6">
              <p className="atlas-mono text-paper/70">Dossier</p>
              <p className="text-paper/80">
                Hover or drag a body on the map. Node diameter encodes adoption
                (log scale of stars); the acid dot marks specimens authored by
                the atlas compiler.
              </p>
              <p className="atlas-mono text-paper/70">
                Map: verlet physics on Canvas2D — no WebGL required.
              </p>
            </div>
          )}
        </aside>
      </div>

      {/* accessible mirror of the map */}
      <ul className="mt-8 grid grid-cols-1 border-t border-[var(--atlas-line-invert)] md:grid-cols-2 xl:grid-cols-4">
        {SPECIMENS.map((s) => (
          <li
            key={s.id}
            className="border-b border-[var(--atlas-line-invert)] md:even:border-l"
          >
            <button
              type="button"
              onClick={() => {
                setActive(s);
                onJump(s.id, rm);
              }}
              className={`flex w-full items-center justify-between gap-3 px-4 py-4 text-left transition-colors hover:bg-paper/5 ${
                hot === s.id ? "bg-paper/5" : ""
              }`}
              data-testid={`map-jump-${s.id}`}
            >
              <span className="atlas-mono flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="inline-block h-2.5 w-2.5 rounded-full"
                  style={{ background: CATEGORY_COLORS[s.category] }}
                />
                {s.index} {s.name}
              </span>
              <span className="atlas-mono text-paper/70">{s.category}</span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
