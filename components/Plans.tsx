import { plans } from "@/content/site";
import { Check, Circle } from "./icons";
import { OrderButton } from "./OrderContext";
import { Reveal } from "./Reveal";
import { Rich } from "./Rich";

/** Planos da assinatura: colunas com borda no topo, sem preço (orçamento sob consulta). */
export function Plans() {
  return (
    <section id="planos" className="sec pt-0!">
      <div className="wrap">
        <div className="text-center">
          <span className="eyebrow">{plans.eyebrow}</span>
          <h2 className="mt-4 text-[clamp(34px,4.4vw,60px)]">
            <Rich text={plans.title} />
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-3 gap-10 max-[900px]:grid-cols-1 max-[900px]:gap-12">
          {plans.items.map((p, i) => (
            <Reveal
              key={p.name}
              i={i}
              className={`flex flex-col border-t-[1.5px] pt-[22px] ${p.highlight ? "border-blue-deep" : "border-line"}`}
            >
              <div className="flex items-center justify-between gap-2.5">
                <h3 className="text-[20px] font-semibold">{p.name}</h3>
                {"tag" in p && (
                  <span className="rounded-full bg-blue px-[9px] py-1 text-[11px] font-semibold whitespace-nowrap text-graphite">{p.tag}</span>
                )}
              </div>
              <p className="mt-1 mb-0 text-[14px] text-ink-2">{p.sub}</p>
              <div className="mt-[26px] flex flex-wrap items-baseline gap-x-2 gap-y-1 font-display leading-none tracking-[-0.03em]">
                <b className="text-[44px] font-medium max-[480px]:text-[38px]">{plans.budget}</b>
                <span className="font-body text-[14px] tracking-normal text-ink-2">{plans.budgetNote}</span>
              </div>
              <p className="mt-2.5 mb-0 text-[13px] text-ink-3">{p.cycle}</p>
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
