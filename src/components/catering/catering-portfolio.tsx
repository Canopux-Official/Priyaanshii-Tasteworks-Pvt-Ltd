import Image from "next/image";
import { cateringPortfolio } from "@/lib/catering";
import { Reveal } from "@/components/motion/reveal";

const ratioClass: Record<string, string> = {
  portrait: "aspect-[4/5]",
  landscape: "aspect-[3/2]",
  square: "aspect-square",
};

export function CateringPortfolio() {
  return (
    <section id="portfolio" className="section-gap-lg">
      <div className="mx-auto max-w-[var(--container-max)] px-[var(--container-padding)]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <span className="text-caption text-text-muted">
              {cateringPortfolio.eyebrow}
            </span>
            <h2 className="mt-5 font-display text-h2">
              {cateringPortfolio.heading}
            </h2>
          </Reveal>
        </div>

        <div className="mt-14 [column-gap:1.5rem] columns-1 sm:columns-2 lg:columns-3 lg:mt-16">
          {cateringPortfolio.images.map((img, i) => (
            <Reveal
              key={img.src}
              delay={(i % 3) * 0.06}
              className="mb-6 break-inside-avoid"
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
