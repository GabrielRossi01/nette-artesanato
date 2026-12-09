import { hero } from "@/content/site";
import { OrderButton } from "./OrderContext";
import { Rich } from "./Rich";

/** Entrada orquestrada em CSS (roda antes da hidratação, conteúdo visível no primeiro frame). */
const lineDelays = ["", "[animation-delay:90ms]", "[animation-delay:160ms]"];

/** Hero centralizado, só tipografia: título, texto, botões e três números de apoio. */
export function Hero() {
  return (
    <section id="top" className="pt-[clamp(56px,9vh,104px)] pb-[clamp(56px,8vh,88px)]">
      <div className="wrap flex flex-col items-center text-center">
        <span className="eyebrow animate-fade text-[15px] tracking-normal normal-case">{hero.eyebrow}</span>
        <h1 className="mt-6 text-[clamp(44px,7vw,100px)] leading-[0.98]">
          {hero.lines.map((line, i) => (
            <span key={i} className="block [clip-path:inset(0_0_-0.2em_0)]">
              <span className={`inline-block animate-rise ${lineDelays[i]}`}>
                <Rich text={line} />
                {i === hero.lines.length - 1 && (
                  <i aria-hidden="true" className="ml-[0.06em] inline-block size-[0.17em] rounded-full bg-blue-deep align-[0.02em]" />
                )}
              </span>
            </span>
          ))}
        </h1>
        <p className="mt-7 mb-0 max-w-[58ch] animate-rise-soft text-[19px] text-ink-2 [animation-delay:260ms] max-[560px]:text-[17px]">
          {hero.lead}
        </p>
        <div className="mt-9 flex animate-rise-soft flex-wrap justify-center gap-3 [animation-delay:340ms]">
          <OrderButton>{hero.ctaPrimary}</OrderButton>
          <a className="btn btn-ghost" href={hero.ctaSecondary.href}>
            {hero.ctaSecondary.label}
          </a>
        </div>
        <dl className="mt-14 mb-0 grid w-full max-w-[720px] animate-[fade_700ms_var(--ease-out)_460ms_both] grid-cols-3 border-t border-line pt-7 text-[14px] text-ink-2 max-[560px]:mt-11 max-[560px]:gap-y-5 max-[560px]:pt-6">
          {hero.meta.map((m, i) => (
            <div key={m.strong} className={`px-3 max-[560px]:px-1 ${i ? "border-l border-line" : ""}`}>
              <dt className="font-display text-[clamp(18px,2.4vw,24px)] font-medium tracking-[-0.02em] text-ink">{m.strong}</dt>
              <dd className="m-0 mt-1 leading-[1.35]">{m.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
