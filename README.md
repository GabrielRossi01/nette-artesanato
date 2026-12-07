# Nette Artesanato — site

Next.js 15 (App Router, TypeScript, Tailwind v4), export estático. Porte fiel de `prototipo/index.html` (ver `CLAUDE.md`).

## Rodar

```bash
npm install
npm run dev      # http://localhost:3000 (gera os WebP antes)
npm run build    # gera o site estático em out/
npm start        # serve out/ localmente
```

> Não rode `npm run build` com o `npm run dev` aberto: os dois usam a pasta `.next`.

## Onde editar

- **Textos, valores, prazos, FAQ e contatos:** `content/site.ts` (único lugar). Títulos com `*palavra*` ficam em itálico.
- **Cores, fontes e curvas de animação:** `app/globals.css` (`:root` + `@theme`).
- **Fotos:** `public/img/`. Ao trocar ou adicionar JPG, o WebP é gerado sozinho no próximo `dev`/`build`
  (`scripts/optimize-images.mjs` → `public/img/opt/`, ignorada pelo git). Informe `width`/`height` em `content/site.ts`.
- **Datas do calendário:** `deadlines.calendars` em `content/site.ts` (hoje são datas de exemplo).
- **Imagem de compartilhamento:** edite `scripts/og.html` e rode `node scripts/generate-og.mjs` (gera `public/og.jpg`).

Placeholders aguardando a cliente: fotos de Páscoa/Junina/personalizados, bastidores, foto da Nette
e as datas do calendário. O site não mostra preços (orçamento sob consulta) e só atende São Paulo.

## Decisões técnicas

- **Fontes locais** (`app/fonts`, OFL): o `next/font/google` cai para Arial em silêncio se o download falhar no build.
- **Imagens:** export estático não tem otimizador; `lib/image-loader.ts` aponta o `next/image` para os WebP pré-gerados.
  PNGs com transparência (arranjos) são servidos como estão.
- **Motion:** entrada do hero em CSS (visível no primeiro frame, sem esperar JS); revelações no scroll com um único
  IntersectionObserver + transição CSS (`components/RevealObserver.tsx`); `motion/react` no diálogo de pedido, que só é
  baixado na primeira interação. A guirlanda (`lib/wreath.ts`) pausa fora da tela e com a aba oculta.
- **Pedido:** sem backend; monta a mensagem e abre `wa.me/5511984018083?text=` ou `ig.me/m/nette_artesanato`.

## Deploy (Vercel)

O projeto já tem `vercel.json`. Com o repositório no GitHub:

1. Vercel → **Add New… → Project** → importe o repositório. Framework: Next.js (detectado), sem variáveis de ambiente.
2. Cada push na `main` publica; PRs ganham preview.
3. Domínio: **Settings → Domains** → `netteartesanato.com.br` (verificar disponibilidade no Registro.br e apontar o DNS
   conforme a Vercel indicar). Se o domínio final for outro, troque `site.url` em `content/site.ts` (usado no
   canonical, Open Graph, sitemap e JSON-LD).

Sem GitHub, dá para publicar direto da pasta: `npx vercel` (preview) e `npx vercel --prod`.

## Fase 2: Instagram

A grade hoje é estática (`components/InstagramGrid.tsx`). O plano do `CLAUDE.md` (Route Handler `/api/instagram` com
`revalidate: 3600`) exige servidor, o que não combina com `output: "export"`. Opções: tirar o export estático
(a Vercel roda o Next normalmente) ou buscar os posts no build e republicar por um Deploy Hook agendado.
