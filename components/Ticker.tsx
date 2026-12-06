import { ticker } from "@/content/site";

/** Faixa de épocas em loop (duas cópias da lista; anima -50%). */
export function Ticker() {
  const items = [...ticker, ...ticker];
  return (
    <div
      aria-hidden="true"
      className="overflow-hidden border-y border-line py-[18px] whitespace-nowrap [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]"
    >
      <div className="inline-flex animate-ticker">
        {items.map((t, i) => (
          <span
            key={i}
            className="inline-flex items-center gap-7 px-7 font-display text-[15px] font-medium tracking-[0.02em] text-ink-2 after:size-1.5 after:rounded-full after:bg-blue-deep after:content-['']"
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}
