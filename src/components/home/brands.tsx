import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { brandFeatures } from "@/lib/content";
import { apnaOnLight } from "@/lib/apna";
import { Reveal } from "@/components/motion/reveal";
import { BrandLogo } from "@/components/site/brand-logo";

const [sukoon, apnaAdda, catering] = brandFeatures;

function BrandCta({
  href,
  label,
  inverse = false,
  color,
}: {
  href: string;
  label: string;
  inverse?: boolean;
  /** Fixed text color — use on light brand surfaces to stay legible in dark mode. */
  color?: string;
}) {
  return (
    <Link
      href={href}
      className={
        inverse
          ? "group inline-flex items-center gap-2 text-nav text-text-inverse transition-opacity hover:opacity-80"
          : "group inline-flex items-center gap-2 text-nav text-foreground transition-opacity hover:opacity-70"
      }
      style={color ? { color } : undefined}
    >
      {label}
      <ArrowRight
        className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
        strokeWidth={1.5}
      />
    </Link>
  );
}

export function Brands() {
  return (
    <section id="brands" className="section-gap-lg">
      {/* Section opener — typography-led */}
      <div className="mx-auto max-w-[var(--container-max)] px-[var(--container-padding)]">
        <div className="grid grid-cols-1 items-end gap-6 border-b border-border pb-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-8">
            <span className="text-caption text-text-muted">Our Brands</span>
            <h2 className="mt-5 max-w-[18ch] font-display text-h2">
              Three houses, each with its own soul.
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-4">
            <p className="text-body text-text-secondary">
              United by one kitchen philosophy, distinguished by the moments
              they were built for.
            </p>
          </Reveal>
        </div>
      </div>

      {/* ── 01 · Sukoon Tea Point — paired imagery, text right ── */}
      <div className="mx-auto mt-20 max-w-[var(--container-max)] px-[var(--container-padding)] lg:mt-28">
        <div className="grid grid-cols-1 items-center gap-x-10 gap-y-10 lg:grid-cols-12">
          <Reveal direction="right" distance={40} className="lg:col-span-7">
            <div className="relative">
              <figure className="group relative aspect-[4/5] w-full overflow-hidden">
                <Image
                  src={sukoon.image.src}
                  alt={sukoon.image.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
                />
              </figure>
              {sukoon.secondaryImage && (
                <figure className="absolute -bottom-10 -right-6 hidden aspect-square w-2/5 overflow-hidden border-8 border-background sm:block">
                  <Image
                    src={sukoon.secondaryImage.src}
                    alt={sukoon.secondaryImage.alt}
                    fill
                    sizes="25vw"
                    className="object-cover"
                  />
                </figure>
              )}
            </div>
          </Reveal>

          <Reveal className="lg:col-span-4 lg:col-start-9">
            <div className="flex items-center gap-4">
              <span className="font-display text-h3 text-border-strong">
                {sukoon.index}
              </span>
              <span className="h-px flex-1 bg-border" />
            </div>
            <span className="mt-6 block text-caption text-accent">
              {sukoon.category}
            </span>
            <div className="mt-4">
              <BrandLogo brand="sukoon" size="md" />
            </div>
            <p className="mt-5 text-body text-text-secondary">
              {sukoon.description}
            </p>
            <div className="mt-8">
              <BrandCta href={sukoon.cta.href} label={sukoon.cta.label} />
            </div>
          </Reveal>
        </div>
      </div>

      {/* ── 02 · Apna Adda — stacked editorial on a warm band ── */}
      <div className="mt-24 bg-[var(--brand-apna-surface)] py-20 lg:mt-32 lg:py-28">
        <div className="mx-auto max-w-[var(--container-max)] px-[var(--container-padding)]">
          <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <div className="flex items-baseline gap-5">
                <span className="font-display text-display leading-none text-[var(--brand-apna-accent)]">
                  {apnaAdda.index}
                </span>
                <div>
                  <span className="block text-caption text-[var(--brand-apna-primary)]">
                    {apnaAdda.category}
                  </span>
                  <div className="mt-4 inline-flex rounded-[var(--radius-md)] bg-[#1a1714] px-4 py-3">
                    <BrandLogo brand="apna-adda" size="md" />
                  </div>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-4 lg:col-start-9">
              <p className="text-body" style={{ color: apnaOnLight.textSecondary }}>
                {apnaAdda.description}
              </p>
              <div className="mt-6">
                <BrandCta
                  href={apnaAdda.cta.href}
                  label={apnaAdda.cta.label}
                  color={apnaOnLight.text}
                />
              </div>
            </Reveal>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-12">
            <Reveal direction="up" className="sm:col-span-7">
              <figure className="group relative aspect-[3/2] w-full overflow-hidden">
                <Image
                  src={apnaAdda.image.src}
                  alt={apnaAdda.image.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
                />
              </figure>
            </Reveal>
            {apnaAdda.secondaryImage && (
              <Reveal direction="up" delay={0.1} className="sm:col-span-5">
                <figure className="group relative aspect-[3/2] w-full overflow-hidden sm:aspect-auto sm:h-full">
                  <Image
                    src={apnaAdda.secondaryImage.src}
                    alt={apnaAdda.secondaryImage.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, 40vw"
                    className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
                  />
                </figure>
              </Reveal>
            )}
          </div>
        </div>
      </div>

      {/* ── 03 · Catering — full-bleed with dark inset panel ── */}
      <div className="relative mt-24 lg:mt-32">
        <div className="relative h-[70vh] min-h-[520px] w-full overflow-hidden">
          <Image
            src={catering.image.src}
            alt={catering.image.alt}
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-t from-[#1a1714]/70 via-transparent to-transparent lg:bg-gradient-to-r lg:from-[#1a1714]/55 lg:via-[#1a1714]/10 lg:to-transparent"
          />
        </div>

        <div className="mx-auto max-w-[var(--container-max)] px-[var(--container-padding)]">
          <Reveal
            direction="up"
            className="relative -mt-28 ml-0 max-w-xl bg-primary p-8 text-text-inverse sm:p-12 lg:-mt-40"
          >
            <div className="flex items-center gap-4">
              <span className="font-display text-h3 text-text-inverse/50">
                {catering.index}
              </span>
              <span className="h-px flex-1 bg-text-inverse/25" />
            </div>
            <span className="mt-6 block text-caption text-[var(--brand-catering-accent)]">
              {catering.category}
            </span>
            <div className="mt-4">
              <BrandLogo brand="catering" size="md" />
            </div>
            <p className="mt-5 text-body text-text-inverse/80">
              {catering.description}
            </p>
            <div className="mt-8">
              <BrandCta
                href={catering.cta.href}
                label={catering.cta.label}
                inverse
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
