import Image from "next/image";
import { sukoonExperience } from "@/lib/sukoon";
import { Reveal } from "@/components/motion/reveal";

export function SukoonExperience() {
  return (
    <section id="experience" className="section-gap-lg">
      <div className="mx-auto grid max-w-[var(--container-max)] grid-cols-1 items-center gap-x-12 gap-y-12 px-[var(--container-padding)] lg:grid-cols-12">
        {/* Imagery — primary with offset detail */}
        <Reveal direction="right" distance={40} className="lg:col-span-6">
          <div className="relative">
            <figure className="relative aspect-[4/5] w-full overflow-hidden">
              <Image
                src={sukoonExperience.image.src}
                alt={sukoonExperience.image.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </figure>
            <figure className="absolute -bottom-10 -right-6 hidden aspect-[3/4] w-2/5 overflow-hidden border-8 border-background sm:block">
              <Image
                src={sukoonExperience.detailImage.src}
                alt={sukoonExperience.detailImage.alt}
                fill
                sizes="20vw"
                className="object-cover"
              />
            </figure>
          </div>
        </Reveal>

        {/* Typography */}
        <div className="lg:col-span-5 lg:col-start-8">
          <Reveal>
            <span className="text-caption text-text-muted">
              {sukoonExperience.eyebrow}
            </span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-6 font-display text-h2">
              {sukoonExperience.heading}
            </h2>
          </Reveal>
          <div className="mt-8 space-y-5">
            {sukoonExperience.paragraphs.map((p, i) => (
              <Reveal key={i} delay={0.1 + i * 0.05}>
                <p className="text-body-lg text-text-secondary">{p}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
