/** Ícones de traço (20×20, currentColor) dos atalhos do menu expandido. */
const paths: Record<string, React.ReactNode> = {
  // guirlanda com laço
  natal: (
    <>
      <circle cx="12" cy="13" r="7" />
      <circle cx="12" cy="13" r="3.2" />
      <path d="M12 6 9.5 3.5M12 6l2.5-2.5M12 6v3" />
    </>
  ),
  // ovo
  pascoa: <path d="M12 3c3.6 0 6.5 6 6.5 10a6.5 6.5 0 0 1-13 0C5.5 9 8.4 3 12 3z" />,
  // bandeirinhas
  junina: (
    <>
      <path d="M3 5c6 3 12 3 18 0" />
      <path d="M6 6.4 7.5 12l1.8-4.8M12 7.3l1.4 5.5 1.7-5.4M17.6 6.4 18.4 11" />
    </>
  ),
  // brilho / sob medida
  personalizados: <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM18.5 15.5l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7z" />,
  // flor
  realistas: (
    <>
      <circle cx="12" cy="8" r="2.2" />
      <path d="M12 5.8C10.5 3 7 4.5 8.5 7.2M12 5.8c1.5-2.8 5-1.3 3.5 1.4M9.8 8.8C7 9.5 7.6 13 10.6 12M14.2 8.8c2.8.7 2.2 4.2-.8 3.2" />
      <path d="M12 10.2V21M12 16c-2.5-2.2-5-1.6-6-.5 1.6 1.6 4 1.6 6 .5z" />
    </>
  ),
  // galho seco
  secas: <path d="M12 21V9M12 13 7.5 8.5M12 11l4-4.5M7.5 8.5 6 5M7.5 8.5 4.5 9M16 6.5l1-3.5M16 6.5l3 .5M12 9l-1-4" />,
  // passos
  processo: (
    <>
      <circle cx="6" cy="6" r="2.2" />
      <circle cx="18" cy="12" r="2.2" />
      <circle cx="6" cy="18" r="2.2" />
      <path d="M8 7l8 4M16 13l-8 4" />
    </>
  ),
  // vaso
  vasos: <path d="M8.5 3h7M9.5 3v3.5c-2.5 1.5-4 4-4 7A6.5 6.5 0 0 0 12 20a6.5 6.5 0 0 0 6.5-6.5c0-3-1.5-5.5-4-7V3M6 13h12" />,
  // conversa / orçamento
  orcamento: <path d="M20 11.5a7.5 7.5 0 0 1-11.1 6.6L4 19.5l1.4-4.6A7.5 7.5 0 1 1 20 11.5zM9 11.5h6M9 8.8h4" />,
  // cartão
  pagamento: (
    <>
      <rect x="3" y="5.5" width="18" height="13" rx="2.5" />
      <path d="M3 10h18M7 15h4" />
    </>
  ),
  // calendário
  prazos: (
    <>
      <rect x="3.5" y="5" width="17" height="15" rx="2.5" />
      <path d="M3.5 10h17M8 3v4M16 3v4M8 14h2M12 14h2" />
    </>
  ),
  // gota
  cuidados: <path d="M12 3.5s6 6.4 6 10.5a6 6 0 0 1-12 0C6 9.9 12 3.5 12 3.5zM9.2 14.5a2.8 2.8 0 0 0 2.8 2.8" />,
};

export function MegaIcon({ name, className }: { name: string; className?: string }) {
  return (
    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className}>
      {paths[name]}
    </svg>
  );
}
