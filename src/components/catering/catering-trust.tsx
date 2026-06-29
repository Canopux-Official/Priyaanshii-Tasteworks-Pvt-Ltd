import { cateringTrust } from "@/lib/catering";
import { Reveal } from "@/components/motion/reveal";

export function CateringTrust() {
  return (
    <section className="section-gap-lg bg-surface">
      <div className="mx-auto max-w-[var(--container-max)] px-[var(--container-padding)]">
        <div className="grid grid-cols-1 gap-x-12 gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <span className="text-caption text-text-muted">
                  {cateringTrust.eyebrow}
                </span>
                <h2 className="mt-6 font-display text-h2">
                  {cateringTrust.heading}
                </h2>
              </Reveal>
            </div>
          </div>

          <div className="lg:col-span-7 lg:col-start-6">
            <div className="grid grid-cols-1 gap-x-10 sm:grid-cols-2">
              {cateringTrust.reasons.map((reason, i) => (
                <Reveal
                  key={reason.title}
                  delay={(i % 2) * 0.08}
                  className="border-t border-border py-7"
                >
                  <span className="text-caption tabular-nums text-[var(--brand-catering-accent)]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 font-display text-h3">{reason.title}</h3>
                  <p className="mt-3 text-body text-text-secondary">
                    {reason.body}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
