"use client";

import { useEffect, useRef, useState } from "react";
import s from "./BrandVideo.module.css";

/**
 * Comercial da Nette (20 s, em loop, sem som), entre "Coleções" e "Em destaque".
 * - Só toca quando está na tela (economiza bateria e dados).
 * - Com "reduzir movimento" ligado, fica parado na imagem de capa.
 * - Botão de pausar/retomar, porque é um conteúdo em movimento com mais de 5 s.
 */
export function BrandVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (reduced || paused) {
      v.pause();
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.25 }
    );
    io.observe(v);
    return () => io.disconnect();
  }, [reduced, paused]);

  return (
    <section className={s.section} aria-label="Conheça a Nette Artesanato">
      <div className={s.frame}>
        <video
          ref={ref}
          className={s.video}
          muted
          loop
          playsInline
          preload="metadata"
          poster="/video/nette-comercial-capa.webp"
          aria-label="Comercial da Nette Artesanato: coleções por época, peças feitas à mão, assinatura floral e arranjos permanentes"
        >
          <source src="/video/nette-comercial-720.mp4" type="video/mp4" media="(max-width: 767px)" />
          <source src="/video/nette-comercial-1080.webm" type="video/webm" />
          <source src="/video/nette-comercial-1080.mp4" type="video/mp4" />
        </video>
        {!reduced && (
          <button
            type="button"
            className={s.toggle}
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? "Reproduzir vídeo" : "Pausar vídeo"}
          >
            {paused ? (
              <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l13-7.5z" /></svg>
            ) : (
              <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4.5" width="4" height="15" rx="1" /><rect x="14" y="4.5" width="4" height="15" rx="1" /></svg>
            )}
          </button>
        )}
      </div>
    </section>
  );
}
