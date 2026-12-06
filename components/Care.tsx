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
        <div className="mt-12 grid grid-cols-5 gap-x-5 gap-y-10 max-[1100px]:grid-cols-2 max-[620px]:grid-cols-1">
          {care.items.map((c, i) => (
            <Reveal as="article" key={c.k} i={i} className="flex flex-col">
              <Image
                {...c.image}
                sizes="(max-width: 620px) 100vw, (max-width: 1100px) 50vw, 250px"
                className="aspect-square w-full rounded-[20px] object-cover max-[1100px]:aspect-[4/3]"
              />
              <span className="mt-5 block border-t border-line pt-4 font-serif text-[20px] text-blue-ink italic">{c.k}</span>
              <h3 className="mt-1 text-[21px] leading-[1.12]">{c.title}</h3>
              <p className="mt-2.5 mb-0 text-[14px] leading-[1.55] text-ink-2">{c.text}</p>
              {"tip" in c && (
                <span className="mt-3 inline-flex items-center gap-2 self-start rounded-full bg-blue px-3 py-1.5 text-[13px] font-semibold text-graphite">
                  {c.tip}
                </span>
              )}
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
