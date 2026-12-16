/**
 * Busca os últimos posts de @nette_artesanato (Instagram API with Instagram Login) e grava:
 *   - public/img/ig-<id>.jpg   foto quadrada 1080×1080 (o optimize-images gera os WebP depois)
 *   - content/instagram.json   lista usada por components/InstagramGrid.tsx
 *
 * Roda no GitHub Action .github/workflows/instagram.yml (todo dia) ou à mão:
 *   IG_ACCESS_TOKEN=... node scripts/fetch-instagram.mjs
 *
 * Variáveis: IG_ACCESS_TOKEN (obrigatória), IG_POSTS (padrão 6), IG_API_VERSION (padrão v27.0),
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
import { access, readdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

// tira espaços, quebras de linha e aspas que às vezes vêm junto ao colar o token no secret
const TOKEN = (process.env.IG_ACCESS_TOKEN || "").replace(/\s+/g, "").replace(/^["']+|["']+$/g, "");
const COUNT = Number(process.env.IG_POSTS || 6);
const VERSION = process.env.IG_API_VERSION || "v27.0";
const BASE = (process.env.IG_API_BASE || "https://graph.instagram.com").replace(/\/$/, "");
const SIZE = 1080;
const IMG_DIR = path.resolve("public/img");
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
const MEDIA_FIELDS = "id,media_type,media_url,thumbnail_url,permalink,timestamp,alt_text";

/** Caminho 1: Instagram API with Instagram Login (graph.instagram.com) */
async function viaInstagram() {
  const me = await call(BASE, "/me", { fields: "user_id,username" });
  if (me.error) return { error: me.error };
  const id = me.body.user_id || me.body.id;
  const media = await call(BASE, `/${id}/media`, { fields: MEDIA_FIELDS, limit: String(COUNT * 2) });
  if (media.error) return { error: media.error, fatal: true };
  return { username: me.body.username, data: media.body.data || [], route: "Instagram API (login do Instagram)" };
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
  return { username: ig.username, data: media.body.data || [], route: "Instagram API com login unificado (graph.facebook.com)" };
}

/**
 * Tipo, permissões e validade de um token do Facebook/unificado (o próprio token pode se inspecionar).
 * Devolve linhas de texto sem o token; avisa no Action se faltar pouco para vencer.
 */
async function tokenInfo() {
  const r = await call(FB_BASE, "/debug_token", { input_token: TOKEN });
  const d = r.body?.data;
  if (!d) return [];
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
  return { username: ig.username, data: media.body.data || [], route: "Instagram API via Facebook (graph.facebook.com)" };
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
const chosen = (media.data || [])
  .map((m) => ({ ...m, image: m.media_type === "VIDEO" ? m.thumbnail_url : m.media_url || m.thumbnail_url }))
  .filter((m) => m.image && m.permalink)
  .slice(0, COUNT);

if (chosen.length === 0) fail(["nenhum post com imagem encontrado"]);

// mesmos posts de antes e fotos no lugar: não baixa nada (evita commits sem mudança no Action)
const previous = JSON.parse(await readFile(JSON_FILE, "utf8").catch(() => "{}"));
const sameIds = JSON.stringify(previous.posts?.map((p) => p.id)) === JSON.stringify(chosen.map((m) => m.id));
const exists = (f) => access(path.join(IMG_DIR, f)).then(() => true, () => false);
const allThere = (await Promise.all(chosen.map((m) => exists(`ig-${m.id}.jpg`)))).every(Boolean);
if (sameIds && allThere && previous.username === me.username) {
  console.log(`fetch-instagram: ${chosen.length} post(s) de @${me.username}, sem novidades.`);
  process.exit(0);
}

// baixa e recorta tudo antes de gravar qualquer arquivo
const fmtDate = (iso) => new Date(iso).toLocaleDateString("pt-BR", { day: "numeric", month: "long", year: "numeric", timeZone: "America/Sao_Paulo" });
const files = [];
for (const m of chosen) {
  const res = await fetch(m.image);
  if (!res.ok) throw new Error(`não consegui baixar a imagem do post ${m.id} (${res.status}).`);
  const jpg = await sharp(Buffer.from(await res.arrayBuffer()))
    .rotate()
    .resize(SIZE, SIZE, { fit: "cover", position: "attention" })
    .jpeg({ quality: 84, mozjpeg: true })
    .toBuffer();
  files.push({ name: `ig-${m.id}.jpg`, jpg, post: m });
}

const posts = files.map(({ name, post: m }) => ({
  id: m.id,
  permalink: m.permalink,
  type: m.media_type,
  timestamp: m.timestamp,
  image: {
    src: `/img/${name}`,
    alt: m.alt_text?.trim() || `Post de @${me.username || "nette_artesanato"} no Instagram, ${fmtDate(m.timestamp)}`,
    width: SIZE,
    height: SIZE,
  },
}));

for (const f of files) await writeFile(path.join(IMG_DIR, f.name), f.jpg);
// apaga fotos de posts que saíram da grade (e os WebP gerados delas)
const keep = new Set(files.map((f) => f.name.replace(/\.jpg$/, "")));
for (const file of await readdir(IMG_DIR)) {
  const m = file.match(/^(ig-[^.]+)\.jpg$/);
  if (m && !keep.has(m[1])) await rm(path.join(IMG_DIR, file));
}
for (const file of await readdir(path.join(IMG_DIR, "opt")).catch(() => [])) {
  const m = file.match(/^(ig-.+)-\d+\.webp$/);
  if (m && !keep.has(m[1])) await rm(path.join(IMG_DIR, "opt", file));
}

await writeFile(JSON_FILE, JSON.stringify({ username: me.username, updatedAt: new Date().toISOString(), posts }, null, 2) + "\n");
console.log(`fetch-instagram: ${posts.length} post(s) de @${me.username} atualizados.`);
