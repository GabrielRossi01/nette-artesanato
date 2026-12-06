"use client";

import { useEffect, useState } from "react";
import { deadlines, type CalEventKind } from "@/content/site";
import { Reveal } from "./Reveal";
import { SecHead } from "./SecHead";

/** cor de cada fase: dia no calendário e marcador da linha do tempo */
const tone: Record<CalEventKind, string> = {
  open: "bg-blue text-graphite",
  last: "bg-amber text-graphite",
  ship: "bg-sage text-graphite",
  date: "bg-rose text-graphite",
};

const fmtDay = (y: number, m: number, d: number) =>
  new Date(y, m, d).toLocaleDateString("pt-BR", { day: "numeric", month: "long" });

/** "1 a 14 de dezembro" ou "15 de dezembro" */
function range(y: number, m: number, a: number, b: number) {
  return a === b ? fmtDay(y, m, a) : `${a} a ${fmtDay(y, m, b)}`;
}

/**
 * Prazos de encomenda: à esquerda o último dia em destaque e as fases em linha do tempo
 * (que servem de legenda); à direita o mês com cada dia pintado pela fase.
 * Passar o mouse ou focar uma fase destaca os dias dela no calendário.
 */
export function DeadlinesCalendar() {
  const [key, setKey] = useState(deadlines.calendars[0].key);
  const [active, setActive] = useState<CalEventKind | null>(null);
  // "hoje" só no cliente, para não divergir do HTML estático
  const [today, setToday] = useState<Date | null>(null);
  useEffect(() => setToday(new Date()), []);

  const C = deadlines.calendars.find((c) => c.key === key)!;
  const dow = (new Date(C.y, C.m, 1).getDay() + 6) % 7;
  const days = new Date(C.y, C.m + 1, 0).getDate();
  const cells = Math.ceil((dow + days) / 7) * 7;
  const last = C.ev.find((e) => e.c === "last")!;
  const labelOf = (kind: CalEventKind) => deadlines.legend.find((l) => l.kind === kind)!.label;

  return (
    <section id="calendario" className="sec">
      <div className="wrap">
        <SecHead eyebrow={deadlines.eyebrow} title={deadlines.title} lead={deadlines.lead} />
        <Reveal i={1}>
          <div role="tablist" aria-label={deadlines.tabsLabel} className="mb-6 flex flex-wrap gap-1.5">
            {deadlines.calendars.map((c) => (
              <button
                key={c.key}
                role="tab"
                type="button"
                aria-selected={c.key === key}
                aria-controls="cal-panel"
                onClick={() => setKey(c.key)}
                className="rounded-full border-[1.5px] border-line bg-transparent px-3.5 py-[9px] font-display text-[14px] font-medium transition-[transform,background,border-color] duration-160 ease-[var(--ease-out),ease,ease] active:scale-[0.96] aria-selected:border-ink aria-selected:bg-ink aria-selected:text-bg"
              >
                {c.tab}
              </button>
            ))}
          </div>

          <div
            id="cal-panel"
            role="tabpanel"
            className="grid grid-cols-[minmax(0,5fr)_minmax(0,7fr)] overflow-hidden rounded-3xl border border-line bg-card max-[900px]:grid-cols-1"
          >
            {/* fases */}
            <div className="flex flex-col gap-6 border-r border-line p-7 max-[900px]:border-r-0 max-[900px]:border-b max-[560px]:p-5">
              <div className="rounded-2xl bg-amber/20 p-5">
                <span className="text-[12px] font-semibold tracking-[0.08em] text-ink-2 uppercase">{labelOf("last")}</span>
                <strong className="mt-1.5 block font-display text-[30px] leading-[1.05] font-medium tracking-[-0.02em]">
                  {fmtDay(C.y, C.m, last.a)}
                </strong>
              </div>
              <ol className="m-0 flex list-none flex-col p-0">
                {C.ev.map((e, k) => (
                  <li key={e.t} className="relative flex gap-4 pb-5 last:pb-0">
                    {/* trilho vertical entre as fases */}
                    {k < C.ev.length - 1 && <span aria-hidden="true" className="absolute top-5 bottom-0 left-[9px] w-px bg-line" />}
                    <span aria-hidden="true" className={`relative mt-0.5 size-[19px] shrink-0 rounded-full ${tone[e.c]}`} />
                    <button
                      type="button"
                      onPointerEnter={() => setActive(e.c)}
                      onPointerLeave={() => setActive(null)}
                      onFocus={() => setActive(e.c)}
                      onBlur={() => setActive(null)}
                      className="-mt-0.5 cursor-default border-0 bg-transparent p-0 text-left"
                    >
                      <span className="block font-display text-[17px] font-medium">{e.t}</span>
                      <span className="mt-0.5 block text-[14px] text-ink-2">{range(C.y, C.m, e.a, e.b)}</span>
                    </button>
                  </li>
                ))}
              </ol>
            </div>

            {/* mês */}
            <div className="p-7 max-[560px]:p-4">
              <h3 className="mb-4 text-[22px]">{C.title}</h3>
              <div className="grid grid-cols-7 gap-1.5 max-[560px]:gap-1">
                {deadlines.weekdays.map((d) => (
                  <div key={d} className="pb-1 text-center text-[11px] font-semibold tracking-[0.1em] text-ink-3">
                    {d}
                  </div>
                ))}
                {Array.from({ length: cells }, (_, i) => {
                  const d = i - dow + 1;
                  if (d < 1 || d > days) return <div key={`${key}-${i}`} aria-hidden="true" />;
                  const ev = C.ev.find((e) => d >= e.a && d <= e.b);
                  const isToday =
                    today !== null && today.getFullYear() === C.y && today.getMonth() === C.m && today.getDate() === d;
                  const key2 = ev?.c;
                  const dim = active !== null && key2 !== active;
                  const strong = key2 === "last" || key2 === "date";
                  return (
                    <div
                      key={`${key}-${i}`}
                      title={ev ? `${d}: ${ev.t}` : undefined}
                      className={`grid h-12 place-items-center rounded-xl max-[560px]:h-10 text-[14px] tabular-nums transition-opacity duration-200 ease-[ease] max-[560px]:rounded-lg max-[560px]:text-[12px] ${
                        ev ? tone[ev.c] : "text-ink-2"
                      } ${strong ? "font-display text-[16px] font-semibold max-[560px]:text-[13px]" : ""} ${dim ? "opacity-25" : ""} ${
                        isToday ? "ring-2 ring-ink ring-offset-2 ring-offset-card" : ""
                      }`}
                    >
                      {d}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
          <p className="mt-4 mb-0 text-[13px] text-ink-3">{deadlines.note}</p>
        </Reveal>
      </div>
    </section>
  );
}
