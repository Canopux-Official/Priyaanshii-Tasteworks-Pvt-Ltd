import { Phone, Mail } from "lucide-react";
import { cateringInquiry } from "@/lib/catering";
import { Reveal } from "@/components/motion/reveal";
import { LocationMap } from "@/components/site/location-map";
import { InquiryForm } from "./inquiry-form";

export function CateringInquiry() {
  return (
    <section
      id="inquiry"
      className="section-gap-lg bg-surface"
    >
      <div className="mx-auto max-w-[var(--container-max)] px-[var(--container-padding)]">
        <div className="grid grid-cols-1 gap-x-16 gap-y-12 lg:grid-cols-12">
          {/* Left — intro + direct contact */}
          <div className="lg:col-span-5">
            <Reveal>
              <span className="text-caption text-text-muted">
                {cateringInquiry.eyebrow}
              </span>
              <h2 className="mt-5 font-display text-h2">
                {cateringInquiry.heading}
              </h2>
              <p className="mt-6 text-body-lg text-text-secondary">
                {cateringInquiry.copy}
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mt-10 border-t border-border pt-8">
                <span className="text-caption text-text-muted">
                  Prefer to talk?
                </span>
                <div className="mt-4 space-y-2">
                  <a
                    href={`tel:${cateringInquiry.phone.replace(/\s/g, "")}`}
                    className="flex items-center gap-3 text-body text-text-secondary transition-colors hover:text-foreground"
                  >
                    <Phone
                      className="h-4 w-4 text-[var(--brand-catering-accent)]"
                      strokeWidth={1.5}
                    />
                    {cateringInquiry.phone}
                  </a>
                  <a
                    href={`mailto:${cateringInquiry.email}`}
                    className="flex items-center gap-3 text-body text-text-secondary transition-colors hover:text-foreground"
                  >
                    <Mail
                      className="h-4 w-4 text-[var(--brand-catering-accent)]"
                      strokeWidth={1.5}
                    />
                    {cateringInquiry.email}
                  </a>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <LocationMap
                variant="inline"
                aspectClass="aspect-[16/9]"
                className="mt-10"
                title="Map showing the location of Priyaanshii Catering & Events"
              />
            </Reveal>
          </div>

          {/* Right — form */}
          <Reveal direction="left" distance={32} className="lg:col-span-6 lg:col-start-7">
            <div className="border border-border bg-surface-elevated p-6 sm:p-8 lg:p-10">
              <InquiryForm />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
