import Image from "next/image";
import { cateringApproach } from "@/lib/catering";
import { Reveal } from "@/components/motion/reveal";

export function CateringApproach() {
  return (
    <section id="approach" className="section-gap-lg">
      <div className="mx-auto max-w-[var(--container-max)] px-[var(--container-padding)]">
        <div className="grid grid-cols-1 gap-x-12 gap-y-12 lg:grid-cols-12">
          {/* Text column */}
          <div className="lg:col-span-6">
            <Reveal>
              <span className="text-caption text-text-muted">
                {cateringApproach.eyebrow}
              </span>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-6 font-display text-h1">
                {cateringApproach.heading}
              </h2>
            </Reveal>
            <div className="mt-8 space-y-5">
              {cateringApproach.paragraphs.map((p, i) => (
                <Reveal key={i} delay={0.1 + i * 0.05}>
                  <p className="text-body-lg text-text-secondary">{p}</p>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Image column */}
          <Reveal direction="left" distance={40} className="lg:col-span-5 lg:col-start-8">
            <figure className="relative aspect-[3/4] w-full overflow-hidden">
              <Image
                src={cateringApproach.image.src}
                alt={cateringApproach.image.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </figure>
          </Reveal>
        </div>

        {/* Pillars — inline editorial row, not icon cards */}
        <div className="mt-16 grid grid-cols-1 gap-x-8 gap-y-8 border-t border-border pt-12 sm:grid-cols-2 lg:mt-20 lg:grid-cols-5">
          {cateringApproach.pillars.map((pillar, i) => (
            <Reveal key={pillar.title} delay={(i % 5) * 0.06}>
              <h3 className="font-display text-h4">{pillar.title}</h3>
              <p className="mt-2 text-small text-text-secondary">
                {pillar.body}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
