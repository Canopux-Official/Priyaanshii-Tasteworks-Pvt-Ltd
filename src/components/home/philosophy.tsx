import { philosophy } from "@/lib/content";
import { Reveal } from "@/components/motion/reveal";

export function Philosophy() {
  return (
    <section id="philosophy" className="section-gap-lg">
      <div className="mx-auto grid max-w-[var(--container-max)] grid-cols-1 gap-x-12 gap-y-12 px-[var(--container-padding)] lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <Reveal>
              <span className="text-caption text-text-muted">
                Our Philosophy
              </span>
              <h2 className="mt-6 font-display text-h2">{philosophy.heading}</h2>
            </Reveal>
          </div>
        </div>

        <div className="lg:col-span-7 lg:col-start-6">
          <ul>
            {philosophy.values.map((value, i) => (
              <Reveal
                as="li"
                key={value.title}
                delay={i * 0.05}
                className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 border-t border-border py-8 first:border-t-0 first:pt-0 sm:py-10"
              >
                <span className="font-display text-h4 text-border-strong">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-display text-h3">{value.title}</h3>
                  <p className="mt-3 text-body text-text-secondary">
                    {value.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
