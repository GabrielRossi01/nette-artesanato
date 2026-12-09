import { Fragment } from "react";
import { splitEm, ticker } from "@/content/site";

/** florzinha de quatro pétalas que separa os itens */
function Bloom({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={`shrink-0 ${className ?? ""}`}>
      <path
        fill="currentColor"
        d="M12 2.5c1.9 0 3.2 1.7 3.2 3.6 0 .9-.3 1.8-.8 2.5.7-.5 1.6-.8 2.5-.8 1.9 0 3.6 1.3 3.6 3.2s-1.7 3.2-3.6 3.2c-.9 0-1.8-.3-2.5-.8.5.7.8 1.6.8 2.5 0 1.9-1.3 3.6-3.2 3.6s-3.2-1.7-3.2-3.6c0-.9.3-1.8.8-2.5-.7.5-1.6.8-2.5.8-1.9 0-3.6-1.3-3.6-3.2S4.6 7.8 6.5 7.8c.9 0 1.8.3 2.5.8-.5-.7-.8-1.6-.8-2.5 0-1.9 1.3-3.6 3.8-3.6Z"
      />
      <circle cx="12" cy="12" r="2.1" fill="var(--strip-bg)" />
    </svg>
  );
}

/** "Feito à mão, *uma a uma*" → texto com a parte entre * em Instrument Serif itálico */
function Words({ text }: { text: string }) {
  return (
    <>
      {splitEm(text).map((p, i) =>
        p.em ? (
          <em key={i} className="font-serif text-[1.14em] font-normal tracking-normal italic">
            {p.text}
          </em>
        ) : (
          <Fragment key={i}>{p.text}</Fragment>
        ),
      )}
    </>
  );
}

/**
 * Uma faixa: a lista se repete até passar da largura da tela e o trilho tem duas metades iguais,
 * então andar -50% fecha o loop sem emenda. Só transform; com movimento reduzido fica parada.
 */
function Strip({
  items,
  repeat,
  className,
  trackClass,
  itemClass,
  bloomClass,
}: {
  items: readonly string[];
  repeat: number;
  className: string;
  trackClass: string;
  itemClass: string;
  bloomClass: string;
}) {
  const half = Array.from({ length: repeat }, () => items).flat();
  return (
    <div className={`overflow-hidden whitespace-nowrap ${className}`}>
      <div className={`flex w-max will-change-transform ${trackClass}`}>
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center">
            {half.map((t, i) => (
              <span key={i} className={`inline-flex items-center ${itemClass}`}>
                <span>
                  <Words text={t} />
                </span>
                <Bloom className={bloomClass} />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * Marquee duplo logo abaixo do hero: duas faixas coladas, levemente inclinadas, andando em sentidos opostos.
 * Faixa azul (a cor da logo, igual nos dois temas) com as épocas; faixa de tinta (grafite no claro, creme no
 * escuro: sempre o oposto do fundo) com o jeito de trabalhar. Decorativo: os textos já estão nas seções.
 */
export function Ticker() {
  return (
    <div aria-hidden="true" className="overflow-hidden py-[max(24px,2.4vw)] select-none">
      <div className="-mx-[6%] -rotate-[1.8deg] shadow-[0_22px_44px_-24px_rgba(20,18,18,.45)]">
        <Strip
          items={ticker.seasons}
          repeat={3}
          className="bg-blue py-[clamp(12px,1.3vw,18px)] text-on-blue [--strip-bg:var(--blue)]"
          trackClass="animate-[ticker_70s_linear_infinite]"
          itemClass="gap-7 pl-7 font-display text-[clamp(22px,2.5vw,34px)] font-medium tracking-[-0.02em]"
          bloomClass="size-[0.62em] text-steel"
        />
        <Strip
          items={ticker.promises}
          repeat={3}
          className="bg-ink py-[clamp(10px,1vw,14px)] text-bg [--strip-bg:var(--ink)]"
          trackClass="animate-[ticker_80s_linear_infinite_reverse]"
          itemClass="gap-6 pl-6 font-display text-[clamp(14px,1.3vw,18px)] font-medium tracking-[0.01em]"
          bloomClass="size-3.5 text-blue-deep"
        />
      </div>
    </div>
  );
}
