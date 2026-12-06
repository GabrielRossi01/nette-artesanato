import Image from "next/image";
import { contact, instagram, type Tone } from "@/content/site";
import { ArrowUpRight } from "./icons";

const toneBg: Record<Tone, string> = { blue: "bg-blue", rose: "bg-rose", sage: "bg-sage", sand: "bg-sand" };

/** Grade dos últimos posts. Fase 1: fotos fixas; fase 2: /api/instagram (Instagram Graph API). */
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
          {instagram.posts.map((p, k) => (
            <a
              key={k}
              href={contact.instagramUrl}
              target="_blank"
              rel="noopener"
              className={`group relative block aspect-square overflow-hidden rounded-[14px] ${"tone" in p ? toneBg[p.tone] : "bg-blue"}`}
            >
              {"image" in p ? (
                <Image
                  {...p.image}
                  sizes="(max-width: 760px) 33vw, 210px"
                  className="size-full object-cover transition-transform duration-600 ease-out group-hover-fine:scale-[1.04]"
                />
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
