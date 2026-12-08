import Image from "next/image";
import { subscription } from "@/content/site";
import { OrderButton } from "./OrderContext";
import { Reveal } from "./Reveal";
import { Rich } from "./Rich";

/**
 * Posição de cada arranjo no card (mesma ordem de subscription.images), em % do card:
 * x = centro horizontal, b = distância da base, h = altura. Fileira de trás alta, da frente baixa.
 */
const slots = [
  { x: 23, b: 31, h: 58, z: 1 }, // eucalipto
  { x: 79, b: 30, h: 56, z: 1 }, // gloriosas
  { x: 42, b: 36, h: 46, z: 2 }, // orquídea
  { x: 61, b: 33, h: 41, z: 2 }, // lírios
  { x: 25, b: 7, h: 31, z: 3 }, // crisântemos
  { x: 75, b: 7, h: 27, z: 3 }, // frésias
  { x: 50, b: 12, h: 26, z: 4 }, // rosas
  { x: 50, b: 3, h: 12, z: 5 }, // suculentas
];

export function Subscription() {
  return (
    <section id="assinatura" className="sec border-y border-line bg-card">
      <div className="wrap grid grid-cols-2 items-center gap-14 max-[900px]:grid-cols-1 max-[900px]:gap-9">
        <Reveal className="glass group relative aspect-[4/5] overflow-hidden rounded-[28px]">
          <span aria-hidden="true" className="liquid-glow" />
          <span className="absolute top-4 left-4 z-3 rounded-full bg-paper/80 px-3 py-1.5 text-[12px] font-semibold text-graphite">{subscription.tag}</span>
          {subscription.images.map((img, i) => {
            const s = slots[i];
            return (
              <Image
                key={img.src}
                {...img}
                sizes="(max-width: 900px) 30vw, 200px"
                className="absolute w-auto max-w-none -translate-x-1/2 object-contain drop-shadow-[0_18px_22px_rgba(0,0,0,.18)] transition-transform duration-700 ease-[var(--ease-out)] group-hover-fine:-translate-y-2"
                style={{ left: `${s.x}%`, bottom: `${s.b}%`, height: `${s.h}%`, zIndex: s.z, transitionDelay: `${i * 35}ms` }}
              />
            );
          })}
        </Reveal>
        <Reveal i={1}>
          <span className="eyebrow">{subscription.eyebrow}</span>
          <h2 className="mt-4 text-[clamp(34px,4.2vw,56px)]">
            <Rich text={subscription.title} />
          </h2>
          <p className="mt-[18px] mb-0 max-w-[48ch] text-ink-2">{subscription.lead}</p>
          <div className="mt-7 grid grid-cols-3 gap-3 max-[900px]:grid-cols-1">
            {subscription.mini.map((m) => (
              <a
                key={m.label}
                href="#planos"
                className="block rounded-2xl border border-line px-4 py-[18px] no-underline transition-[transform,border-color] duration-160 ease-out active:scale-[0.98] hover-fine:border-ink"
              >
                <small className="block text-[12px] font-semibold tracking-[0.08em] text-ink-2 uppercase">{m.label}</small>
                <span className="mt-1.5 block text-[14px] text-ink-2">{m.text}</span>
              </a>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <OrderButton preset={subscription.ctaPrimary.preset}>{subscription.ctaPrimary.label}</OrderButton>
            <a className="btn btn-ghost" href={subscription.ctaSecondary.href}>
              {subscription.ctaSecondary.label}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
