"use client";

import { useEffect, useRef } from "react";

/**
 * Ticker — marquee of real, verified facts. Pure CSS animation
 * (duplicated track, translate -50%). Content is always dated.
 */
export default function Ticker({
  items,
  className = "",
  invert = false,
}: {
  items: string[];
  className?: string;
  invert?: boolean;
}) {
  const row = (
    <>
      {items.map((item, i) => (
        <span key={i} className="flex shrink-0 items-center">
          <span className="atlas-mono px-6 py-2">{item}</span>
          <span aria-hidden="true" className="text-paper/70">
            ✕
          </span>
        </span>
      ))}
    </>
  );
  return (
    <div
      className={`overflow-hidden rule-t rule-b bg-ink text-paper ${className}`}
      data-testid="ticker"
      aria-hidden="true"
    >
      <div className="marquee-track" aria-hidden="true">
        <div className="flex shrink-0">{row}</div>
        <div className="flex shrink-0">{row}</div>
      </div>
    </div>
  );
}
