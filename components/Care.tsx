import { care } from "@/content/site";
import { CareSteps } from "./CareSteps";
import { OrderButton } from "./OrderContext";
import { Reveal } from "./Reveal";
import { SecHead } from "./SecHead";
import { Tile } from "./Tile";

/** Cuidados: passo a passo animado com ilustrações 3D e dicas para as peças artesanais. */
export function Care() {
  return (
    <section id="cuidados" className="sec border-y border-line bg-card">
      <div className="wrap">
        <SecHead small eyebrow={care.eyebrow} title={care.title} lead={care.lead} />
        <CareSteps items={care.items} />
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
