import Image from "next/image";
import { apnaChef } from "@/lib/apna";
import { Reveal } from "@/components/motion/reveal";

const FG = "#faf5f0";
const FG_MUTED = "rgba(250, 245, 240, 0.74)";
const RULE = "rgba(250, 245, 240, 0.18)";

export function ApnaChef() {
  return (
    <section
      className="section-gap-lg"
      style={{ backgroundColor: "var(--brand-apna-primary)" }}
    >
      <div className="mx-auto max-w-[var(--container-max)] px-[var(--container-padding)]">
        <Reveal>
          <span className="text-caption" style={{ color: FG_MUTED }}>
            {apnaChef.eyebrow}
          </span>
          <h2 className="mt-5 font-display text-h2" style={{ color: FG }}>
            {apnaChef.heading}
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-3 lg:mt-16">
          {apnaChef.dishes.map((dish, i) => (
            <Reveal key={dish.name} delay={i * 0.08}>
              <article className="group">
                <figure className="relative aspect-[4/5] w-full overflow-hidden">
                  <Image
                    src={dish.image.src}
                    alt={dish.image.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.05]"
                  />
                </figure>
                <div
                  className="mt-6 flex items-baseline gap-3 pt-1"
                  style={{ borderTop: `1px solid ${RULE}` }}
                >
                  <span
                    className="pt-4 font-display text-h4"
                    style={{ color: FG_MUTED }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="pt-4">
                    <h3 className="font-display text-h3" style={{ color: FG }}>
                      {dish.name}
                    </h3>
                    <p className="mt-2 text-body" style={{ color: FG_MUTED }}>
                      {dish.description}
                    </p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
