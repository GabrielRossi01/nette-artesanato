import type { CSSProperties } from "react";
import s from "./SubscriptionCard.module.css";

/**
 * Card ilustrado da seção "Assinatura floral" (proposta 2 · Hora marcada).
 * Substitui o card com a colagem de fotos dos arranjos. É decorativo:
 * os detalhes da assinatura continuam no texto da seção.
 */

// As 12 "horas" do relógio, a partir do 12, em sentido horário.
const HORAS = [
  { x: 304, y: 120, r: 24, petal: "#E39E90", center: "#C97F72" },
  { x: 392, y: 144, r: 18, petal: "#9FB8D0", center: "#C97F72" },
  { x: 456, y: 208, r: 18, petal: "#E9C46A", center: "#B5802F" },
  { x: 480, y: 296, r: 24, petal: "#A7B39F", center: "#C97F72" },
  { x: 456, y: 384, r: 18, petal: "#E39E90", center: "#C97F72" },
  { x: 392, y: 448, r: 18, petal: "#9FB8D0", center: "#C97F72" },
  { x: 304, y: 472, r: 24, petal: "#E9C46A", center: "#B5802F" },
  { x: 216, y: 448, r: 18, petal: "#A7B39F", center: "#C97F72" },
  { x: 152, y: 384, r: 18, petal: "#E39E90", center: "#C97F72" },
  { x: 128, y: 296, r: 24, petal: "#9FB8D0", center: "#C97F72" },
  { x: 152, y: 208, r: 18, petal: "#E9C46A", center: "#B5802F" },
  { x: 216, y: 144, r: 18, petal: "#A7B39F", center: "#C97F72" },
];

const STAR = "M12 0L14 10L24 12L14 14L12 24L10 14L0 12L10 10Z";

function Margarida({ x, y, r, petal, center, i }: { x: number; y: number; r: number; petal: string; center: string; i: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className={s.mark} style={{ animationDelay: `${i}s` } as CSSProperties}>
        {Array.from({ length: 10 }, (_, k) => (
          <ellipse key={k} cx="0" cy={-r * 0.55} rx={r * 0.24} ry={r * 0.5} fill={petal} transform={`rotate(${k * 36})`} />
        ))}
        <circle r={r * 0.32} fill={center} />
      </g>
    </g>
  );
}

export function SubscriptionCard({ className = "" }: { className?: string }) {
  return (
    <div className={`${s.card} ${className}`}>
      <svg
        className={s.svg}
        viewBox="0 0 608 760"
        role="img"
        aria-label="Relógio de flores: flores frescas entregues com hora marcada"
      >
        <defs>
          <filter id="sc-grain">
            <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} stitchTiles="stitch" />
            <feColorMatrix values="0 0 0 0 .5  0 0 0 0 .5  0 0 0 0 .5  0 0 0 .55 0" />
          </filter>
        </defs>

        <rect className={s.bg} width="608" height="760" />

        {/* mostrador */}
        <circle className={s.face} cx="304" cy="296" r="222" strokeWidth="2" />
        <circle cx="304" cy="296" r="206" fill="none" stroke="#2B2626" strokeWidth="1" strokeDasharray="2 10" opacity="0.35" />

        {/* horas em flor */}
        {HORAS.map((h, i) => (
          <Margarida key={i} i={i} {...h} />
        ))}

        {/* ponteiro das horas (parado nas 9) */}
        <path d="M304 296L212 302" stroke="#2B2626" strokeWidth="10" strokeLinecap="round" />

        {/* ponteiro dos minutos, com folhas na ponta */}
        <g className={s.hand}>
          <path d="M304 314V156" stroke="#2B2626" strokeWidth="5" strokeLinecap="round" />
          <ellipse cx="313" cy="168" rx="14" ry="5" fill="#4E7A55" transform="rotate(-60 313 168)" />
          <ellipse cx="295" cy="184" rx="14" ry="5" fill="#6F9470" transform="rotate(60 295 184)" />
        </g>
        <circle cx="304" cy="296" r="12" fill="#C8323F" />
        <circle cx="304" cy="296" r="4" fill="#E9C46A" />

        {/* texto */}
        <text className={s.eyebrow} x="36" y="607">ASSINATURA FLORAL</text>
        <text className={s.title} x="36" y="660">Flores frescas,</text>
        <text className={`${s.title} ${s.titleSerif}`} x="36" y="706">com hora marcada.</text>

        {/* brilhos */}
        <g transform="translate(46 60) scale(0.58)"><path className={`${s.star1} ${s.twinkle}`} d={STAR} /></g>
        <g transform="translate(548 520) scale(0.5)"><path className={`${s.star2} ${s.twinkle} ${s.twinkleLate}`} d={STAR} /></g>

        {/* textura de arte digital */}
        <rect className={s.grain} width="608" height="760" filter="url(#sc-grain)" />
      </svg>
    </div>
  );
}
