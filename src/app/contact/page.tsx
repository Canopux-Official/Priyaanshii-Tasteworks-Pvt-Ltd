import type { Metadata } from "next";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { Navbar } from "@/components/site/navbar";
import { Footer } from "@/components/site/footer";
import { Reveal } from "@/components/motion/reveal";
import { SocialLinks } from "@/components/site/social-links";
import { ContactForm } from "@/components/contact/contact-form";
import { BreadcrumbSchema } from "@/components/seo/structured-data";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Priyaanshii Tasteworks — for catering enquiries, reservations, feedback, or partnerships. Phone, email, address, and hours.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact | Priyaanshii Tasteworks",
    description:
      "Get in touch for catering enquiries, reservations, feedback, or partnerships.",
    url: "/contact",
  },
};

export default function ContactPage() {
  const { contact, hours } = siteConfig;
  const mapsQuery = encodeURIComponent(
    `${contact.address.line1}, ${contact.address.line2}, ${contact.address.postalCode}`,
  );

  return (
    <>
      <Navbar overHero={false} />
      <main id="main" className="flex-1 pt-20">
        {/* Intro */}
        <section className="section-gap-md">
          <div className="mx-auto max-w-[var(--container-max)] px-[var(--container-padding)]">
            <Reveal>
              <span className="text-caption text-text-muted">Contact</span>
              <h1 className="mt-5 max-w-[18ch] font-display text-display">
                Let&rsquo;s start a conversation.
              </h1>
              <p className="mt-6 max-w-[54ch] text-body-lg text-text-secondary">
                Whether you&rsquo;re planning a celebration, booking a table, or
                simply have a question — we&rsquo;d love to hear from you.
              </p>
            </Reveal>
          </div>
        </section>

        {/* Details + Form */}
        <section className="pb-[var(--section-gap-md)]">
          <div className="mx-auto grid max-w-[var(--container-max)] grid-cols-1 gap-x-12 gap-y-16 px-[var(--container-padding)] lg:grid-cols-12">
            {/* Details rail */}
            <div className="lg:col-span-4">
              <Reveal>
                <dl className="space-y-8">
                  <ContactRow icon={<Phone className="h-5 w-5" strokeWidth={1.5} />} label="Phone">
                    <a
                      href={`tel:${contact.phoneHref}`}
                      className="text-body-lg text-foreground transition-colors hover:text-text-secondary"
                    >
                      {contact.phone}
                    </a>
                  </ContactRow>

                  <ContactRow icon={<Mail className="h-5 w-5" strokeWidth={1.5} />} label="Email">
                    <a
                      href={`mailto:${contact.email}`}
                      className="block text-body-lg text-foreground transition-colors hover:text-text-secondary"
                    >
                      {contact.email}
                    </a>
                    <a
                      href={`mailto:${contact.eventsEmail}`}
                      className="mt-1 block text-body text-text-secondary transition-colors hover:text-foreground"
                    >
                      {contact.eventsEmail}
                    </a>
                  </ContactRow>

                  <ContactRow icon={<MapPin className="h-5 w-5" strokeWidth={1.5} />} label="Visit">
                    <address className="not-italic text-body-lg text-foreground">
                      {contact.address.line1}
                      <br />
                      {contact.address.line2} {contact.address.postalCode}
                      <br />
                      {contact.address.region}, {contact.address.country}
                    </address>
                  </ContactRow>

                  <ContactRow icon={<Clock className="h-5 w-5" strokeWidth={1.5} />} label="Office Hours">
                    <ul className="space-y-1.5">
                      {hours.map((h) => (
                        <li
                          key={h.days}
                          className="flex justify-between gap-6 text-body text-text-secondary"
                        >
                          <span>{h.days}</span>
                          <span className="tabular-nums text-foreground">
                            {h.time}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </ContactRow>

                  <div className="border-t border-border pt-8">
                    <h2 className="text-caption text-text-muted">Follow Along</h2>
                    <SocialLinks className="mt-4" />
                  </div>
                </dl>
              </Reveal>
            </div>

            {/* Form */}
            <div className="lg:col-span-7 lg:col-start-6">
              <Reveal delay={0.08}>
                <div className="border border-border bg-surface p-7 sm:p-10">
                  <h2 className="font-display text-h3">Send us a message</h2>
                  <p className="mt-2 text-body text-text-secondary">
                    Fill in a few details and we&rsquo;ll be in touch shortly.
                  </p>
                  <div className="mt-8">
                    <ContactForm />
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Map */}
        <section aria-label="Our location" className="border-t border-border">
          <div className="relative h-[42vh] min-h-[340px] w-full overflow-hidden bg-surface">
            <iframe
              title="Map showing the location of Priyaanshii Tasteworks"
              src={`https://www.google.com/maps?q=${mapsQuery}&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full w-full border-0 grayscale-[0.2]"
            />
          </div>
        </section>
      </main>
      <Footer />
      <BreadcrumbSchema
        items={[
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ]}
      />
    </>
  );
}

function ContactRow({
  icon,
  label,
  children,
}: {
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex gap-4">
      <span
        aria-hidden
        className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border text-text-secondary"
      >
        {icon}
      </span>
      <div>
        <dt className="text-caption text-text-muted">{label}</dt>
        <dd className="mt-2">{children}</dd>
      </div>
    </div>
  );
}
