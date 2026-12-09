"use client";

import Image from "next/image";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { contact, nav } from "@/content/site";
import { lockScroll, scrollToHash, unlockScroll } from "@/lib/scroll-lock";
import { LogoMark } from "./Logo";
import { MegaIcon } from "./MegaIcon";
import { OrderButton, useOrder } from "./OrderContext";
import { ArrowRight, FooterIcon } from "./icons";
import { ThemeToggle } from "./ThemeToggle";

type MegaKey = (typeof nav.mega)[number]["key"];
const CLOSE_DELAY = 140;

/** rola até a seção (o fechamento do menu acontece antes, para destravar a rolagem) */
const goTo = (href: string) => requestAnimationFrame(() => requestAnimationFrame(() => scrollToHash(href)));

/**
 * Cabeçalho: faixa no topo que vira pílula flutuante ao rolar (CSS em globals.css).
 * Desktop: "Peças" e "Assinatura" expandem a pílula num painel (mega menu) ao parar o mouse, clicar ou
 * usar o teclado; fecha ao sair, com Esc, clique fora ou rolagem.
 * Abaixo de 1180px os links vão para o menu hambúrguer, num painel de vidro sob a pílula.
 */
export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const [mega, setMega] = useState<MegaKey | null>(null);
  const [panelH, setPanelH] = useState(0);
  // fotos do menu: só baixam quando o mouse/foco chega na navegação (no celular nunca)
  const [armed, setArmed] = useState(false);
  const arm = () => setArmed(true);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const shellRef = useRef<HTMLDivElement>(null);
  const panels = useRef<Partial<Record<MegaKey, HTMLDivElement | null>>>({});
  const triggers = useRef<Partial<Record<MegaKey, HTMLButtonElement | null>>>({});
  const closeTimer = useRef<number | undefined>(undefined);
  const { openOrder } = useOrder();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // ---------- mega menu (desktop) ----------
  const cancelClose = () => window.clearTimeout(closeTimer.current);
  const closeMega = useCallback(() => {
    window.clearTimeout(closeTimer.current);
    setMega(null);
  }, []);
  const scheduleClose = () => {
    cancelClose();
    closeTimer.current = window.setTimeout(() => setMega(null), CLOSE_DELAY);
  };

  // altura do painel ativo: a superfície da pílula se estende até ela
  useLayoutEffect(() => {
    const el = mega ? panels.current[mega] : null;
    if (!el) return;
    const ro = new ResizeObserver(() => setPanelH(el.offsetHeight));
    ro.observe(el);
    return () => ro.disconnect();
  }, [mega]);

  useEffect(() => {
    if (!mega) return;
    const startY = window.scrollY;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      triggers.current[mega]?.focus();
      closeMega();
    };
    const onDown = (e: PointerEvent) => !shellRef.current?.contains(e.target as Node) && closeMega();
    const onScroll = () => Math.abs(window.scrollY - startY) > 40 && closeMega();
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("scroll", onScroll);
    };
  }, [mega, closeMega]);

  // ---------- menu do celular ----------
  useEffect(() => {
    if (!menu) return;
    lockScroll();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenu(false);
        toggleRef.current?.focus();
      }
    };
    const mq = window.matchMedia("(min-width: 1181px)");
    const onMq = () => mq.matches && setMenu(false);
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      unlockScroll();
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [menu]);

  const close = () => setMenu(false);
  const link = "no-underline transition-colors duration-160 ease-[ease] hover-fine:text-ink";
  const megaLink = (href: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    closeMega();
    goTo(href);
  };

  return (
    <>
      <header data-scrolled={scrolled || menu || undefined} data-open={mega ? "" : undefined} className="site-header sticky top-0 z-30">
        <div
          ref={shellRef}
          className="wrap relative"
          onPointerEnter={cancelClose}
          onPointerLeave={(e) => e.pointerType === "mouse" && scheduleClose()}
          onBlur={(e) => !e.currentTarget.contains(e.relatedTarget as Node) && closeMega()}
        >
          {/* pílula: aparece ao rolar e se estende para baixo quando um menu abre */}
          <span aria-hidden="true" className="header-surface" style={{ "--panel-h": `${panelH}px` } as React.CSSProperties} />

          <div className="relative z-1 flex h-[64px] items-center justify-between gap-5 max-[560px]:gap-2">
            <a
              href="#top"
              aria-label={nav.brandLabel}
              onClick={() => {
                close();
                closeMega();
              }}
              className="flex shrink-0 items-center gap-2.5 font-display text-[20px] font-semibold tracking-[-0.04em] no-underline"
            >
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-blue">
                <LogoMark size={20} />
              </span>
              nette
            </a>

            <nav aria-label="Seções" className="max-[1180px]:hidden" onPointerEnter={arm} onFocus={arm}>
              <ul className="m-0 flex list-none items-center gap-1 p-0 text-[14.5px] font-medium text-ink-2">
                {nav.mega.map((m) => (
                  <li key={m.key}>
                    <button
                      ref={(el) => {
                        triggers.current[m.key] = el;
                      }}
                      type="button"
                      aria-expanded={mega === m.key}
                      aria-controls={`mega-${m.key}`}
                      onPointerEnter={(e) => {
                        if (e.pointerType !== "mouse") return;
                        cancelClose();
                        setMega(m.key);
                      }}
                      onClick={(e) => {
                        // mouse: o hover já abriu, o clique só mantém; teclado e toque alternam
                        const mouse = (e.nativeEvent as PointerEvent).pointerType === "mouse";
                        setMega((cur) => (mouse ? m.key : cur === m.key ? null : m.key));
                      }}
                      className="mega-trigger inline-flex items-center gap-1.5 rounded-full border-0 bg-transparent px-3.5 py-2 font-medium text-inherit transition-colors duration-160 ease-[ease] hover-fine:text-ink aria-expanded:bg-ink/6 aria-expanded:text-ink"
                    >
                      {m.label}
                      <svg aria-hidden="true" width="10" height="10" viewBox="0 0 10 10" className="mega-chevron">
                        <path d="M2 3.5 5 6.5 8 3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </button>
                  </li>
                ))}
                {nav.direct.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} onPointerEnter={(e) => e.pointerType === "mouse" && scheduleClose()} className={`block rounded-full px-3.5 py-2 ${link}`}>
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="flex items-center gap-2 max-[560px]:gap-1.5 max-[360px]:gap-1">
              <ThemeToggle />
              <OrderButton className="btn px-[18px] py-2.5 text-[14px] max-[360px]:px-3 max-[360px]:text-[13px]">
                {nav.cta} <ArrowRight className="max-[400px]:hidden" />
              </OrderButton>
              <button
                ref={toggleRef}
                type="button"
                aria-expanded={menu}
                aria-controls="mobile-menu"
                aria-label={menu ? nav.menu.close : nav.menu.open}
                onClick={() => setMenu((m) => !m)}
                className="menu-toggle grid size-10 shrink-0 place-items-center rounded-full border-0 bg-transparent text-ink active:scale-95 min-[1181px]:hidden"
              >
                <span aria-hidden="true" className="relative block h-3 w-[22px]">
                  <i className="menu-line top-0 w-[22px]" />
                  <i className="menu-line bottom-0 w-[14px]" />
                </span>
              </button>
            </div>
          </div>

          {/* painéis do mega menu: sobrepostos sob a barra, um visível por vez */}
          <div className="absolute inset-x-0 top-[64px] z-1 max-[1180px]:hidden">
            {nav.mega.map((m) => {
              const on = mega === m.key;
              return (
                <div
                  key={m.key}
                  id={`mega-${m.key}`}
                  ref={(el) => {
                    panels.current[m.key] = el;
                  }}
                  className="mega-panel absolute inset-x-0 top-0"
                  data-active={on || undefined}
                  inert={!on}
                  aria-hidden={!on}
                >
                  <div className="grid grid-cols-[1fr_320px] items-start gap-5 pt-4">
                    <div>
                      <p className="m-0 mb-2 pl-2.5 font-body text-[11px] font-semibold tracking-[0.14em] text-ink-3 uppercase">{m.eyebrow}</p>
                      <ul className="m-0 grid list-none grid-cols-3 gap-x-2 gap-y-0.5 p-0">
                        {m.items.map((it) => (
                          <li key={it.title}>
                            <a
                              href={it.href}
                              onClick={megaLink(it.href)}
                              className="group flex items-start gap-3 rounded-xl px-2.5 py-2 no-underline transition-colors duration-160 ease-[ease] hover-fine:bg-ink/4"
                            >
                              <span className="grid size-9 shrink-0 place-items-center rounded-[10px] border border-line bg-bg text-ink-2 transition-colors duration-160 ease-[ease] group-hover-fine:text-ink">
                                <MegaIcon name={it.icon} />
                              </span>
                              <span className="min-w-0">
                                <b className="block font-display text-[15px] leading-tight font-medium text-ink">{it.title}</b>
                                <span className="mt-0.5 block text-[12.5px] leading-snug text-ink-2">{it.text}</span>
                              </span>
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                    {/* destaque em card de vidro: foto ao lado do texto */}
                    <a
                      href={m.feature.link.href}
                      onClick={megaLink(m.feature.link.href)}
                      className="glass group grid h-full grid-cols-[110px_1fr] items-center overflow-hidden rounded-[18px] no-underline"
                    >
                      <span className="grid h-full place-items-center p-2.5">
                        {armed && (
                        <Image
                          {...m.feature.image}
                          loading="eager"
                          sizes="110px"
                          className="h-[104px] w-auto max-w-full object-contain drop-shadow-[0_10px_14px_rgba(0,0,0,.16)] transition-transform duration-500 ease-[var(--ease-out)] group-hover-fine:scale-[1.05]"
                        />
                        )}
                      </span>
                      <span className="flex flex-col py-3 pr-4">
                        <b className="font-display text-[16px] font-medium text-ink">{m.feature.title}</b>
                        <span className="mt-0.5 text-[12.5px] leading-snug text-ink-2">{m.feature.text}</span>
                        <span className="mt-2.5 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-ink">
                          {m.feature.link.label}
                          <ArrowRight className="transition-transform duration-300 ease-[var(--ease-out)] group-hover-fine:translate-x-0.5" />
                        </span>
                      </span>
                    </a>
                  </div>
                  <div className="mt-3 flex items-center justify-between gap-4 border-t border-line py-3 text-[13px] text-ink-2">
                    <p className="m-0">
                      <b className="font-semibold text-ink">{m.strip.lead}</b> {m.strip.text}
                    </p>
                    <div className="flex items-center gap-5">
                      {m.strip.link.href === "whatsapp" ? (
                        <a href={contact.whatsappUrl} target="_blank" rel="noopener" className={`font-semibold text-ink-2 ${link}`}>
                          {m.strip.link.label}
                        </a>
                      ) : (
                        <a href={m.strip.link.href} onClick={megaLink(m.strip.link.href)} className={`font-semibold text-ink-2 ${link}`}>
                          {m.strip.link.label}
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => {
                          closeMega();
                          openOrder("preset" in m.strip ? m.strip.preset : undefined);
                        }}
                        className="inline-flex items-center gap-1.5 border-0 bg-transparent p-0 font-semibold text-blue-ink transition-colors duration-160 ease-[ease] hover-fine:text-ink"
                      >
                        {m.strip.cta} <ArrowRight />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </header>

      {/* painel do menu (celular/tablet); fora do header porque o header usa transform */}
      <div
        id="mobile-menu"
        className="mobile-menu fixed inset-0 z-25 min-[1181px]:hidden"
        data-open={menu || undefined}
        aria-hidden={!menu}
        inert={!menu}
        onClick={(e) => e.target === e.currentTarget && close()}
      >
        <div className="mobile-menu-panel wrap glass-menu mt-[84px] max-h-[calc(100dvh-100px)] overflow-y-auto rounded-[28px] p-3" data-lenis-prevent>
          <nav aria-label={nav.menu.label}>
            <ul className="m-0 grid list-none gap-0.5 p-0 min-[700px]:grid-cols-2">
              {nav.links.map((l, i) => (
                <li key={l.href} className="mobile-menu-item" style={{ "--i": i } as React.CSSProperties}>
                  <a
                    href={l.href}
                    onClick={(e) => {
                      // fecha o menu (destrava a rolagem) e só então rola até a seção
                      e.preventDefault();
                      e.stopPropagation();
                      close();
                      goTo(l.href);
                    }}
                    className="flex items-center justify-between rounded-2xl px-4 py-3.5 font-display text-[22px] font-medium tracking-[-0.02em] no-underline transition-[background] duration-160 ease-[ease] active:bg-ink/6 hover-fine:bg-ink/5"
                  >
                    {l.label}
                    <ArrowRight className="text-ink-3" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mobile-menu-item mt-2 grid grid-cols-2 gap-2 border-t border-line pt-3" style={{ "--i": nav.links.length } as React.CSSProperties}>
            <a href={contact.whatsappUrl} target="_blank" rel="noopener" className="btn btn-ghost justify-center">
              {FooterIcon.chat()} {nav.menu.whatsapp}
            </a>
            <a href={contact.instagramUrl} target="_blank" rel="noopener" className="btn btn-ghost justify-center">
              {FooterIcon.instagram()} {nav.menu.instagram}
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
