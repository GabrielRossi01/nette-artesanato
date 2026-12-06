"use client";

import { useEffect } from "react";

/** Esconde os [data-reveal] abaixo da primeira tela e revela cada um ao entrar na viewport (uma vez). */
export function RevealObserver() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    const vh0 = window.innerHeight;
    const io = new IntersectionObserver(
      (entries) => {
        for (const en of entries) {
          if (!en.isIntersecting) continue;
          const el = en.target as HTMLElement;
          requestAnimationFrame(() => el.classList.remove("pending"));
          io.unobserve(el);
        }
      },
      // margem enorme no topo: o que já passou por cima da tela (rolagem rápida, link do menu) também é revelado
      { rootMargin: "100000px 0px -8% 0px", threshold: 0.08 },
    );
    document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
      if (el.getBoundingClientRect().top > vh0 * 0.92) {
        el.classList.add("pending");
        io.observe(el);
      }
    });
    return () => io.disconnect();
  }, []);
  return null;
}
