"use client";

import { useEffect, useState } from "react";
import { nav } from "@/content/site";
import { LogoMark } from "./Logo";
import { OrderButton } from "./OrderContext";
import { ArrowRight } from "./icons";
import { ThemeToggle } from "./ThemeToggle";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header data-scrolled={scrolled || undefined} className="site-header sticky top-0 z-20">
      <div className="site-header-bar wrap relative flex h-[72px] items-center justify-between gap-6">
        <a
          href="#top"
          aria-label={nav.brandLabel}
          className="flex items-center gap-3 font-display text-[22px] font-semibold tracking-[-0.04em] no-underline"
        >
          <span className="grid size-10 shrink-0 place-items-center rounded-full bg-blue">
            <LogoMark size={22} />
          </span>
          nette
        </a>
        <nav aria-label="Seções" className="max-[980px]:hidden">
          <ul className="m-0 flex list-none gap-6 p-0 text-[15px] font-medium text-ink-2">
            {nav.links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="no-underline transition-colors duration-160 ease-[ease] hover-fine:text-ink">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <OrderButton>
            {nav.cta} <ArrowRight />
          </OrderButton>
        </div>
      </div>
    </header>
  );
}
