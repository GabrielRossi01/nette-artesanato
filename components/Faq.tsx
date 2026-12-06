"use client";

import { useRef } from "react";
import { faq } from "@/content/site";
import { Reveal } from "./Reveal";
import { Rich } from "./Rich";

/** Lista com linha fina; o "+" vira "−" e a resposta abre com transição de altura via grid. Abre uma por vez. */
export function Faq() {
  const list = useRef<HTMLDivElement>(null);
  const onToggle = (e: React.SyntheticEvent<HTMLDetailsElement>) => {
    const el = e.currentTarget;
    if (!el.open) return;
    list.current?.querySelectorAll("details[open]").forEach((d) => {
      if (d !== el) (d as HTMLDetailsElement).open = false;
    });
  };

  return (
    <section id="faq" className="sec">
      <div className="wrap grid grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] items-start gap-16 max-[900px]:grid-cols-1 max-[900px]:gap-7">
        <Reveal>
          <span className="eyebrow">{faq.eyebrow}</span>
          <h2 className="sticky top-[110px] mt-4 text-[clamp(40px,5vw,68px)] max-[900px]:static">
            <Rich text={faq.title} />
          </h2>
        </Reveal>
        <Reveal i={1} ref={list} className="border-t border-line">
          {faq.items.map((item) => (
            <details key={item.q} onToggle={onToggle} className="group border-b border-line">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 font-display text-[20px] font-medium tracking-[-0.01em] [&::-webkit-details-marker]:hidden">
                {item.q}
                <span
                  aria-hidden="true"
                  className="relative size-7 shrink-0 before:absolute before:top-1/2 before:left-1/2 before:h-[1.6px] before:w-4 before:-translate-1/2 before:bg-current before:transition-[rotate] before:duration-260 before:ease-out before:content-[''] after:absolute after:top-1/2 after:left-1/2 after:h-[1.6px] after:w-4 after:-translate-1/2 after:rotate-90 after:bg-current after:transition-[rotate] after:duration-260 after:ease-out after:content-[''] group-open:before:rotate-180 group-open:after:rotate-0"
                />
              </summary>
              <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-320 ease-out group-open:grid-rows-[1fr]">
                <div className="overflow-hidden">
                  <p className="mt-0 mb-6 max-w-[60ch] text-[16px] text-ink-2">
                    {item.a}
                    {item.link && <a href={item.link.href}>{item.link.label}</a>}
                    {item.after}
                  </p>
                </div>
              </div>
            </details>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
