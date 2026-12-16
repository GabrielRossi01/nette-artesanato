"use client";

import { useEffect, useRef, useState } from "react";
import s from "./InstagramSection.module.css";
import { ultimoPost } from "./data";

/**
 * iPhone desenhado em código (sem imagem de mockup): moldura de titânio,
 * Dynamic Island, barra de status e o último post passando os slides sozinho.
 * - Troca de slide a cada 3 s, só quando está na tela.
 * - Com "reduzir movimento", fica parado no primeiro slide.
 * - O celular inteiro é um link para o post.
 */
export function IphoneMockup() {
  const ref = useRef<HTMLAnchorElement>(null);
  const [atual, setAtual] = useState(0);
  const [ativo, setAtivo] = useState(false);
  const total = ultimoPost.slides.length;

  useEffect(() => {
    const reduz = window.matchMedia("(prefers-reduced-motion: reduce)");
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setAtivo(e.isIntersecting && !reduz.matches), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!ativo) return;
    const id = window.setInterval(() => setAtual((i) => (i + 1) % total), 3000);
    return () => window.clearInterval(id);
  }, [ativo, total]);

  return (
    <a
      ref={ref}
      href={ultimoPost.url}
      target="_blank"
      rel="noopener noreferrer"
      className={s.phone}
      aria-label={`Último post da Nette no Instagram: ${ultimoPost.alt}`}
    >
      <span className={s.phoneSide} aria-hidden="true" />
      <span className={s.phoneBtn} style={{ top: 118, height: 30 }} aria-hidden="true" />
      <span className={s.phoneBtn} style={{ top: 170, height: 56 }} aria-hidden="true" />
      <span className={s.phoneBtn} style={{ top: 238, height: 56 }} aria-hidden="true" />
      <span className={s.phoneBody}>
        <span className={s.screen}>
          <span className={s.status} aria-hidden="true">
            9:41
            <span className={s.statusIcons}>
              <svg width="17" height="11" viewBox="0 0 17 11" fill="#111"><rect x="0" y="7" width="3" height="4" rx="1" /><rect x="4.5" y="5" width="3" height="6" rx="1" /><rect x="9" y="2.5" width="3" height="8.5" rx="1" /><rect x="13.5" y="0" width="3" height="11" rx="1" /></svg>
              <svg width="15" height="11" viewBox="0 0 15 11" fill="#111"><path d="M7.5 2.2c2.1 0 4 .8 5.5 2.1l1.2-1.3A9.7 9.7 0 0 0 7.5.4 9.7 9.7 0 0 0 .8 3l1.2 1.3a8 8 0 0 1 5.5-2.1z" /><path d="M7.5 5.6c1.2 0 2.3.4 3.1 1.2l1.2-1.3a6.3 6.3 0 0 0-8.6 0l1.2 1.3c.8-.8 1.9-1.2 3.1-1.2z" /><circle cx="7.5" cy="9.3" r="1.6" /></svg>
              <svg width="26" height="12" viewBox="0 0 26 12"><rect x=".5" y=".5" width="22" height="11" rx="3.2" fill="none" stroke="#111" opacity=".4" /><rect x="2" y="2" width="19" height="8" rx="2" fill="#111" /><path d="M24 4v4a2 2 0 0 0 0-4z" fill="#111" opacity=".4" /></svg>
            </span>
          </span>
          <span className={s.island} aria-hidden="true" />

          <span className={s.postHead} aria-hidden="true">
            <span className={s.avatar}>
              <svg width="17" height="17" viewBox="10.5 -1.5 200 200"><path d="M62 150V98a38 38 0 0 1 76 0V150" fill="none" stroke="#2B2626" strokeWidth="28" strokeLinecap="round" /><circle cx="156" cy="50" r="17" fill="#FFFFFF" /></svg>
            </span>
            <span className={s.postWho}>
              <b>nette_artesanato</b>
              <small>{ultimoPost.local}</small>
            </span>
            <svg width="18" height="4" viewBox="0 0 18 4" fill="#111"><circle cx="2" cy="2" r="2" /><circle cx="9" cy="2" r="2" /><circle cx="16" cy="2" r="2" /></svg>
          </span>

          <span className={s.postImg}>
            {ultimoPost.slides.map((src, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={src} src={src} alt="" loading={i === 0 ? "eager" : "lazy"} className={i === atual ? s.slideOn : s.slide} />
            ))}
          </span>

          <span className={s.postActions} aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#111" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20s-7-4.4-9-8.6C1.6 8.3 3.4 5 6.6 5c2 0 3.4 1.1 4.4 2.6C12 6.1 13.4 5 15.4 5c3.2 0 5 3.3 3.6 6.4C19 15.6 12 20 12 20z" /></svg>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#111" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M20.5 12a8.5 8.5 0 0 1-12.6 7.4L3.5 20.5l1.1-4.2A8.5 8.5 0 1 1 20.5 12z" /></svg>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#111" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M21 3L10 14M21 3l-7 18-4-7-7-4z" /></svg>
            <span className={s.dots}>
              {ultimoPost.slides.map((src, i) => (
                <span key={src} className={i === atual ? s.dotOn : s.dot} />
              ))}
            </span>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#111" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M6 3.5h12v17l-6-4.5-6 4.5z" /></svg>
          </span>

          <span className={s.caption}>
            <b>nette_artesanato</b> {ultimoPost.legenda} <span className={s.more}>… mais</span>
          </span>
          <span className={s.homeBar} aria-hidden="true" />
        </span>
      </span>
    </a>
  );
}
