import Image from "next/image";
import { subscription } from "@/content/site";
import { OrderButton } from "./OrderContext";
import { Reveal } from "./Reveal";
import { Rich } from "./Rich";

export function Subscription() {
  return (
    <section id="assinatura" className="sec border-y border-line bg-card">
      <div className="wrap grid grid-cols-2 items-center gap-14 max-[900px]:grid-cols-1 max-[900px]:gap-9">
        <Reveal className="glass group relative flex aspect-[4/5] items-end justify-center overflow-hidden rounded-[28px] bg-[linear-gradient(160deg,color-mix(in_srgb,var(--sage)_70%,#fff),color-mix(in_srgb,var(--blue)_75%,#fff)_60%,color-mix(in_srgb,var(--rose)_60%,#fff))]">
          <span className="absolute top-4 left-4 text-[11px] font-semibold tracking-[0.1em] text-graphite uppercase opacity-60">
            {subscription.illustrative}
          </span>
          <Image
            {...subscription.image}
            sizes="(max-width: 900px) 60vw, 340px"
            className="relative z-1 h-[88%] w-auto object-contain drop-shadow-[0_24px_30px_rgba(0,0,0,.18)] transition-transform duration-900 ease-out group-hover-fine:-translate-y-1.5"
          />
        </Reveal>
        <Reveal i={1}>
          <span className="eyebrow">{subscription.eyebrow}</span>
          <h2 className="mt-4 text-[clamp(34px,4.2vw,56px)]">
            <Rich text={subscription.title} />
          </h2>
          <p className="mt-[18px] mb-0 max-w-[48ch] text-ink-2">{subscription.lead}</p>
          <div className="mt-7 grid grid-cols-3 gap-3 max-[900px]:grid-cols-1">
            {subscription.mini.map((m) => (
              <a
                key={m.label}
                href="#planos"
                className="block rounded-2xl border border-line px-4 py-[18px] no-underline transition-[transform,border-color] duration-160 ease-out active:scale-[0.98] hover-fine:border-ink"
              >
                <small className="block text-[12px] font-semibold tracking-[0.08em] text-ink-2 uppercase">{m.label}</small>
                <strong className="mt-1.5 block font-display text-[22px] font-medium tracking-[-0.02em]">
                  {m.price}
                  <i className="ml-1 font-body text-[13px] tracking-normal text-ink-3 not-italic">{m.from}</i>
                </strong>
                <span className="text-[13px] text-ink-2">{m.text}</span>
              </a>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <OrderButton preset={subscription.ctaPrimary.preset}>{subscription.ctaPrimary.label}</OrderButton>
            <a className="btn btn-ghost" href={subscription.ctaSecondary.href}>
              {subscription.ctaSecondary.label}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
