import Image from "next/image";
import { sukoonBites } from "@/lib/sukoon";
import { Reveal } from "@/components/motion/reveal";

export function SukoonBites() {
  return (
    <section id="bites" className="section-gap-lg">
      <div className="mx-auto grid max-w-[var(--container-max)] grid-cols-1 gap-x-12 gap-y-12 px-[var(--container-padding)] lg:grid-cols-12">
        {/* Text + list */}
        <div className="lg:col-span-5">
          <Reveal>
            <span className="text-caption text-text-muted">
              {sukoonBites.eyebrow}
            </span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-6 font-display text-h2">{sukoonBites.heading}</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 text-body-lg text-text-secondary">
              {sukoonBites.intro}
            </p>
          </Reveal>

          <ul className="mt-10">
            {sukoonBites.items.map((item, i) => (
              <Reveal
                as="li"
                key={item.name}
                delay={i * 0.05}
                className="grid grid-cols-[auto_1fr] items-baseline gap-x-5 border-t border-border py-5 first:border-t-0 first:pt-0"
              >
                <span className="font-display text-h4 text-border-strong">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-display text-h4">{item.name}</h3>
                  <p className="mt-1 text-small text-text-secondary">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>

        {/* Sticky image */}
        <Reveal direction="left" distance={40} className="lg:col-span-6 lg:col-start-7">
          <figure className="relative aspect-[3/4] w-full overflow-hidden lg:sticky lg:top-28">
            <Image
              src={sukoonBites.image.src}
              alt={sukoonBites.image.alt}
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
