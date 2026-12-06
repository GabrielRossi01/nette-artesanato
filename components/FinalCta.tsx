import { contact, finalCta } from "@/content/site";
import { ArrowRight, ArrowUpRight } from "./icons";
import { LogoMark } from "./Logo";
import { OrderButton } from "./OrderContext";
import { Reveal } from "./Reveal";
import { Rich } from "./Rich";

const linkCls =
  "flex w-full items-center justify-between gap-4 rounded-[18px] border border-box-line bg-box-fill px-[22px] py-5 text-left font-display text-[17px] font-medium text-box-ink no-underline transition-[transform,background] duration-160 ease-[var(--ease-out),ease] active:scale-[0.98] hover-fine:bg-[color-mix(in_srgb,var(--box-fill)_100%,#fff_6%)]";
const smallCls = "mt-0.5 block font-body text-[13px] font-normal text-box-muted";

export function FinalCta() {
  return (
    <section id="contato" className="pt-10 pb-16">
      <div className="wrap">
        <Reveal className="relative grid grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] items-center gap-10 overflow-hidden rounded-[32px] bg-box px-[clamp(28px,6vw,80px)] py-[clamp(48px,7vw,96px)] text-box-ink max-[900px]:grid-cols-1">
          <LogoMark
            stroke="currentColor"
            dot="var(--color-light-blue)"
            className="pointer-events-none absolute -right-10 -bottom-20 size-[360px] opacity-[.14]"
          />
          <div>
            <span className="eyebrow text-box-muted!">{finalCta.eyebrow}</span>
            <h2 className="mt-4 text-[clamp(40px,5.6vw,76px)] text-box-ink [&_em]:text-blue">
              <Rich text={finalCta.title} />
            </h2>
            <p className="mt-5 mb-0 max-w-[40ch] text-[17px] text-box-muted">{finalCta.text}</p>
          </div>
          <div className="relative flex flex-col gap-3">
            <OrderButton className={linkCls}>
              <span>
                {finalCta.order.label}
                <small className={smallCls}>{finalCta.order.small}</small>
              </span>
              <ArrowRight size={20} strokeWidth={2} />
            </OrderButton>
            <a className={linkCls} href={contact.whatsappUrl} target="_blank" rel="noopener">
              <span>
                {finalCta.whatsapp.label}
                <small className={smallCls}>{finalCta.whatsapp.small}</small>
              </span>
              <ArrowUpRight />
            </a>
            <a className={linkCls} href={contact.instagramUrl} target="_blank" rel="noopener">
              <span>
                {finalCta.instagram.label}
                <small className={smallCls}>{finalCta.instagram.small}</small>
              </span>
              <ArrowUpRight />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
