import Image from "next/image";
import { sukoonAmbience } from "@/lib/sukoon";
import { Reveal } from "@/components/motion/reveal";

const ratioClass: Record<string, string> = {
  portrait: "aspect-[4/5]",
  landscape: "aspect-[3/2]",
  square: "aspect-square",
};

/** Art-directed spans + offsets so the grid reads as a composition, not a feed. */
const spans = [
  "lg:col-span-5",
  "lg:col-span-7",
  "lg:col-span-4 lg:mt-12",
  "lg:col-span-4",
  "lg:col-span-4 lg:mt-12",
  "lg:col-span-7",
];

export function SukoonAmbience() {
  return (
    <section id="ambience" className="section-gap-lg bg-surface">
      <div className="mx-auto max-w-[var(--container-max)] px-[var(--container-padding)]">
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <span className="text-caption text-text-muted">
              {sukoonAmbience.eyebrow}
            </span>
            <h2 className="mt-5 font-display text-h2">
              {sukoonAmbience.heading}
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-4 lg:col-start-9">
            <p className="text-body text-text-secondary">{sukoonAmbience.copy}</p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 items-start gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-12">
          {sukoonAmbience.images.map((img, i) => (
            <Reveal
              key={img.src}
              delay={(i % 3) * 0.06}
              className={spans[i] ?? "lg:col-span-4"}
            >
              <figure className="group relative w-full overflow-hidden">
                <div className={`relative w-full ${ratioClass[img.ratio]}`}>
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 40vw"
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
