import type { MetadataRoute } from "next";
import { collections, gallery } from "@/content/site";
import { siteUrl } from "@/lib/site-url";

export const dynamic = "force-static";

/**
 * Página única + as imagens do site (o Google Imagens também traz visitas).
 * Gerado a cada build: lastModified = data do deploy e as imagens acompanham o que estiver em content/site.ts.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const images = new Set<string>(["/og.jpg"]);
  for (const c of collections.items) if ("image" in c) images.add(c.image.src);
  for (const g of gallery.items) images.add(g.image.src);
  return [
    {
      url: `${siteUrl}/`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
      images: [...images].map((src) => `${siteUrl}${src}`),
    },
  ];
}
