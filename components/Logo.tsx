/** Marca "n" da Nette (arco + ponto), como no protótipo. */
export function LogoMark({
  size,
  strokeWidth = 28,
  dotR = 17,
  stroke = "#2B2626",
  dot = "#fff",
  className,
}: {
  size?: number;
  strokeWidth?: number;
  dotR?: number;
  stroke?: string;
  dot?: string;
  className?: string;
}) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="10.5 -1.5 200 200" className={className}>
      <path d="M62 150V98a38 38 0 0 1 76 0V150" fill="none" stroke={stroke} strokeWidth={strokeWidth} strokeLinecap="round" />
      <circle cx="156" cy="50" r={dotR} fill={dot} />
    </svg>
  );
}
