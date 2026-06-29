import { MapPin, Clock, Phone, Mail } from "lucide-react";
import { apnaReserve } from "@/lib/apna";
import { Reveal } from "@/components/motion/reveal";
import { ReservationForm } from "./reservation-form";

export function ApnaReserve() {
  return (
    <section id="reserve" className="section-gap-lg">
      <div className="mx-auto max-w-[var(--container-max)] px-[var(--container-padding)]">
        <div className="grid grid-cols-1 gap-x-16 gap-y-12 lg:grid-cols-12">
          {/* Left — intro + details */}
          <div className="lg:col-span-5">
            <Reveal>
              <span className="text-caption text-text-muted">
                {apnaReserve.eyebrow}
              </span>
              <h2 className="mt-5 font-display text-h2">{apnaReserve.heading}</h2>
              <p className="mt-6 text-body-lg text-text-secondary">
                {apnaReserve.copy}
              </p>
            </Reveal>

            <dl className="mt-10 space-y-7">
              <Reveal className="flex gap-4">
                <MapPin
                  className="mt-0.5 h-5 w-5 shrink-0 text-[var(--brand-apna-primary)]"
                  strokeWidth={1.5}
                />
                <div>
                  <dt className="text-caption text-text-muted">Address</dt>
                  <dd className="mt-2 space-y-0.5">
                    {apnaReserve.address.map((line) => (
                      <p key={line} className="text-body text-text-secondary">
                        {line}
                      </p>
                    ))}
                  </dd>
                </div>
              </Reveal>

              <Reveal delay={0.05} className="flex gap-4">
                <Clock
                  className="mt-0.5 h-5 w-5 shrink-0 text-[var(--brand-apna-primary)]"
                  strokeWidth={1.5}
                />
                <div className="w-full max-w-sm">
                  <dt className="text-caption text-text-muted">Opening hours</dt>
                  <dd className="mt-2 space-y-1.5">
                    {apnaReserve.hours.map((h) => (
                      <div
                        key={h.days}
                        className="flex items-baseline justify-between gap-6"
                      >
                        <span className="text-body text-text-secondary">
                          {h.days}
                        </span>
                        <span className="text-body tabular-nums text-foreground">
                          {h.time}
                        </span>
                      </div>
                    ))}
                  </dd>
                </div>
              </Reveal>

              <Reveal delay={0.1} className="flex gap-4">
                <Phone
                  className="mt-0.5 h-5 w-5 shrink-0 text-[var(--brand-apna-primary)]"
                  strokeWidth={1.5}
                />
                <div>
                  <dt className="text-caption text-text-muted">Direct line</dt>
                  <dd className="mt-2 space-y-0.5">
                    <a
                      href={`tel:${apnaReserve.phone.replace(/\s/g, "")}`}
                      className="block text-body text-text-secondary transition-colors hover:text-foreground"
                    >
                      {apnaReserve.phone}
                    </a>
                    <a
                      href={`mailto:${apnaReserve.email}`}
                      className="flex items-center gap-2 text-body text-text-secondary transition-colors hover:text-foreground"
                    >
                      <Mail className="h-4 w-4" strokeWidth={1.5} />
                      {apnaReserve.email}
                    </a>
                  </dd>
                </div>
              </Reveal>
            </dl>

            {/* Map placeholder */}
            <Reveal delay={0.15}>
              <div
                className="relative mt-8 flex aspect-[16/9] w-full items-center justify-center overflow-hidden border border-border"
                style={{
                  backgroundColor: "#f3ece6",
                  backgroundImage:
                    "linear-gradient(rgba(107,58,42,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(107,58,42,0.06) 1px, transparent 1px)",
                  backgroundSize: "32px 32px",
                }}
              >
                <div className="flex flex-col items-center gap-3 text-center">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--brand-apna-primary)]">
                    <MapPin
                      className="h-5 w-5 text-[#faf5f0]"
                      strokeWidth={1.5}
                    />
                  </span>
                  <span className="text-caption text-text-muted">
                    Google Map · Embed coming soon
                  </span>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right — form */}
          <Reveal direction="left" distance={32} className="lg:col-span-6 lg:col-start-7">
            <div className="border border-border bg-surface-elevated p-6 sm:p-8 lg:p-10">
              <ReservationForm />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
