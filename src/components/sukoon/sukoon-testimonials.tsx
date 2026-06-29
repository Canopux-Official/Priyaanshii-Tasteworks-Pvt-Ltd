import { sukoonTestimonials } from "@/lib/sukoon";
import { Reveal } from "@/components/motion/reveal";

export function SukoonTestimonials() {
  return (
    <section className="section-gap-lg">
      <div className="mx-auto max-w-[var(--container-max)] px-[var(--container-padding)]">
        <Reveal>
          <span className="text-caption text-text-muted">In their words</span>
          <h2 className="mt-5 max-w-[20ch] font-display text-h2">
            The regulars say it best.
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-x-10 gap-y-10 md:grid-cols-3">
          {sukoonTestimonials.map((t, i) => (
            <Reveal
              as="figure"
              key={t.author}
              delay={i * 0.08}
              className="border-t border-border pt-6"
            >
              <blockquote>
                <p className="font-display text-h4 italic leading-[1.5] text-foreground">
                  “{t.quote}”
                </p>
                <figcaption className="mt-6">
                  <span className="block text-small font-medium text-foreground">
                    {t.author}
                  </span>
                  <span className="mt-1 block text-caption text-text-muted">
                    {t.role}
                  </span>
                </figcaption>
              </blockquote>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
