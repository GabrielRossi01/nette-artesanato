"use client";

import Image from "next/image";
import { useState } from "react";
import { gallery, type Tone } from "@/content/site";
import { Reveal } from "./Reveal";
import { SecHead } from "./SecHead";

const toneBg: Record<Tone, string> = { blue: "bg-blue", rose: "bg-rose", sage: "bg-sage", sand: "bg-sand" };

export function Gallery() {
  const [filter, setFilter] = useState<string>("all");
  return (
    <section id="galeria" className="sec">
      <div className="wrap">
        <SecHead
          eyebrow={gallery.eyebrow}
          title={gallery.title}
          aside={
            <div role="group" aria-label={gallery.filtersLabel} className="flex flex-wrap gap-1.5">
              {gallery.filters.map((f) => (
                <button
                  key={f.key}
                  type="button"
                  aria-pressed={filter === f.key}
                  onClick={() => setFilter(f.key)}
                  className="rounded-full border-[1.5px] border-line bg-transparent px-3.5 py-[9px] font-display text-[14px] font-medium transition-[transform,background,border-color] duration-160 ease-[var(--ease-out),ease,ease] active:scale-[0.96] aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-bg"
                >
                  {f.label}
                </button>
              ))}
            </div>
          }
        />
        <Reveal i={1} className="grid grid-cols-4 gap-3.5 max-[900px]:grid-cols-2">
          {gallery.items.map((g, k) => (
            <div
              key={k}
              className={`relative aspect-[4/5] overflow-hidden rounded-[18px] text-on-blue transition-[opacity,transform] duration-300 ease-out ${
                "tone" in g ? toneBg[g.tone] : "bg-blue"
              } ${filter !== "all" && g.s !== filter ? "hidden" : ""}`}
            >
              {"image" in g ? (
                <Image {...g.image} sizes="(max-width: 900px) 50vw, 310px" className="size-full object-cover" />
              ) : (
                <span className="absolute inset-0 grid place-items-center text-[12px] font-semibold tracking-[0.1em] text-graphite uppercase opacity-70">
                  {g.soon}
                </span>
              )}
              <span className="absolute top-3 left-3 rounded-full bg-paper/88 px-2.5 py-1.5 text-[12px] font-semibold text-graphite">{g.label}</span>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
