import { cateringTestimonials } from "@/lib/catering";
import { Reveal } from "@/components/motion/reveal";

const [lead, ...rest] = cateringTestimonials.items;

export function CateringTestimonials() {
  return (
    <section className="section-gap-lg">
      <div className="mx-auto max-w-[var(--container-max)] px-[var(--container-padding)]">
        <Reveal>
          <span className="text-caption text-text-muted">
            {cateringTestimonials.eyebrow}
          </span>
        </Reveal>

        <Reveal delay={0.05}>
          <blockquote className="mt-8 max-w-[var(--text-max-width-wide)]">
            <p className="font-display text-h1 leading-[1.2]">
              {lead.quote}
            </p>
            <footer className="mt-8 flex items-center gap-3 text-small">
              <span className="font-medium text-foreground">{lead.author}</span>
              <span className="h-px w-8 bg-border-strong" />
              <span className="text-text-muted">{lead.role}</span>
            </footer>
          </blockquote>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-x-12 gap-y-10 border-t border-border pt-12 sm:grid-cols-2">
          {rest.map((t, i) => (
            <Reveal as="figure" key={t.author} delay={i * 0.08}>
              <blockquote>
                <p className="text-body-lg text-text-secondary">{t.quote}</p>
                <footer className="mt-5 flex items-center gap-3 text-small">
                  <span className="font-medium text-foreground">{t.author}</span>
                  <span className="h-px w-6 bg-border-strong" />
                  <span className="text-text-muted">{t.role}</span>
                </footer>
              </blockquote>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
