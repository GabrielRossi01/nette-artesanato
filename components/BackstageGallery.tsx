import Image from "next/image";
import { backstage, type Tone } from "@/content/site";
import { Reveal } from "./Reveal";
import { SecHead } from "./SecHead";

const toneBg: Record<Tone, string> = { blue: "bg-blue", rose: "bg-rose", sage: "bg-sage", sand: "bg-sand" };

/** colunas e proporções de cada foto (mesa de trabalho) */
const slot = {
  a: "col-span-5 aspect-[4/5]",
  b: "col-span-4 aspect-square",
  c: "col-span-3 aspect-[3/4]",
  d: "col-span-3 aspect-square",
  e: "col-span-4 aspect-[4/3]",
  f: "col-span-5 aspect-[16/10]",
} as const;

const sizes = { a: "40vw", b: "33vw", c: "25vw", d: "25vw", e: "33vw", f: "40vw" } as const;

export function BackstageGallery() {
  return (
    <section id="bastidores" className="sec border-y border-line bg-card">
      <div className="wrap">
        <SecHead eyebrow={backstage.eyebrow} title={backstage.title} lead={backstage.lead} />
        <div className="mt-12 grid grid-cols-12 gap-3.5 max-[760px]:grid-cols-2">
          {backstage.shots.map((s, i) => (
            <Reveal
              key={s.cap}
              i={i}
              className={`relative min-h-[200px] overflow-hidden rounded-[18px] text-on-blue max-[760px]:col-span-1! max-[760px]:aspect-square! max-[760px]:min-h-0 ${slot[s.slot]} ${
                "tone" in s ? toneBg[s.tone] : "bg-blue"
              }`}
            >
              {"image" in s ? (
                <Image src={s.image.src} alt={s.image.alt} fill sizes={`(max-width: 760px) 50vw, ${sizes[s.slot]}`} className="object-cover" />
              ) : (
                <span className="absolute inset-0 grid place-items-center text-[12px] font-semibold tracking-[0.1em] text-graphite uppercase opacity-70">
                  {s.soon}
                </span>
              )}
              <span className="absolute bottom-3.5 left-3.5 rounded-full bg-paper/88 px-2.5 py-1.5 text-[12px] font-semibold text-graphite">
                {s.cap}
              </span>
            </Reveal>
          ))}
        </div>
        <Reveal as="p" i={1} className="mx-auto mt-14 mb-0 max-w-[34ch] text-center font-serif text-[clamp(26px,3vw,38px)] leading-[1.2] text-ink italic">
          {backstage.quote}
          <small className="mt-4 block font-body text-[14px] tracking-[0.08em] text-ink-3 uppercase not-italic">{backstage.quoteBy}</small>
        </Reveal>
      </div>
    </section>
  );
}
