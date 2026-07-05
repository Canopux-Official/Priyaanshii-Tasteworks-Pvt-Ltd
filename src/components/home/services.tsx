import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { services } from "@/lib/content";
import { Reveal } from "@/components/motion/reveal";

export function Services() {
  return (
    <section id="services" className="section-gap-lg bg-surface">
      <div className="mx-auto max-w-[var(--container-max)] px-[var(--container-padding)]">
        <div className="grid grid-cols-1 items-end gap-6 border-b border-border pb-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-8">
            <span className="text-caption text-text-muted">{services.eyebrow}</span>
            <h2 className="mt-5 max-w-[16ch] font-display text-h2">
              {services.heading}
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-4">
            <p className="text-body text-text-secondary">{services.intro}</p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 lg:mt-16 lg:grid-cols-2 lg:gap-x-10 lg:gap-y-12">
          {services.groups.map((group, i) => (
            <Reveal key={group.id} delay={i * 0.06}>
              <article className="flex h-full flex-col border border-border bg-background p-8 sm:p-10">
                <div className="border-b border-border-subtle pb-6">
                  <p className="text-caption text-text-muted">{group.subtitle}</p>
                  <h3 className="mt-2 font-display text-h3">{group.title}</h3>
                </div>

                <ul className="mt-6 flex-1 space-y-4">
                  {group.items.map((item) => (
                    <li
                      key={item.name}
                      className="grid grid-cols-1 gap-1 border-t border-border-subtle pt-4 first:border-t-0 first:pt-0 sm:grid-cols-[9rem_1fr] sm:gap-x-6"
                    >
                      <span className="text-nav font-medium text-foreground">
                        {item.name}
                      </span>
                      <span className="text-body text-text-secondary">
                        {item.description}
                      </span>
                    </li>
                  ))}
                </ul>

                <Link
                  href={group.href}
                  className="group mt-8 inline-flex items-center gap-2 text-nav text-foreground transition-opacity hover:opacity-70"
                >
                  {group.ctaLabel}
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                    strokeWidth={1.5}
                  />
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
