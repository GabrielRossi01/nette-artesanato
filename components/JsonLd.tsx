import { arrangements, contact, plans, site } from "@/content/site";

/** Dados estruturados: LocalBusiness com o catálogo de serviços (sem preços: orçamento sob consulta). */
export function JsonLd() {
  const service = (name: string, description: string) => ({
    "@type": "Offer",
    itemOffered: { "@type": "Service", name, description },
  });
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
    foundingDate: "2012",
    address: { "@type": "PostalAddress", addressLocality: "São Paulo", addressRegion: "SP", addressCountry: "BR" },
    areaServed: { "@type": "City", name: "São Paulo" },
    sameAs: [contact.instagramUrl],
    paymentAccepted: "Pix, transferência bancária",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Serviços",
      itemListElement: [
        ...plans.items.map((p) => service(`Assinatura floral ${p.name.toLowerCase()}`, `${p.sub}; ${p.cycle}`)),
        ...arrangements.kinds.map((k) => service(k.title, k.text)),
      ],
    },
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
