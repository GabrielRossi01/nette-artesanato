import { howItWorks } from "@/content/site";
import { Reveal } from "./Reveal";
import { SecHead } from "./SecHead";

export function Process() {
  return (
    <section id="processo" className="sec">
      <div className="wrap">
        <SecHead eyebrow={howItWorks.eyebrow} title={howItWorks.title} lead={howItWorks.lead} />
        <div className="mt-14 grid grid-cols-3 gap-5 max-[900px]:grid-cols-1">
          {howItWorks.steps.map((s, i) => (
            <Reveal
              key={s.n}
              i={i}
              className={`flex min-h-[300px] flex-col justify-between gap-9 rounded-[22px] border px-7 py-8 max-[900px]:min-h-0 ${
                s.highlight ? "border-transparent bg-blue text-on-blue" : "border-line bg-card"
              }`}
            >
              <span className={`font-serif text-[44px] leading-none italic ${s.highlight ? "text-steel" : "text-blue-ink"}`}>{s.n}</span>
              <div>
                <h3 className="text-[24px]">{s.title}</h3>
                <p className={`mt-2.5 mb-0 text-[15px] ${s.highlight ? "text-steel" : "text-ink-2"}`}>{s.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
