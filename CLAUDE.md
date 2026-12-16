# Nette Artesanato — site oficial

Site institucional de página única da **Nette Artesanato** (Josinete De Oliveira Rossi, designer e artista floral, São Paulo). Duas frentes: peças artesanais por época do ano (Natal, Páscoa, Festa Junina, Dia das Mães, personalizados) e **assinatura floral** (sob medida, sem planos fixos por enquanto).

## Fonte da verdade
- `prototipo/index.html` + `prototipo/img/` é o protótipo aprovado (HTML/CSS/JS puro). **Reproduza o layout, os textos, as cores e o motion dele**; não reinvente o design.
- Textos da assinatura, vasos, pagamento e conservação vêm do portfólio em PDF da cliente e já estão no protótipo. **Sem preços no site** (decisão da cliente, dez/2026): planos e peças são "orçamento sob consulta"; sem taxa de reposição. Mantém-se a condição de pagamento 50% + 50%.
- A Nette ainda não é empresa formal nem tem ateliê: sem planos fixos de assinatura (tudo sob consulta) e sem menções a "ateliê".
- Entregas apenas em São Paulo, sem Correios. Termos removidos a pedido da cliente: lembrancinhas, presentes, aniversário, casamento, chá de bebê, comodato e "emprestados"/"empréstimo" (dez/2026: sobre os vasos da assinatura, só a informação direta: ficam com o assinante e a Nette retira no fim do contrato; o protótipo ainda usa "comodato", não copiar).
- A foto da Nette em "Sobre" é `public/img/sobre-nette.jpg` (enviada pela cliente).
- Placeholders a manter até a cliente enviar conteúdo: fotos de Páscoa/Junina/personalizados, bastidores, datas do calendário ("datas de exemplo").

## Stack
- **Next.js 15 (App Router) + TypeScript**, export estático (`output: 'export'`) — não há backend obrigatório.
- **Tailwind CSS v4** com os tokens do protótipo em `@theme` (cores, fontes, easings). Nada de cores soltas no JSX.
- **Fontes**: `next/font/local` (arquivos em `app/fonts`, OFL) → Outfit (display), Instrument Serif (itálico de destaque), Manrope (corpo).
- **Imagens**: `next/image` com os arquivos de `public/img/`. O export estático não tem otimizador: `scripts/optimize-images.mjs` gera WebP em `public/img/opt/` (ignorada pelo git) e `lib/image-loader.ts` aponta para eles. PNG com transparência (arranjos) é servido como está.
- **Motion**: `motion/react` só onde o protótipo tem JS: entrada do hero, revelações no scroll (`whileInView` once), diálogo de pedido. O hero é só tipografia, centralizado (a guirlanda interativa em canvas foi removida a pedido da cliente, dez/2026). Respeitar `prefers-reduced-motion`.
- **Formulário de pedido**: sem backend; gera a mensagem e abre `wa.me/5511984018083?text=` e `ig.me/m/nette_artesanato`.
- **Instagram**: GitHub Action diário (`.github/workflows/instagram.yml`, 06:00 de Brasília, ativo desde 16/12/2026) roda `scripts/fetch-instagram.mjs` e faz commit na `main` quando há post novo. O script aceita token do login do Instagram (`graph.instagram.com`, "IG…", renovado pelo Action), do login unificado (`graph.facebook.com/me/assigned_instagram_accounts`, "EA…", o que está em uso) ou do login do Facebook com Página. Ele salva 5 posts em `content/instagram.json` + `public/instagram/feed/*.webp`: o mais recente vai para o iPhone da seção (`components/instagram/`, com os slides e a legenda) e os 4 seguintes para a fileira de recentes. Sem posts, valem as imagens fixas de `components/instagram/data.ts`. Os destaques em círculo também ficam no `data.ts`. Token só no secret `IG_ACCESS_TOKEN` (o `GH_SECRETS_TOKEN` guarda o token renovado), nunca no chat ou em arquivos.
- **Deploy**: Vercel, projeto ligado ao repositório GitHub. Domínio sugerido: `netteartesanato.com.br` (verificar disponibilidade no Registro.br).
- **SEO**: tudo gerado de `content/site.ts` (título, descrição, palavras-chave, FAQ, coleções, vídeo `brandVideo`). URL pública em `lib/site-url.ts` (`NEXT_PUBLIC_SITE_URL` ou o domínio de produção da Vercel), usada por canonical, Open Graph, `sitemap.xml` (fotos da página, vídeo e data do deploy), `robots.txt` e JSON-LD (`WebSite`, `WebPage`, `Florist`, `VideoObject`, `FAQPage`; sem preços). Verificação do Search Console/Bing pelas variáveis da Vercel `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` e `NEXT_PUBLIC_BING_SITE_VERIFICATION` (só o código do `content="..."`).
- **Qualidade**: Lighthouse ≥ 95 em Performance/Acessibilidade; sem CLS (reservar tamanho das imagens); `aria-*` como no protótipo.

## Estrutura sugerida
```
app/
  layout.tsx          # fontes, metadata, tema (dark pelo sistema)
  page.tsx            # monta as seções na ordem do protótipo
  globals.css         # @theme com os tokens do protótipo
components/
  Nav.tsx Hero.tsx Ticker.tsx Collections.tsx Featured.tsx
  Subscription.tsx Plans.tsx Vases.tsx Payment.tsx DeadlinesCalendar.tsx
  Process.tsx BackstageGallery.tsx Gallery.tsx Care.tsx About.tsx Faq.tsx
  FinalCta.tsx Footer.tsx OrderDialog.tsx
  instagram/          # seção "No Instagram" (iPhone com o último post, destaques, recentes)
content/
  site.ts             # textos, planos, FAQ, prazos, contatos (único lugar para editar conteúdo)
public/img/           # copiar de prototipo/img
```

## Ordem das seções (igual ao protótipo)
Nav → Hero (só texto, centralizado) → Faixa de épocas → Coleções → Comercial em vídeo (`BrandVideo`, arquivos em `public/video/`) → Em destaque (guirlanda de Natal 43×50 cm) → Assinatura floral (intro) → Planos → Vasos e combinados → Pagamento → Prazos (calendário) → Como funciona → Bastidores → Galeria → Cuidados → Sobre → Perguntas → Chamada final → Instagram → Rodapé.

## Regras de motion (Emil Kowalski)
- Só `transform` e `opacity`; ease-out forte `cubic-bezier(0.23,1,0.32,1)` para entradas; nunca `ease-in`.
- Uma entrada por container; stagger não uniforme (90/75/60 ms); nada de animação em hover frequente; `:active { scale: .97 }` em botões; hovers só em `(hover:hover) and (pointer:fine)`.
- Conteúdo visível no primeiro frame; revelações só abaixo da dobra.

## Contatos (não inventar outros)
WhatsApp (11) 98401-8083 · @nette_artesanato · josinete2903@gmail.com · São Paulo, SP
