import Image from "next/image";
import { featured } from "@/content/site";
import { ChatBubble } from "./icons";
import { OrderButton } from "./OrderContext";
import { Reveal } from "./Reveal";
import { Rich } from "./Rich";

export function Featured() {
  const { big, small } = featured.images;
  return (
    <section id="destaque" className="sec border-y border-line bg-card">
      <div className="wrap grid grid-cols-2 items-center gap-16 max-[900px]:grid-cols-1 max-[900px]:gap-10">
        <Reveal className="grid grid-cols-2 gap-3.5 [&_img]:size-full [&_img]:rounded-[18px] [&_img]:object-cover">
          <Image {...big} sizes="(max-width: 900px) 50vw, 310px" className="row-span-2 aspect-[3/4]" />
          {small.map((s) => (
            <Image key={s.src} {...s} sizes="(max-width: 900px) 50vw, 310px" className="aspect-square" />
          ))}
        </Reveal>
        <Reveal i={1}>
          <span className="eyebrow">{featured.eyebrow}</span>
          <h2 className="mt-4 text-[clamp(34px,4.2vw,56px)]">
            <Rich text={featured.title} />
          </h2>
          <p className="mt-5 mb-0 max-w-[46ch] text-[18px] text-ink-2">{featured.lead}</p>
          <ul className="mt-8 mb-0 list-none border-t border-line p-0">
            {featured.specs.map((s) => (
              <li key={s.k} className="flex justify-between gap-6 border-b border-line py-4 text-[15px]">
                <span className="text-ink-2">{s.k}</span>
                <span className="font-semibold tabular-nums">{s.v}</span>
              </li>
            ))}
          </ul>
          <div className="mt-7 flex items-center gap-3.5 rounded-2xl bg-blue px-[18px] py-4 text-[15px] text-on-blue">
            <ChatBubble className="shrink-0" />
            {featured.priceNote}
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <OrderButton preset={featured.ctaPrimary.preset}>{featured.ctaPrimary.label}</OrderButton>
            <a className="btn btn-ghost" href={featured.ctaSecondary.href}>
              {featured.ctaSecondary.label}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
