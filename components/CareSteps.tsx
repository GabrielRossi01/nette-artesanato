"use client";

import { useEffect, useRef, useState } from "react";
import { CareArt, type CareScene } from "./CareArt";

type Step = { k: string; title: string; text: string; scene: CareScene; tip?: string };

const STEP_MS = 3800;

/**
 * Passo a passo dos cuidados: ao entrar na tela, a trilha liga os números e cada passo acende em sequência
 * (o ativo sobe um pouco e a ilustração se anima). Passar o mouse/focar/tocar num passo fixa nele e pausa.
 * Com prefers-reduced-motion, tudo aparece aceso e parado.
 */
export function CareSteps({ items }: { items: readonly Step[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(-1);
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(false);
  const [still, setStill] = useState(false);
  // empilhado (≤1100px): o passo ativo é o que está no meio da tela, acompanhando a rolagem
  const [stacked, setStacked] = useState(false);
  const n = items.length;

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStill(true);
      return;
    }
    const mq = window.matchMedia("(max-width: 1100px)");
    const onMq = () => setStacked(mq.matches);
    onMq();
    mq.addEventListener("change", onMq);
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 });
    if (ref.current) io.observe(ref.current);
    return () => {
      io.disconnect();
      mq.removeEventListener("change", onMq);
    };
  }, []);

  useEffect(() => {
    if (!stacked || still || !ref.current) return;
    const steps = [...ref.current.querySelectorAll<HTMLElement>(".care-step")];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(steps.indexOf(e.target as HTMLElement));
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    steps.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [stacked, still]);

  // primeira entrada na tela (lado a lado): começa do passo 1
  useEffect(() => {
    if (!stacked && visible && active < 0) setActive(0);
  }, [stacked, visible, active]);

  // lado a lado: avança sozinho enquanto visível e sem interação; no fim volta ao começo
  useEffect(() => {
    if (stacked || !visible || paused || active < 0) return;
    const t = window.setTimeout(() => setActive((a) => (a + 1) % n), active === n - 1 ? STEP_MS * 1.4 : STEP_MS);
    return () => window.clearTimeout(t);
  }, [stacked, visible, paused, active, n]);

  const progress = still ? 1 : active < 0 ? 0 : active / (n - 1);
  const pick = (i: number) => {
    if (still) return;
    setActive(i);
    setPaused(true);
  };

  return (
    <ol
      ref={ref}
      className="care-steps relative m-0 mt-14 grid list-none grid-cols-5 gap-x-5 gap-y-10 p-0 max-[1100px]:grid-cols-2 max-[620px]:grid-cols-1"
      onMouseLeave={() => setPaused(false)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget as Node) && setPaused(false)}
    >
      {/* trilha entre os números (só com os 5 lado a lado) */}
      <span aria-hidden="true" className="absolute top-[21px] right-[10%] left-[10%] h-0.5 rounded-full bg-line max-[1100px]:hidden">
        <span
          className="block h-full origin-left rounded-full bg-blue-deep transition-transform duration-[900ms] ease-[var(--ease-out)]"
          style={{ transform: `scaleX(${progress})` }}
        />
      </span>
      {items.map((c, i) => {
        const state = still || i < active ? "done" : i === active ? "active" : "next";
        return (
          <li
            key={c.k}
            data-state={state}
            className="care-step flex flex-col"
            onMouseEnter={() => pick(i)}
            onFocus={() => pick(i)}
            onClick={() => pick(i)}
            aria-current={state === "active" ? "step" : undefined}
          >
            <button
              type="button"
              aria-label={`Passo ${c.k}: ${c.title}`}
              className="care-badge relative z-1 grid size-11 place-items-center self-center rounded-full border-[1.5px] font-display text-[15px] font-semibold tabular-nums max-[1100px]:self-start"
            >
              {c.k}
            </button>
            <div className="care-card glass relative mt-5 aspect-[6/5] overflow-hidden rounded-[22px]">
              <CareArt scene={c.scene} />
            </div>
            <h3 className="mt-5 text-[21px] leading-[1.12]">{c.title}</h3>
            <p className="mt-2.5 mb-0 text-[14px] leading-[1.55] text-ink-2">{c.text}</p>
            {c.tip && (
              <span className="mt-3 inline-flex items-center gap-2 self-start rounded-full bg-blue px-3 py-1.5 text-[13px] font-semibold text-graphite">
                {c.tip}
              </span>
            )}
          </li>
        );
      })}
    </ol>
  );
}
