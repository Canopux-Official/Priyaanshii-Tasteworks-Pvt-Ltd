import { MapPin, Clock, Phone, Mail, Car } from "lucide-react";
import { sukoonVisit, sukoonOnLight } from "@/lib/sukoon";
import { Reveal } from "@/components/motion/reveal";
import { LocationMap } from "@/components/site/location-map";
import { FeedbackForm } from "@/components/site/feedback-form";

export function SukoonVisit() {
  return (
    <section
      id="visit"
      className="section-gap-lg"
      style={{ backgroundColor: "var(--brand-sukoon-surface)" }}
    >
      <div className="mx-auto max-w-[var(--container-max)] px-[var(--container-padding)]">
        <Reveal>
          <span className="text-caption" style={{ color: sukoonOnLight.textMuted }}>
            {sukoonVisit.eyebrow}
          </span>
          <h2
            className="mt-5 font-display text-h2"
            style={{ color: sukoonOnLight.text }}
          >
            {sukoonVisit.heading}
          </h2>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-x-12 gap-y-10 lg:grid-cols-12">
          {/* Details */}
          <div className="lg:col-span-5">
            <dl className="space-y-8">
              <Reveal className="flex gap-4">
                <MapPin
                  className="mt-0.5 h-5 w-5 shrink-0 text-[var(--brand-sukoon-primary)]"
                  strokeWidth={1.5}
                />
                <div>
                  <dt className="text-caption" style={{ color: sukoonOnLight.textMuted }}>
                    Address
                  </dt>
                  <dd className="mt-2 space-y-0.5">
                    {sukoonVisit.address.map((line) => (
                      <p
                        key={line}
                        className="text-body"
                        style={{ color: sukoonOnLight.textSecondary }}
                      >
                        {line}
                      </p>
                    ))}
                  </dd>
                </div>
              </Reveal>

              <Reveal delay={0.05} className="flex gap-4">
                <Clock
                  className="mt-0.5 h-5 w-5 shrink-0 text-[var(--brand-sukoon-primary)]"
                  strokeWidth={1.5}
                />
                <div className="w-full">
                  <dt className="text-caption" style={{ color: sukoonOnLight.textMuted }}>
                    Opening hours
                  </dt>
                  <dd className="mt-2 max-w-sm space-y-1.5">
                    {sukoonVisit.hours.map((h) => (
                      <div
                        key={h.days}
                        className="flex items-baseline justify-between gap-6"
                      >
                        <span
                          className="text-body"
                          style={{ color: sukoonOnLight.textSecondary }}
                        >
                          {h.days}
                        </span>
                        <span
                          className="text-body tabular-nums"
                          style={{ color: sukoonOnLight.text }}
                        >
                          {h.time}
                        </span>
                      </div>
                    ))}
                  </dd>
                </div>
              </Reveal>

              <Reveal delay={0.1} className="flex gap-4">
                <Phone
                  className="mt-0.5 h-5 w-5 shrink-0 text-[var(--brand-sukoon-primary)]"
                  strokeWidth={1.5}
                />
                <div>
                  <dt className="text-caption" style={{ color: sukoonOnLight.textMuted }}>
                    Reservations
                  </dt>
                  <dd className="mt-2 space-y-0.5">
                    <a
                      href={`tel:${sukoonVisit.phone.replace(/\s/g, "")}`}
                      className="block text-body transition-opacity hover:opacity-70"
                      style={{ color: sukoonOnLight.textSecondary }}
                    >
                      {sukoonVisit.phone}
                    </a>
                    <a
                      href={`mailto:${sukoonVisit.email}`}
                      className="flex items-center gap-2 text-body transition-opacity hover:opacity-70"
                      style={{ color: sukoonOnLight.textSecondary }}
                    >
                      <Mail className="h-4 w-4" strokeWidth={1.5} />
                      {sukoonVisit.email}
                    </a>
                  </dd>
                </div>
              </Reveal>

              <Reveal delay={0.15} className="flex gap-4">
                <Car
                  className="mt-0.5 h-5 w-5 shrink-0 text-[var(--brand-sukoon-primary)]"
                  strokeWidth={1.5}
                />
                <div>
                  <dt className="text-caption" style={{ color: sukoonOnLight.textMuted }}>
                    Parking
                  </dt>
                  <dd
                    className="mt-2 text-body"
                    style={{ color: sukoonOnLight.textSecondary }}
                  >
                    {sukoonVisit.parking}
                  </dd>
                </div>
              </Reveal>
            </dl>
          </div>

          <Reveal direction="left" distance={40} className="lg:col-span-6 lg:col-start-7">
            <LocationMap
              variant="inline"
              aspectClass="aspect-[4/3]"
              title="Map showing the location of Sukoon Tea Point"
            />
          </Reveal>
        </div>

        <Reveal delay={0.1} className="mt-14 lg:mt-16">
          <div className="mx-auto max-w-2xl border border-border bg-surface-elevated p-6 sm:p-8 lg:p-10">
            <h3
              className="font-display text-h3"
              style={{ color: sukoonOnLight.text }}
            >
              Share your feedback
            </h3>
            <p className="mt-2 text-body" style={{ color: sukoonOnLight.textSecondary }}>
              Tell us how your visit was — we&apos;d love to hear from you.
            </p>
            <div className="mt-8">
              <FeedbackForm />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
