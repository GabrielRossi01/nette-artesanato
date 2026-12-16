import type { MetadataRoute } from "next";
import { about, backstage, brandVideo, collections, featured, gallery } from "@/content/site";
import { siteUrl } from "@/lib/site-url";

export const dynamic = "force-static";

/**
 * Página única + as fotos e o vídeo que aparecem nela (Google Imagens e Vídeos também trazem visitas).
 * Gerado a cada build: lastModified = data do deploy e a lista acompanha o que estiver em content/site.ts.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const abs = (src: string) => `${siteUrl}${src}`;
  const images = new Set<string>(["/og.jpg", featured.images.big.src, ...featured.images.small.map((i) => i.src), about.portrait.src]);
  for (const c of collections.items) if ("image" in c) images.add(c.image.src);
  for (const s of backstage.shots) if ("image" in s) images.add(s.image.src);
  for (const g of gallery.items) images.add(g.image.src);
  return [
    {
      url: `${siteUrl}/`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
      images: [...images].map(abs),
      videos: [
        {
          title: brandVideo.name,
          description: brandVideo.description,
          thumbnail_loc: abs(brandVideo.poster.src),
          content_loc: abs(brandVideo.mp4),
          duration: brandVideo.duration,
          publication_date: brandVideo.uploadDate,
          family_friendly: "yes",
        },
      ],
    },
  ];
}
