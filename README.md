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
  baixado na primeira interação.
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

## Instagram (grade "No Instagram")

Os posts vêm de `content/instagram.json` e das fotos `public/img/ig-<id>.jpg`. O GitHub Action
`.github/workflows/instagram.yml` roda todo dia às 06:00 (Brasília): renova o token, roda
`scripts/fetch-instagram.mjs` e, se houver post novo, faz commit e push; a Vercel publica em seguida.
Sem posts salvos, o site mostra a grade fixa de `content/site.ts`. Se a API falhar, nada muda e o site fica com
os últimos posts. Usa a **Instagram API with Instagram Login** (`graph.instagram.com`, versão `v27.0`), que não
precisa de Página no Facebook.

Configuração (uma vez), conforme a documentação da Meta for Developers
(developers.facebook.com/docs/instagram-platform/instagram-api-with-instagram-login):

1. **Conta profissional e pública.** No app do Instagram, em @nette_artesanato: Configurações → Tipo de conta e
   ferramentas → Mudar para conta profissional (Criador de conteúdo ou Empresa). A conta precisa ser pública.
2. **Criar o app na Meta.** Em developers.facebook.com → Meus apps → **Criar app**. Em caso de uso, escolha
   **Outro**; em tipo de app, **Empresa** (Business). Dê um nome (ex.: "Site Nette") e conclua.
3. **Adicionar o Instagram ao app.** No painel do app, em *Adicionar produtos*, clique em **Configurar** no
   **Instagram**. O menu passa a ter *Instagram → Configuração da API com login do Instagram* (API setup with
   Instagram login).
4. **Gerar o token.** Nessa tela, em *Gerar tokens de acesso*, clique em **Adicionar conta**, entre com
   @nette_artesanato e aceite a permissão `instagram_business_basic`. Depois clique em **Gerar token** ao lado da
   conta e copie o token. O token do painel já é de longa duração (60 dias) e o Action o renova sozinho.
   O app pode ficar em modo de desenvolvimento: ele só lê a própria conta adicionada nele, sem App Review.
5. **Secrets no GitHub.** No repositório: Settings → Secrets and variables → Actions → **New repository secret**:
   - `IG_ACCESS_TOKEN`: o token do passo 4 (cole direto aqui; nunca em arquivos ou no chat).
   - `GH_SECRETS_TOKEN`: um *fine-grained token* (github.com → Settings → Developer settings → Personal access
     tokens → Fine-grained tokens → Generate new token), só deste repositório, com a permissão
     **Secrets: Read and write**. O Action usa esse token apenas para guardar o token renovado do Instagram.
   - `VERCEL_DEPLOY_HOOK` (opcional): só se o commit do robô não gerar deploy na Vercel.
     Crie em Vercel → projeto → Settings → Git → Deploy Hooks (branch `main`).
6. **Primeira execução.** Em Actions → *Instagram* → **Run workflow**. Em ~1 minuto ele faz o commit
   "Atualiza posts do Instagram" e a Vercel publica. Depois disso, roda todo dia sozinho.

O script tenta primeiro `graph.instagram.com` (login do Instagram). Se o token for recusado lá, tenta
`graph.facebook.com` (login do Facebook), procurando a conta do Instagram ligada a uma Página do Facebook.
O log diz qual rota funcionou ou, se nenhuma funcionar, mostra um diagnóstico (sem o token).

**Se o botão “Gerar token” do painel entregar um token que não funciona** (erro “Cannot parse access token”;
foi o nosso caso: o painel devolveu tokens do login do Facebook), gere pelo fluxo oficial de autorização:
`node scripts/instagram-token.mjs`. Antes, cadastre a URL do site em *Configurar login empresarial do Instagram →
URLs de redirecionamento OAuth válidos*. O script abre o login do Instagram, troca a autorização por um token de
60 dias, testa e salva no secret `IG_ACCESS_TOKEN` com o `gh` (ou copia para a área de transferência).

Quando algo falha, o Action fica vermelho e o GitHub avisa por e-mail; o site continua no ar com os últimos posts.
Erro com "código 190" = token inválido ou vencido: gere outro no passo 4 e troque o secret `IG_ACCESS_TOKEN`.

Para testar no computador: `IG_ACCESS_TOKEN=... node scripts/fetch-instagram.mjs` (opcional: `IG_POSTS=6`).
O token nunca é impresso pelo script. Nunca coloque o token em arquivos do repositório.
