"use client";

import { createContext, useCallback, useContext, useState } from "react";

/** preset no formato "Época|Tipo", igual ao data-preset do protótipo */
type OrderState = { open: boolean; preset?: string; nonce: number };
type OrderCtx = OrderState & { openOrder: (preset?: string) => void; closeOrder: () => void };

const Ctx = createContext<OrderCtx | null>(null);

export function OrderProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<OrderState>({ open: false, nonce: 0 });
  const openOrder = useCallback((preset?: string) => setState((s) => ({ open: true, preset, nonce: s.nonce + 1 })), []);
  const closeOrder = useCallback(() => setState((s) => ({ ...s, open: false })), []);
  return <Ctx.Provider value={{ ...state, openOrder, closeOrder }}>{children}</Ctx.Provider>;
}

export function useOrder() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useOrder precisa estar dentro de <OrderProvider>");
  return ctx;
}

/** botão que abre o diálogo de pedido (equivale a [data-open-order]) */
export function OrderButton({
  preset,
  className = "btn",
  children,
  style,
}: {
  preset?: string;
  className?: string;
  children: React.ReactNode;
  style?: React.CSSProperties;
}) {
  const { openOrder } = useOrder();
  return (
    <button type="button" className={className} style={style} onClick={() => openOrder(preset)}>
      {children}
    </button>
  );
}
