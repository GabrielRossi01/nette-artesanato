<h1 align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/assets/nette-logo-escuro.png">
    <img src=".github/assets/nette-logo-claro.png" alt="Nette Artesanato" width="240">
  </picture>
</h1>

<p align="center">
  Site da <strong>Nette Artesanato</strong>: guirlandas, arranjos de flores e assinatura floral feitos à mão em São Paulo.
</p>

Página única em Next.js 15 (App Router, TypeScript, Tailwind v4), com export estático e publicada na Vercel.
Regras de conteúdo e de design ficam em `CLAUDE.md`.

## Rodar

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # gera o site estático em out/
```

> Não rode `npm run build` com o `npm run dev` aberto: os dois usam a pasta `.next`.

## Onde editar

- **Textos, FAQ, prazos e contatos:** `content/site.ts`, o único lugar com conteúdo. Uma `*palavra*` nos títulos fica em itálico.
- **Cores, fontes e animações:** `app/globals.css`.
- **Fotos:** `public/img/`. O WebP é gerado sozinho no próximo `dev`/`build`. Informe `width` e `height` em `content/site.ts`.
- **Imagem de compartilhamento:** edite `scripts/og.html` e rode `node scripts/generate-og.mjs`.

O site não mostra preços (orçamento sob consulta) e só atende São Paulo.

## Deploy

Cada push na `main` publica na Vercel, e os PRs ganham um preview.

## SEO

Tudo o que o Google lê é gerado de `content/site.ts` a cada deploy:

- título, descrição e palavras-chave;
- dados estruturados (`components/JsonLd.tsx`): negócio do tipo Florist, coleções e arranjos como serviços, perguntas frequentes e o vídeo;
- `sitemap.xml` com as fotos e o vídeo da página, e o `robots.txt`.

Fora do código, o que mais ajuda é o **Perfil da Empresa no Google**, para buscas como "guirlanda de Natal São Paulo". O **Search Console** mostra por quais termos as pessoas chegam ao site.

## Instagram

A seção "No Instagram" (`components/instagram/`) é atualizada todo dia às 06:00 pelo GitHub Action `.github/workflows/instagram.yml`. Ele roda `scripts/fetch-instagram.mjs` e faz um commit quando há post novo: o último post aparece no iPhone, com os slides e a legenda, e os 4 seguintes na fileira. Por isso, dê `git pull` antes de mexer no projeto. Os destaques em círculo ficam em `components/instagram/data.ts`.

O token fica só no secret `IG_ACCESS_TOKEN` do GitHub. Se o Action falhar com "código 190", o token venceu. Para gerar outro:

1. Em developers.facebook.com, abra o app → Casos de uso → **Gerenciar mensagens e conteúdo no Instagram** → Personalizar.
2. Em **Configuração da API com login unificado**, clique em **Gerar token** na conta @nette_artesanato.
3. Cole o token no secret `IG_ACCESS_TOKEN` (Settings → Secrets and variables → Actions) e rode o Action de novo.
