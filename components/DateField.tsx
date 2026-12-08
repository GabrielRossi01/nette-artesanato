"use client";

import { useEffect, useRef, useState } from "react";
import { order } from "@/content/site";
import { ArrowLeft, ArrowRight } from "./icons";

const cal = order.calendar;
const pad = (n: number) => String(n).padStart(2, "0");
const toStr = (d: Date) => `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}`;
const today = () => {
  const t = new Date();
  return new Date(t.getFullYear(), t.getMonth(), t.getDate());
};

/** digita só números e as barras entram sozinhas: "24122026" → "24/12/2026" */
function mask(raw: string) {
  const d = raw.replace(/\D/g, "").slice(0, 8);
  if (d.length <= 2) return d;
  if (d.length <= 4) return `${d.slice(0, 2)}/${d.slice(2)}`;
  return `${d.slice(0, 2)}/${d.slice(2, 4)}/${d.slice(4)}`;
}

/** "dd/mm/aaaa" → Date (ou null se não for uma data de verdade) */
function parse(s: string) {
  const m = s.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  if (!m) return null;
  const [d, mo, y] = [+m[1], +m[2] - 1, +m[3]];
  const date = new Date(y, mo, d);
  return date.getFullYear() === y && date.getMonth() === mo && date.getDate() === d ? date : null;
}

/** "" (vazio, ok porque a data é opcional) | "ok" | "invalid" | "past" */
export function checkDate(s: string): "" | "ok" | "invalid" | "past" {
  if (!s) return "";
  const d = parse(s);
  if (!d) return "invalid";
  return d < today() ? "past" : "ok";
}

/**
 * Campo de data no padrão dd/mm/aaaa com um calendário logo abaixo (abre ao focar ou pelo botão).
 * Dias passados ficam desabilitados; escolher um dia preenche o campo e fecha o calendário.
 * Esc fecha só o calendário (não o diálogo).
 */
export function DateField({
  id,
  value,
  onChange,
  error,
  onBlur,
}: {
  id: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  onBlur?: () => void;
}) {
  const [open, setOpen] = useState(false);
  const selected = parse(value);
  const base = selected ?? today();
  const [view, setView] = useState({ y: base.getFullYear(), m: base.getMonth() });
  const wrap = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  // devolver o foco ao campo (depois de escolher um dia ou Esc) não deve reabrir o calendário
  const quiet = useRef(false);
  const refocus = () => {
    quiet.current = true;
    input.current?.focus();
    quiet.current = false;
  };

  // ao abrir, o calendário mostra o mês da data digitada (ou o atual)
  const show = () => {
    const b = parse(value) ?? today();
    setView({ y: b.getFullYear(), m: b.getMonth() });
    setOpen(true);
  };

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => !wrap.current?.contains(e.target as Node) && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);

  const t0 = today();
  const first = new Date(view.y, view.m, 1);
  const lead = first.getDay();
  const days = new Date(view.y, view.m + 1, 0).getDate();
  const atCurrentMonth = view.y === t0.getFullYear() && view.m === t0.getMonth();
  const move = (delta: number) =>
    setView((v) => {
      const d = new Date(v.y, v.m + delta, 1);
      return { y: d.getFullYear(), m: d.getMonth() };
    });

  const pick = (d: Date) => {
    onChange(toStr(d));
    setOpen(false);
    refocus();
  };

  const errId = `${id}-erro`;
  const calId = `${id}-calendario`;

  return (
    <div
      ref={wrap}
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          e.stopPropagation();
          setOpen(false);
          refocus();
        }
      }}
      onBlur={(e) => {
        if (wrap.current?.contains(e.relatedTarget as Node)) return;
        setOpen(false);
        onBlur?.();
      }}
    >
      <div className="relative">
        <input
          ref={input}
          id={id}
          type="text"
          inputMode="numeric"
          autoComplete="off"
          maxLength={10}
          placeholder={order.labels.datePlaceholder}
          value={value}
          onChange={(e) => onChange(mask(e.target.value))}
          onFocus={() => !quiet.current && show()}
          onClick={() => !open && show()}
          aria-invalid={!!error || undefined}
          aria-describedby={error ? errId : undefined}
          className={`w-full rounded-[14px] border-[1.5px] bg-card py-3.5 pr-14 pl-4 text-ink tabular-nums ${error ? "border-danger" : "border-line"}`}
        />
        <button
          type="button"
          aria-label={cal.open}
          aria-expanded={open}
          aria-controls={calId}
          onClick={() => (open ? setOpen(false) : show())}
          className="absolute top-1/2 right-2 grid size-10 -translate-y-1/2 place-items-center rounded-full border-0 bg-transparent text-ink-2 transition-colors duration-160 ease-[ease] hover-fine:bg-ink/6 hover-fine:text-ink"
        >
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3.5" y="5" width="17" height="15" rx="2.5" />
            <path d="M3.5 10h17M8 3v4M16 3v4" />
          </svg>
        </button>
      </div>
      {error && (
        <p id={errId} className="mt-2 mb-0 text-[13px] font-medium text-danger">
          {error}
        </p>
      )}

      {open && (
        <div id={calId} role="group" aria-label={`${cal.months[view.m]} de ${view.y}`} className="mt-2 animate-pane-in rounded-[18px] border border-line bg-card p-3.5">
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              aria-label={cal.prev}
              disabled={atCurrentMonth}
              onClick={() => move(-1)}
              className="grid size-9 place-items-center rounded-full border-0 bg-transparent text-ink transition-colors duration-160 ease-[ease] hover-fine:bg-ink/6 disabled:opacity-30"
            >
              <ArrowLeft size={16} />
            </button>
            <b aria-live="polite" className="font-display text-[16px] font-medium capitalize">
              {cal.months[view.m]} {view.y}
            </b>
            <button
              type="button"
              aria-label={cal.next}
              onClick={() => move(1)}
              className="grid size-9 place-items-center rounded-full border-0 bg-transparent text-ink transition-colors duration-160 ease-[ease] hover-fine:bg-ink/6"
            >
              <ArrowRight size={16} />
            </button>
          </div>
          <div aria-hidden="true" className="mt-2 grid grid-cols-7 text-center text-[12px] font-semibold text-ink-3">
            {cal.weekdays.map((w, i) => (
              <span key={i} className="py-1">
                {w}
              </span>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-y-0.5">
            {Array.from({ length: lead }, (_, i) => (
              <span key={`v${i}`} />
            ))}
            {Array.from({ length: days }, (_, i) => {
              const d = new Date(view.y, view.m, i + 1);
              const past = d < t0;
              const isToday = d.getTime() === t0.getTime();
              const isSel = !!selected && d.getTime() === selected.getTime();
              return (
                <button
                  key={i}
                  type="button"
                  disabled={past}
                  onClick={() => pick(d)}
                  aria-pressed={isSel}
                  aria-current={isToday ? "date" : undefined}
                  aria-label={`${i + 1} de ${cal.months[view.m]} de ${view.y}, ${cal.weekdaysLong[d.getDay()]}`}
                  className={`mx-auto grid size-9 place-items-center rounded-full border-0 text-[14px] tabular-nums transition-[background,transform] duration-160 ease-[ease] active:scale-95 disabled:cursor-not-allowed disabled:opacity-30 ${
                    isSel
                      ? "bg-ink font-semibold text-bg"
                      : `bg-transparent text-ink hover-fine:bg-ink/6 ${isToday ? "font-semibold shadow-[inset_0_0_0_1.5px_var(--blue-deep)]" : ""}`
                  }`}
                >
                  {i + 1}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
