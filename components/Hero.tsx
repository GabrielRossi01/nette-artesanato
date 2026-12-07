import { hero } from "@/content/site";
import { OrderButton } from "./OrderContext";
import { Rich } from "./Rich";
import { WreathCanvas } from "./WreathCanvas";

/** Entrada orquestrada em CSS (roda antes da hidratação, conteúdo visível no primeiro frame). */
const lineDelays = ["", "[animation-delay:90ms]", "[animation-delay:160ms]"];

export function Hero() {
  return (
    <section id="top" className="pt-[72px] pb-14 max-[900px]:pt-10">
      <div className="wrap grid grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] items-center gap-14 max-[900px]:grid-cols-1 max-[900px]:gap-9">
        <div>
          <span className="eyebrow animate-fade text-[15px] tracking-normal normal-case">{hero.eyebrow}</span>
          <h1 className="mt-7 text-[clamp(44px,6.2vw,88px)]">
            {hero.lines.map((line, i) => (
              <span key={i} className="block [clip-path:inset(0_0_-0.2em_0)]">
                <span className={`inline-block animate-rise ${lineDelays[i]}`}>
                  <Rich text={line} />
                  {i === hero.lines.length - 1 && (
                    <i
                      aria-hidden="true"
                      className="ml-[0.06em] inline-block size-[0.17em] rounded-full bg-blue-deep align-[0.02em]"
                    />
                  )}
                </span>
              </span>
            ))}
          </h1>
          <p className="mt-7 mb-0 max-w-[48ch] animate-rise-soft text-[19px] text-ink-2 [animation-delay:260ms]">{hero.lead}</p>
          <div className="mt-9 flex animate-rise-soft flex-wrap gap-3 [animation-delay:340ms]">
            <OrderButton>{hero.ctaPrimary}</OrderButton>
            <a className="btn btn-ghost" href={hero.ctaSecondary.href}>
              {hero.ctaSecondary.label}
            </a>
          </div>
          <div className="mt-12 flex animate-[fade_700ms_var(--ease-out)_460ms_both] gap-7 border-t border-line pt-6 text-[14px] text-ink-2">
            {hero.meta.map((m) => (
              <div key={m.strong}>
                <strong className="block font-display text-[22px] font-medium tracking-[-0.02em] text-ink">{m.strong}</strong>
                {m.text}
              </div>
            ))}
          </div>
        </div>
        <WreathCanvas />
      </div>
    </section>
  );
}
