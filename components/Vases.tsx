import { vases } from "@/content/site";
import { SecHead } from "./SecHead";
import { Tile } from "./Tile";
import { Vase3D } from "./Vase3D";

export function Vases() {
  return (
    <section id="vasos" className="sec pt-0!">
      <div className="wrap">
        <SecHead eyebrow={vases.eyebrow} title={vases.title} lead={vases.lead} />
        <div className="mt-12 grid grid-cols-2 gap-5 max-[900px]:grid-cols-1">
          <Tile reveal i={0} className="row-span-2 flex flex-col max-[900px]:row-span-1">
            <h3>{vases.loan.title}</h3>
            <p>{vases.loan.text}</p>
            <div className="mt-auto flex items-end justify-center gap-12 pt-10 pb-2">
              {vases.loan.sizes.map((v) => (
                <div key={v.size} className="flex flex-col items-center gap-2.5">
                  <Vase3D size={v.size as "M" | "G"} height={v.size === "G" ? 170 : 132} />
                  <span className="font-display text-[14px] font-medium text-ink-2">{v.label}</span>
                </div>
              ))}
            </div>
          </Tile>
          <Tile reveal i={1} tone="blue">
            <h3>{vases.unique.title}</h3>
            <p>{vases.unique.text}</p>
          </Tile>
          <Tile reveal i={2}>
            <h3>{vases.delivery.title}</h3>
            <p>{vases.delivery.text}</p>
          </Tile>
        </div>
      </div>
    </section>
  );
}
