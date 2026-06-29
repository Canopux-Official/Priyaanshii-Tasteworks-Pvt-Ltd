import Image from "next/image";
import { cateringCulinary } from "@/lib/catering";
import { Reveal } from "@/components/motion/reveal";

const FG = "#f8f5f0";
const [lead, ...rest] = cateringCulinary.features;

export function CateringCulinary() {
  return (
    <section className="section-gap-lg">
      <div className="mx-auto max-w-[var(--container-max)] px-[var(--container-padding)]">
        <Reveal>
          <span className="text-caption text-text-muted">
            {cateringCulinary.eyebrow}
          </span>
          <h2 className="mt-5 font-display text-h2">{cateringCulinary.heading}</h2>
        </Reveal>

        {/* Lead feature — large, photography dominant with overlaid caption */}
        <Reveal className="mt-14 lg:mt-16">
          <article className="group relative">
            <figure className="relative aspect-[16/10] w-full overflow-hidden md:aspect-[21/9]">
              <Image
                src={lead.image.src}
                alt={lead.image.alt}
                fill
                sizes="100vw"
                className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.03]"
              />
              <div
                aria-hidden
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to top, rgba(26,23,20,0.75) 0%, rgba(26,23,20,0.1) 55%, rgba(26,23,20,0) 100%)",
                }}
              />
            </figure>
            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10">
              <h3 className="max-w-[16ch] font-display text-h2" style={{ color: FG }}>
                {lead.title}
              </h3>
              <p
                className="mt-3 max-w-[52ch] text-body-lg"
                style={{ color: "rgba(248,245,240,0.85)" }}
              >
                {lead.body}
              </p>
            </div>
          </article>
        </Reveal>

        {/* Supporting features */}
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {rest.map((feature, i) => (
            <Reveal key={feature.title} delay={i * 0.08}>
              <article className="group">
                <figure className="relative aspect-[4/3] w-full overflow-hidden">
                  <Image
                    src={feature.image.src}
                    alt={feature.image.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, 33vw"
                    className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.05]"
                  />
                </figure>
                <h3 className="mt-5 font-display text-h3">{feature.title}</h3>
                <p className="mt-2 text-body text-text-secondary">
                  {feature.body}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
