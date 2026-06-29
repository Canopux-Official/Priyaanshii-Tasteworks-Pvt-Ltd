import Image from "next/image";
import { intro } from "@/lib/content";
import { Reveal } from "@/components/motion/reveal";

export function Intro() {
  return (
    <section id="about" className="section-gap-lg">
      <div className="mx-auto grid max-w-[var(--container-max)] grid-cols-1 items-center gap-x-12 gap-y-12 px-[var(--container-padding)] lg:grid-cols-12">
        <div className="lg:col-span-5 lg:pr-6">
          <Reveal>
            <span className="text-caption text-text-muted">{intro.eyebrow}</span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-6 font-display text-h2">{intro.heading}</h2>
          </Reveal>
          <div className="mt-8 space-y-5">
            {intro.paragraphs.map((p, i) => (
              <Reveal key={i} delay={0.1 + i * 0.05}>
                <p className="text-body-lg text-text-secondary">{p}</p>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.25}>
            <p className="mt-10 font-display text-h4 italic text-text-secondary">
              — {intro.signature}
            </p>
          </Reveal>
        </div>

        <Reveal
          direction="left"
          distance={40}
          className="lg:col-span-6 lg:col-start-7"
        >
          <figure className="relative aspect-[4/5] w-full overflow-hidden">
            <Image
              src={intro.image.src}
              alt={intro.image.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
