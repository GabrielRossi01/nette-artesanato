"use client";

import Image from "next/image";
import { useRef } from "react";
import { collections, type Tone } from "@/content/site";
import { ArrowLeft, ArrowRight, SoonIcon } from "./icons";
import { Reveal } from "./Reveal";
import { SecHead } from "./SecHead";

export const toneBg: Record<Tone, string> = { blue: "bg-blue", rose: "bg-rose", sage: "bg-sage", sand: "bg-sand" };

const navBtn =
  "grid size-11 place-items-center rounded-full border-[1.5px] border-line bg-transparent transition-[transform,border-color] duration-160 ease-out active:scale-95 hover-fine:border-ink";

export function Collections() {
  const rail = useRef<HTMLDivElement>(null);
  const step = () => {
    const c = rail.current?.querySelector("a");
    return c ? c.getBoundingClientRect().width + 20 : 320;
  };
  const scroll = (dir: 1 | -1) => rail.current?.scrollBy({ left: dir * step(), behavior: "smooth" });

  return (
    <section id="colecoes" className="sec">
      <div className="wrap">
        <SecHead
          eyebrow={collections.eyebrow}
          title={collections.title}
          aside={
            <div className="flex flex-col items-end gap-5 max-[760px]:items-start">
              <p className="m-0 max-w-[40ch] text-ink-2">{collections.lead}</p>
              <div className="flex gap-2">
                <button type="button" aria-label={collections.prevLabel} className={navBtn} onClick={() => scroll(-1)}>
                  <ArrowLeft />
                </button>
                <button type="button" aria-label={collections.nextLabel} className={navBtn} onClick={() => scroll(1)}>
                  <ArrowRight size={18} strokeWidth={2} />
                </button>
              </div>
            </div>
          }
        />
        <div
          ref={rail}
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") scroll(1);
            if (e.key === "ArrowLeft") scroll(-1);
          }}
          className="rail-bleed grid snap-x snap-mandatory auto-cols-[minmax(280px,1fr)] grid-flow-col gap-5 overflow-x-auto pb-3 max-[760px]:auto-cols-[78%]"
        >
          {collections.items.map((c, i) => (
            <Reveal as="a" i={i} key={c.title} href={c.href} className="group block min-w-0 snap-start text-inherit no-underline">
              <div className={`relative grid aspect-[4/5] place-items-center overflow-hidden rounded-[22px] text-on-blue ${toneBg[c.tone]}`}>
                {"image" in c ? (
                  <>
                    <Image
                      src={c.image.src}
                      alt={c.image.alt}
                      width={c.image.width}
                      height={c.image.height}
                      sizes="(max-width: 760px) 78vw, 320px"
                      className="size-full object-cover transition-transform duration-700 ease-out group-hover-fine:scale-[1.03]"
                    />
                    <span className="absolute top-3.5 left-3.5 rounded-full bg-graphite px-2.5 py-1.5 text-[12px] font-semibold tracking-[0.04em] text-white">
                      {c.pill}
                    </span>
                  </>
                ) : (
                  <div className="flex flex-col items-center gap-3.5 text-[13px] font-semibold tracking-[0.1em] text-graphite uppercase opacity-75">
                    <SoonIcon name={c.icon} />
                    {c.soon}
                  </div>
                )}
              </div>
              <h3 className="mt-[18px] flex items-baseline justify-between text-[22px]">
                {c.title}{" "}
                <small className="font-body text-[13px] font-medium tracking-[0.06em] text-ink-3 uppercase">{c.month}</small>
              </h3>
              <p className="mt-1.5 mb-0 text-[15px] text-ink-2">{c.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
