"use client";

import SmoothScroll from "@/components/SmoothScroll";
import Header from "@/components/Header";
import Cover from "@/components/Cover";
import Thesis from "@/components/Thesis";
import AtlasMap from "@/components/AtlasMap";
import Anatomy from "@/components/Anatomy";
import Specimens from "@/components/Specimens";
import FieldNotes from "@/components/FieldNotes";
import Colophon from "@/components/Colophon";
import Grain from "@/components/Grain";
import Cursor from "@/components/Cursor";

/**
 * THE SKILL ATLAS — single continuous descent, seven strata.
 * 00 cover · 01 thesis · 02 map · 03 anatomy · 04 specimens · 05 field notes · 06 colophon
 */
export default function Home() {
  return (
    <SmoothScroll>
      <a
        href="#thesis"
        className="atlas-mono sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:bg-acid focus:px-4 focus:py-2 focus:text-ink"
      >
        Skip to content
      </a>
      <Header />
      <main>
        <Cover />
        <Thesis />
        <AtlasMap />
        <Anatomy />
        <Specimens />
        <FieldNotes />
        <Colophon />
      </main>
      <Grain />
      <Cursor />
    </SmoothScroll>
  );
}
