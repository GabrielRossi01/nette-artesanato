import s from "./PermanentCard.module.css";

/**
 * Cards ilustrados da seção "Arranjos permanentes" (proposta 1 · Etiqueta).
 * Substituem os cards com as fotos dos arranjos. São decorativos: os
 * detalhes de cada técnica continuam no texto abaixo dos cards.
 */
type Tipo = "artificiais" | "desidratadas";

const STAR = "M12 0L14 10L24 12L14 14L12 24L10 14L0 12L10 10Z";

const TEXTO: Record<Tipo, { rotulo: string; linha1: string; linha2: string; aria: string }> = {
  artificiais: {
    rotulo: "ARTIFICIAIS",
    linha1: "Cores firmes,",
    linha2: "o ano todo.",
    aria: "Arranjo de flores realistas com uma etiqueta: não murcha",
  },
  desidratadas: {
    rotulo: "DESIDRATADAS",
    linha1: "Natural,",
    linha2: "por meses.",
    aria: "Arranjo de flores secas com uma etiqueta: sem água",
  },
};

function ArranjoRealista() {
  return (
    <g transform="translate(360 272) scale(1.25)"><path d="M0 -58Q-14 -89 -34 -120" fill="none" stroke="#4E7A55" strokeWidth="2.4" strokeLinecap="round" /><path d="M0 -58Q-3 -99 -8 -140" fill="none" stroke="#4E7A55" strokeWidth="2.4" strokeLinecap="round" /><path d="M0 -58Q9 -93 22 -128" fill="none" stroke="#4E7A55" strokeWidth="2.4" strokeLinecap="round" /><path d="M0 -58Q15 -81 38 -104" fill="none" stroke="#4E7A55" strokeWidth="2.4" strokeLinecap="round" /><path d="M0 -58Q-8 -79 -20 -100" fill="none" stroke="#4E7A55" strokeWidth="2.4" strokeLinecap="round" /><path d="M0 -58Q21 -89 52 -120" fill="none" stroke="#4E7A55" strokeWidth="2.4" strokeLinecap="round" /><path d="M0 -58Q-21 -85 -52 -112" fill="none" stroke="#4E7A55" strokeWidth="2.4" strokeLinecap="round" /><circle cx="-34" cy="-78" r="6.5" fill="#9DB5A0" /><circle cx="-46" cy="-90" r="6" fill="#86A08A" /><circle cx="-54" cy="-104" r="6" fill="#9DB5A0" /><circle cx="-58" cy="-118" r="5" fill="#86A08A" /><circle cx="34" cy="-82" r="6.5" fill="#86A08A" /><circle cx="46" cy="-96" r="6" fill="#9DB5A0" /><circle cx="54" cy="-110" r="5.5" fill="#86A08A" /><circle cx="60" cy="-124" r="5" fill="#9DB5A0" /><circle cx="-12" cy="-150" r="5" fill="#86A08A" /><circle cx="26" cy="-146" r="5" fill="#9DB5A0" /><circle cx="-42" cy="-128" r="2.4" fill="#8E7AA6" /><circle cx="-38" cy="-136" r="2.4" fill="#8E7AA6" /><circle cx="44" cy="-132" r="2.4" fill="#8E7AA6" /><circle cx="48" cy="-140" r="2.4" fill="#8E7AA6" /><circle cx="-24" cy="-148" r="2.4" fill="#8E7AA6" /><circle cx="30" cy="-152" r="2.4" fill="#8E7AA6" /><circle cx="0" cy="-156" r="2.4" fill="#8E7AA6" /><g transform="translate(-30 -118)"><g><circle r="15" fill="#F6CDA9" /><path d="M-8.2 1.5C-7.5 -9.0 7.5 -9.0 7.5 0C7.5 6.8 -3.0 7.5 -3.8 0.8C-3.8 -3.8 3.0 -3.8 2.2 0.8" fill="none" stroke="#DDA27C" strokeWidth="1.8" strokeLinecap="round" /></g></g><g transform="translate(-6 -136)"><g><circle r="17" fill="#F6CDA9" /><path d="M-9.4 1.7C-8.5 -10.2 8.5 -10.2 8.5 0C8.5 7.7 -3.4 8.5 -4.2 0.9C-4.2 -4.2 3.4 -4.2 2.5 0.9" fill="none" stroke="#DDA27C" strokeWidth="2.0" strokeLinecap="round" /></g></g><g transform="translate(20 -124)"><g><circle r="16" fill="#F6CDA9" /><path d="M-8.8 1.6C-8.0 -9.6 8.0 -9.6 8.0 0C8.0 7.2 -3.2 8.0 -4.0 0.8C-4.0 -4.0 3.2 -4.0 2.4 0.8" fill="none" stroke="#DDA27C" strokeWidth="1.9" strokeLinecap="round" /></g></g><g transform="translate(36 -102)"><g><circle r="13" fill="#F6CDA9" /><path d="M-7.2 1.3C-6.5 -7.8 6.5 -7.8 6.5 0C6.5 5.9 -2.6 6.5 -3.2 0.7C-3.2 -3.2 2.6 -3.2 1.9 0.7" fill="none" stroke="#DDA27C" strokeWidth="1.6" strokeLinecap="round" /></g></g><g transform="translate(-16 -98)"><g><circle r="14" fill="#F6CDA9" /><path d="M-7.7 1.4C-7.0 -8.4 7.0 -8.4 7.0 0C7.0 6.3 -2.8 7.0 -3.5 0.7C-3.5 -3.5 2.8 -3.5 2.1 0.7" fill="none" stroke="#DDA27C" strokeWidth="1.7" strokeLinecap="round" /></g></g><g transform="translate(8 -104)"><g><circle r="13" fill="#F6CDA9" /><path d="M-7.2 1.3C-6.5 -7.8 6.5 -7.8 6.5 0C6.5 5.9 -2.6 6.5 -3.2 0.7C-3.2 -3.2 2.6 -3.2 1.9 0.7" fill="none" stroke="#DDA27C" strokeWidth="1.6" strokeLinecap="round" /></g></g><path d="M-32 -62H32C32 -18 20 0 0 0C-20 0 -32 -18 -32 -62Z" fill="#F1E1DA" /><ellipse cx="0" cy="-62" rx="32" ry="5" fill="#E2C9BF" /><path d="M-22 -54C-22 -30 -14 -14 -6 -8" stroke="#FFFFFF" strokeWidth="3" fill="none" opacity=".5" strokeLinecap="round" /></g>
  );
}

function ArranjoSeco() {
  return (
    <g transform="translate(360 272) scale(1.25)"><path d="M0 -58L-46 -150" stroke="#8B7B55" strokeWidth="1.4" /><path d="M0 -58L-36 -170" stroke="#8B7B55" strokeWidth="1.4" /><path d="M0 -58L-24 -160" stroke="#8B7B55" strokeWidth="1.4" /><path d="M0 -58L-14 -182" stroke="#8B7B55" strokeWidth="1.4" /><path d="M0 -58L-4 -166" stroke="#8B7B55" strokeWidth="1.4" /><path d="M0 -58L6 -186" stroke="#8B7B55" strokeWidth="1.4" /><path d="M0 -58L16 -162" stroke="#8B7B55" strokeWidth="1.4" /><path d="M0 -58L26 -176" stroke="#8B7B55" strokeWidth="1.4" /><path d="M0 -58L36 -156" stroke="#8B7B55" strokeWidth="1.4" /><path d="M0 -58L46 -170" stroke="#8B7B55" strokeWidth="1.4" /><path d="M0 -58L-30 -140" stroke="#8B7B55" strokeWidth="1.4" /><path d="M0 -58L30 -142" stroke="#8B7B55" strokeWidth="1.4" /><ellipse cx="-16" cy="-86" rx="10" ry="3.5" fill="#9C8A5A" transform="rotate(-35 -16 -86)" /><ellipse cx="16" cy="-92" rx="10" ry="3.5" fill="#8A7A4E" transform="rotate(35 16 -92)" /><circle cx="-28" cy="-116" r="3.6" fill="#A0905E" /><circle cx="-22" cy="-119" r="3.6" fill="#7F7046" /><circle cx="-34" cy="-118" r="3.6" fill="#B5A273" /><circle cx="-25" cy="-110" r="3.6" fill="#A0905E" /><circle cx="-32" cy="-109" r="3.6" fill="#7F7046" /><circle cx="-19" cy="-111" r="3.6" fill="#B5A273" /><circle cx="-37" cy="-110" r="3.6" fill="#A0905E" /><circle cx="-27" cy="-124" r="3.6" fill="#7F7046" /><circle cx="-20" cy="-125" r="3.6" fill="#B5A273" /><circle cx="-35" cy="-125" r="3.6" fill="#A0905E" /><circle cx="26" cy="-126" r="3.6" fill="#A0905E" /><circle cx="32" cy="-129" r="3.6" fill="#7F7046" /><circle cx="20" cy="-128" r="3.6" fill="#B5A273" /><circle cx="29" cy="-120" r="3.6" fill="#A0905E" /><circle cx="22" cy="-119" r="3.6" fill="#7F7046" /><circle cx="35" cy="-121" r="3.6" fill="#B5A273" /><circle cx="17" cy="-120" r="3.6" fill="#A0905E" /><circle cx="27" cy="-134" r="3.6" fill="#7F7046" /><circle cx="34" cy="-135" r="3.6" fill="#B5A273" /><circle cx="19" cy="-135" r="3.6" fill="#A0905E" /><circle cx="-4" cy="-104" r="3.6" fill="#A0905E" /><circle cx="2" cy="-107" r="3.6" fill="#7F7046" /><circle cx="-10" cy="-106" r="3.6" fill="#B5A273" /><circle cx="-1" cy="-98" r="3.6" fill="#A0905E" /><circle cx="-8" cy="-97" r="3.6" fill="#7F7046" /><circle cx="5" cy="-99" r="3.6" fill="#B5A273" /><circle cx="-13" cy="-98" r="3.6" fill="#A0905E" /><circle cx="-3" cy="-112" r="3.6" fill="#7F7046" /><circle cx="4" cy="-113" r="3.6" fill="#B5A273" /><circle cx="-11" cy="-113" r="3.6" fill="#A0905E" /><circle cx="-46" cy="-150" r="3.8" fill="#EFE6D6" stroke="#C9B996" strokeWidth="1" /><circle cx="-36" cy="-170" r="3.8" fill="#EFE6D6" stroke="#C9B996" strokeWidth="1" /><circle cx="-24" cy="-160" r="3.8" fill="#EFE6D6" stroke="#C9B996" strokeWidth="1" /><circle cx="-14" cy="-182" r="3.8" fill="#EFE6D6" stroke="#C9B996" strokeWidth="1" /><circle cx="-4" cy="-166" r="3.8" fill="#EFE6D6" stroke="#C9B996" strokeWidth="1" /><circle cx="6" cy="-186" r="3.8" fill="#EFE6D6" stroke="#C9B996" strokeWidth="1" /><circle cx="16" cy="-162" r="3.8" fill="#EFE6D6" stroke="#C9B996" strokeWidth="1" /><circle cx="26" cy="-176" r="3.8" fill="#EFE6D6" stroke="#C9B996" strokeWidth="1" /><circle cx="36" cy="-156" r="3.8" fill="#EFE6D6" stroke="#C9B996" strokeWidth="1" /><circle cx="46" cy="-170" r="3.8" fill="#EFE6D6" stroke="#C9B996" strokeWidth="1" /><circle cx="-30" cy="-140" r="3.8" fill="#EFE6D6" stroke="#C9B996" strokeWidth="1" /><circle cx="30" cy="-142" r="3.8" fill="#EFE6D6" stroke="#C9B996" strokeWidth="1" /><rect x="-12" y="-72" width="24" height="72" rx="6" className={s.glass} strokeWidth="1.6" /><path d="M-6 -64V-8" stroke="rgba(255,255,255,0.55)" strokeWidth="2" strokeLinecap="round" /></g>
  );
}

export function PermanentCard({ tipo, className = "" }: { tipo: Tipo; className?: string }) {
  const t = TEXTO[tipo];
  const real = tipo === "artificiais";
  const grainId = `pm-grain-${tipo}`;
  return (
    <div className={`${s.card} ${real ? s.artificiais : s.desidratadas} ${className}`}>
      <svg className={s.svg} viewBox="0 0 566 305" role="img" aria-label={t.aria}>
        <defs>
          <filter id={grainId}>
            <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} stitchTiles="stitch" />
            <feColorMatrix values="0 0 0 0 .5  0 0 0 0 .5  0 0 0 0 .5  0 0 0 .55 0" />
          </filter>
        </defs>

        <rect className={s.bg} width="566" height="305" />

        {/* texto */}
        <text className={s.eyebrow} x="28" y="121">{t.rotulo}</text>
        <text className={s.title} x="28" y="156">{t.linha1}</text>
        <text className={`${s.title} ${s.titleSerif}`} x="28" y="188">{t.linha2}</text>

        {/* arranjo + etiqueta presa no vaso */}
        {real ? <ArranjoRealista /> : <ArranjoSeco />}
        {real ? (
          <g className={s.swing} style={{ transformOrigin: "392px 198px", animationDelay: "0s" }}><path d="M392 198C404 210 414 218 428 224" fill="none" className={s.tagString} strokeWidth="1.6" strokeLinecap="round" /><g transform="rotate(-6 480 234)"><path d="M440 210H532A9 9 0 0 1 541 219V253A9 9 0 0 1 532 262H440L420 236Z" className={s.tagFill} stroke="rgba(43,38,38,0.12)" strokeWidth="1.2" /><circle cx="433" cy="236" r="4" className={s.hole} /><text x="484" y="238" textAnchor="middle" className={s.tagText}>Não murcha</text><text x="484" y="252" textAnchor="middle" className={s.tagSmall}>FLORES REALISTAS</text></g></g>
        ) : (
          <g className={s.swing} style={{ transformOrigin: "392px 188px", animationDelay: "-2s" }}><path d="M392 188C404 200 414 208 428 214" fill="none" className={s.tagString} strokeWidth="1.6" strokeLinecap="round" /><g transform="rotate(-6 480 224)"><path d="M440 200H532A9 9 0 0 1 541 209V243A9 9 0 0 1 532 252H440L420 226Z" className={s.tagFill} stroke="rgba(43,38,38,0.12)" strokeWidth="1.2" /><circle cx="433" cy="226" r="4" className={s.hole} /><text x="484" y="228" textAnchor="middle" className={s.tagText}>Sem água</text><text x="484" y="242" textAnchor="middle" className={s.tagSmall}>FLORES SECAS</text></g></g>
        )}

        {/* brilho */}
        <g transform="translate(300 40) scale(0.46)"><path className={`${s.star} ${s.twinkle}`} d={STAR} /></g>

        {/* textura de arte digital */}
        <rect className={s.grain} width="566" height="305" filter={`url(#${grainId})`} />
      </svg>
    </div>
  );
}
