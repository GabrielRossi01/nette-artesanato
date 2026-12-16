/**
 * Busca os últimos posts de @nette_artesanato (Instagram API with Instagram Login) e grava:
 *   - public/instagram/feed/ig-<id>.webp     capa de cada post (480×600), para a fileira de recentes
 *   - public/instagram/feed/ig-<id>-<n>.webp slides do último post (720×900), para o iPhone
 *   - content/instagram.json                 lista usada por components/instagram/data.ts
 *
 * Roda no GitHub Action .github/workflows/instagram.yml (todo dia) ou à mão:
 *   IG_ACCESS_TOKEN=... node scripts/fetch-instagram.mjs
 *
 * Variáveis: IG_ACCESS_TOKEN (obrigatória), IG_POSTS (padrão 5), IG_API_VERSION (padrão v27.0),
 * IG_USERNAME (padrão nette_artesanato; escolhe a conta quando o token enxerga mais de uma),
 * IG_API_BASE / IG_FB_API_BASE (só para testes).
 *
 * Aceita os três tipos de token que o painel da Meta gera, nesta ordem:
 *   1. login do Instagram (graph.instagram.com/me/media);
 *   2. login unificado, "API setup with Unified login" (token de usuário do sistema, "EAA…"):
 *      graph.facebook.com/me/assigned_instagram_accounts → /{id-da-conta}/media, sem Página do Facebook;
 *   3. login do Facebook com a conta do Instagram ligada a uma Página: /me/accounts → /{id-da-conta}/media.
 * Para tokens do Facebook/unificado, mostra também o tipo, as permissões e a validade (debug_token).
 * Se algo falhar, nada é alterado e o script sai com erro: o site continua com os posts anteriores.
 * O token nunca é impresso.
 */
import { access, mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

// tira espaços, quebras de linha e aspas que às vezes vêm junto ao colar o token no secret
const TOKEN = (process.env.IG_ACCESS_TOKEN || "").replace(/\s+/g, "").replace(/^["']+|["']+$/g, "");
// 1 post no iPhone + 4 na fileira de recentes (components/instagram)
const COUNT = Number(process.env.IG_POSTS || 5);
const VERSION = process.env.IG_API_VERSION || "v27.0";
const BASE = (process.env.IG_API_BASE || "https://graph.instagram.com").replace(/\/$/, "");
const OUT_DIR = path.resolve("public/instagram/feed");
const LEGACY_DIR = path.resolve("public/img");
const SLIDE = { width: 720, height: 900 }; // tela do iPhone, 4:5
const TILE = { width: 480, height: 600 }; // fileira de recentes, 4:5
const MAX_SLIDES = 10;
const JSON_FILE = path.resolve("content/instagram.json");

if (!TOKEN) {
  console.error("fetch-instagram: defina IG_ACCESS_TOKEN (veja o README, seção Instagram).");
  process.exit(1);
}

/**
 * Diagnóstico do formato do token sem revelar nada dele (só tamanho e tipo).
 * Obs.: a Meta não define prefixo; os exemplos dela usam tokens "IG…" e "EAA…" para o login do Instagram.
 */
function tokenHint(t) {
  const size = `o token salvo tem ${t.length} caracteres`;
  if (/^\d+$/.test(t)) return `${size} e só tem números: parece o ID do app ou da conta, não o token. Copie o token gerado em Instagram → Configuração da API com login do Instagram → Gerar token.`;
  if (/^[0-9a-f]{32}$/i.test(t)) return `${size} e parece a chave secreta do app (App Secret) ou o Client token, não o token de acesso.`;
  if (/[^A-Za-z0-9_\-|.]/.test(t)) return `${size} e contém caracteres que um token não tem: provavelmente foi copiado com texto a mais.`;
  if (t.length < 100) return `${size}, o que é curto demais para um token: provavelmente foi copiado pela metade.`;
  return `${size} e começa com ${/^EAA/.test(t) ? "EAA" : /^IG/.test(t) ? "IG" : "outro prefixo"}.`;
}

const FB_BASE = (process.env.IG_FB_API_BASE || "https://graph.facebook.com").replace(/\/$/, "");

/** GET na API; devolve { body } ou { error }. Nunca mostra a URL (que contém o token). */
async function call(base, pathname, params = {}) {
  const url = new URL(`${base}/${VERSION}${pathname}`);
  for (const [k, v] of Object.entries(params)) url.searchParams.set(k, v);
  url.searchParams.set("access_token", TOKEN);
  try {
    const res = await fetch(url);
    const body = await res.json().catch(() => ({}));
    if (!res.ok || body.error) return { error: { status: res.status, code: body.error?.code, message: body.error?.message || "sem detalhes" } };
    return { body };
  } catch (err) {
    return { error: { status: 0, message: `falha de rede (${err.message})` } };
  }
}
const describe = (e) => (e.status ? `${e.status}${e.code ? ` (código ${e.code})` : ""}: ${e.message}` : e.message);
const MEDIA_FIELDS = "id,media_type,media_url,thumbnail_url,permalink,timestamp,caption,alt_text";

/** Caminho 1: Instagram API with Instagram Login (graph.instagram.com) */
async function viaInstagram() {
  const me = await call(BASE, "/me", { fields: "user_id,username" });
  if (me.error) return { error: me.error };
  const id = me.body.user_id || me.body.id;
  const media = await call(BASE, `/${id}/media`, { fields: MEDIA_FIELDS, limit: String(COUNT * 2) });
  if (media.error) return { error: media.error, fatal: true };
  return { username: me.body.username, data: media.body.data || [], route: "Instagram API (login do Instagram)", base: BASE };
}

/** Caminho 2: Instagram API with Unified Login (graph.facebook.com): a conta do Instagram vem atribuída ao token */
async function viaUnified() {
  const acc = await call(FB_BASE, "/me/assigned_instagram_accounts", { fields: "id,username", limit: "100" });
  if (acc.error) return { error: acc.error };
  const list = acc.body.data || [];
  if (list.length === 0) return { error: { status: 0, message: "o token é do login unificado, mas nenhuma conta do Instagram está atribuída a ele" } };
  const want = (process.env.IG_USERNAME || "nette_artesanato").toLowerCase();
  const ig = list.find((a) => a.username?.toLowerCase() === want) || list[0];
  let media = await call(FB_BASE, `/${ig.id}/media`, { fields: MEDIA_FIELDS, limit: String(COUNT * 2) });
  if (media.error?.code === 100) media = await call(FB_BASE, `/${ig.id}/media`, { fields: MEDIA_FIELDS.replace(",alt_text", ""), limit: String(COUNT * 2) });
  if (media.error) return { error: media.error, fatal: true };
  return { username: ig.username, data: media.body.data || [], route: "Instagram API com login unificado (graph.facebook.com)", base: FB_BASE };
}

/**
 * Tipo, permissões e validade de um token do Facebook/unificado (o próprio token pode se inspecionar).
 * Devolve linhas de texto sem o token; avisa no Action se faltar pouco para vencer.
 */
async function tokenInfo() {
  const r = await call(FB_BASE, "/debug_token", { input_token: TOKEN });
  const d = r.body?.data;
  if (!d) return [`validade: a Meta não informou para este token (${r.error ? describe(r.error) : "sem dados"}); confira a validade escolhida no painel`];
  const fmt = (sec) => new Date(sec * 1000).toLocaleDateString("pt-BR", { timeZone: "America/Sao_Paulo" });
  const lines = [`token do tipo ${d.type || "desconhecido"}${d.is_valid === false ? " (inválido)" : ""}`];
  if (d.expires_at === 0) lines.push("validade: não expira");
  else if (d.expires_at) {
    const days = Math.floor((d.expires_at * 1000 - Date.now()) / 86400000);
    lines.push(`validade: até ${fmt(d.expires_at)} (${days} dia(s))`);
    if (days <= 14) console.log(`::warning::O token do Instagram vence em ${days} dia(s) (${fmt(d.expires_at)}). Gere outro no painel da Meta e troque o secret IG_ACCESS_TOKEN.`);
  }
  if (d.scopes?.length) lines.push(`permissões: ${d.scopes.join(", ")}`);
  return lines;
}

/** Caminho 3: Instagram API with Facebook Login (graph.facebook.com): acha a conta do Instagram ligada ao token */
async function viaFacebook() {
  const notes = [];
  const IGF = "instagram_business_account{id,username}";
  let ig = null;
  // token de Página: a própria Página aponta para a conta do Instagram
  // (em token de usuário esse campo não existe e a Meta responde código 100: aí segue para as Páginas)
  const self = await call(FB_BASE, "/me", { fields: `id,${IGF}` });
  if (self.error && self.error.code !== 100) return { error: self.error, notes };
  if (self.body?.instagram_business_account) ig = self.body.instagram_business_account;
  if (self.error) notes.push("o token é de usuário do Facebook (não de Página)");
  // token de usuário: procura nas Páginas que ele administra
  if (!ig) {
    const pages = await call(FB_BASE, "/me/accounts", { fields: `name,${IGF}`, limit: "100" });
    if (pages.error) notes.push(`não consegui listar as Páginas do Facebook (${describe(pages.error)})`);
    else {
      const list = pages.body.data || [];
      const linked = list.filter((p) => p.instagram_business_account);
      notes.push(`o token enxerga ${list.length} Página(s) do Facebook, ${linked.length} com conta do Instagram ligada`);
      const want = (process.env.IG_USERNAME || "nette_artesanato").toLowerCase();
      ig = (linked.find((p) => p.instagram_business_account.username?.toLowerCase() === want) || linked[0])?.instagram_business_account || null;
    }
    const perms = await call(FB_BASE, "/me/permissions");
    if (!perms.error) {
      const granted = (perms.body.data || []).filter((p) => p.status === "granted").map((p) => p.permission);
      notes.push(`permissões concedidas: ${granted.join(", ") || "nenhuma"}`);
      // as permissões do login do Instagram têm "business" no nome (instagram_business_basic);
      // instagram_basic / instagram_manage_* são do login do Facebook
      if (granted.includes("instagram_basic") && !granted.some((p) => p.startsWith("instagram_business_"))) {
        notes.push("essas permissões são do login do Facebook/unificado: gere o token em Casos de uso → Gerenciar mensagens e conteúdo no Instagram → Personalizar → Configuração da API com login unificado → Gerar token (a conta @nette_artesanato precisa ter aceitado o convite de Testador do Instagram)");
      }
      if (!granted.includes("pages_show_list")) notes.push("para a rota via Facebook faltaria a permissão pages_show_list e uma Página do Facebook ligada à conta do Instagram");
    }
  }
  if (!ig) return { error: { status: 0, message: "o token é aceito pelo Facebook, mas nenhuma conta do Instagram ligada a ele foi encontrada" }, notes };
  let media = await call(FB_BASE, `/${ig.id}/media`, { fields: MEDIA_FIELDS, limit: String(COUNT * 2) });
  // alt_text pode não existir em versões/rotas antigas: tenta de novo sem ele
  if (media.error?.code === 100) media = await call(FB_BASE, `/${ig.id}/media`, { fields: MEDIA_FIELDS.replace(",alt_text", ""), limit: String(COUNT * 2) });
  if (media.error) return { error: media.error, notes, fatal: true };
  return { username: ig.username, data: media.body.data || [], route: "Instagram API via Facebook (graph.facebook.com)", base: FB_BASE };
}

function fail(lines) {
  console.error(["fetch-instagram: não consegui buscar os posts; nada foi alterado.", ...lines.map((l) => `  - ${l}`)].join("\n"));
  process.exit(1);
}

let feed = await viaInstagram();
if (feed.error && feed.fatal) fail([`graph.instagram.com respondeu ${describe(feed.error)} ao listar os posts`]);
if (feed.error) {
  const tried = [`login do Instagram (graph.instagram.com): ${describe(feed.error)}`];
  const info = await tokenInfo();
  const unified = await viaUnified();
  if (unified.error && unified.fatal) fail([`login unificado: não consegui listar os posts (${describe(unified.error)})`, ...info]);
  if (!unified.error) feed = unified;
  else {
    tried.push(`login unificado (/me/assigned_instagram_accounts): ${describe(unified.error)}`);
    const fb = await viaFacebook();
    if (fb.error) {
      fail([
        ...tried,
        `login do Facebook com Página (graph.facebook.com): ${describe(fb.error)}`,
        ...(fb.notes || []),
        ...info,
        `Diagnóstico: ${tokenHint(TOKEN)}`,
      ]);
    }
    feed = fb;
  }
  for (const l of info) console.log(`fetch-instagram: ${l}.`);
}
console.log(`fetch-instagram: rota usada: ${feed.route}.`);
const me = { username: feed.username || "nette_artesanato" };
const media = { data: feed.data };

// vídeos usam a capa (thumbnail_url); posts sem imagem disponível são pulados
const cover = (m) => (m.media_type === "VIDEO" ? m.thumbnail_url : m.media_url || m.thumbnail_url);
const chosen = (media.data || []).filter((m) => cover(m) && m.permalink).slice(0, COUNT);
if (chosen.length === 0) fail(["nenhum post com imagem encontrado"]);

// slides do último post (carrossel); se a lista falhar, o iPhone mostra só a capa
const latest = chosen[0];
let slideUrls = [cover(latest)];
if (latest.media_type === "CAROUSEL_ALBUM") {
  const kids = await call(feed.base, `/${latest.id}/children`, { fields: "id,media_type,media_url,thumbnail_url" });
  const urls = (kids.body?.data || []).map(cover).filter(Boolean).slice(0, MAX_SLIDES);
  if (urls.length) slideUrls = urls;
  else if (kids.error) console.log(`::warning::Não consegui ler os slides do último post (${describe(kids.error)}); o iPhone mostra só a capa.`);
}

/** Legenda sem as hashtags do fim e sem quebras de linha. */
const cleanCaption = (c = "") =>
  c
    .replace(/(\s*#[\p{L}\p{N}_]+)+\s*$/u, "")
    .replace(/\s+/g, " ")
    .trim();
/** Texto alternativo: o do Instagram, senão a primeira frase da legenda, senão a data. */
const fmtDate = (iso) => new Date(iso).toLocaleDateString("pt-BR", { day: "numeric", month: "long", year: "numeric", timeZone: "America/Sao_Paulo" });
const altFor = (m) => {
  if (m.alt_text?.trim()) return m.alt_text.trim();
  const first = cleanCaption(m.caption).split(/(?<=[.!?])\s/)[0].replace(/#\S+/g, "").trim();
  if (first) return first.length > 140 ? `${first.slice(0, 137).trimEnd()}…` : first;
  return `Post de @${me.username} no Instagram, ${fmtDate(m.timestamp)}`;
};

// mesmos posts, mesma legenda e mesmos slides de antes, com os arquivos no lugar: não baixa nada
const previous = JSON.parse(await readFile(JSON_FILE, "utf8").catch(() => "{}"));
const exists = (f) => access(path.join(OUT_DIR, f)).then(() => true, () => false);
const unchanged =
  previous.version === 2 &&
  previous.username === me.username &&
  JSON.stringify(previous.posts?.map((p) => p.id)) === JSON.stringify(chosen.map((m) => m.id)) &&
  previous.posts?.[0]?.caption === cleanCaption(latest.caption) &&
  previous.posts?.[0]?.slides?.length === slideUrls.length &&
  (await Promise.all(previous.posts.flatMap((p) => [p.image.src, ...(p.slides || [])]).map((src) => exists(path.basename(src))))).every(Boolean);
if (unchanged) {
  console.log(`fetch-instagram: ${chosen.length} post(s) de @${me.username}, sem novidades.`);
  process.exit(0);
}

// baixa e recorta tudo antes de gravar qualquer arquivo
async function webp(url, size, what) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`não consegui baixar ${what} (${res.status}).`);
  return sharp(Buffer.from(await res.arrayBuffer()))
    .rotate()
    .resize(size.width, size.height, { fit: "cover", position: "attention" })
    .webp({ quality: 80 })
    .toBuffer();
}
const files = [];
const posts = [];
for (const [i, m] of chosen.entries()) {
  const name = `ig-${m.id}.webp`;
  files.push({ name, data: await webp(cover(m), TILE, `a capa do post ${m.id}`) });
  const post = {
    id: m.id,
    permalink: m.permalink,
    type: m.media_type,
    timestamp: m.timestamp,
    alt: altFor(m),
    image: { src: `/instagram/feed/${name}`, ...TILE },
  };
  if (i === 0) {
    post.caption = cleanCaption(m.caption);
    post.slides = [];
    for (const [n, url] of slideUrls.entries()) {
      const slide = `ig-${m.id}-${n + 1}.webp`;
      files.push({ name: slide, data: await webp(url, SLIDE, `o slide ${n + 1} do post ${m.id}`) });
      post.slides.push(`/instagram/feed/${slide}`);
    }
  }
  posts.push(post);
}

await mkdir(OUT_DIR, { recursive: true });
for (const f of files) await writeFile(path.join(OUT_DIR, f.name), f.data);
// apaga as imagens de posts que saíram da seção
const keep = new Set(files.map((f) => f.name));
for (const file of await readdir(OUT_DIR)) if (/^ig-.+\.webp$/.test(file) && !keep.has(file)) await rm(path.join(OUT_DIR, file));
// e as do formato antigo (public/img/ig-*.jpg e os WebP gerados delas)
for (const file of await readdir(LEGACY_DIR)) if (/^ig-.+\.jpg$/.test(file)) await rm(path.join(LEGACY_DIR, file));
for (const file of await readdir(path.join(LEGACY_DIR, "opt")).catch(() => [])) if (/^ig-.+\.webp$/.test(file)) await rm(path.join(LEGACY_DIR, "opt", file));

await writeFile(JSON_FILE, JSON.stringify({ version: 2, username: me.username, updatedAt: new Date().toISOString(), posts }, null, 2) + "\n");
console.log(`fetch-instagram: ${posts.length} post(s) de @${me.username} atualizados (${slideUrls.length} slide(s) no último).`);
