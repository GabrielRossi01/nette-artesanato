/**
 * Gera o token do Instagram pelo fluxo oficial "Business Login for Instagram" da Meta
 * (developers.facebook.com/docs/instagram-platform/instagram-api-with-instagram-login/business-login)
 * e guarda direto no secret IG_ACCESS_TOKEN do GitHub. O token nunca aparece na tela.
 *
 * Uso (no computador, na pasta do projeto):  node scripts/instagram-token.mjs
 *
 * Pede: o "ID do app do Instagram", a URL de redirecionamento cadastrada no app (a do site) e a
 * "Chave secreta do app do Instagram" (digitada sem aparecer; não é salva em lugar nenhum).
 * Passos: abre o login do Instagram → você autoriza → cola aqui o endereço para onde o navegador foi →
 * troca o código por um token curto (api.instagram.com) → troca por um de 60 dias (graph.instagram.com) →
 * confere a conta (/me) → salva com `gh secret set` (ou copia para a área de transferência, se o gh não estiver logado).
 */
import { execFileSync, spawn, spawnSync } from "node:child_process";
import readline from "node:readline";

const OAUTH = process.env.IG_OAUTH_BASE || "https://api.instagram.com";
const GRAPH = process.env.IG_API_BASE || "https://graph.instagram.com";
const AUTH_PAGE = process.env.IG_AUTH_PAGE || "https://www.instagram.com/oauth/authorize";
const VERSION = process.env.IG_API_VERSION || "v27.0";

const rl = readline.createInterface({ input: process.stdin, output: process.stdout, terminal: process.stdin.isTTY });
let muted = false;
rl._writeToOutput = (s) => {
  if (!muted || /\r?\n$/.test(s)) process.stdout.write(muted ? "\n" : s);
};
const lines = rl[Symbol.asyncIterator]();
async function ask(question, { secret = false } = {}) {
  process.stdout.write(question);
  muted = secret;
  const { value } = await lines.next();
  muted = false;
  if (secret && !process.stdin.isTTY) process.stdout.write("\n");
  return (value ?? "").trim();
}
function stop(msg) {
  console.error(`\n✖ ${msg}`);
  rl.close();
  process.exit(1);
}
/** chamada à Meta; em erro mostra só a mensagem dela (nunca URL, código ou token) */
async function meta(url, init) {
  const res = await fetch(url, init).catch((e) => stop(`falha de rede: ${e.message}`));
  const body = await res.json().catch(() => ({}));
  if (!res.ok || body.error || body.error_message) {
    const m = body.error?.message || body.error_message || body.error_description || `HTTP ${res.status}`;
    stop(`a Meta recusou: ${m}`);
  }
  return body;
}
function openBrowser(url) {
  if (process.env.IG_NO_BROWSER) return;
  const [cmd, args] =
    process.platform === "win32" ? ["rundll32", ["url.dll,FileProtocolHandler", url]] : process.platform === "darwin" ? ["open", [url]] : ["xdg-open", [url]];
  try {
    spawn(cmd, args, { stdio: "ignore", detached: true }).unref();
  } catch {}
}

console.log("\nToken do Instagram para o site (login empresarial do Instagram)\n");
console.log("Antes: no painel da Meta, em Instagram → Configuração da API com login empresarial do Instagram →");
console.log("“Configurar login empresarial do Instagram”, cadastre a URL do site em “URLs de redirecionamento OAuth válidos”.\n");

const appId = await ask("1) ID do app do Instagram (aparece no topo dessa tela): ");
if (!/^\d+$/.test(appId)) stop("o ID do app do Instagram tem só números.");
let redirect = await ask("2) URL de redirecionamento cadastrada (ex.: https://seu-site.vercel.app/): ");
if (!/^https:\/\//.test(redirect)) stop("a URL precisa começar com https://");

const auth = new URL(AUTH_PAGE);
for (const [k, v] of Object.entries({
  enable_fb_login: "0",
  force_authentication: "1",
  client_id: appId,
  redirect_uri: redirect,
  response_type: "code",
  scope: "instagram_business_basic",
}))
  auth.searchParams.set(k, v);
console.log(`\n3) Abrindo o login do Instagram no navegador. Se não abrir, copie este endereço:\n   ${auth}\n`);
console.log("   Entre com @nette_artesanato e clique em Permitir. O navegador vai para o site com ?code=... no endereço.");
openBrowser(auth.toString());

const pasted = await ask("\n4) Cole aqui o endereço COMPLETO da barra do navegador depois de permitir: ");
let code = pasted;
try {
  const u = new URL(pasted);
  if (u.searchParams.get("error")) stop(`o Instagram não autorizou: ${u.searchParams.get("error_description") || u.searchParams.get("error")}`);
  code = u.searchParams.get("code") || "";
} catch {}
code = code.replace(/#_$/, "").trim();
if (!code) stop("não achei o ?code= no endereço colado.");

const secret = await ask("5) Chave secreta do app do Instagram (não aparece ao digitar): ", { secret: true });
if (!secret) stop("a chave secreta é obrigatória.");

// troca o código por um token curto (1 hora)
const short = await meta(`${OAUTH}/oauth/access_token`, {
  method: "POST",
  body: new URLSearchParams({ client_id: appId, client_secret: secret, grant_type: "authorization_code", redirect_uri: redirect, code }),
});
const shortToken = short.access_token || short.data?.[0]?.access_token;
if (!shortToken) stop("a Meta não devolveu o token curto.");

// troca por um token de 60 dias
const longUrl = new URL(`${GRAPH}/access_token`);
longUrl.searchParams.set("grant_type", "ig_exchange_token");
longUrl.searchParams.set("client_secret", secret);
longUrl.searchParams.set("access_token", shortToken);
const long = await meta(longUrl);
const token = long.access_token;
if (!token) stop("a Meta não devolveu o token de 60 dias.");

// confere se o token funciona na rota usada pelo site
const meUrl = new URL(`${GRAPH}/${VERSION}/me`);
meUrl.searchParams.set("fields", "user_id,username");
meUrl.searchParams.set("access_token", token);
const me = await meta(meUrl);
const days = Math.floor((long.expires_in || 0) / 86400);
console.log(`\n✔ Token de @${me.username} gerado e testado (vale ${days} dias; ${token.length} caracteres, começa com ${token.slice(0, 2) === "IG" ? "IG" : "outro prefixo"}).`);

// salva no GitHub sem mostrar o token
let repo = process.env.IG_REPO;
if (!repo) {
  try {
    const origin = execFileSync("git", ["remote", "get-url", "origin"], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
    repo = origin.match(/github\.com[/:]([^/]+\/[^/.]+)/)?.[1];
  } catch {}
}
const gh = process.env.IG_DRY_SAVE ? { status: 1 } : spawnSync("gh", ["secret", "set", "IG_ACCESS_TOKEN", ...(repo ? ["--repo", repo] : [])], { input: token, stdio: ["pipe", "ignore", "ignore"] });
if (gh.status === 0) {
  console.log(`✔ Salvo no secret IG_ACCESS_TOKEN de ${repo}. Agora é só rodar o workflow (Actions → Instagram → Run workflow).`);
} else {
  const clip = process.env.IG_DRY_SAVE
    ? { status: 1 }
    : process.platform === "win32"
      ? spawnSync("clip", [], { input: token })
      : process.platform === "darwin"
        ? spawnSync("pbcopy", [], { input: token })
        : spawnSync("xclip", ["-selection", "clipboard"], { input: token });
  if (clip.status === 0) {
    console.log("• O gh não está logado, então copiei o token para a área de transferência.");
    console.log("  Cole em GitHub → Settings → Secrets and variables → Actions → IG_ACCESS_TOKEN → Update,");
    console.log("  depois copie qualquer outro texto para tirar o token da área de transferência.");
  } else {
    console.log("• Não consegui salvar no GitHub nem copiar (modo de teste ou sem gh/área de transferência).");
  }
}
rl.close();
