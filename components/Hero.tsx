import { hero } from "@/content/site";
import { ArrowRight } from "./icons";
import { OrderButton } from "./OrderContext";
import { Rich } from "./Rich";

/** Entrada orquestrada em CSS (roda antes da hidratação, conteúdo visível no primeiro frame). */
const lineDelays = ["", "[animation-delay:90ms]", "[animation-delay:160ms]"];

/**
 * Hero editorial alinhado à esquerda: selo, título grande em três linhas, um fio,
 * e embaixo o texto de apoio à esquerda com os botões à direita.
 */
export function Hero() {
  return (
    <section id="top" className="pt-[clamp(40px,7vh,88px)] pb-[clamp(40px,6vh,72px)]">
      <div className="wrap">
        <p className="m-0 inline-flex max-w-full animate-fade items-center gap-2.5 rounded-full border border-line bg-card/60 p-1 pr-3.5 text-[13.5px] text-ink-2">
          <span className="shrink-0 rounded-full bg-blue px-2.5 py-1 font-display text-[13px] font-medium text-on-blue">
            {hero.badge.tag}
          </span>
          <span className="truncate">{hero.badge.text}</span>
        </p>

        <h1 className="mt-7 text-[clamp(46px,8.6vw,128px)] leading-[0.96] tracking-[-0.035em]">
          {hero.lines.map((line, i) => (
            <span key={i} className="block [clip-path:inset(0_0_-0.2em_0)]">
              <span className={`inline-block animate-rise ${lineDelays[i]}`}>
                <Rich text={line} />
                {i === hero.lines.length - 1 && (
                  <i aria-hidden="true" className="ml-[0.05em] inline-block size-[0.15em] rounded-full bg-blue-deep align-[0.02em]" />
                )}
              </span>
            </span>
          ))}
        </h1>

        <div className="mt-[clamp(36px,6vh,64px)] grid animate-rise-soft grid-cols-[minmax(0,1fr)_auto] items-end gap-x-12 gap-y-8 border-t border-line pt-8 [animation-delay:260ms] max-[860px]:grid-cols-1">
          <p className="m-0 max-w-[50ch] text-[18px] leading-[1.6] text-ink-2 max-[560px]:text-[16.5px]">{hero.lead}</p>
          <div className="flex flex-wrap items-center gap-x-7 gap-y-4">
            <OrderButton>{hero.ctaPrimary}</OrderButton>
            <a
              href={hero.ctaSecondary.href}
              className="group inline-flex items-center gap-2 font-display text-[16px] font-medium text-ink no-underline"
            >
              {hero.ctaSecondary.label}
              <ArrowRight size={16} className="transition-transform duration-200 ease-[var(--ease-out)] group-hover-fine:translate-x-1" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
