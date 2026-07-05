import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Navbar } from "@/components/site/navbar";
import { Footer } from "@/components/site/footer";
import { PageHero } from "@/components/site/page-hero";
import { Reveal } from "@/components/motion/reveal";
import { BreadcrumbSchema } from "@/components/seo/structured-data";
import {
  aboutHero,
  aboutStory,
  aboutVisionMission,
  aboutPhilosophy,
  aboutBrands,
  aboutLeadership,
  aboutWhy,
} from "@/lib/about";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "The story behind Priyaanshii Tasteworks — our vision, mission, hospitality philosophy, and the three brands united by a single standard of care.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Us | Priyaanshii Tasteworks",
    description:
      "One family, three houses, and a single standard of care. The story behind Priyaanshii Tasteworks.",
    url: "/about",
  },
};

const LEAD_FG = "#f8f5f0";
const LEAD_FG_MUTED = "rgba(248, 245, 240, 0.82)";

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main id="main" className="flex-1">
        <PageHero
          eyebrow={aboutHero.eyebrow}
          title={aboutHero.title}
          copy={aboutHero.copy}
          image={aboutHero.image}
        />

        {/* Story — editorial split */}
        <section className="section-gap-lg">
          <div className="mx-auto grid max-w-[var(--container-max)] grid-cols-1 items-center gap-x-12 gap-y-12 px-[var(--container-padding)] lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Reveal>
                <span className="text-caption text-text-muted">
                  {aboutStory.eyebrow}
                </span>
                <h2 className="mt-6 font-display text-h2">
                  {aboutStory.heading}
                </h2>
              </Reveal>
              <div className="mt-8 space-y-5">
                {aboutStory.paragraphs.map((p, i) => (
                  <Reveal key={i} delay={0.05 + i * 0.05}>
                    <p className="text-body-lg text-text-secondary">{p}</p>
                  </Reveal>
                ))}
              </div>
            </div>
            <Reveal direction="left" distance={40} className="lg:col-span-6 lg:col-start-7">
              <figure className="relative aspect-[4/5] w-full overflow-hidden">
                <Image
                  src={aboutStory.image.src}
                  alt={aboutStory.image.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </figure>
            </Reveal>
          </div>
        </section>

        {/* Vision & Mission — two-up on surface */}
        <section className="section-gap-md bg-surface">
          <div className="mx-auto grid max-w-[var(--container-max)] grid-cols-1 gap-x-12 gap-y-10 px-[var(--container-padding)] md:grid-cols-2">
            {[aboutVisionMission.vision, aboutVisionMission.mission].map(
              (item, i) => (
                <Reveal key={item.title} delay={i * 0.08}>
                  <div className="border-t-2 border-[var(--brand-catering-accent)] pt-6">
                    <h2 className="font-display text-h3">{item.title}</h2>
                    <p className="mt-4 text-body-lg text-text-secondary">
                      {item.body}
                    </p>
                  </div>
                </Reveal>
              ),
            )}
          </div>
        </section>

        {/* Philosophy — sticky heading + values */}
        <section className="section-gap-lg">
          <div className="mx-auto grid max-w-[var(--container-max)] grid-cols-1 gap-x-12 gap-y-10 px-[var(--container-padding)] lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <Reveal>
                  <span className="text-caption text-text-muted">
                    {aboutPhilosophy.eyebrow}
                  </span>
                  <h2 className="mt-6 font-display text-h2">
                    {aboutPhilosophy.heading}
                  </h2>
                </Reveal>
              </div>
            </div>
            <div className="lg:col-span-7 lg:col-start-6">
              <div className="grid grid-cols-1 sm:grid-cols-2">
                {aboutPhilosophy.values.map((value, i) => (
                  <Reveal
                    key={value.title}
                    delay={(i % 2) * 0.08}
                    className="border-t border-border py-7 sm:odd:pr-8"
                  >
                    <h3 className="font-display text-h3">{value.title}</h3>
                    <p className="mt-3 text-body text-text-secondary">
                      {value.body}
                    </p>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Three brands */}
        <section className="section-gap-lg bg-surface">
          <div className="mx-auto max-w-[var(--container-max)] px-[var(--container-padding)]">
            <Reveal>
              <span className="text-caption text-text-muted">
                {aboutBrands.eyebrow}
              </span>
              <h2 className="mt-5 max-w-[20ch] font-display text-h2">
                {aboutBrands.heading}
              </h2>
            </Reveal>
            <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-3">
              {aboutBrands.items.map((brand, i) => (
                <Reveal key={brand.name} delay={i * 0.08}>
                  <Link href={brand.href} className="group block">
                    <figure className="relative aspect-[4/5] w-full overflow-hidden">
                      <Image
                        src={brand.image.src}
                        alt={brand.image.alt}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.05]"
                      />
                    </figure>
                    <div className="mt-5 flex items-center gap-3 border-t border-border pt-4">
                      <span className="text-caption text-[var(--brand-catering-accent)]">
                        {brand.index}
                      </span>
                      <span className="text-caption text-text-muted">
                        {brand.category}
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-h3">{brand.name}</h3>
                    <p className="mt-2 text-body text-text-secondary">
                      {brand.description}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-2 text-nav text-foreground">
                      Explore
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                        strokeWidth={1.5}
                      />
                    </span>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Leadership message — dark immersive split */}
        <section
          className="section-gap-lg"
          style={{ backgroundColor: "var(--brand-catering-primary)" }}
        >
          <div className="mx-auto grid max-w-[var(--container-max)] grid-cols-1 items-center gap-x-12 gap-y-10 px-[var(--container-padding)] lg:grid-cols-12">
            <Reveal direction="right" distance={40} className="lg:col-span-5">
              <figure className="relative aspect-[3/4] w-full overflow-hidden">
                <Image
                  src={aboutLeadership.image.src}
                  alt={aboutLeadership.image.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover object-top"
                />
              </figure>
            </Reveal>
            <div className="lg:col-span-6 lg:col-start-7">
              <Reveal>
                <span className="text-caption" style={{ color: "#b8956a" }}>
                  {aboutLeadership.eyebrow}
                </span>
              </Reveal>
              <Reveal delay={0.05}>
                <blockquote
                  className="mt-6 font-display text-h2 leading-[1.3]"
                  style={{ color: LEAD_FG }}
                >
                  &ldquo;{aboutLeadership.quote}&rdquo;
                </blockquote>
              </Reveal>
              <Reveal delay={0.1}>
                <footer className="mt-8 flex items-center gap-3 text-small">
                  <span className="font-medium" style={{ color: LEAD_FG }}>
                    {aboutLeadership.author}
                  </span>
                  <span
                    className="h-px w-8"
                    style={{ backgroundColor: "rgba(248,245,240,0.4)" }}
                  />
                  <span style={{ color: LEAD_FG_MUTED }}>
                    {aboutLeadership.role}
                  </span>
                </footer>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Why we exist — full-bleed statement */}
        <section className="relative overflow-hidden">
          <Image
            src={aboutWhy.image.src}
            alt={aboutWhy.image.alt}
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div
            aria-hidden
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to top, rgba(26,23,20,0.85) 0%, rgba(26,23,20,0.5) 55%, rgba(26,23,20,0.45) 100%)",
            }}
          />
          <div className="relative mx-auto max-w-[var(--container-max)] px-[var(--container-padding)] py-28 lg:py-40">
            <div className="max-w-[var(--text-max-width-wide)]">
              <Reveal>
                <span className="text-caption" style={{ color: "#b8956a" }}>
                  {aboutWhy.eyebrow}
                </span>
              </Reveal>
              <Reveal delay={0.05}>
                <h2
                  className="mt-6 font-display text-h1"
                  style={{ color: LEAD_FG }}
                >
                  {aboutWhy.heading}
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p
                  className="mt-7 text-body-lg"
                  style={{ color: LEAD_FG_MUTED }}
                >
                  {aboutWhy.copy}
                </p>
              </Reveal>
              <Reveal delay={0.15}>
                <Link
                  href="/contact"
                  className="mt-10 inline-flex h-[52px] items-center justify-center rounded-[var(--radius-md)] px-8 text-button uppercase tracking-[0.04em] transition-transform hover:-translate-y-0.5"
                  style={{ backgroundColor: LEAD_FG, color: "#2c2418" }}
                >
                  Get in touch
                </Link>
              </Reveal>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <BreadcrumbSchema
        items={[
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ]}
      />
    </>
  );
}
