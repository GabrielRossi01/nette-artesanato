"use client";

import dynamic from "next/dynamic";
import { useEffect } from "react";
import { useOrder } from "./OrderContext";

const load = () => import("./OrderDialog").then((m) => m.OrderDialog);
const OrderDialog = dynamic(load, { ssr: false });

/**
 * O diálogo (e o motion/react) só são baixados na primeira interação da pessoa com a página em "Encomendar",
 * para não pesar na carga inicial.
 */
export function OrderDialogMount() {
  const { nonce } = useOrder();
  // pré-carrega no primeiro sinal de interação (antes do clique), fora da carga inicial
  useEffect(() => {
    const events = ["pointerover", "touchstart", "keydown"] as const;
    const go = () => {
      events.forEach((e) => window.removeEventListener(e, go));
      void load();
    };
    events.forEach((e) => window.addEventListener(e, go, { once: true, passive: true }));
    return () => events.forEach((e) => window.removeEventListener(e, go));
  }, []);
  return nonce > 0 ? <OrderDialog /> : null;
}
