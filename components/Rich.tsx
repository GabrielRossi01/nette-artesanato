import { Fragment } from "react";
import { splitEm } from "@/content/site";

/** Renderiza "antes *itálico* depois" com <em> (Instrument Serif itálico via estilos base de h1/h2). */
export function Rich({ text }: { text: string }) {
  return (
    <>
      {splitEm(text).map((p, i) => (p.em ? <em key={i}>{p.text}</em> : <Fragment key={i}>{p.text}</Fragment>))}
    </>
  );
}
