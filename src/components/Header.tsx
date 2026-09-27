"use client";

import { AUTHOR, CHAPTERS } from "@/lib/atlas";
import { scrollToTarget, useMotion } from "./SmoothScroll";
import { useCallback } from "react";

/**
 * Minimal fixed masthead — mix-blend-difference so it reads over both
 * bone and ink strata. Chapter jump-links (the atlas has no menu pages).
 */
export default function Header() {
  const { reduced } = useMotion();

  const jump = useCallback(
    (id: string) => {
      scrollToTarget(`#${id}`, reduced);
    },
    [reduced]
  );

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 mix-blend-difference"
      data-testid="header"
    >
      <div className="flex items-stretch justify-between text-[#eae7de]">
        <button
          type="button"
          onClick={() => jump("cover")}
          className="atlas-mono flex items-center gap-3 px-4 py-3 md:px-6"
          data-cursor="open"
          aria-label="The Skill Atlas — back to cover"
          data-testid="header-home"
        >
          <span className="inline-block h-2 w-2 rounded-full bg-[#d7ff3f]" aria-hidden="true" />
          Skill Atlas
        </button>

        <nav aria-label="Chapters" className="hidden items-center md:flex">
          {CHAPTERS.slice(1).map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => jump(c.id)}
              className="atlas-mono px-3 py-3 opacity-70 transition-opacity hover:opacity-100"
              data-cursor="open"
            >
              <span className="tabular mr-1.5 opacity-60">{c.n}</span>
              {c.label}
            </button>
          ))}
        </nav>

        <a
          href={AUTHOR.github}
          target="_blank"
          rel="noopener noreferrer"
          className="atlas-mono flex items-center gap-2 px-4 py-3 md:px-6"
          data-cursor="open"
          data-testid="header-github"
        >
          {AUTHOR.handle}
          <span aria-hidden="true">↗</span>
        </a>
      </div>
    </header>
  );
}
