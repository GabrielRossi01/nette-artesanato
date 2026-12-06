import { contact, plans, site } from "@/content/site";

/** Dados estruturados: LocalBusiness com os planos da assinatura como Offer. */
export function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${site.url}/#business`,
    name: site.name,
    description: site.description,
    url: site.url,
    image: `${site.url}/og.jpg`,
    logo: `${site.url}/img/logo-azul-1080.png`,
    telephone: "+55 11 98401-8083",
    email: contact.email,
    founder: { "@type": "Person", name: site.owner, jobTitle: "Designer e artista floral" },
    address: { "@type": "PostalAddress", addressLocality: "São Paulo", addressRegion: "SP", addressCountry: "BR" },
    areaServed: "São Paulo – Zona Oeste",
    sameAs: [contact.instagramUrl],
    priceRange: "R$ 350 – R$ 420",
    paymentAccepted: "Pix, transferência bancária",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Assinatura floral",
      itemListElement: plans.items.map((p) => ({
        "@type": "Offer",
        name: `Assinatura floral ${p.name.toLowerCase()}`,
        description: `${p.sub}; ${p.cycle}`,
        priceCurrency: "BRL",
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          priceCurrency: "BRL",
          minPrice: Number(p.price.replace(/\D/g, "")),
        },
      })),
    },
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
