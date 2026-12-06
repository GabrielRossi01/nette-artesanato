"use client";

import Lenis from "lenis";
import { useEffect, useRef } from "react";
import { useOrder } from "./OrderContext";

/**
 * Rolagem suave em toda a página (Lenis), inclusive nos links âncora do menu.
 * Desligada com movimento reduzido. Pausa enquanto o diálogo de pedido está aberto.
 */
export function SmoothScroll() {
  const lenis = useRef<Lenis | null>(null);
  const { open } = useOrder();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const l = new Lenis({
      autoRaf: true,
      lerp: 0.1,
      anchors: true, // a[href^="#"] rolam suave até a seção
      allowNestedScroll: true, // trilho de coleções e diálogo continuam rolando por dentro
    });
    lenis.current = l;
    return () => {
      l.destroy();
      lenis.current = null;
    };
  }, []);

  useEffect(() => {
    if (open) lenis.current?.stop();
    else lenis.current?.start();
  }, [open]);

  return null;
}
