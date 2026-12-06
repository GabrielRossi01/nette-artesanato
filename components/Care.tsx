import Image from "next/image";
import { care } from "@/content/site";
import { OrderButton } from "./OrderContext";
import { Reveal } from "./Reveal";
import { SecHead } from "./SecHead";
import { Tile } from "./Tile";

export function Care() {
  return (
    <section id="conservacao" className="sec border-y border-line bg-card">
      <div className="wrap">
        <SecHead small eyebrow={care.eyebrow} title={care.title} lead={care.lead} />
        <div className="mt-12 flex flex-col border-t border-line">
          {care.items.map((c, i) => (
            <Reveal
              as="article"
              key={c.k}
              i={i}
              className="grid grid-cols-[120px_minmax(0,1fr)] items-center gap-8 border-b border-line py-8 max-[760px]:grid-cols-1 max-[760px]:gap-4"
            >
              <Image {...c.image} sizes="120px" className="size-[120px] rounded-full object-cover max-[760px]:size-[88px]" />
              <div>
                <span className="mb-1.5 block font-serif text-[20px] text-blue-ink italic">{c.k}</span>
                <h3 className="text-[24px]">{c.title}</h3>
                <p className="mt-2.5 mb-0 max-w-[62ch] text-ink-2">{c.text}</p>
                {"tip" in c && (
                  <span className="mt-3 inline-flex items-center gap-2 rounded-full bg-blue px-3 py-1.5 text-[13px] font-semibold text-graphite">
                    {c.tip}
                  </span>
                )}
              </div>
            </Reveal>
          ))}
        </div>
        <SecHead eyebrow={care.crafts.eyebrow} title={care.crafts.title} className="mt-24" small />
        <div className="mt-12 grid grid-cols-3 gap-4 max-[760px]:grid-cols-1">
          {care.crafts.tiles.map((t, i) => (
            <Tile key={t.title} reveal i={i} className="[&_h3]:text-[20px]!">
              <h3>{t.title}</h3>
              <p>{t.text}</p>
            </Tile>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap gap-3">
          <a className="btn" href={care.ctaPrimary.href}>
            {care.ctaPrimary.label}
          </a>
          <OrderButton className="btn btn-ghost">{care.ctaSecondary}</OrderButton>
        </div>
      </div>
    </section>
  );
}
