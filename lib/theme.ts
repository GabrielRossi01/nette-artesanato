/** Tema claro/escuro. Sem escolha salva, segue o sistema. A escolha fica em localStorage("theme"). */
export type Theme = "light" | "dark";
export const THEME_KEY = "theme";
export const themeColors: Record<Theme, string> = { light: "#FAF8F6", dark: "#141212" };

/**
 * Roda no <head> antes da primeira pintura (sem piscar o tema errado).
 * Sempre define data-theme no <html>: o CSS usa [data-theme] e o botão sol/lua também.
 */
export const themeInitScript = `(function(){try{var k="${THEME_KEY}",s=localStorage.getItem(k),m=matchMedia("(prefers-color-scheme: dark)"),r=document.documentElement;function a(t){r.dataset.theme=t;r.style.colorScheme=t}a(s==="light"||s==="dark"?s:m.matches?"dark":"light");m.addEventListener("change",function(e){if(!localStorage.getItem(k))a(e.matches?"dark":"light")})}catch(e){}})()`;
