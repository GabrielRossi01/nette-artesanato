import { Reveal } from "./Reveal";
import { Rich } from "./Rich";

/** Cabeçalho de seção: rótulo + título à esquerda, texto (ou controles) à direita. */
export function SecHead({
  eyebrow,
  title,
  lead,
  aside,
  className = "",
  small = false,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  aside?: React.ReactNode;
  className?: string;
  /** h2 menor (56px), como nas seções .feat do protótipo */
  small?: boolean;
}) {
  return (
    <Reveal className={`mb-12 flex items-end justify-between gap-8 max-[760px]:flex-col max-[760px]:items-start ${className}`}>
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h2 className={`mt-4 max-w-[14ch] ${small ? "text-[clamp(34px,4.2vw,56px)]" : "text-[clamp(34px,4.4vw,60px)]"}`}>
          <Rich text={title} />
        </h2>
      </div>
      {lead && <p className="m-0 max-w-[40ch] text-ink-2">{lead}</p>}
      {aside}
    </Reveal>
  );
}
