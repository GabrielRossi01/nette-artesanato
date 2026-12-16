/**
 * Conteúdo da seção "No Instagram".
 * Os posts vêm de content/instagram.json, que o GitHub Action (.github/workflows/instagram.yml →
 * scripts/fetch-instagram.mjs) atualiza todo dia: o mais recente vai para o iPhone, com os slides e a
 * legenda, e os 4 seguintes para a fileira. Sem posts salvos, valem as imagens fixas abaixo (public/instagram).
 */
import feed from "@/content/instagram.json";

export const PERFIL_URL = "https://www.instagram.com/nette_artesanato/";

type FeedPost = {
  id: string;
  permalink: string;
  type: "IMAGE" | "VIDEO" | "CAROUSEL_ALBUM";
  alt: string;
  image: { src: string; width: number; height: number };
  caption?: string;
  slides?: string[];
};
const posts: FeedPost[] = feed.version === 2 ? (feed.posts as FeedPost[]) : [];

/** Último post: aparece dentro do iPhone, passando os slides sozinho. */
const ultimoPostFixo = {
  // Troque pelo link do post (no Instagram: ··· › Copiar link). Enquanto isso, abre o perfil.
  url: PERFIL_URL,
  local: "São Paulo",
  legenda: "Tem coisa mais bonita que chegar em casa e ser recebido por uma guirlanda feita à mão?",
  alt: "Carrossel da guirlanda de Natal com laço xadrez, feita à mão pela Nette",
  slides: [
    "/instagram/ultimo-post-1.webp",
    "/instagram/ultimo-post-2.webp",
    "/instagram/ultimo-post-3.webp",
    "/instagram/ultimo-post-4.webp",
    "/instagram/ultimo-post-5.webp",
  ],
};

export const ultimoPost = posts[0]
  ? {
      url: posts[0].permalink,
      local: ultimoPostFixo.local,
      legenda: posts[0].caption ?? "",
      alt: posts[0].alt,
      slides: posts[0].slides?.length ? posts[0].slides : [posts[0].image.src],
    }
  : ultimoPostFixo;

/** Posts recentes: a fileira de 4 abaixo dos destaques. */
const recentesFixos = [
  { url: PERFIL_URL, img: "/instagram/recente-noite-dourada.webp", alt: "Carrossel Noite dourada, guirlanda dourada", carrossel: true },
  { url: PERFIL_URL, img: "/instagram/recente-laco.webp", alt: "Detalhe do laço xadrez da guirlanda de Natal", carrossel: false },
  { url: PERFIL_URL, img: "/instagram/recente-guirlanda-dourada.webp", alt: "Guirlanda dourada feita à mão", carrossel: false },
  { url: PERFIL_URL, img: "/instagram/recente-frutinhas.webp", alt: "Frutinhas vermelhas e galhos com efeito neve", carrossel: false },
];

export const recentes =
  posts.length > 1
    ? posts.slice(1, 5).map((p) => ({ url: p.permalink, img: p.image.src, alt: p.alt, carrossel: p.type === "CAROUSEL_ALBUM" }))
    : recentesFixos;

/**
 * Destaques: círculos como os do Instagram.
 * Por padrão levam para as seções do site; se preferir, use o link de cada destaque do Instagram.
 */
export type Destaque = {
  nome: string;
  href: string;
  anel: string;
  fundo: string;
  img?: string;
  icone?: "ovo" | "bandeirinhas" | "presente";
};

export const destaques: Destaque[] = [
  { nome: "Natal", href: "/#colecoes", anel: "#C8323F", fundo: "#CBDCEC", img: "/instagram/destaque-natal.webp" },
  { nome: "Páscoa", href: "/#colecoes", anel: "#E39E90", fundo: "#F2C4BA", icone: "ovo" },
  { nome: "Festa Junina", href: "/#colecoes", anel: "#C9A85A", fundo: "#E9C46A", icone: "bandeirinhas" },
  { nome: "Personalizados", href: "/#colecoes", anel: "#8E9B86", fundo: "#C9D3C1", icone: "presente" },
  { nome: "Assinatura", href: "/#assinatura", anel: "#9FB8D0", fundo: "#CBDCEC", img: "/instagram/destaque-assinatura.webp" },
];
