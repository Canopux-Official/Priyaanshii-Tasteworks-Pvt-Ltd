import Image from "next/image";
import { apnaCuisine, apnaOnLight } from "@/lib/apna";
import { Reveal } from "@/components/motion/reveal";

const FG = "#faf5f0";

export function ApnaCuisine() {
  return (
    <section
      id="cuisine"
      className="section-gap-lg"
      style={{ backgroundColor: "var(--brand-apna-surface)" }}
    >
      <div className="mx-auto max-w-[var(--container-max)] px-[var(--container-padding)]">
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <span className="text-caption" style={{ color: apnaOnLight.textMuted }}>
              {apnaCuisine.eyebrow}
            </span>
            <h2
              className="mt-5 font-display text-h2"
              style={{ color: apnaOnLight.text }}
            >
              {apnaCuisine.heading}
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-4 lg:col-start-9">
            <p className="text-body" style={{ color: apnaOnLight.textSecondary }}>
              {apnaCuisine.intro}
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-4 sm:gap-5 lg:mt-16 lg:grid-cols-4">
          {apnaCuisine.categories.map((cat, i) => (
            <Reveal key={cat.name} delay={(i % 4) * 0.05}>
              <article className="group relative aspect-[4/5] w-full overflow-hidden">
                <Image
                  src={cat.image.src}
                  alt={cat.image.alt}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.06]"
                />
                <div
                  aria-hidden
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(43,24,18,0.82) 0%, rgba(43,24,18,0.15) 50%, rgba(43,24,18,0) 100%)",
                  }}
                />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <h3 className="font-display text-h4" style={{ color: FG }}>
                    {cat.name}
                  </h3>
                  <p
                    className="mt-1 text-small"
                    style={{ color: "rgba(250,245,240,0.78)" }}
                  >
                    {cat.note}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
