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
os últimos posts. Nenhum dos caminhos precisa de Página no Facebook.

O script aceita os três tipos de token que o painel da Meta gera e tenta nesta ordem:
1. **login do Instagram** (`graph.instagram.com`, token "IG…", renovado pelo Action a cada execução);
2. **login unificado** ("API setup with Unified login", token "EAA…" de usuário do sistema): acha a conta em
   `graph.facebook.com/me/assigned_instagram_accounts`; a validade é a escolhida no painel;
3. **login do Facebook** com a conta do Instagram ligada a uma Página (`/me/accounts`).
O log mostra qual caminho funcionou e, para tokens "EAA…", o tipo, as permissões e a validade (nunca o token).
Faltando 14 dias ou menos para vencer, o Action mostra um aviso.

Configuração (uma vez), conforme a documentação da Meta for Developers
(developers.facebook.com/documentation/instagram-platform/instagram-api-with-unified-login):

1. **Conta profissional e pública.** No app do Instagram, em @nette_artesanato: Configurações → Tipo de conta e
   ferramentas → Mudar para conta profissional (Criador de conteúdo ou Empresa). A conta precisa ser pública.
2. **Criar o app na Meta.** Em developers.facebook.com → Meus apps → **Criar app**. Nome: "Site Nette".
   Caso de uso: **Gerenciar mensagens e conteúdo no Instagram**. Ligue o app a um **portfólio empresarial**
   (crie um, se pedir). Não precisa publicar o app: em modo de desenvolvimento ele lê as contas de teste.
3. **Abrir a configuração da API.** No painel: Casos de uso → Gerenciar mensagens e conteúdo no Instagram →
   **Personalizar**. Use a aba que aparecer: **Configuração da API com login unificado** (mais comum) ou
   **Configuração da API com login do Instagram**. Se a tela pedir uma configuração antes, crie uma com as
   permissões padrão e, em validade do token, escolha **Nunca** se houver essa opção.
4. **Convidar a conta e gerar o token.** Em *Gerar tokens de acesso* → **Adicionar conta** → convide
   @nette_artesanato como **Testador do Instagram**. No Instagram pelo navegador, aceite em
   Configurações → Permissões do site → Apps e sites → **Convites de testador**
   (instagram.com/accounts/manage_access). Volte ao painel, clique em **Gerar token**, entre com a conta e copie
   o token: **ele só aparece uma vez**.
5. **Secrets no GitHub.** No repositório: Settings → Secrets and variables → Actions → **New repository secret**:
   - `IG_ACCESS_TOKEN`: o token do passo 4 (cole direto aqui; nunca em arquivos ou no chat).
   - `GH_SECRETS_TOKEN`: um *fine-grained token* (github.com → Settings → Developer settings → Personal access
     tokens → Fine-grained tokens → Generate new token), só deste repositório, com a permissão
     **Secrets: Read and write**. O Action usa esse token apenas para guardar o token renovado do Instagram.
   - `VERCEL_DEPLOY_HOOK` (opcional): só se o commit do robô não gerar deploy na Vercel.
     Crie em Vercel → projeto → Settings → Git → Deploy Hooks (branch `main`).
6. **Primeira execução.** Em Actions → *Instagram* → **Run workflow**. Em ~1 minuto ele faz o commit
   "Atualiza posts do Instagram" e a Vercel publica. Depois disso, roda todo dia sozinho.

Quando algo falha, o Action fica vermelho e o GitHub avisa por e-mail; o site continua no ar com os últimos posts.
Erro com "código 190" = token inválido ou vencido: gere outro no passo 4 e troque o secret `IG_ACCESS_TOKEN`.
O log de erro lista cada caminho tentado e o motivo, sem mostrar o token.

Para testar no computador: `IG_ACCESS_TOKEN=... node scripts/fetch-instagram.mjs` (opcional: `IG_POSTS=6`).
O token nunca é impresso pelo script. Nunca coloque o token em arquivos do repositório.
