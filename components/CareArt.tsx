import { useId } from "react";

export type CareScene = "lugar" | "ar" | "corte" | "agua" | "petalas";

/**
 * Ilustrações 3D (SVG) dos passos de cuidados: volume com degradês, reflexos e sombra no chão,
 * na mesma linguagem do Vase3D. As partes com data-anim só se movem quando o passo está ativo
 * (ver .care-step[data-state="active"] em globals.css) e nunca com prefers-reduced-motion.
 */
export function CareArt({ scene }: { scene: CareScene }) {
  const p = useId().replace(/:/g, "");
  const u = (n: string) => `url(#${p}${n})`;
  return (
    <svg viewBox="0 0 240 200" aria-hidden="true" className="care-art size-full">
      <defs>
        <radialGradient id={`${p}shadow`}>
          <stop offset="0" stopColor="#2b2626" stopOpacity=".22" />
          <stop offset="1" stopColor="#2b2626" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${p}glass`} x1="0" x2="1">
          <stop offset="0" stopColor="#9fb8d0" stopOpacity=".75" />
          <stop offset=".22" stopColor="#ffffff" stopOpacity=".45" />
          <stop offset=".6" stopColor="#cbdcec" stopOpacity=".35" />
          <stop offset="1" stopColor="#7f9bb5" stopOpacity=".8" />
        </linearGradient>
        <linearGradient id={`${p}water`} x1="0" x2="1">
          <stop offset="0" stopColor="#9fb8d0" stopOpacity=".7" />
          <stop offset=".5" stopColor="#cbdcec" stopOpacity=".55" />
          <stop offset="1" stopColor="#7f9bb5" stopOpacity=".85" />
        </linearGradient>
        <radialGradient id={`${p}rose`} cx=".35" cy=".3" r=".75">
          <stop offset="0" stopColor="#fde9e4" />
          <stop offset=".45" stopColor="#f2c4ba" />
          <stop offset="1" stopColor="#d98a7a" />
        </radialGradient>
        <radialGradient id={`${p}wilt`} cx=".35" cy=".3" r=".75">
          <stop offset="0" stopColor="#ead7c4" />
          <stop offset=".5" stopColor="#c9a58c" />
          <stop offset="1" stopColor="#94735c" />
        </radialGradient>
        <linearGradient id={`${p}leaf`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#b5c9a8" />
          <stop offset="1" stopColor="#6b8a63" />
        </linearGradient>
        <linearGradient id={`${p}stem`} x1="0" x2="1">
          <stop offset="0" stopColor="#6b8a63" />
          <stop offset=".45" stopColor="#b2cba3" />
          <stop offset="1" stopColor="#5f7d58" />
        </linearGradient>
        <radialGradient id={`${p}sun`} cx=".4" cy=".35" r=".7">
          <stop offset="0" stopColor="#fff6d8" />
          <stop offset=".5" stopColor="#f6d58a" />
          <stop offset="1" stopColor="#e9b457" />
        </radialGradient>
        <linearGradient id={`${p}white`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#e3e9ef" />
        </linearGradient>
        <linearGradient id={`${p}sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e9f1f8" />
          <stop offset="1" stopColor="#cbdcec" />
        </linearGradient>
        <linearGradient id={`${p}sand`} x1="0" x2="1">
          <stop offset="0" stopColor="#efe5da" />
          <stop offset=".5" stopColor="#f8f2ec" />
          <stop offset="1" stopColor="#d7c6b4" />
        </linearGradient>
        <linearGradient id={`${p}metal`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f4f7fa" />
          <stop offset=".5" stopColor="#c3cfdb" />
          <stop offset="1" stopColor="#8a9db0" />
        </linearGradient>
        <linearGradient id={`${p}sage`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#c9d3c1" />
          <stop offset="1" stopColor="#8fa882" />
        </linearGradient>
      </defs>

      {/* chão */}
      <ellipse cx="120" cy="178" rx="104" ry="12" fill="#ffffff" opacity=".35" />

      {scene === "lugar" && (
        <>
          {/* janela com sol, a luz cai longe do arranjo */}
          <path d="M30 122 L106 122 L80 184 L-6 184 Z" fill="#f6d58a" opacity=".2" />
          <rect x="26" y="24" width="88" height="100" rx="8" fill="#d9cfc4" />
          <rect x="22" y="20" width="88" height="100" rx="8" fill={u("white")} stroke="#e6e0dc" />
          <rect x="30" y="28" width="34" height="40" rx="3" fill={u("sky")} />
          <rect x="68" y="28" width="34" height="40" rx="3" fill={u("sky")} />
          <rect x="30" y="72" width="34" height="40" rx="3" fill={u("sky")} />
          <rect x="68" y="72" width="34" height="40" rx="3" fill={u("sky")} />
          <g data-anim="spin" style={{ transformOrigin: "86px 46px" }}>
            {Array.from({ length: 8 }, (_, i) => (
              <rect key={i} x="85" y="29" width="2.4" height="6" rx="1.2" fill="#e9b457" transform={`rotate(${i * 45} 86 46)`} />
            ))}
          </g>
          <circle cx="86" cy="46" r="8.5" fill={u("sun")} />
          <circle cx="83" cy="43" r="2.4" fill="#fff" opacity=".7" />
          {/* aparador */}
          <ellipse cx="178" cy="178" rx="34" ry="6" fill={u("shadow")} />
          <path d="M150 150 L150 174 Q178 182 206 174 L206 150 Z" fill={u("sand")} />
          <ellipse cx="178" cy="150" rx="28" ry="6.5" fill="#fbf7f3" stroke="#e6dccf" strokeWidth=".8" />
          <Bouquet p={p} x={178} y={152} s={0.82} />
          {/* ar fresco */}
          <g data-anim="breeze" fill="none" stroke="#9fb8d0" strokeWidth="2" strokeLinecap="round" opacity=".8">
            <path d="M206 64 q8 -5 16 0" />
            <path d="M212 76 q7 -4 14 0" />
          </g>
        </>
      )}

      {scene === "ar" && (
        <>
          {/* ar-condicionado soprando para baixo; o arranjo fica do outro lado */}
          <rect x="20" y="30" width="112" height="40" rx="11" fill="#cfd8e1" />
          <rect x="18" y="24" width="112" height="40" rx="11" fill={u("white")} stroke="#e1e7ed" />
          <rect x="30" y="50" width="88" height="6" rx="3" fill="#b8c5d2" />
          <rect x="30" y="50" width="88" height="2" rx="1" fill="#97a9bb" />
          <circle cx="116" cy="34" r="2.2" fill="#9fb8d0" />
          <rect x="30" y="32" width="22" height="3" rx="1.5" fill="#e3e9ef" />
          <ellipse cx="74" cy="180" rx="52" ry="8" fill="#cbdcec" opacity=".45" />
          <g fill="none" stroke="#9fb8d0" strokeWidth="2.6" strokeLinecap="round">
            <path data-anim="air" d="M44 74 c-6 9 6 15 0 24 s6 15 0 24" />
            <path data-anim="air" style={{ animationDelay: ".35s" }} d="M74 74 c-6 9 6 15 0 24 s6 15 0 24 s6 15 0 24" />
            <path data-anim="air" style={{ animationDelay: ".7s" }} d="M104 74 c-6 9 6 15 0 24 s6 15 0 24" />
          </g>
          <path d="M108 188 q30 10 52 -2" fill="none" stroke="#9a908e" strokeWidth="1.6" strokeDasharray="3 4" strokeLinecap="round" />
          <path d="M155 181 l6 5 l-7 3" fill="none" stroke="#9a908e" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <Bouquet p={p} x={190} y={176} s={0.86} />
          <circle cx="218" cy="92" r="11" fill={u("sage")} />
          <path d="M213 92 l3.6 3.6 l7 -7.2" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </>
      )}

      {scene === "corte" && (
        <>
          {/* caule cortado na diagonal, tesoura e o pedaço de 1 cm caindo */}
          <path d="M128 10 L138 10 L121 120 L109 128 Z" fill={u("stem")} />
          <ellipse cx="115" cy="124" rx="7" ry="3" transform="rotate(-34 115 124)" fill="#d9e8c9" stroke="#9fbf8f" strokeWidth=".8" />
          <path d="M133 48 C150 34 170 36 178 44 C164 56 146 56 133 48 Z" fill={u("leaf")} />
          <path d="M134 48 C150 44 162 44 176 44" stroke="#eef4e8" strokeWidth=".9" fill="none" opacity=".8" />
          <g data-anim="cut">
            <path d="M106 140 L118 133 L114 160 L102 163 Z" fill={u("stem")} />
            <path d="M106 140 L118 133" stroke="#d9e8c9" strokeWidth="2.2" strokeLinecap="round" />
          </g>
          <path d="M92 142 L146 106" stroke="#9a908e" strokeWidth="1.2" strokeDasharray="3 4" />
          <ellipse cx="96" cy="182" rx="52" ry="7" fill={u("shadow")} />
          {/* lâmina de baixo */}
          <g data-anim="snip-b" style={{ transformOrigin: "84px 128px" }}>
            <path d="M84 128 L156 124 Q158 128 154 130 L86 134 Z" fill={u("metal")} stroke="#7f92a6" strokeWidth=".6" />
            <path d="M84 131 C72 140 62 150 56 160" stroke="#e39b8c" strokeWidth="5" strokeLinecap="round" fill="none" />
            <circle cx="50" cy="166" r="11" fill="none" stroke="#e39b8c" strokeWidth="6.5" />
            <circle cx="48" cy="163" r="11" fill="none" stroke="#f6d9d2" strokeWidth="1.4" opacity=".8" />
          </g>
          {/* lâmina de cima */}
          <g data-anim="snip-a" style={{ transformOrigin: "84px 128px" }}>
            <path d="M84 126 L150 92 Q154 94 152 98 L88 132 Z" fill={u("metal")} stroke="#7f92a6" strokeWidth=".6" />
            <path d="M84 126 C70 126 56 128 42 134" stroke="#f2c4ba" strokeWidth="5" strokeLinecap="round" fill="none" />
            <circle cx="32" cy="138" r="11" fill="none" stroke="#f2c4ba" strokeWidth="6.5" />
            <circle cx="30" cy="135" r="11" fill="none" stroke="#fde9e4" strokeWidth="1.4" opacity=".9" />
          </g>
          <circle cx="84" cy="128" r="3.4" fill="#7f92a6" />
          <circle cx="83" cy="127" r="1.2" fill="#fff" />
          <rect x="160" y="138" width="44" height="22" rx="11" fill="#cbdcec" />
          <text x="182" y="153" textAnchor="middle" fontSize="12" fontWeight="600" fill="#3c5368" fontFamily="var(--font-manrope), sans-serif">
            1 cm
          </text>
        </>
      )}

      {scene === "agua" && (
        <>
          {/* jarra derramando água limpa no vaso */}
          <g transform="rotate(-24 70 70)">
            <path d="M44 44 L96 44 L100 50 L92 108 Q70 116 48 108 L40 50 Z" fill={u("sand")} stroke="#e0d3c4" strokeWidth=".8" />
            <ellipse cx="70" cy="44" rx="26" ry="5" fill="#fbf7f3" stroke="#e0d3c4" strokeWidth=".8" />
            <path d="M96 44 L110 38 L104 50 Z" fill="#f3ebe2" stroke="#e0d3c4" strokeWidth=".8" />
            <path d="M42 58 C26 60 24 88 44 92" fill="none" stroke="#e7dccf" strokeWidth="6" strokeLinecap="round" />
            <path d="M52 56 C50 72 50 88 54 100" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity=".75" fill="none" />
          </g>
          <path d="M114 58 C130 66 140 84 146 112" fill="none" stroke="#9fb8d0" strokeWidth="4.5" strokeLinecap="round" opacity=".85" />
          <path d="M115 59 C129 67 138 84 144 110" fill="none" stroke="#fff" strokeWidth="1.2" strokeLinecap="round" opacity=".8" />
          {[0, 0.4, 0.8].map((d, i) => (
            <path
              key={i}
              data-anim="drop"
              style={{ animationDelay: `${d}s` }}
              d={`M${136 + i * 9} ${84 + i * 4} q3 5 0 7 q-3 -2 0 -7 z`}
              fill="#9fb8d0"
            />
          ))}
          <Bouquet p={p} x={154} y={176} s={1.25} flowers={false} />
          <ellipse data-anim="ripple" cx="154" cy="148.5" rx="16" ry="2.6" fill="none" stroke="#fff" strokeWidth="1.2" opacity=".9" />
          {[
            [200, 78, 0],
            [214, 116, 0.6],
            [104, 150, 1.1],
          ].map(([x, y, d], i) => (
            <path
              key={i}
              data-anim="twinkle"
              style={{ animationDelay: `${d}s`, transformOrigin: `${x}px ${y}px` }}
              d={`M${x} ${y - 7} Q${x + 1.2} ${y - 1.2} ${x + 7} ${y} Q${x + 1.2} ${y + 1.2} ${x} ${y + 7} Q${x - 1.2} ${y + 1.2} ${x - 7} ${y} Q${x - 1.2} ${y - 1.2} ${x} ${y - 7} Z`}
              fill="#9fb8d0"
            />
          ))}
        </>
      )}

      {scene === "petalas" && (
        <>
          {/* arranjo com uma flor que já passou: a pétala cai, as frescas ficam */}
          <Bouquet p={p} x={112} y={172} s={1.22} wilt />
          <path data-anim="fall" d="M166 104 c5 -4 11 -2 12 3 c-4 4 -10 5 -12 -3 z" fill={u("wilt")} />
          <path data-anim="fall" style={{ animationDelay: "1.1s" }} d="M160 112 c4 -3 9 -2 10 2 c-3 3 -8 4 -10 -2 z" fill={u("wilt")} />
          <path d="M176 176 c6 -3 12 -1 13 3 c-5 3 -11 3 -13 -3 z" fill={u("wilt")} />
          <path d="M192 180 c4 -2 9 -1 10 2 c-4 2 -8 2 -10 -2 z" fill={u("wilt")} opacity=".85" />
          <path
            data-anim="twinkle"
            style={{ transformOrigin: "70px 52px" }}
            d="M70 45 Q71.2 50.8 77 52 Q71.2 53.2 70 59 Q68.8 53.2 63 52 Q68.8 50.8 70 45 Z"
            fill="#9fb8d0"
          />
        </>
      )}
    </svg>
  );
}

/** Vaso de vidro com água e flores, desenhado com a base em (x, y). */
function Bouquet({ p, x, y, s, flowers = true, wilt = false }: { p: string; x: number; y: number; s: number; flowers?: boolean; wilt?: boolean }) {
  const u = (n: string) => `url(#${p}${n})`;
  const stem = { fill: "none", stroke: "#6b8a63", strokeWidth: 2.4, strokeLinecap: "round" as const };
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="1" rx="30" ry="6" fill={u("shadow")} />
      <g data-anim="sway" style={{ transformBox: "fill-box", transformOrigin: "50% 100%" }}>
        {flowers ? (
          <>
            <path d="M-4 -40 C-8 -60 -14 -70 -18 -82" {...stem} />
            <path d="M0 -40 C0 -62 2 -76 4 -92" {...stem} />
            {wilt ? <path d="M4 -40 C12 -58 26 -64 32 -52" {...stem} stroke="#8a8a62" /> : <path d="M4 -40 C8 -58 16 -68 22 -78" {...stem} />}
            <path d="M-2 -52 C-14 -56 -22 -50 -25 -44 C-14 -41 -6 -45 -2 -52 Z" fill={u("leaf")} />
            <path d="M2 -60 C13 -66 23 -62 27 -56 C17 -51 8 -53 2 -60 Z" fill={u("leaf")} />
            <Flower p={p} cx={-18} cy={-86} r={10} />
            <Flower p={p} cx={4} cy={-97} r={11} />
            {wilt ? <Flower p={p} cx={33} cy={-48} r={8} wilted /> : <Flower p={p} cx={22} cy={-82} r={9} />}
          </>
        ) : (
          <>
            <path d="M-5 -40 C-9 -54 -14 -62 -20 -70" {...stem} />
            <path d="M5 -40 C8 -52 14 -60 20 -66" {...stem} />
            <path d="M-8 -54 C-18 -60 -26 -56 -28 -50 C-19 -47 -12 -49 -8 -54 Z" fill={u("leaf")} />
            <path d="M9 -52 C18 -60 27 -58 30 -52 C21 -47 14 -48 9 -52 Z" fill={u("leaf")} />
          </>
        )}
      </g>
      <path d="M-15 -44 C-17 -30 -19 -14 -15 -3 Q-14 0 -10 0 L10 0 Q14 0 15 -3 C19 -14 17 -30 15 -44 Z" fill={u("glass")} stroke="#9fb8d0" strokeWidth=".8" />
      <path d="M-17.4 -22 C-18 -12 -17 -6 -15 -3 Q-14 0 -10 0 L10 0 Q14 0 15 -3 C17 -6 18 -12 17.4 -22 Z" fill={u("water")} />
      <ellipse cx="0" cy="-22" rx="17.4" ry="3" fill="#e3edf6" opacity=".9" />
      <ellipse cx="0" cy="-44" rx="15" ry="3" fill="none" stroke="#fff" strokeWidth="1.3" />
      <path d="M-10 -38 C-12 -28 -12 -16 -9 -8" stroke="#fff" strokeWidth="2" strokeLinecap="round" opacity=".7" fill="none" />
    </g>
  );
}

function Flower({ p, cx, cy, r, wilted = false }: { p: string; cx: number; cy: number; r: number; wilted?: boolean }) {
  const line = wilted ? "#94735c" : "#d98273";
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={`url(#${p}${wilted ? "wilt" : "rose"})`} />
      <path d={`M${cx - r * 0.55} ${cy + r * 0.05} q${r * 0.55} ${-r * 0.65} ${r * 1.1} 0`} stroke={line} strokeWidth="1.1" fill="none" opacity=".65" />
      <path d={`M${cx - r * 0.35} ${cy + r * 0.35} q${r * 0.4} ${r * 0.3} ${r * 0.75} -0.1`} stroke={line} strokeWidth="1" fill="none" opacity=".55" />
      <circle cx={cx - r * 0.35} cy={cy - r * 0.4} r={r * 0.24} fill="#fff" opacity=".55" />
    </g>
  );
}
