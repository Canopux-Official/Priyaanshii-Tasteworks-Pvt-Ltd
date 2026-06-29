import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { gallery } from "@/lib/content";
import { Reveal } from "@/components/motion/reveal";

const ratioClass: Record<string, string> = {
  portrait: "aspect-[4/5]",
  landscape: "aspect-[3/2]",
  square: "aspect-square",
};

export function Gallery() {
  return (
    <section id="gallery" className="section-gap-lg bg-surface">
      <div className="mx-auto max-w-[var(--container-max)] px-[var(--container-padding)]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <span className="text-caption text-text-muted">Gallery</span>
            <h2 className="mt-5 max-w-[16ch] font-display text-h2">
              A glimpse of the table we set.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Link
              href="#gallery"
              className="group inline-flex items-center gap-2 text-nav text-foreground transition-opacity hover:opacity-70"
            >
              View Full Gallery
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                strokeWidth={1.5}
              />
            </Link>
          </Reveal>
        </div>

        <div className="mt-14 [column-gap:1.25rem] columns-1 sm:columns-2 lg:columns-3 lg:mt-16">
          {gallery.map((img, i) => (
            <Reveal
              key={img.src}
              delay={(i % 3) * 0.06}
              className="mb-5 break-inside-avoid"
            >
              <figure className="group relative overflow-hidden">
                <div className={`relative w-full ${ratioClass[img.ratio]}`}>
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.05]"
                  />
                </div>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
