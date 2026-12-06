import { Reveal } from "./Reveal";

/** Cartão de texto (.tile do protótipo). tone="blue" usa o fundo azul da marca. */
export function Tile({
  tone,
  reveal = false,
  i,
  className = "",
  children,
}: {
  tone?: "blue";
  reveal?: boolean;
  i?: number;
  className?: string;
  children: React.ReactNode;
}) {
  const cls = `rounded-[22px] border px-7 py-8 ${
    tone === "blue" ? "border-transparent bg-blue text-on-blue [&_p]:text-steel" : "border-line bg-card [&_p]:text-ink-2"
  } [&_h3]:text-[24px] [&_p]:mt-3 [&_p]:mb-0 [&_p]:text-[15px] ${className}`;
  return reveal ? (
    <Reveal i={i} className={cls}>
      {children}
    </Reveal>
  ) : (
    <div className={cls}>{children}</div>
  );
}

/** Dois blocos lado a lado com valor grande (taxas, 50% + 50%). */
export function Split({ items, className = "mt-[18px]" }: { items: readonly { value: string; label: string }[]; className?: string }) {
  return (
    <div className={`flex gap-2.5 ${className}`}>
      {items.map((s, k) => (
        <div key={k} className="flex-1 rounded-[14px] bg-ink/5 p-4 text-center">
          <strong className="block font-display text-[28px] font-medium tracking-[-0.02em]">{s.value}</strong>
          <span className="text-[13px] text-ink-2">{s.label}</span>
        </div>
      ))}
    </div>
  );
}
