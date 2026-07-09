import { cateringMenu } from "@/lib/catering";
import { Reveal } from "@/components/motion/reveal";

export function CateringMenu() {
  return (
    <section id="menu" className="section-gap-lg">
      <div className="mx-auto max-w-[var(--container-max)] px-[var(--container-padding)]">
        <Reveal>
          <span className="text-caption text-text-muted">{cateringMenu.eyebrow}</span>
          <h2 className="mt-5 max-w-[20ch] font-display text-h2">
            {cateringMenu.heading}
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="mt-8 text-body-lg text-text-secondary">{cateringMenu.message}</p>
        </Reveal>
      </div>
    </section>
  );
}
