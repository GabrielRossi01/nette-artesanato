import s from "./InstagramSection.module.css";
import { IphoneMockup } from "./IphoneMockup";
import { PERFIL_URL, destaques, recentes, type Destaque } from "./data";

const Seta = () => (
  <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17L17 7M9 7h8v8" /></svg>
);
const Carrossel = () => (
  <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinejoin="round"><rect x="7" y="7" width="13" height="13" rx="2.5" /><path d="M4 16V6a2 2 0 0 1 2-2h10" /></svg>
);

function Icone({ tipo }: { tipo: NonNullable<Destaque["icone"]> }) {
  if (tipo === "ovo")
    return (<svg aria-hidden="true" width="34" height="34" viewBox="0 0 24 24"><path d="M12 3C8 3 5 9 5 14a7 7 0 0 0 14 0c0-5-3-11-7-11z" fill="#FAF8F6" /><path d="M6 13l3-2 3 2 3-2 3 2" fill="none" stroke="#C97F72" strokeWidth="1.6" /></svg>);
  if (tipo === "bandeirinhas")
    return (<svg aria-hidden="true" width="36" height="36" viewBox="0 0 24 24"><path d="M2 6Q12 10 22 6" fill="none" stroke="#2B2626" strokeWidth="1.2" /><path d="M5 7.2l2.5 6 2.5-5.2zM16.4 8l2.4 5.6 2-6.6z" fill="#C8323F" /><path d="M10.6 8.3l2.4 6 2.5-6.1z" fill="#FAF8F6" /></svg>);
  return (<svg aria-hidden="true" width="34" height="34" viewBox="0 0 24 24"><rect x="4" y="10" width="16" height="10" rx="1.5" fill="#FAF8F6" /><rect x="3" y="7" width="18" height="4" rx="1" fill="#9FB8D0" /><rect x="11" y="7" width="2" height="13" fill="#C97F72" /></svg>);
}

export function InstagramSection() {
  return (
    <section className={s.section} id="instagram" aria-labelledby="instagram-titulo">
      <div className={s.wrap}>
        <div className={s.phoneCol}>
          <IphoneMockup />
        </div>

        <div className={s.content}>
          <div className={s.head}>
            <div>
              <span className={s.eyebrow}><span className={s.eyebrowDot} />NO INSTAGRAM</span>
              <h2 id="instagram-titulo" className={s.title}>
                Novidades <em>no feed.</em>
              </h2>
            </div>
            <a className={s.follow} href={PERFIL_URL} target="_blank" rel="noopener noreferrer">
              Seguir @nette_artesanato <Seta />
            </a>
          </div>

          <nav className={s.highlights} aria-label="Destaques">
            {destaques.map((d) => (
              <a key={d.nome} href={d.href} className={s.highlight}>
                <span className={s.ring} style={{ boxShadow: `inset 0 0 0 2.5px ${d.anel}` }}>
                  <span className={s.ringInner} style={{ background: d.fundo }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    {d.img ? <img src={d.img} alt="" className={d.nome === "Natal" ? s.ringPhoto : s.ringArt} /> : d.icone ? <Icone tipo={d.icone} /> : null}
                  </span>
                </span>
                {d.nome}
              </a>
            ))}
          </nav>

          <ul className={s.recent} aria-label="Posts recentes">
            {recentes.map((p) => (
              <li key={p.img}>
                <a href={p.url} target="_blank" rel="noopener noreferrer" className={s.tile} aria-label={`${p.alt}, no Instagram`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.img} alt="" loading="lazy" />
                  {p.carrossel && <span className={s.tileBadge}><Carrossel /></span>}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
