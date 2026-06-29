import { sukoonReturns } from "@/lib/sukoon";
import { Reveal } from "@/components/motion/reveal";

const FG = "#f1f4ee";
const FG_MUTED = "rgba(241, 244, 238, 0.74)";
const RULE = "rgba(241, 244, 238, 0.16)";

export function SukoonReturns() {
  return (
    <section
      id="why"
      className="section-gap-lg"
      style={{ backgroundColor: "var(--brand-sukoon-primary)" }}
    >
      <div className="mx-auto max-w-[var(--container-max)] px-[var(--container-padding)]">
        <div className="grid grid-cols-1 gap-x-12 gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Reveal>
              <span className="text-caption" style={{ color: FG_MUTED }}>
                {sukoonReturns.eyebrow}
              </span>
              <h2 className="mt-6 font-display text-h2" style={{ color: FG }}>
                {sukoonReturns.heading}
              </h2>
            </Reveal>
          </div>

          <div className="lg:col-span-7 lg:col-start-6">
            <div className="grid grid-cols-1 sm:grid-cols-2">
              {sukoonReturns.reasons.map((reason, i) => (
                <Reveal
                  key={reason.title}
                  delay={(i % 2) * 0.08}
                  className="py-7 sm:px-7 sm:[&:nth-child(odd)]:pl-0"
                  style={{ borderTop: `1px solid ${RULE}` }}
                >
                  <h3 className="font-display text-h3" style={{ color: FG }}>
                    {reason.title}
                  </h3>
                  <p className="mt-3 text-body" style={{ color: FG_MUTED }}>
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
