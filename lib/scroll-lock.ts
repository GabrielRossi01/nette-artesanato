import type Lenis from "lenis";

/**
 * Trava a rolagem da página enquanto algo cobre a tela (diálogo de pedido, galeria ampliada, menu do celular).
 * Usa um contador, então dois bloqueios ao mesmo tempo não se atrapalham. Também pausa o Lenis (smooth scroll).
 */
let lenis: Lenis | null = null;
let locks = 0;

export function registerLenis(l: Lenis | null) {
  lenis = l;
  if (l && locks > 0) l.stop();
}

export function lockScroll() {
  locks += 1;
  if (locks === 1) {
    document.documentElement.style.overflow = "hidden"; // no html (não no body), senão o cabeçalho sticky perde a referência
    lenis?.stop();
  }
}

export function unlockScroll() {
  locks = Math.max(0, locks - 1);
  if (locks === 0) {
    document.documentElement.style.overflow = "";
    lenis?.start();
  }
}

/** Rola até uma âncora ("#galeria") parando abaixo do cabeçalho flutuante; usado pelo menu do celular. */
export function scrollToHash(hash: string) {
  const el = document.querySelector<HTMLElement>(hash);
  if (!el) return;
  history.replaceState(null, "", hash);
  if (lenis) lenis.scrollTo(el); // o Lenis já respeita o scroll-padding-top do html
  else {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  }
}
