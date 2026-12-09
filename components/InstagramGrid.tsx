import Image from "next/image";
import { contact, instagram, type Tone } from "@/content/site";
import feed from "@/content/instagram.json";
import { ArrowUpRight } from "./icons";

const toneBg: Record<Tone, string> = { blue: "bg-blue", rose: "bg-rose", sage: "bg-sage", sand: "bg-sand" };

type Post = {
  id: string;
  permalink: string;
  type: "IMAGE" | "VIDEO" | "CAROUSEL_ALBUM";
  image: { src: string; alt: string; width: number; height: number };
};
const posts = feed.posts as Post[];

const tile = "group relative block aspect-square overflow-hidden rounded-[14px]";
const img = "size-full object-cover transition-transform duration-600 ease-out group-hover-fine:scale-[1.04]";

/**
 * Últimos posts de @nette_artesanato. Os posts vêm de content/instagram.json, atualizado todo dia pelo
 * GitHub Action (.github/workflows/instagram.yml → scripts/fetch-instagram.mjs). Sem posts, usa a grade fixa.
 */
export function InstagramGrid() {
  return (
    <section aria-label={instagram.label} className="pt-6 pb-24">
      <div className="wrap">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-5">
          <span className="eyebrow">{instagram.eyebrow}</span>
          <a
            href={contact.instagramUrl}
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-2 font-display text-[16px] font-medium no-underline"
          >
            {instagram.follow} <ArrowUpRight size={16} />
          </a>
        </div>
        <div className="grid grid-cols-6 gap-2.5 max-[760px]:grid-cols-3">
          {posts.length > 0
            ? posts.map((p) => (
                <a
                  key={p.id}
                  href={p.permalink}
                  target="_blank"
                  rel="noopener"
                  aria-label={`${instagram.postLabel}: ${p.image.alt}`}
                  className={`${tile} bg-line`}
                >
                  <Image {...p.image} alt="" sizes="(max-width: 760px) 33vw, 210px" className={img} />
                  {p.type !== "IMAGE" && (
                    <span className="absolute top-2 right-2 rounded-full bg-graphite/60 px-2 py-0.5 text-[11px] font-semibold text-paper backdrop-blur-sm">
                      {p.type === "VIDEO" ? instagram.videoLabel : instagram.albumLabel}
                    </span>
                  )}
                </a>
              ))
            : instagram.posts.map((p, k) => (
                <a
                  key={k}
                  href={contact.instagramUrl}
                  target="_blank"
                  rel="noopener"
                  className={`${tile} ${"tone" in p ? toneBg[p.tone] : "bg-blue"}`}
                >
                  {"image" in p ? (
                    <Image {...p.image} sizes="(max-width: 760px) 33vw, 210px" className={img} />
                  ) : (
                    <span className="absolute inset-0 grid place-items-center text-[11px] font-semibold tracking-[0.1em] text-graphite uppercase opacity-70">
                      {p.soon}
                    </span>
                  )}
                </a>
              ))}
        </div>
      </div>
    </section>
  );
}
