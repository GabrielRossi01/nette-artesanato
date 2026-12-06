import type { ComponentPropsWithRef } from "react";

type Tag = "div" | "a" | "article" | "p" | "section";

/**
 * Revelação no scroll (uma vez), como .reveal do protótipo: opacidade + translateY(14px), 700ms ease-out forte.
 * O elemento sai do servidor visível; o RevealObserver (um só, no cliente) esconde o que está abaixo da dobra
 * e revela ao entrar na tela. `i` é a posição entre irmãos: atraso 0 / 75 / 120 / 135 ms (fórmula do protótipo).
 */
export function Reveal<T extends Tag = "div">({ as, i = 0, style, ...props }: { as?: T; i?: number } & ComponentPropsWithRef<T>) {
  const Comp = (as ?? "div") as React.ElementType;
  const delay = Math.min(i, 3) * (90 - i * 15);
  return <Comp data-reveal="" style={{ ...(style as object), "--d": `${delay}ms` }} {...props} />;
}
