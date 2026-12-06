import { vases } from "@/content/site";
import { SecHead } from "./SecHead";
import { Split, Tile } from "./Tile";

export function Vases() {
  return (
    <section id="vasos" className="sec pt-0!">
      <div className="wrap">
        <SecHead eyebrow={vases.eyebrow} title={vases.title} lead={vases.lead} />
        <div className="mt-12 grid grid-cols-2 gap-5 max-[900px]:grid-cols-1">
          <Tile reveal i={0}>
            <h3>{vases.loan.title}</h3>
            <p>{vases.loan.text}</p>
            <div className="mt-[22px] flex items-end gap-[18px]">
              {[
                { label: "M", w: "w-14 h-[70px]" },
                { label: "G", w: "w-[70px] h-24" },
              ].map((v) => (
                <div key={v.label} className="flex flex-col items-center gap-2 text-[13px] text-ink-2">
                  <i className={`block rounded-b-[14px] border-2 border-t-0 border-ink-3 bg-blue/40 ${v.w}`} />
                  {v.label}
                </div>
              ))}
            </div>
          </Tile>
          <Tile reveal i={1} tone="blue">
            <h3>{vases.fee.title}</h3>
            <p>{vases.fee.text}</p>
            <Split items={vases.fee.items} />
          </Tile>
          <Tile reveal i={2}>
            <h3>{vases.unique.title}</h3>
            <p>{vases.unique.text}</p>
          </Tile>
          <Tile reveal i={3}>
            <h3>{vases.delivery.title}</h3>
            <p>{vases.delivery.text}</p>
          </Tile>
        </div>
      </div>
    </section>
  );
}
