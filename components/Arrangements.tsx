import { Fragment } from "react";
import { arrangements } from "@/content/site";
import { Check } from "./icons";
import { OrderButton } from "./OrderContext";
import { PermanentCard } from "./PermanentCard";
import { Reveal } from "./Reveal";
import { SecHead } from "./SecHead";

/** cada tipo de arranjo e o card ilustrado correspondente */
const cardTipo = { realistas: "artificiais", secas: "desidratadas" } as const;

const vsClass =
  "grid place-items-center rounded-full border border-line bg-bg font-serif text-ink-2 italic shadow-[0_8px_24px_rgba(20,18,18,.08)]";

/**
 * Arranjos permanentes: flores realistas (artificiais) × flores secas, lado a lado.
 * Cada lado tem um card ilustrado (PermanentCard, 566 × 305). O "ou" fica entre os dois cards:
 * lado a lado, no meio do vão e na metade da altura do card (calculada pela largura do container);
 * empilhados (celular), no espaço entre as duas colunas.
 */
export function Arrangements() {
  return (
    <section id="arranjos" className="sec">
      <div className="wrap">
        <SecHead eyebrow={arrangements.eyebrow} title={arrangements.title} lead={arrangements.lead} />
        <div className="@container relative mt-12 grid grid-cols-2 gap-5 max-[900px]:grid-cols-1 max-[900px]:gap-0">
          {arrangements.kinds.map((k, i) => (
            <Fragment key={k.key}>
              {i > 0 && (
                <span aria-hidden="true" className={`${vsClass} mx-auto my-5 size-11 text-[19px] min-[901px]:hidden`}>
                  {arrangements.vs}
                </span>
              )}
              <Reveal i={i} as="article" className="flex flex-col">
                <PermanentCard tipo={cardTipo[k.key]} />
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
            </Fragment>
          ))}
          {/* "ou" lado a lado: metade da altura do card = (largura do container − vão de 20px) / 2 × 305/566 / 2 */}
          <span
            aria-hidden="true"
            className={`${vsClass} absolute left-1/2 z-4 size-14 -translate-x-1/2 -translate-y-1/2 text-[22px] max-[900px]:hidden`}
            style={{ top: "calc((100cqw - 20px) * 305 / 2264)" }}
          >
            {arrangements.vs}
          </span>
        </div>
        <p className="mt-10 mb-0 text-[14px] text-ink-3">{arrangements.footnote}</p>
      </div>
    </section>
  );
}
