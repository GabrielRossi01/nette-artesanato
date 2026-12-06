/** Ícones de traço usados no protótipo (24×24, currentColor). */
type P = { size?: number; className?: string };

export function ArrowRight({ size = 14, strokeWidth = 2.2, className }: P & { strokeWidth?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function ArrowLeft({ size = 18, className }: P) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M19 12H5M11 18l-6-6 6-6" />
    </svg>
  );
}

export function ArrowUpRight({ size = 20, className }: P) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M7 17L17 7M8 7h9v9" />
    </svg>
  );
}

export function ChatBubble({ size = 22, strokeWidth = 1.8, className }: P & { strokeWidth?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M21 12a8.5 8.5 0 0 1-12.6 7.4L3 21l1.6-5.2A8.5 8.5 0 1 1 21 12z" />
    </svg>
  );
}

export function Check({ className }: P) {
  return (
    <svg aria-hidden="true" width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M5 12l5 5L20 7" />
    </svg>
  );
}

export function Circle({ className }: P) {
  return (
    <svg aria-hidden="true" width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" className={className}>
      <circle cx="12" cy="12" r="8" />
    </svg>
  );
}

/** ícones dos cartões "em breve" das coleções */
export function SoonIcon({ name }: { name: "egg" | "basket" | "gift" }) {
  const common = { "aria-hidden": true, width: 40, height: 40, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round" as const };
  if (name === "egg")
    return (
      <svg {...common}>
        <path d="M12 3c-3.5 0-6 4-6 9a6 6 0 0 0 12 0c0-5-2.5-9-6-9z" />
        <path d="M6.5 11h11M7.5 15h9" />
      </svg>
    );
  if (name === "basket")
    return (
      <svg {...common} strokeLinejoin="round">
        <path d="M3 6h18l-2 4H5zM5 10l2 10h10l2-10" />
        <path d="M9 14h6" />
      </svg>
    );
  return (
    <svg {...common} strokeLinejoin="round">
      <path d="M20 12v8H4v-8M2 7h20v5H2zM12 7v13" />
      <path d="M12 7c-2-3-6-3-6 0 0 2 6 0 6 0zm0 0c2-3 6-3 6 0 0 2-6 0-6 0z" />
    </svg>
  );
}

export function Bank({ className }: P) {
  return (
    <svg aria-hidden="true" width={26} height={26} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M12 3l9 4.5H3zM5 9v8M10 9v8M14 9v8M19 9v8M3 20h18" />
    </svg>
  );
}

export function Pix({ className }: P) {
  return (
    <svg aria-hidden="true" width={26} height={26} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinejoin="round" className={className}>
      <path d="M12 3l4 4-4 4-4-4zM12 13l4 4-4 4-4-4zM3 12l4-4 4 4-4 4zM13 12l4-4 4 4-4 4z" />
    </svg>
  );
}

/** ícones 16px do rodapé (traço 2) */
const f = { "aria-hidden": true, width: 16, height: 16, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
export const FooterIcon = {
  chat: (c?: string) => (
    <svg {...f} className={c}><path d="M21 12a8.5 8.5 0 0 1-12.6 7.4L3 21l1.6-5.2A8.5 8.5 0 1 1 21 12z" /></svg>
  ),
  mail: (c?: string) => (
    <svg {...f} className={c}><path d="M4 4h16v16H4z" /><path d="M4 7l8 6 8-6" /></svg>
  ),
  pin: (c?: string) => (
    <svg {...f} className={c}><path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z" /><circle cx="12" cy="10" r="2.5" /></svg>
  ),
  clock: (c?: string) => (
    <svg {...f} className={c}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
  ),
  check: (c?: string) => (
    <svg {...f} className={c}><path d="M5 12l5 5L20 7" /></svg>
  ),
  truck: (c?: string) => (
    <svg {...f} className={c}><path d="M3 7h13v10H3zM16 10h4l1 3v4h-5z" /><circle cx="7" cy="18" r="1.5" /><circle cx="18" cy="18" r="1.5" /></svg>
  ),
  calendar: (c?: string) => (
    <svg {...f} className={c}><rect x="3" y="5" width="18" height="16" rx="3" /><path d="M3 10h18M8 3v4M16 3v4" /></svg>
  ),
  vase: (c?: string) => (
    <svg {...f} className={c}><path d="M8 21h8M12 17v4M5 3h14v6a7 7 0 0 1-14 0z" /></svg>
  ),
  instagram: (c?: string) => (
    <svg {...f} className={c}><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" /></svg>
  ),
};

export function Close({ className }: P) {
  return (
    <svg aria-hidden="true" width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" className={className}>
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}
