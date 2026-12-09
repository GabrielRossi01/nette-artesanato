import type { Metadata } from "next";
import Link from "next/link";
import s from "./not-found.module.css";

export const metadata: Metadata = {
  // absolute: o layout já acrescenta "· Nette Artesanato" aos títulos; aqui o título vem completo
  title: { absolute: "Página não encontrada · Nette Artesanato" },
  description: "Essa página não existe ou mudou de lugar.",
  robots: { index: false, follow: true },
};

// Só o Natal tem seção própria (#destaque); as outras coleções vão para #colecoes, como no menu do site.
const COLECOES = [
  { nome: "Natal", href: "/#destaque", cor: "var(--nf-chip-natal)" },
  { nome: "Páscoa", href: "/#colecoes", cor: "var(--nf-chip-pascoa)" },
  { nome: "Festa Junina", href: "/#colecoes", cor: "var(--nf-chip-junina)" },
  { nome: "Personalizados", href: "/#colecoes", cor: "var(--nf-chip-personalizados)" },
];

const LINHA =
  "M1500 830 C 1320 820, 1180 780, 1130 680 S 1190 500, 1280 540 S 1300 700, 1200 660 S 1060 480, 1010 360";

function Seta() {
  return (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export default function NotFound() {
  return (
    <div className={s.page}>
      <header className={s.header}>
        <Link href="/" className={s.brand} aria-label="Nette Artesanato, início">
          <span className={s.brandMark}>
            <svg aria-hidden="true" width="18" height="18" viewBox="10.5 -1.5 200 200">
              <path d="M62 150V98a38 38 0 0 1 76 0V150" fill="none" stroke="currentColor" strokeWidth="30" strokeLinecap="round" />
              <circle cx="156" cy="50" r="17" fill="currentColor" />
            </svg>
          </span>
          nette
        </Link>
        <nav className={s.nav} aria-label="Principal">
          <Link href="/#colecoes">Coleções</Link>
          <Link href="/#contato">Contato</Link>
        </nav>
      </header>

      <svg className={s.thread} aria-hidden="true" viewBox="960 280 560 580" preserveAspectRatio="xMaxYMax meet">
        <path className={s.threadLine} d={LINHA} fill="none" strokeWidth="3" strokeLinecap="round" pathLength={1000} />
        <path className={s.threadStitch} d={LINHA} fill="none" strokeWidth="1" strokeDasharray="2 9" strokeLinecap="round" opacity="0.9" />
        <g transform="translate(1010 360)" className={s.needle}>
          <g className={s.needleMove}>
            <path d="M0 0L62 -62" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
            <ellipse cx="62" cy="-62" rx="4" ry="9" transform="rotate(45 62 -62)" fill="none" stroke="currentColor" strokeWidth="2.5" />
          </g>
        </g>
      </svg>

      <main className={s.main}>
        <span className={s.eyebrow}>ERRO 404</span>
        <h1 className={s.title}>
          Perdemos o <em>fio da meada.</em>
        </h1>
        <p className={s.lead}>Essa página não existe ou mudou de lugar. A gente puxa a linha e te leva de volta.</p>
        <div className={s.actions}>
          <Link href="/" className={s.btn}>
            Voltar ao início <Seta />
          </Link>
          <Link href="/#colecoes" className={s.btnGhost}>
            Ver coleções
          </Link>
        </div>
        <div className={s.suggest}>
          <span className={s.suggestLabel}>Talvez você procure:</span>
          {COLECOES.map((c) => (
            <Link key={c.nome} href={c.href} className={s.chip} style={{ background: c.cor }}>
              {c.nome}
            </Link>
          ))}
        </div>
      </main>

      <svg className={s.grain} aria-hidden="true">
        <filter id="nf-grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} stitchTiles="stitch" />
          <feColorMatrix values="0 0 0 0 .5  0 0 0 0 .5  0 0 0 0 .5  0 0 0 .55 0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#nf-grain)" />
      </svg>
    </div>
  );
}
