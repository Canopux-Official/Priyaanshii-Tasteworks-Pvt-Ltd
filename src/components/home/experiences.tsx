import Image from "next/image";
import { experiences } from "@/lib/content";
import { Reveal } from "@/components/motion/reveal";

/** Deliberate, art-directed spans so no two tiles read the same. */
const layout = [
  { col: "lg:col-span-5", ratio: "aspect-[4/5]", offset: "" },
  { col: "lg:col-span-7", ratio: "aspect-[16/11]", offset: "lg:mt-16" },
  { col: "lg:col-span-7", ratio: "aspect-[16/11]", offset: "" },
  { col: "lg:col-span-5", ratio: "aspect-[4/5]", offset: "lg:mt-16" },
  { col: "lg:col-span-6", ratio: "aspect-[3/2]", offset: "" },
  { col: "lg:col-span-6", ratio: "aspect-[3/2]", offset: "lg:mt-16" },
];

export function Experiences() {
  return (
    <section id="experiences" className="section-gap-lg bg-surface">
      <div className="mx-auto max-w-[var(--container-max)] px-[var(--container-padding)]">
        <Reveal>
          <span className="text-caption text-text-muted">
            Signature Experiences
          </span>
          <h2 className="mt-5 max-w-[20ch] font-display text-h2">
            Moments worth slowing down for.
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 items-start gap-x-6 gap-y-12 sm:grid-cols-2 lg:mt-16 lg:grid-cols-12">
          {experiences.map((exp, i) => (
            <Reveal
              key={exp.title}
              delay={(i % 2) * 0.08}
              className={`${layout[i].col} ${layout[i].offset}`}
            >
              <figure className="group">
                <div
                  className={`relative w-full overflow-hidden ${layout[i].ratio}`}
                >
                  <Image
                    src={exp.image.src}
                    alt={exp.image.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 40vw"
                    className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.05]"
                  />
                </div>
                <figcaption className="mt-4 flex items-baseline justify-between gap-4 border-t border-border pt-3">
                  <span className="font-display text-h4">{exp.title}</span>
                  <span className="text-caption text-text-muted">
                    {exp.caption}
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
