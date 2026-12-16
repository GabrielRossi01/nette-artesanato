import { about, arrangements, brandVideo, collections, contact, faq, featured, plans, site, subscription } from "@/content/site";
import { siteUrl } from "@/lib/site-url";

/**
 * Dados estruturados (schema.org) gerados do conteúdo: qualquer mudança em content/site.ts
 * (perguntas, coleções, arranjos) já atualiza o que o Google lê, sem editar este arquivo.
 * Sem preços: tudo é orçamento sob consulta.
 */
export function JsonLd() {
  const abs = (src: string) => `${siteUrl}${src}`;
  const id = (k: string) => `${siteUrl}/#${k}`;
  const service = (name: string, description: string, image?: string) => ({
    "@type": "Offer",
    itemOffered: { "@type": "Service", name, description, ...(image ? { image: abs(image) } : {}), areaServed: "São Paulo, SP" },
  });

  const business = {
    "@type": "Florist",
    "@id": id("business"),
    name: site.name,
    alternateName: site.shortName,
    description: site.description,
    slogan: site.motto,
    url: `${siteUrl}/`,
    image: [abs("/og.jpg"), abs(featured.images.big.src), abs("/img/guirlanda-natal.png"), abs(subscription.image.src)],
    logo: abs("/img/logo-azul-1080.png"),
    telephone: site.phoneE164,
    email: contact.email,
    founder: { "@type": "Person", name: site.owner, jobTitle: "Designer e artista floral", image: abs(about.portrait.src) },
    foundingDate: site.foundingYear,
    address: { "@type": "PostalAddress", addressLocality: "São Paulo", addressRegion: "SP", addressCountry: "BR" },
    areaServed: { "@type": "City", name: "São Paulo" },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: site.phoneE164,
      contactType: "customer service",
      availableLanguage: "Portuguese",
      areaServed: "BR",
    },
    sameAs: [contact.instagramUrl],
    paymentAccepted: "Pix, transferência bancária",
    knowsAbout: ["guirlandas de Natal", "arranjos de flores frescas", "flores realistas", "flores secas", "decoração sazonal", "assinatura de flores"],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Peças e serviços",
      itemListElement: [
        ...collections.items.map((c) => service(c.title, c.text, "image" in c ? c.image.src : undefined)),
        ...arrangements.kinds.map((k) => service(k.title, k.text, k.image.src)),
        service("Assinatura floral", plans.lead, subscription.image.src),
      ],
    },
  };

  const graph = [
    {
      "@type": "WebSite",
      "@id": id("website"),
      url: `${siteUrl}/`,
      name: site.name,
      description: site.description,
      inLanguage: "pt-BR",
      publisher: { "@id": id("business") },
    },
    {
      "@type": "WebPage",
      "@id": id("webpage"),
      url: `${siteUrl}/`,
      name: site.title,
      description: site.description,
      inLanguage: "pt-BR",
      isPartOf: { "@id": id("website") },
      about: { "@id": id("business") },
      primaryImageOfPage: { "@type": "ImageObject", url: abs("/og.jpg"), width: 1200, height: 630 },
      video: { "@id": id("video") },
    },
    {
      "@type": "VideoObject",
      "@id": id("video"),
      name: brandVideo.name,
      description: brandVideo.description,
      thumbnailUrl: abs(brandVideo.poster.src),
      contentUrl: abs(brandVideo.mp4),
      uploadDate: brandVideo.uploadDate,
      duration: `PT${brandVideo.duration}S`,
      inLanguage: "pt-BR",
      width: brandVideo.poster.width,
      height: brandVideo.poster.height,
      publisher: { "@id": id("business") },
    },
    business,
    {
      "@type": "FAQPage",
      "@id": id("faq"),
      inLanguage: "pt-BR",
      mainEntity: faq.items.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a + (f.link ? f.link.label + (f.after ?? "") : "") },
      })),
    },
  ];

  const json = JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
