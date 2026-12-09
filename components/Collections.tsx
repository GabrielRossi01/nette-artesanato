"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { collections } from "@/content/site";
import { ArrowLeft, ArrowRight } from "./icons";
import { Reveal } from "./Reveal";
import { SecHead } from "./SecHead";

const navBtn =
  "grid size-11 place-items-center rounded-full border-[1.5px] border-line bg-transparent transition-[transform,border-color] duration-160 ease-out active:scale-95 hover-fine:border-ink";

/** leque: inclinação e descida de cada carta (as das pontas descem mais, formando um arco) e quem fica por cima */
const fan = [
  { r: -8, y: 28, z: 1 },
  { r: -3, y: 6, z: 2 },
  { r: 3, y: 6, z: 3 },
  { r: 8, y: 28, z: 2 },
];

/**
 * Coleções com capas ilustradas.
 * Telas largas: cartas em leque, sobrepostas; ao passar o mouse (ou focar), a carta sobe, endireita e as vizinhas
 * abrem espaço (só transform/translate). Embaixo, a legenda mostra o texto da carta ativa.
 * Telas estreitas: carrossel com rolagem lateral e o texto embaixo de cada capa.
 */
export function Collections() {
  const rail = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const step = () => {
    const c = rail.current?.querySelector("a");
    return c ? c.getBoundingClientRect().width + 20 : 320;
  };
  const scroll = (dir: 1 | -1) => rail.current?.scrollBy({ left: dir * step(), behavior: "smooth" });
  const current = active === null ? null : collections.items[active];

  return (
    <section id="colecoes" className="sec">
      <div className="wrap">
        <SecHead
          eyebrow={collections.eyebrow}
          title={collections.title}
          aside={
            <div className="flex flex-col items-end gap-5 max-[760px]:items-start">
              <p className="m-0 max-w-[40ch] text-ink-2">{collections.lead}</p>
              <div className="flex gap-2 min-[901px]:hidden">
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

        {/* telas largas: leque */}
        <div className="max-[900px]:hidden">
          <div className="fan flex justify-center pt-4 pb-10" onMouseLeave={() => setActive(null)}>
            {collections.items.map((c, i) => (
              <Reveal
                as="div"
                i={i}
                key={c.title}
                className="fan-item"
                style={{ "--r": `${fan[i].r}deg`, "--y": `${fan[i].y}px`, zIndex: fan[i].z } as React.CSSProperties}
              >
                <a
                  href={c.href}
                  className="fan-card"
                  aria-label={`${c.title} (${c.month}): ${c.text}`}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onBlur={() => setActive(null)}
                >
                  <Image src={c.image.src} alt="" width={c.image.width} height={c.image.height} sizes="300px" className="block h-auto w-full" />
                </a>
              </Reveal>
            ))}
          </div>
          <p aria-hidden="true" className="m-0 min-h-[1.6em] text-center text-[16px] text-ink-2">
            {current ? (
              <span key={current.title} className="inline-block animate-pane-in">
                <b className="font-display font-medium text-ink">{current.title}</b> · {current.text}
              </span>
            ) : (
              <span className="text-ink-3">{collections.hint}</span>
            )}
          </p>
        </div>

        {/* telas estreitas: carrossel */}
        <div
          ref={rail}
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") scroll(1);
            if (e.key === "ArrowLeft") scroll(-1);
          }}
          className="rail-bleed grid snap-x snap-mandatory scroll-px-6 auto-cols-[minmax(260px,1fr)] grid-flow-col gap-5 overflow-x-auto pt-2 pb-3 min-[901px]:hidden max-[760px]:auto-cols-[78%]"
        >
          {collections.items.map((c, i) => (
            <Reveal as="a" i={i} key={c.title} href={c.href} className="group block min-w-0 snap-start text-inherit no-underline">
              <Image
                src={c.image.src}
                alt={c.image.alt}
                width={c.image.width}
                height={c.image.height}
                sizes="(max-width: 760px) 78vw, 320px"
                className="block h-auto w-full drop-shadow-[0_14px_22px_rgba(20,18,18,.18)]"
              />
              <h3 className="mt-[18px] flex items-baseline justify-between text-[22px]">
                {c.title} <small className="font-body text-[13px] font-medium tracking-[0.06em] text-ink-3 uppercase">{c.month}</small>
              </h3>
              <p className="mt-1.5 mb-0 text-[15px] text-ink-2">{c.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
