import s from "./PaymentCard.module.css";

/**
 * Card ilustrado da seção "Formas de pagamento" (proposta B3 · Laço).
 * Substitui o card com a foto da flor. É decorativo: os detalhes do
 * pagamento continuam no texto da seção.
 */
export function PaymentCard({ className = "" }: { className?: string }) {
  const star = "M12 0L14 10L24 12L14 14L12 24L10 14L0 12L10 10Z";
  return (
    <div className={`${s.card} ${className}`}>
      <svg
        className={s.svg}
        viewBox="0 0 608 260"
        role="img"
        aria-label="Presente embrulhado com laço e etiqueta: 50% no pedido e 50% na entrega"
      >
        <defs>
          <filter id="pc-grain">
            <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} stitchTiles="stitch" />
            <feColorMatrix values="0 0 0 0 .5  0 0 0 0 .5  0 0 0 0 .5  0 0 0 .55 0" />
          </filter>
        </defs>

        <rect className={s.bg} width="608" height="260" />

        {/* fita do embrulho */}
        <rect className={s.ribbon} x="0" y="64" width="608" height="30" opacity="0.55" />
        <rect className={s.ribbon} x="428" y="0" width="36" height="260" />

        {/* texto */}
        <text className={s.eyebrow} x="30" y="139">PAGAMENTO</text>
        <text className={s.title} x="30" y="181">Metade agora,</text>
        <text className={`${s.title} ${s.titleSerif}`} x="30" y="220">metade depois.</text>

        {/* laço */}
        <g transform="translate(376 34)">
          <g className={s.loopLeft}>
            <path className={s.ribbon} d="M70 45C52 14 10 10 14 40C10 70 52 70 70 45Z" />
            <path className={s.ribbonLine} d="M60 42C48 26 28 26 26 38" strokeWidth="3" strokeLinecap="round" />
          </g>
          <g className={s.loopRight}>
            <path className={s.ribbon} d="M70 45C88 14 130 10 126 40C130 70 88 70 70 45Z" />
            <path className={s.ribbonLine} d="M80 42C92 26 112 26 114 38" strokeWidth="3" strokeLinecap="round" />
          </g>
          <rect className={s.ribbonDeep} x="58" y="33" width="24" height="24" rx="8" />
        </g>

        {/* etiqueta pendurada no laço */}
        <g className={s.swing}>
          <g transform="translate(330 74)">
            <path className={s.ribbonLine} d="M116 4C116 30 70 44 50 92" strokeWidth="2" strokeLinecap="round" />
            <g transform="translate(0 40) rotate(-6 120 64)">
              <path className={s.tag} d="M50 14H206A14 14 0 0 1 220 28V100A14 14 0 0 1 206 114H50L14 64Z" stroke="rgba(43,38,38,0.12)" strokeWidth="1.5" />
              <circle className={s.hole} cx="44" cy="64" r="7" />
              <path d="M76 30H206M76 98H206" stroke="#C8323F" strokeWidth="2" strokeDasharray="4 5" opacity="0.5" />
              <text className={s.tagText} x="140" y="70" textAnchor="middle">50% + 50%</text>
              <text className={s.tagSmall} x="140" y="90" textAnchor="middle">PEDIDO · ENTREGA</text>
            </g>
          </g>
        </g>

        {/* brilhos */}
        <g transform="translate(300 210) scale(0.42)"><path className={`${s.star1} ${s.twinkle}`} d={star} /></g>
        <g transform="translate(580 140) scale(0.5)"><path className={`${s.star2} ${s.twinkle} ${s.twinkleLate}`} d={star} /></g>

        {/* textura de arte digital */}
        <rect className={s.grain} width="608" height="260" filter="url(#pc-grain)" />
      </svg>
    </div>
  );
}
