"use client";

import { useEffect, useRef, useState } from "react";
import { contact, nav } from "@/content/site";
import { lockScroll, scrollToHash, unlockScroll } from "@/lib/scroll-lock";
import { LogoMark } from "./Logo";
import { OrderButton } from "./OrderContext";
import { ArrowRight, FooterIcon } from "./icons";
import { ThemeToggle } from "./ThemeToggle";

/**
 * Cabeçalho: faixa no topo que vira pílula flutuante ao rolar (CSS em globals.css).
 * Abaixo de 1180px os links vão para um menu (hambúrguer) que abre um painel de vidro sob a pílula.
 */
export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // menu aberto: trava a rolagem, Esc fecha, e fecha sozinho se a tela crescer para o layout de desktop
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

  return (
    <>
    <header data-scrolled={scrolled || menu || undefined} className="site-header sticky top-0 z-30">
      <div className="site-header-bar wrap relative flex h-[72px] items-center justify-between gap-6 max-[560px]:gap-2">
        <a
          href="#top"
          aria-label={nav.brandLabel}
          onClick={close}
          className="flex shrink-0 items-center gap-3 font-display text-[22px] font-semibold tracking-[-0.04em] no-underline max-[560px]:gap-2.5 max-[560px]:text-[20px]"
        >
          <span className="grid size-10 shrink-0 place-items-center rounded-full bg-blue max-[560px]:size-9">
            <LogoMark size={22} />
          </span>
          nette
        </a>
        <nav aria-label="Seções" className="max-[1180px]:hidden">
          <ul className="m-0 flex list-none gap-6 p-0 text-[15px] font-medium text-ink-2 max-[1280px]:gap-5">
            {nav.links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="no-underline transition-colors duration-160 ease-[ease] hover-fine:text-ink">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2 max-[560px]:gap-1.5 max-[360px]:gap-1">
          <ThemeToggle />
          <OrderButton className="btn max-[560px]:px-4 max-[560px]:py-2.5 max-[560px]:text-[14px] max-[360px]:px-3 max-[360px]:text-[13px]">
            {nav.cta} <ArrowRight className="max-[400px]:hidden" />
          </OrderButton>
          <button
            ref={toggleRef}
            type="button"
            aria-expanded={menu}
            aria-controls="mobile-menu"
            aria-label={menu ? nav.menu.close : nav.menu.open}
            onClick={() => setMenu((m) => !m)}
            className="menu-toggle grid size-11 shrink-0 place-items-center rounded-full border-0 bg-transparent text-ink active:scale-95 min-[1181px]:hidden max-[560px]:size-10"
          >
            <span aria-hidden="true" className="relative block h-3 w-[22px]">
              <i className="menu-line top-0 w-[22px]" />
              <i className="menu-line bottom-0 w-[14px]" />
            </span>
          </button>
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
        <div className="mobile-menu-panel wrap glass-menu mt-[92px] max-h-[calc(100dvh-108px)] overflow-y-auto rounded-[28px] p-3" data-lenis-prevent>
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
                      requestAnimationFrame(() => requestAnimationFrame(() => scrollToHash(l.href)));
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
