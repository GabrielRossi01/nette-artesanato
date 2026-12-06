"use client";

import Image from "next/image";
import { useState } from "react";
import { plans } from "@/content/site";
import { Check, Circle } from "./icons";
import { OrderButton } from "./OrderContext";
import { Reveal } from "./Reveal";
import { Rich } from "./Rich";

export function Plans() {
  const [vaso, setVaso] = useState<"M" | "G">("M");
  const toggleBtn =
    "inline-flex items-center gap-2 rounded-full border-0 bg-transparent px-5 py-2.5 font-display text-[15px] font-medium transition-[background,color,transform] duration-[200ms,200ms,160ms] ease-[ease,ease,var(--ease-out)] active:scale-[0.97] aria-pressed:bg-ink aria-pressed:text-bg";

  return (
    <section id="planos" className="sec pt-0!">
      <div className="wrap">
        <div className="flex flex-col items-center gap-7 text-center">
          <div>
            <span className="eyebrow">{plans.eyebrow}</span>
            <h2 className="mt-4 text-[clamp(34px,4.4vw,60px)]">
              <Rich text={plans.title} />
            </h2>
          </div>
          <div role="group" aria-label={plans.toggleLabel} className="mx-auto inline-flex gap-1 rounded-full border border-line bg-card p-1">
            <button type="button" aria-pressed={vaso === "M"} onClick={() => setVaso("M")} className={toggleBtn}>
              {plans.toggle.M}
            </button>
            <button type="button" aria-pressed={vaso === "G"} onClick={() => setVaso("G")} className={toggleBtn}>
              {plans.toggle.G}{" "}
              <span className="rounded-full bg-blue px-2 py-[3px] text-[11px] font-semibold text-graphite">{plans.toggle.gTag}</span>
            </button>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-3 gap-10 max-[900px]:grid-cols-1 max-[900px]:gap-7">
          {plans.items.map((p, i) => (
            <Reveal
              key={p.name}
              i={i}
              className={`group flex flex-col border-t-[1.5px] pt-[22px] ${p.highlight ? "border-blue-deep" : "border-line"}`}
            >
              <div
                className="glass relative mb-[22px] flex h-60 items-end justify-center overflow-hidden rounded-[22px]"
                style={{ background: `linear-gradient(160deg,${p.gradient[0]},${p.gradient[1]})` }}
              >
                <span className="absolute top-3 left-3.5 z-1 text-[10px] font-semibold tracking-[0.1em] text-graphite uppercase opacity-60">
                  {plans.illustrative}
                </span>
                <Image
                  {...p.image}
                  sizes="240px"
                  className="relative z-1 h-[88%] w-auto max-w-[90%] object-contain drop-shadow-[0_18px_22px_rgba(0,0,0,.2)] transition-transform duration-900 ease-out group-hover-fine:-translate-y-1.5 group-hover-fine:scale-[1.02]"
                />
              </div>
              <div className="flex items-center justify-between gap-2.5">
                <h3 className="text-[20px] font-semibold">{p.name}</h3>
                {"tag" in p && (
                  <span className="rounded-full bg-blue px-[9px] py-1 text-[11px] font-semibold whitespace-nowrap text-graphite">{p.tag}</span>
                )}
              </div>
              <p className="mt-1 mb-0 text-[14px] text-ink-2">{p.sub}</p>
              <div className="mt-[26px] flex flex-wrap items-baseline gap-1 font-display leading-none font-medium tracking-[-0.03em]">
                <b className="text-[52px] font-medium">{p.price}</b>
                <small className="text-[22px] font-medium text-ink-2">{p.cents}</small>
                <span className="ml-1.5 font-body text-[14px] tracking-normal text-ink-2">{p.priceFrom}</span>
              </div>
              <p className="mt-1.5 mb-[1em] min-h-[1.4em] text-[13px] text-ink-3">
                {vaso === "G" ? plans.fromG : plans.fromM} {p.cycle}
              </p>
              <ul className="mt-7 mb-0 flex list-none flex-col gap-3.5 p-0 text-[15px]">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-3">
                    <Check className="mt-[3px] shrink-0 text-blue-deep" />
                    {f}
                  </li>
                ))}
                <li className="flex items-start gap-3 text-ink-2">
                  <Circle className="mt-[3px] shrink-0 text-ink-3" />
                  {p.soft}
                </li>
              </ul>
              <div className="mt-auto pt-7">
                <OrderButton preset={p.cta.preset} className={`btn w-full justify-center ${p.highlight ? "" : "btn-ghost"}`}>
                  {p.cta.label}
                </OrderButton>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="mt-10 mb-[1em] max-w-[80ch] rounded-2xl border border-line px-5 py-[18px] text-[14px] text-ink-2">{plans.fine}</p>
      </div>
    </section>
  );
}
