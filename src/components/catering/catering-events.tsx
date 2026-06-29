import Image from "next/image";
import { cateringEvents, cateringOnLight } from "@/lib/catering";
import { Reveal } from "@/components/motion/reveal";

const GOLD = "#b8956a";

export function CateringEvents() {
  return (
    <section
      id="events"
      className="section-gap-lg"
      style={{ backgroundColor: "var(--brand-catering-surface)" }}
    >
      <div className="mx-auto max-w-[var(--container-max)] px-[var(--container-padding)]">
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <span className="text-caption" style={{ color: cateringOnLight.textMuted }}>
              {cateringEvents.eyebrow}
            </span>
            <h2
              className="mt-5 max-w-[20ch] font-display text-h2"
              style={{ color: cateringOnLight.text }}
            >
              {cateringEvents.heading}
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-4 lg:col-start-9">
            <p className="text-body" style={{ color: cateringOnLight.textSecondary }}>
              {cateringEvents.intro}
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-x-5 gap-y-10 lg:mt-16 lg:grid-cols-4">
          {cateringEvents.categories.map((cat, i) => (
            <Reveal key={cat.name} delay={(i % 4) * 0.05}>
              <article className="group">
                <figure className="relative aspect-[3/4] w-full overflow-hidden">
                  <Image
                    src={cat.image.src}
                    alt={cat.image.alt}
                    fill
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.06]"
                  />
                </figure>
                <div
                  className="mt-4 flex items-center gap-3 pt-4"
                  style={{ borderTop: `1px solid ${cateringOnLight.border}` }}
                >
                  <span
                    className="text-caption tabular-nums"
                    style={{ color: GOLD }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3
                    className="font-display text-h4"
                    style={{ color: cateringOnLight.text }}
                  >
                    {cat.name}
                  </h3>
                </div>
                <p
                  className="mt-1 pl-8 text-small"
                  style={{ color: cateringOnLight.textMuted }}
                >
                  {cat.note}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
