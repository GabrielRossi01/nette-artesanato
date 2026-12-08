/**
 * Endereço público do site, resolvido no build (só no servidor):
 * 1. NEXT_PUBLIC_SITE_URL, se definido (ex.: o domínio próprio, quando houver);
 * 2. o domínio de produção que a Vercel informa no build (VERCEL_PROJECT_PRODUCTION_URL):
 *    o .vercel.app hoje, o domínio próprio assim que ele for ligado ao projeto;
 * 3. localhost, fora da Vercel.
 * Assim canonical, Open Graph, sitemap e JSON-LD apontam sempre para o endereço que existe de verdade.
 */
const fromEnv = process.env.NEXT_PUBLIC_SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "");

export const siteUrl = (fromEnv || "http://localhost:3000").replace(/\/+$/, "");
