"use client";

import { useEffect, useState } from "react";
import { deadlines, type CalEventKind } from "@/content/site";
import { Reveal } from "./Reveal";
import { SecHead } from "./SecHead";

const evBg: Record<CalEventKind, string> = { open: "bg-blue", last: "bg-amber", ship: "bg-sage", date: "bg-rose" };

/** Calendário de prazos: grade mensal (seg→dom), faixas coloridas como eventos de agenda. */
export function DeadlinesCalendar() {
  const [key, setKey] = useState(deadlines.calendars[0].key);
  // "hoje" só no cliente, para não divergir do HTML estático
  const [today, setToday] = useState<Date | null>(null);
  useEffect(() => setToday(new Date()), []);

  const C = deadlines.calendars.find((c) => c.key === key)!;
  const dow = (new Date(C.y, C.m, 1).getDay() + 6) % 7;
  const days = new Date(C.y, C.m + 1, 0).getDate();
  const prevDays = new Date(C.y, C.m, 0).getDate();
  const cells = Math.ceil((dow + days) / 7) * 7;

  return (
    <section id="calendario" className="sec">
      <div className="wrap">
        <SecHead eyebrow={deadlines.eyebrow} title={deadlines.title} lead={deadlines.lead} />
        <Reveal i={1}>
          <div role="tablist" aria-label={deadlines.tabsLabel} className="mb-5 flex flex-wrap gap-1.5">
            {deadlines.calendars.map((c) => (
              <button
                key={c.key}
                role="tab"
                type="button"
                aria-selected={c.key === key}
                onClick={() => setKey(c.key)}
                className="rounded-full border-[1.5px] border-line bg-transparent px-3.5 py-[9px] font-display text-[14px] font-medium transition-[transform,background,border-color] duration-160 ease-[var(--ease-out),ease,ease] active:scale-[0.96] aria-selected:border-ink aria-selected:bg-ink aria-selected:text-bg"
              >
                {c.tab}
              </button>
            ))}
          </div>
          <div className="overflow-hidden rounded-3xl border border-line bg-card">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line px-[22px] py-[18px]">
              <h3 className="text-[22px]">{C.title}</h3>
              <div className="flex flex-wrap gap-4 text-[13px] text-ink-2">
                {deadlines.legend.map((l) => (
                  <span key={l.kind}>
                    <i className={`mr-1.5 inline-block size-2.5 rounded-[3px] align-[-1px] ${evBg[l.kind]}`} />
                    {l.label}
                  </span>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-7">
              {deadlines.weekdays.map((d) => (
                <div key={d} className="border-b border-line py-2.5 text-center text-[12px] font-semibold tracking-[0.1em] text-ink-3">
                  {d}
                </div>
              ))}
              {Array.from({ length: cells }, (_, i) => {
                const d = i - dow + 1;
                const off = d < 1 || d > days;
                const label = off ? (d < 1 ? prevDays + d : d - days) : d;
                const isToday =
                  !off && today !== null && today.getFullYear() === C.y && today.getMonth() === C.m && today.getDate() === d;
                const col = i % 7;
                return (
                  <div
                    key={`${key}-${i}`}
                    className={`relative min-h-[78px] border-r border-b border-line p-2 text-[13px] tabular-nums max-[760px]:min-h-16 max-[760px]:px-1 max-[760px]:py-1.5 max-[760px]:text-[11px] ${
                      col === 6 ? "border-r-0" : ""
                    } ${off ? "bg-line/30 text-ink-3" : "text-ink-2"}`}
                  >
                    <b className={isToday ? "-mx-[7px] -my-px rounded-full bg-ink px-[7px] py-px text-bg" : ""}>{label}</b>
                    {!off &&
                      C.ev
                        .filter((e) => d >= e.a && d <= e.b)
                        .map((e) => {
                          const isStart = d === e.a || col === 0;
                          const isEnd = d === e.b || col === 6;
                          const showText = d === e.a || col === 0;
                          return (
                            <span
                              key={e.t}
                              title={e.t}
                              className={`absolute top-[34px] flex h-[26px] items-center overflow-visible px-2.5 text-[12px] font-semibold whitespace-nowrap max-[760px]:h-[18px] max-[760px]:px-1 max-[760px]:text-[10px] ${evBg[e.c]} ${
                                isStart ? "left-1.5 z-2 rounded-l-lg" : "left-0 z-1"
                              } ${isEnd ? "right-1.5 rounded-r-lg" : "right-0"} ${showText ? "text-graphite" : "text-transparent"}`}
                            >
                              {e.t}
                            </span>
                          );
                        })}
                  </div>
                );
              })}
            </div>
            <div className="border-t border-line px-[22px] py-3.5 text-[13px] text-ink-3">{deadlines.note}</div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
