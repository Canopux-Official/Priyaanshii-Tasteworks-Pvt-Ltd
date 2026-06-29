import Image from "next/image";
import { apnaStory } from "@/lib/apna";
import { Reveal } from "@/components/motion/reveal";

export function ApnaStory() {
  return (
    <section id="story" className="section-gap-lg">
      <div className="mx-auto max-w-[var(--container-max)] px-[var(--container-padding)]">
        {/* Heading spans wide, set against an indented rule */}
        <div className="grid grid-cols-1 gap-x-12 gap-y-6 border-b border-border pb-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-2">
            <span className="text-caption text-text-muted">
              {apnaStory.eyebrow}
            </span>
          </Reveal>
          <Reveal delay={0.05} className="lg:col-span-9 lg:col-start-4">
            <h2 className="font-display text-h1">{apnaStory.heading}</h2>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-x-12 gap-y-10 lg:grid-cols-12">
          {/* Image left */}
          <Reveal direction="right" distance={40} className="lg:col-span-7">
            <figure className="relative aspect-[16/11] w-full overflow-hidden">
              <Image
                src={apnaStory.image.src}
                alt={apnaStory.image.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
            </figure>
          </Reveal>

          {/* Text right with a tucked detail image */}
          <div className="lg:col-span-4 lg:col-start-9">
            <div className="space-y-5">
              {apnaStory.paragraphs.map((p, i) => (
                <Reveal key={i} delay={i * 0.05}>
                  <p className="text-body text-text-secondary">{p}</p>
                </Reveal>
              ))}
            </div>
            <Reveal delay={0.2}>
              <figure className="relative mt-8 aspect-[3/2] w-full overflow-hidden">
                <Image
                  src={apnaStory.detailImage.src}
                  alt={apnaStory.detailImage.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover"
                />
              </figure>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
