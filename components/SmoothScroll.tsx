"use client";

import Lenis from "lenis";
import { useEffect } from "react";
import { registerLenis } from "@/lib/scroll-lock";

/**
 * Rolagem suave em toda a página (Lenis), inclusive nos links âncora do menu.
 * Desligada com movimento reduzido. Overlays pausam pelo lib/scroll-lock.
 */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const l = new Lenis({
      autoRaf: true,
      lerp: 0.1,
      anchors: true, // a[href^="#"] rolam suave; o scroll-padding-top do CSS deixa espaço para o cabeçalho
      allowNestedScroll: true,
    });
    registerLenis(l);
    return () => {
      registerLenis(null);
      l.destroy();
    };
  }, []);

  return null;
}
