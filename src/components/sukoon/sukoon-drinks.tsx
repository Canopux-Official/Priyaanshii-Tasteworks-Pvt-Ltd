import Image from "next/image";
import { sukoonDrinks, sukoonOnLight } from "@/lib/sukoon";
import { Reveal } from "@/components/motion/reveal";

export function SukoonDrinks() {
  return (
    <section
      id="drinks"
      className="section-gap-lg"
      style={{ backgroundColor: "var(--brand-sukoon-surface)" }}
    >
      <div className="mx-auto max-w-[var(--container-max)] px-[var(--container-padding)]">
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-8">
            <span className="text-caption" style={{ color: sukoonOnLight.textMuted }}>
              {sukoonDrinks.eyebrow}
            </span>
            <h2
              className="mt-5 max-w-[18ch] font-display text-h2"
              style={{ color: sukoonOnLight.text }}
            >
              {sukoonDrinks.heading}
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-4">
            <p className="text-body" style={{ color: sukoonOnLight.textSecondary }}>
              Six ways to take your time — each made fresh, each worth the wait.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {sukoonDrinks.categories.map((cat, i) => (
            <Reveal key={cat.name} delay={(i % 3) * 0.06}>
              <article className="group">
                <figure className="relative aspect-[5/6] w-full overflow-hidden">
                  <Image
                    src={cat.image.src}
                    alt={cat.image.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.05]"
                  />
                </figure>
                <div
                  className="mt-5 flex items-baseline justify-between gap-4 border-t pt-4"
                  style={{ borderColor: sukoonOnLight.border }}
                >
                  <h3 className="font-display text-h3" style={{ color: sukoonOnLight.text }}>
                    {cat.name}
                  </h3>
                  <span className="text-caption" style={{ color: sukoonOnLight.textMuted }}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <p
                  className="mt-2 text-small"
                  style={{ color: sukoonOnLight.textSecondary }}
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
