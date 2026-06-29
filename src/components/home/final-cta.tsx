import Image from "next/image";
import Link from "next/link";
import { finalCta } from "@/lib/content";
import { Reveal } from "@/components/motion/reveal";

export function FinalCta() {
  return (
    <section id="contact" className="relative overflow-hidden bg-primary">
      <Image
        src={finalCta.image.src}
        alt={finalCta.image.alt}
        fill
        sizes="100vw"
        className="object-cover opacity-30"
      />
      <div aria-hidden className="absolute inset-0 bg-[#1a1714]/70" />

      <div className="relative mx-auto max-w-[var(--container-max)] px-[var(--container-padding)] py-28 lg:py-40">
        <div className="max-w-[var(--text-max-width)]">
          <Reveal>
            <span className="text-caption text-[var(--brand-catering-accent)]">
              {finalCta.eyebrow}
            </span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-6 font-display text-display text-text-inverse">
              {finalCta.heading}
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-7 text-body-lg text-text-inverse/80">
              {finalCta.copy}
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <Link
              href={finalCta.cta.href}
              className="mt-10 inline-flex h-[52px] items-center justify-center rounded-[var(--radius-md)] bg-text-inverse px-8 text-button uppercase tracking-[0.04em] text-primary transition-colors hover:bg-text-inverse/90"
            >
              {finalCta.cta.label}
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
