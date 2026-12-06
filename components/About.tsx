import { about } from "@/content/site";
import { LogoMark } from "./Logo";
import { Reveal } from "./Reveal";
import { Rich } from "./Rich";

export function About() {
  return (
    <section id="sobre" className="sec border-y border-line bg-card">
      <div className="wrap grid grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] items-center gap-16 max-[900px]:grid-cols-1 max-[900px]:gap-9">
        <Reveal className="relative grid aspect-[4/5] place-items-center overflow-hidden rounded-[28px] bg-blue text-on-blue">
          <span className="text-center text-[12px] leading-[1.8] font-semibold tracking-[0.1em] text-graphite uppercase opacity-70">
            {about.portraitSoon[0]}
            <br />
            {about.portraitSoon[1]}
          </span>
          <LogoMark className="absolute -right-[30px] -bottom-[50px] size-60 opacity-[.18]" />
        </Reveal>
        <Reveal i={1}>
          <span className="eyebrow">{about.eyebrow}</span>
          <h2 className="mt-4 text-[clamp(34px,4.2vw,56px)]">
            <Rich text={about.title} />
          </h2>
          <p className="mt-3.5 mb-0 max-w-[52ch] font-semibold text-ink">{about.byline}</p>
          {about.paragraphs.map((p) => (
            <p key={p.slice(0, 20)} className="mt-[18px] mb-0 max-w-[52ch] text-ink-2">
              {p}
            </p>
          ))}
          <div className="mt-8 grid grid-cols-3 gap-4 max-[900px]:grid-cols-1">
            {about.facts.map((f) => (
              <div key={f.text} className="rounded-2xl border border-line p-[18px]">
                <strong className="block font-display text-[26px] font-medium tracking-[-0.02em]">{f.strong}</strong>
                <span className="text-[13px] text-ink-2">{f.text}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
