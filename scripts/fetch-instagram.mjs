/**
 * Busca os últimos posts de @nette_artesanato (Instagram API with Instagram Login) e grava:
 *   - public/img/ig-<id>.jpg   foto quadrada 1080×1080 (o optimize-images gera os WebP depois)
 *   - content/instagram.json   lista usada por components/InstagramGrid.tsx
 *
 * Roda no GitHub Action .github/workflows/instagram.yml (todo dia) ou à mão:
 *   IG_ACCESS_TOKEN=... node scripts/fetch-instagram.mjs
 *
 * Variáveis: IG_ACCESS_TOKEN (obrigatória), IG_POSTS (padrão 6), IG_API_VERSION (padrão v27.0),
 * IG_API_BASE (padrão https://graph.instagram.com; só para testes).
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
 * Tokens da Instagram API with Instagram Login começam com "IG"; os do Facebook, com "EAA".
 */
function tokenHint(t) {
  const size = `o token salvo tem ${t.length} caracteres`;
  if (/^EAA/.test(t)) return `${size} e é um token do Facebook (começa com EAA). Gere o token em Instagram → Configuração da API com login do Instagram → Gerar token: ele começa com IG.`;
  if (/^\d+$/.test(t)) return `${size} e só tem números: parece o ID do app ou da conta, não o token. Copie o token gerado em Instagram → Configuração da API com login do Instagram → Gerar token.`;
  if (/^[0-9a-f]{32}$/i.test(t)) return `${size} e parece a chave secreta do app (App Secret) ou o Client token, não o token de acesso.`;
  if (/[^A-Za-z0-9_\-|.]/.test(t)) return `${size} e contém caracteres que um token não tem: provavelmente foi copiado com texto a mais.`;
  if (!/^IG/.test(t)) return `${size} e não começa com IG, como os tokens do Instagram: confira se copiou o valor certo.`;
  if (t.length < 100) return `${size}, o que é curto demais para um token do Instagram: provavelmente foi copiado pela metade.`;
  return `${size} e começa com IG (formato esperado): se o erro persistir, gere um token novo e troque o secret.`;
}

/** GET na API; erros mostram só a mensagem da Meta, nunca a URL (que contém o token) */
async function api(pathname, params) {
  const url = new URL(`${BASE}/${VERSION}${pathname}`);
  for (const [k, v] of Object.entries(params)) url.searchParams.set(k, v);
  url.searchParams.set("access_token", TOKEN);
  const res = await fetch(url);
  const body = await res.json().catch(() => ({}));
  if (!res.ok || body.error) {
    const e = body.error || {};
    const hint = e.code === 190 ? `\nDiagnóstico: ${tokenHint(TOKEN)}` : "";
    console.error(`fetch-instagram: a API do Instagram respondeu ${res.status}${e.code ? ` (código ${e.code})` : ""}: ${e.message || "sem detalhes"}${hint}`);
    process.exit(1);
  }
  return body;
}

const me = await api("/me", { fields: "user_id,username" });
const userId = me.user_id || me.id;
const media = await api(`/${userId}/media`, {
  fields: "id,media_type,media_url,thumbnail_url,permalink,timestamp,alt_text",
  limit: String(COUNT * 2),
});

// vídeos usam a capa (thumbnail_url); posts sem imagem disponível são pulados
const chosen = (media.data || [])
  .map((m) => ({ ...m, image: m.media_type === "VIDEO" ? m.thumbnail_url : m.media_url || m.thumbnail_url }))
  .filter((m) => m.image && m.permalink)
  .slice(0, COUNT);

if (chosen.length === 0) throw new Error("nenhum post com imagem encontrado; nada foi alterado.");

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
