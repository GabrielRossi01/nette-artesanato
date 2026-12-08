import { contact, plans } from "@/content/site";
import { ChatBubble, Check, Circle } from "./icons";
import { OrderButton } from "./OrderContext";
import { Reveal } from "./Reveal";
import { Rich } from "./Rich";

/**
 * Como contratar a assinatura: sem planos fixos por enquanto.
 * Um único painel liquid glass com o que está incluso e o orçamento sob consulta.
 */
export function Plans() {
  return (
    <section id="planos" className="sec">
      <div className="wrap">
        <Reveal className="glass relative grid grid-cols-[1.05fr_1fr] gap-14 overflow-hidden rounded-[32px] p-14 max-[900px]:grid-cols-1 max-[900px]:gap-10 max-[900px]:p-9 max-[480px]:rounded-[26px] max-[480px]:p-6">
          <span aria-hidden="true" className="liquid-glow opacity-45! inset-[auto_-10%_-30%_40%]! h-[80%]" />
          <div className="relative z-1 flex flex-col">
            <span className="eyebrow">{plans.eyebrow}</span>
            <h2 className="mt-4 text-[clamp(34px,4.2vw,56px)]">
              <Rich text={plans.title} />
            </h2>
            <p className="mt-[18px] mb-0 max-w-[46ch] text-ink-2">{plans.lead}</p>
            <div className="mt-auto flex flex-wrap items-baseline gap-x-3 gap-y-1 pt-10 font-display leading-none tracking-[-0.03em] max-[900px]:pt-8">
              <b className="text-[48px] font-medium max-[480px]:text-[38px]">{plans.budget}</b>
              <span className="font-body text-[14px] tracking-normal text-ink-2">{plans.budgetNote}</span>
            </div>
          </div>

          <div className="relative z-1 flex flex-col rounded-[24px] border border-line bg-bg/55 p-8 max-[480px]:p-5">
            <ul className="m-0 flex list-none flex-col gap-3.5 p-0 text-[15px]">
              {plans.included.map((f) => (
                <li key={f} className="flex items-start gap-3">
                  <Check className="mt-[3px] shrink-0 text-blue-deep" />
                  {f}
                </li>
              ))}
              <li className="flex items-start gap-3 text-ink-2">
                <Circle className="mt-[3px] shrink-0 text-ink-3" />
                {plans.soft}
              </li>
            </ul>
            <div className="mt-auto flex flex-wrap gap-3 pt-8">
              <OrderButton preset={plans.cta.preset} className="btn flex-1 justify-center">
                {plans.cta.label}
              </OrderButton>
              <a className="btn btn-ghost flex-1 justify-center" href={contact.whatsappUrl} target="_blank" rel="noopener">
                <ChatBubble size={18} />
                {plans.ctaSecondary.label}
              </a>
            </div>
          </div>
        </Reveal>
        <p className="mt-8 mb-0 max-w-[80ch] text-[14px] text-ink-3">{plans.fine}</p>
      </div>
    </section>
  );
}
