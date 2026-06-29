import Image from "next/image";
import { apnaGallery } from "@/lib/apna";
import { Reveal } from "@/components/motion/reveal";

const ratioClass: Record<string, string> = {
  portrait: "aspect-[4/5]",
  landscape: "aspect-[3/2]",
  square: "aspect-square",
};

export function ApnaGallery() {
  return (
    <section id="gallery" className="section-gap-lg">
      <div className="mx-auto max-w-[var(--container-max)] px-[var(--container-padding)]">
        <Reveal>
          <span className="text-caption text-text-muted">
            {apnaGallery.eyebrow}
          </span>
          <h2 className="mt-5 font-display text-h2">{apnaGallery.heading}</h2>
        </Reveal>

        <div className="mt-14 [column-gap:1.25rem] columns-2 lg:columns-4 lg:mt-16">
          {apnaGallery.images.map((img, i) => (
            <Reveal
              key={img.src}
              delay={(i % 4) * 0.05}
              className="mb-5 break-inside-avoid"
            >
              <figure className="group relative overflow-hidden">
                <div className={`relative w-full ${ratioClass[img.ratio]}`}>
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(max-width: 1024px) 50vw, 25vw"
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
