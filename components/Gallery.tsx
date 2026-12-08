"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { gallery, type GalleryKind, type Tone } from "@/content/site";
import { lockScroll, unlockScroll } from "@/lib/scroll-lock";
import { ArrowLeft, ArrowRight, ArrowUpRight, Close } from "./icons";
import { OrderButton } from "./OrderContext";
import { Reveal } from "./Reveal";
import { SecHead } from "./SecHead";

const toneBg: Record<Tone, string> = { blue: "bg-blue", rose: "bg-rose", sage: "bg-sage", sand: "bg-sand" };
type Item = (typeof gallery.items)[number];

/** proporção da moldura no mosaico: fotos usam a própria; recortes ganham moldura vertical (ou larga, se a peça for larga) */
function frameAspect(it: Item) {
  if (it.fit === "cover") return `${it.image.width} / ${it.image.height}`;
  return it.image.width / it.image.height > 1.6 ? "4 / 3" : "4 / 5";
}

function Picture({ it, sizes, big = false }: { it: Item; sizes: string; big?: boolean }) {
  return it.fit === "cover" ? (
    <Image {...it.image} sizes={sizes} className={big ? "h-auto max-h-[68dvh] w-auto max-w-full rounded-[20px] object-contain" : "size-full object-cover"} />
  ) : (
    <Image
      {...it.image}
      sizes={sizes}
      className={`relative z-1 object-contain drop-shadow-[0_16px_20px_rgba(0,0,0,.18)] ${big ? "h-auto max-h-[56dvh] w-auto max-w-full" : "max-h-[84%] max-w-[78%]"}`}
    />
  );
}

/**
 * Galeria: filtros com contagem, mosaico (colunas) e visualização ampliada com setas, teclado e arrasto.
 * Filtros sem fotos mostram um aviso com chamada para encomendar.
 */
export function Gallery() {
  const [filter, setFilter] = useState<"all" | GalleryKind>("all");
  const [open, setOpen] = useState<number | null>(null);

  const list = useMemo(() => (filter === "all" ? gallery.items : gallery.items.filter((g) => g.s === filter)), [filter]);
  const count = (k: "all" | GalleryKind) => (k === "all" ? gallery.items.length : gallery.items.filter((g) => g.s === k).length);
  const emptyLabel = gallery.filters.find((f) => f.key === filter)?.label;

  return (
    <section id="galeria" className="sec">
      <div className="wrap">
        <SecHead eyebrow={gallery.eyebrow} title={gallery.title} lead={gallery.lead} />
        <Reveal i={1}>
          <div
            role="group"
            aria-label={gallery.filtersLabel}
            className="-mx-6 mb-8 flex gap-1.5 overflow-x-auto px-6 pb-1 [scrollbar-width:none] min-[761px]:mx-0 min-[761px]:flex-wrap min-[761px]:px-0"
          >
            {gallery.filters.map((f) => (
              <button
                key={f.key}
                type="button"
                aria-pressed={filter === f.key}
                onClick={() => setFilter(f.key)}
                className="inline-flex shrink-0 items-center gap-2 rounded-full border-[1.5px] border-line bg-transparent py-[9px] pr-2.5 pl-3.5 font-display text-[14px] font-medium transition-[transform,background,border-color] duration-160 ease-[var(--ease-out),ease,ease] active:scale-[0.96] aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-bg"
              >
                {f.label}
                <span className="min-w-[22px] rounded-full bg-ink/8 px-1.5 py-0.5 text-center text-[11px] font-semibold tabular-nums">
                  {count(f.key)}
                </span>
              </button>
            ))}
          </div>

          {list.length === 0 ? (
            <div key={filter} className="grid animate-pane-in place-items-center rounded-[28px] border border-dashed border-line px-6 py-20 text-center">
              <span className="eyebrow">{emptyLabel}</span>
              <h3 className="mt-3 text-[28px]">{gallery.empty.title}</h3>
              <p className="mt-2 mb-6 max-w-[40ch] text-ink-2">{gallery.empty.text}</p>
              <OrderButton className="btn">{gallery.empty.cta}</OrderButton>
            </div>
          ) : (
            <ul key={filter} className="m-0 animate-pane-in list-none columns-4 gap-4 p-0 max-[1100px]:columns-3 max-[760px]:columns-2 max-[760px]:gap-3">
              {list.map((it, k) => (
                <li key={it.image.src} className="mb-4 break-inside-avoid max-[760px]:mb-3">
                  <button
                    type="button"
                    onClick={() => setOpen(k)}
                    aria-label={`${gallery.viewer.open}: ${it.label}`}
                    className="glass group relative block w-full overflow-hidden rounded-[24px] p-2 text-left transition-transform duration-160 ease-out active:scale-[0.98] max-[760px]:rounded-[20px] max-[760px]:p-1.5"
                  >
                    <span className={`relative grid place-items-center overflow-hidden rounded-[17px] max-[760px]:rounded-[15px] ${it.fit === "cover" ? "z-3" : ""}`} style={{ aspectRatio: frameAspect(it) }}>
                      {it.fit === "contain" && <span aria-hidden="true" className="liquid-glow inset-[10%]!" data-tone={it.tone === "sand" ? "secas" : undefined} />}
                      <span className="absolute inset-0 grid place-items-center transition-transform duration-700 ease-[var(--ease-out)] group-hover-fine:scale-[1.04]">
                        <Picture it={it} sizes="(max-width: 760px) 50vw, (max-width: 1100px) 33vw, 310px" />
                      </span>
                    </span>
                    <span className="flex items-center justify-between gap-2 px-2 pt-2.5 pb-1.5 max-[760px]:px-1.5 max-[760px]:pt-2 max-[760px]:pb-1">
                      <span className="text-[13px] leading-tight font-semibold max-[760px]:text-[12px]">{it.label}</span>
                      <ArrowUpRight size={16} className="shrink-0 text-ink-3 transition-transform duration-300 ease-[var(--ease-out)] group-hover-fine:translate-x-0.5 group-hover-fine:-translate-y-0.5 group-hover-fine:text-ink max-[760px]:hidden" />
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </Reveal>
      </div>
      {open !== null && <Viewer items={list} index={open} onIndex={setOpen} onClose={() => setOpen(null)} />}
    </section>
  );
}

/** Foto ampliada: Esc fecha, ←/→ navegam, arrastar para os lados troca de foto no celular. */
function Viewer({ items, index, onIndex, onClose }: { items: readonly Item[]; index: number; onIndex: (i: number) => void; onClose: () => void }) {
  const it = items[index];
  const closeBtn = useRef<HTMLButtonElement>(null);
  const startX = useRef<number | null>(null);
  const go = useCallback((d: number) => onIndex((index + d + items.length) % items.length), [index, items.length, onIndex]);

  useEffect(() => {
    const last = document.activeElement as HTMLElement | null;
    lockScroll();
    closeBtn.current?.focus();
    return () => {
      unlockScroll();
      last?.focus();
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, onClose]);

  const navBtn =
    "grid size-12 shrink-0 place-items-center rounded-full border border-paper/25 bg-paper/10 text-paper backdrop-blur-md transition-[transform,background] duration-160 ease-out active:scale-95 hover-fine:bg-paper/20";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={it.label}
      data-lenis-prevent
      className="fixed inset-0 z-50 flex animate-fade touch-pan-y flex-col bg-[rgba(20,18,18,.92)] backdrop-blur-[8px]"
      onClick={(e) => e.target === e.currentTarget && onClose()}
      onTouchStart={(e) => (startX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (startX.current === null) return;
        const dx = e.changedTouches[0].clientX - startX.current;
        startX.current = null;
        if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
      }}
    >
      <div className="flex items-center justify-between gap-4 px-5 py-4 text-paper">
        <span className="text-[14px] tabular-nums opacity-75">
          {index + 1} {gallery.viewer.of} {items.length}
        </span>
        <button ref={closeBtn} type="button" aria-label={gallery.viewer.close} onClick={onClose} className={navBtn}>
          <Close />
        </button>
      </div>
      <div className="flex min-h-0 flex-1 items-center justify-center gap-4 px-4 pb-4" onClick={(e) => e.target === e.currentTarget && onClose()}>
        <button type="button" aria-label={gallery.viewer.prev} onClick={() => go(-1)} className={`${navBtn} max-[760px]:hidden`}>
          <ArrowLeft />
        </button>
        <figure key={it.image.src} className="m-0 flex h-full max-h-[min(80dvh,900px)] min-w-0 flex-1 animate-pane-in flex-col items-center justify-center gap-4">
          <div
            className={`flex min-h-0 w-full flex-1 items-center justify-center ${
              it.fit === "contain" ? `max-w-[640px] rounded-[24px] p-[6%] ${toneBg[it.tone ?? "blue"]}` : ""
            }`}
          >
            <Picture it={it} sizes="(max-width: 760px) 100vw, 900px" big />
          </div>
          <figcaption className="text-center font-display text-[18px] text-paper">{it.label}</figcaption>
        </figure>
        <button type="button" aria-label={gallery.viewer.next} onClick={() => go(1)} className={`${navBtn} max-[760px]:hidden`}>
          <ArrowRight />
        </button>
      </div>
      {/* no celular as setas ficam embaixo, ao alcance do polegar */}
      <div className="flex justify-center gap-3 pb-6 min-[761px]:hidden">
        <button type="button" aria-label={gallery.viewer.prev} onClick={() => go(-1)} className={navBtn}>
          <ArrowLeft />
        </button>
        <button type="button" aria-label={gallery.viewer.next} onClick={() => go(1)} className={navBtn}>
          <ArrowRight />
        </button>
      </div>
    </div>
  );
}
