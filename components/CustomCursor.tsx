"use client";

import { useEffect, useRef } from "react";

const CLICKABLE = "a, button, summary, label, select, [role='tab'], [role='button']";
const TEXT = "input:not([type='date']):not([type='number']), textarea";

/**
 * Cursor da marca: ponto que acompanha o mouse exatamente + anel que segue com suavização.
 * Só em dispositivos com mouse (hover + pointer fine). Com movimento reduzido, o anel não tem atraso.
 * O loop de animação só roda enquanto o anel ainda está chegando ao ponto.
 */
export function CustomCursor() {
  const wrap = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!fine.matches) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const root = document.documentElement;
    const box = wrap.current!;
    root.classList.add("has-cursor");

    let x = -100, y = -100, rx = -100, ry = -100, raf = 0;
    const place = (el: HTMLElement, px: number, py: number) => (el.style.transform = `translate3d(${px}px,${py}px,0)`);

    const tick = () => {
      rx += (x - rx) * 0.2;
      ry += (y - ry) * 0.2;
      if (Math.abs(x - rx) < 0.1 && Math.abs(y - ry) < 0.1) {
        rx = x;
        ry = y;
        raf = 0;
      } else raf = requestAnimationFrame(tick);
      place(ring.current!, rx, ry);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x = e.clientX;
      y = e.clientY;
      if (!box.classList.contains("cursor-on")) {
        // primeira aparição: o anel nasce no lugar, sem vir voando do canto
        rx = x;
        ry = y;
        box.classList.add("cursor-on");
      }
      place(dot.current!, x, y);
      if (reduce) {
        rx = x;
        ry = y;
        place(ring.current!, rx, ry);
      } else if (!raf) raf = requestAnimationFrame(tick);
    };
    const onOver = (e: PointerEvent) => {
      const t = e.target as Element;
      box.classList.toggle("cursor-hover", !!t.closest?.(CLICKABLE));
      box.classList.toggle("cursor-text", !!t.closest?.(TEXT));
    };
    const onDown = () => box.classList.add("cursor-down");
    const onUp = () => box.classList.remove("cursor-down");
    const onLeave = () => box.classList.remove("cursor-on");

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerover", onOver, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    window.addEventListener("blur", onLeave);

    return () => {
      cancelAnimationFrame(raf);
      root.classList.remove("has-cursor");
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerover", onOver);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("blur", onLeave);
    };
  }, []);

  return (
    <div ref={wrap} aria-hidden="true">
      <div ref={ring} className="cursor-ring">
        <i />
      </div>
      <div ref={dot} className="cursor-dot">
        <i />
      </div>
    </div>
  );
}
