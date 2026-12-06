import Image from "next/image";
import { payment } from "@/content/site";
import { Bank, Pix } from "./icons";
import { Reveal } from "./Reveal";
import { Rich } from "./Rich";
import { Split, Tile } from "./Tile";

const methodIcons = [Bank, Pix];

export function Payment() {
  return (
    <section id="pagamento" className="sec border-y border-line bg-card">
      <div className="wrap grid grid-cols-2 items-center gap-16 max-[900px]:grid-cols-1 max-[900px]:gap-10">
        <Reveal>
          <span className="eyebrow">{payment.eyebrow}</span>
          <h2 className="mt-4 text-[clamp(34px,4.2vw,56px)]">
            <Rich text={payment.title} />
          </h2>
          <p className="mt-5 mb-0 max-w-[46ch] text-[18px] text-ink-2">{payment.lead}</p>
          <div className="mt-[22px] grid grid-cols-2 gap-3.5">
            {payment.methods.map((m, k) => {
              const Icon = methodIcons[k];
              return (
                <div key={m} className="flex items-center gap-3.5 rounded-2xl border border-line px-[18px] py-4 font-semibold">
                  <Icon className="shrink-0" />
                  {m}
                </div>
              );
            })}
          </div>
          <Split items={payment.split} />
          <p className="mt-4 mb-[1em] text-[14px] text-ink-3">{payment.note}</p>
        </Reveal>
        <Reveal i={1} className="grid gap-3.5">
          <div
            className="glass relative flex h-[260px] items-end justify-center overflow-hidden rounded-[22px]"
            style={{ background: `linear-gradient(160deg,${payment.imageGradient[0]},${payment.imageGradient[1]})` }}
          >
            <span className="absolute top-3 left-3.5 z-1 text-[10px] font-semibold tracking-[0.1em] text-graphite uppercase opacity-60">
              {payment.illustrative}
            </span>
            <Image {...payment.image} sizes="140px" className="relative z-1 h-[92%] w-auto drop-shadow-[0_18px_22px_rgba(0,0,0,.2)]" />
          </div>
          {payment.tiles.map((t) => (
            <Tile key={t.title} className="[&_h3]:text-[20px]!">
              <h3>{t.title}</h3>
              <p>{t.text}</p>
            </Tile>
          ))}
          <Tile className="[&_h3]:text-[20px]!">
            <h3>{payment.careTile.title}</h3>
            <p>
              {payment.careTile.before}
              <a href={payment.careTile.link.href}>{payment.careTile.link.label}</a>
              {payment.careTile.after}
            </p>
          </Tile>
        </Reveal>
      </div>
    </section>
  );
}
