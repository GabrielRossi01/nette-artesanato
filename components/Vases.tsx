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
          <Tile reveal i={0} className="flex flex-col">
            <h3>{vases.loan.title}</h3>
            <p>{vases.loan.text}</p>
            <div className="mt-auto flex items-end gap-8 pt-7">
              {vases.loan.sizes.map((v) => (
                <div key={v.size} className="flex flex-col items-center gap-2.5">
                  <Vase3D size={v.size as "M" | "G"} height={v.size === "G" ? 128 : 100} />
                  <span className="font-display text-[14px] font-medium text-ink-2">{v.label}</span>
                </div>
              ))}
            </div>
          </Tile>
          <Tile reveal i={1} tone="blue" className="flex flex-col">
            <h3>{vases.fee.title}</h3>
            <p>{vases.fee.text}</p>
            <div className="mt-auto grid grid-cols-2 gap-3 pt-7 max-[420px]:grid-cols-1">
              {vases.fee.items.map((f) => (
                <div key={f.size} className="flex items-center gap-4 rounded-2xl bg-white/45 px-4 py-3.5">
                  <Vase3D size={f.size as "M" | "G"} height={f.size === "G" ? 60 : 50} className="shrink-0" />
                  <div>
                    <strong className="block font-display text-[30px] leading-none font-medium tracking-[-0.02em] text-graphite">
                      {f.value}
                    </strong>
                    <span className="mt-1.5 block text-[13px] text-steel">{f.label}</span>
                  </div>
                </div>
              ))}
            </div>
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
