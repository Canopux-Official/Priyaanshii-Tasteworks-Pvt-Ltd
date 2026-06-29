import { apnaReviews, apnaOnLight } from "@/lib/apna";
import { Reveal } from "@/components/motion/reveal";

export function ApnaReviews() {
  return (
    <section
      className="section-gap-lg"
      style={{ backgroundColor: "var(--brand-apna-surface)" }}
    >
      <div className="mx-auto grid max-w-[var(--container-max)] grid-cols-1 gap-x-12 gap-y-10 px-[var(--container-padding)] lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Reveal>
            <span className="text-caption" style={{ color: apnaOnLight.textMuted }}>
              {apnaReviews.eyebrow}
            </span>
            <h2
              className="mt-6 font-display text-h2"
              style={{ color: apnaOnLight.text }}
            >
              {apnaReviews.heading}
            </h2>
          </Reveal>
        </div>

        <div className="lg:col-span-7 lg:col-start-6">
          {apnaReviews.items.map((review, i) => (
            <Reveal
              as="figure"
              key={review.author}
              delay={i * 0.08}
              className="py-8 first:pt-0"
              style={{
                borderTop: i === 0 ? "none" : `1px solid ${apnaOnLight.border}`,
              }}
            >
              <blockquote>
                <p
                  className="font-display text-h3 leading-[1.4]"
                  style={{ color: apnaOnLight.text }}
                >
                  &ldquo;{review.quote}&rdquo;
                </p>
                <figcaption className="mt-5 flex items-center gap-3 text-small">
                  <span
                    className="font-medium"
                    style={{ color: apnaOnLight.text }}
                  >
                    {review.author}
                  </span>
                  <span
                    className="h-px w-6"
                    style={{ backgroundColor: apnaOnLight.border }}
                  />
                  <span style={{ color: apnaOnLight.textMuted }}>
                    {review.role}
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
