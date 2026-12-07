"use client";

import { useEffect, useState } from "react";
import { nav } from "@/content/site";
import { THEME_KEY, themeColors, type Theme } from "@/lib/theme";

/** Troca claro/escuro sem que as transições dos elementos disparem todas ao mesmo tempo. */
function applyTheme(t: Theme) {
  const root = document.documentElement;
  const freeze = document.createElement("style");
  freeze.textContent = "*,*::before,*::after{transition:none!important}";
  document.head.appendChild(freeze);
  root.dataset.theme = t;
  root.style.colorScheme = t;
  document.querySelectorAll('meta[name="theme-color"]').forEach((m) => m.setAttribute("content", themeColors[t]));
  void root.offsetHeight; // aplica as cores novas já sem transição
  requestAnimationFrame(() => freeze.remove());
}

/**
 * Botão sol/lua. Os dois ícones ficam no HTML; o CSS mostra a lua no tema claro e o sol no escuro
 * (lendo html[data-theme], definido antes da pintura), então não há salto na hidratação.
 */
export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme | null>(null);

  useEffect(() => {
    const read = () => setTheme(document.documentElement.dataset.theme === "dark" ? "dark" : "light");
    read();
    // acompanha a troca automática pelo sistema (quando não há escolha salva)
    const mo = new MutationObserver(read);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => mo.disconnect();
  }, []);

  const next: Theme = theme === "dark" ? "light" : "dark";

  return (
    <button
      type="button"
      onClick={() => {
        try {
          localStorage.setItem(THEME_KEY, next);
        } catch {}
        applyTheme(next);
      }}
      aria-label={theme ? nav.themeLabel[next] : nav.themeLabel.toggle}
      title={theme ? nav.themeLabel[next] : nav.themeLabel.toggle}
      className="theme-toggle relative grid size-11 shrink-0 max-[560px]:size-10 place-items-center rounded-full border-[1.5px] border-line bg-transparent text-ink transition-[transform,border-color] duration-160 ease-out active:scale-95 hover-fine:border-ink"
    >
      {/* lua: aparece no tema claro (vai para o escuro) */}
      <svg className="icon-moon" aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.5 14.5A8.5 8.5 0 1 1 9.5 3.5a7 7 0 0 0 11 11z" />
      </svg>
      {/* sol: aparece no tema escuro (vai para o claro) */}
      <svg className="icon-sun" aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4L6 18M18 6l1.4-1.4" />
      </svg>
    </button>
  );
}
