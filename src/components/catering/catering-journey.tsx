import { cateringJourney } from "@/lib/catering";
import { Reveal } from "@/components/motion/reveal";

const FG = "#f8f5f0";
const FG_MUTED = "rgba(248, 245, 240, 0.72)";
const RULE = "rgba(248, 245, 240, 0.16)";
const GOLD = "#b8956a";

export function CateringJourney() {
  return (
    <section
      className="section-gap-lg"
      style={{ backgroundColor: "var(--brand-catering-primary)" }}
    >
      <div className="mx-auto max-w-[var(--container-max)] px-[var(--container-padding)]">
        <div className="grid grid-cols-1 gap-x-12 gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Reveal>
              <span className="text-caption" style={{ color: FG_MUTED }}>
                {cateringJourney.eyebrow}
              </span>
              <h2 className="mt-6 font-display text-h2" style={{ color: FG }}>
                {cateringJourney.heading}
              </h2>
            </Reveal>
          </div>

          <ol className="lg:col-span-7 lg:col-start-6">
            {cateringJourney.steps.map((step, i) => (
              <Reveal
                as="li"
                key={step.step}
                delay={i * 0.05}
                className="grid grid-cols-[auto_1fr] gap-x-6 py-7 first:pt-0"
                style={{ borderTop: i === 0 ? "none" : `1px solid ${RULE}` }}
              >
                <span
                  className="font-display text-h3 tabular-nums"
                  style={{ color: GOLD }}
                >
                  {step.step}
                </span>
                <div className="pt-1">
                  <h3 className="font-display text-h3" style={{ color: FG }}>
                    {step.title}
                  </h3>
                  <p className="mt-2 text-body" style={{ color: FG_MUTED }}>
                    {step.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
