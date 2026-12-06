"use client";

import { useEffect, useRef, useState } from "react";
import { hero, type SeasonKey } from "@/content/site";
import { Wreath } from "@/lib/wreath";
import { LogoMark } from "./Logo";

/** Figura do hero: guirlanda em canvas + seletor de época. Troca sozinha a cada 4,5 s até a pessoa escolher. */
export function WreathCanvas() {
  const figRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const engine = useRef<Wreath | null>(null);
  const [season, setSeason] = useState<SeasonKey>("natal");
  const [userTouched, setUserTouched] = useState(false);
  const applied = useRef<SeasonKey | null>(null);
  const cycled = useRef(false);

  // cria o motor uma vez
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const w = new Wreath(canvasRef.current!, figRef.current!, { reduce, startPaused: true });
    engine.current = w;
    const S = hero.seasons.natal;
    w.set(S.cols, S.shapes, S.bg, true);
    applied.current = "natal";

    // pausa quando a figura sai da tela ou a aba fica oculta
    // o loop só começa quando a página fica ociosa (não disputa a carga inicial)
    let visible = true;
    let ready = false;
    const sync = () => (ready && visible && !document.hidden ? w.resume() : w.pause());
    const idle = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 1));
    const idleId = idle(() => {
      ready = true;
      sync();
    });
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      sync();
    });
    io.observe(figRef.current!);
    document.addEventListener("visibilitychange", sync);

    return () => {
      (window.cancelIdleCallback ?? window.clearTimeout)(idleId);
      io.disconnect();
      document.removeEventListener("visibilitychange", sync);
      w.destroy();
      engine.current = null;
      applied.current = null;
    };
  }, []);

  // aplica a época escolhida
  useEffect(() => {
    if (!engine.current || applied.current === season) return;
    const S = hero.seasons[season];
    engine.current.set(S.cols, S.shapes, S.bg);
    applied.current = season;
  }, [season]);

  // ciclo automático: começa em 4 s, depois a cada 4,5 s; para quando a pessoa clica
  useEffect(() => {
    if (userTouched) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const order = hero.order;
    const id = window.setTimeout(
      () => {
        cycled.current = true;
        setSeason((cur) => order[(order.indexOf(cur) + 1) % order.length]);
      },
      cycled.current ? 4500 : 4000,
    );
    return () => window.clearTimeout(id);
  }, [season, userTouched]);

  return (
    <figure
      ref={figRef}
      aria-label={hero.figureLabel}
      className="relative m-0 aspect-[4/5] animate-settle overflow-hidden rounded-[28px] bg-blue text-on-blue transition-[background] duration-900 ease-in-out max-[900px]:aspect-[4/4.6] [&.touched_.hint]:opacity-0"
    >
      <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 block size-full touch-none" />
      <div role="group" aria-label={hero.seasonsLabel} className="absolute top-[18px] right-[18px] left-[18px] flex flex-wrap gap-1.5">
        {hero.order.map((k) => (
          <button
            key={k}
            type="button"
            aria-pressed={season === k}
            onClick={() => {
              setUserTouched(true);
              setSeason(k);
            }}
            className="rounded-full border-0 bg-paper/70 px-[13px] py-2 font-display text-[13px] font-medium text-graphite backdrop-blur-[8px] transition-[transform,background,color] duration-[160ms,200ms,200ms] ease-[var(--ease-out),ease,ease] active:scale-[0.96] aria-pressed:bg-graphite aria-pressed:text-white"
          >
            {hero.seasons[k].button}
          </button>
        ))}
      </div>
      <figcaption className="pointer-events-none absolute bottom-5 left-5 flex items-center gap-2.5 rounded-full bg-paper/88 py-2.5 pr-4 pl-3 text-[14px] font-semibold text-graphite backdrop-blur-[10px]">
        <span className="grid size-[26px] place-items-center rounded-full bg-light-blue">
          <LogoMark size={14} strokeWidth={30} dotR={19} />
        </span>
        {hero.tagPrefix} <b className="ml-1 font-semibold">{hero.seasons[season].name}</b>
      </figcaption>
      <span className="hint pointer-events-none absolute right-5 bottom-6 text-[12px] font-semibold tracking-[0.08em] text-hint uppercase transition-opacity duration-400 ease-[ease]">
        {hero.hint}
      </span>
    </figure>
  );
}
