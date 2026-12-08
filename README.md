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
   conforme a Vercel indicar). Não precisa mexer no código: o endereço do site vem do domínio de produção da
   Vercel no build (`lib/site-url.ts`). Para forçar outro, defina `NEXT_PUBLIC_SITE_URL` nas variáveis da Vercel.

Sem GitHub, dá para publicar direto da pasta: `npx vercel` (preview) e `npx vercel --prod`.

## SEO

O que o Google lê é gerado de `content/site.ts` a cada deploy: título, descrição e palavras-chave (`site`),
dados estruturados (`components/JsonLd.tsx`: negócio do tipo Florist, coleções e arranjos como serviços,
perguntas frequentes) e `sitemap.xml` com as imagens da galeria. Editou o conteúdo, o SEO acompanha.

Para o site aparecer e melhorar nas buscas (uma vez, com a conta Google da Nette):

1. **Google Search Console** (search.google.com/search-console) → Adicionar propriedade → *Prefixo do URL* com o
   endereço do site → método **Tag HTML**. Copie só o código do `content="..."` e crie na Vercel
   (Settings → Environment Variables) `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` com ele; faça um redeploy e clique
   em Verificar. Depois, em *Sitemaps*, envie `sitemap.xml`.
2. **Bing Webmaster Tools** (opcional): pode importar direto do Search Console, ou usar a tag e a variável
   `NEXT_PUBLIC_BING_SITE_VERIFICATION`.
3. **Perfil da Empresa no Google** (business.google.com): é o que mais pesa em buscas locais como
   "guirlanda de Natal São Paulo". Cadastre como negócio que atende na região (sem endereço público), com o link
   do site, o WhatsApp e fotos reais.
4. Com o tempo: o Search Console mostra por quais termos as pessoas chegam; vale trazer esses termos para os
   textos e para `site.keywords`.

## Fase 2: Instagram

A grade hoje é estática (`components/InstagramGrid.tsx`). O plano do `CLAUDE.md` (Route Handler `/api/instagram` com
`revalidate: 3600`) exige servidor, o que não combina com `output: "export"`. Opções: tirar o export estático
(a Vercel roda o Next normalmente) ou buscar os posts no build e republicar por um Deploy Hook agendado.
