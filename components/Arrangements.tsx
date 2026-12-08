import Image from "next/image";
import { arrangements } from "@/content/site";
import { Check } from "./icons";
import { OrderButton } from "./OrderContext";
import { Reveal } from "./Reveal";
import { SecHead } from "./SecHead";

/**
 * Arranjos permanentes: flores realistas (artificiais) × flores secas, lado a lado.
 * Cada lado tem um painel liquid glass com dois arranjos recortados (PNG) flutuando.
 */
export function Arrangements() {
  return (
    <section id="arranjos" className="sec">
      <div className="wrap">
        <SecHead eyebrow={arrangements.eyebrow} title={arrangements.title} lead={arrangements.lead} />
        <div className="relative mt-12 grid grid-cols-2 gap-5 max-[900px]:grid-cols-1 max-[900px]:gap-12">
          {arrangements.kinds.map((k, i) => (
            <Reveal key={k.key} i={i} as="article" className="flex flex-col">
              <div className="glass group relative flex h-[340px] items-center justify-center gap-[7%] overflow-hidden rounded-[28px] px-[8%] py-14 max-[560px]:h-[270px] max-[560px]:py-12">
                <span aria-hidden="true" className="liquid-glow inset-[14%_12%]!" data-tone={k.key} />
                <span className="absolute top-4 left-4 z-3 rounded-full bg-paper/80 px-3 py-1.5 text-[12px] font-semibold text-graphite">
                  {k.tag}
                </span>
                {k.images.map((img, j) => (
                  <Image
                    key={img.src}
                    {...img}
                    sizes="(max-width: 900px) 45vw, 260px"
                    className={`relative z-1 h-full w-auto object-contain drop-shadow-[0_18px_22px_rgba(0,0,0,.18)] transition-transform duration-700 ease-[var(--ease-out)] group-hover-fine:-translate-y-2 group-hover-fine:scale-[1.04] ${
                      j === 0 ? "max-h-[78%] max-w-[46%] group-hover-fine:-rotate-2" : "max-w-[40%] delay-75 group-hover-fine:rotate-2"
                    }`}
                  />
                ))}
              </div>
              <h3 className="mt-7 text-[30px] max-[560px]:text-[26px]">{k.title}</h3>
              <p className="mt-3 mb-0 max-w-[52ch] text-ink-2">{k.text}</p>
              <ul className="mt-5 mb-0 flex list-none flex-col gap-2.5 p-0 text-[15px]">
                {k.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-3">
                    <Check className="mt-[3px] shrink-0 text-blue-deep" />
                    {pt}
                  </li>
                ))}
              </ul>
              <p className="mt-5 mb-0 rounded-2xl border border-line px-4 py-3 text-[14px] text-ink-2">{k.care}</p>
              <div className="mt-auto pt-6">
                <OrderButton preset={k.cta.preset} className="btn btn-ghost">
                  {k.cta.label}
                </OrderButton>
              </div>
            </Reveal>
          ))}
          {/* "ou" entre os dois painéis (só lado a lado) */}
          <span
            aria-hidden="true"
            className="absolute top-[170px] left-1/2 z-4 grid size-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-line bg-bg font-serif text-[22px] text-ink-2 italic shadow-[0_8px_24px_rgba(20,18,18,.08)] max-[900px]:hidden"
          >
            {arrangements.vs}
          </span>
        </div>
        <p className="mt-10 mb-0 text-[14px] text-ink-3">{arrangements.footnote}</p>
      </div>
    </section>
  );
}
