import { MapPin, Clock, Phone, Mail, Car } from "lucide-react";
import { sukoonVisit, sukoonOnLight } from "@/lib/sukoon";
import { Reveal } from "@/components/motion/reveal";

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

          {/* Map placeholder */}
          <Reveal direction="left" distance={40} className="lg:col-span-6 lg:col-start-7">
            <div
              className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden border border-border"
              style={{
                backgroundColor: "#eef1ea",
                backgroundImage:
                  "linear-gradient(rgba(61,79,58,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(61,79,58,0.06) 1px, transparent 1px)",
                backgroundSize: "32px 32px",
              }}
            >
              <div className="flex flex-col items-center gap-3 text-center">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--brand-sukoon-primary)]">
                  <MapPin className="h-5 w-5 text-[#f6f8f4]" strokeWidth={1.5} />
                </span>
                <span className="text-caption" style={{ color: sukoonOnLight.textMuted }}>
                  Google Map · Embed coming soon
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
