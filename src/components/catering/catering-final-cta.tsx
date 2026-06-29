import Image from "next/image";
import Link from "next/link";
import { cateringFinalCta } from "@/lib/catering";
import { Reveal } from "@/components/motion/reveal";

const FG = "#f8f5f0";
const FG_MUTED = "rgba(248, 245, 240, 0.82)";
const GOLD = "#b8956a";

export function CateringFinalCta() {
  return (
    <section className="relative overflow-hidden bg-primary">
      <Image
        src={cateringFinalCta.image.src}
        alt={cateringFinalCta.image.alt}
        fill
        sizes="100vw"
        className="object-cover opacity-30"
      />
      <div aria-hidden className="absolute inset-0 bg-[#1a1714]/72" />

      <div className="relative mx-auto max-w-[var(--container-max)] px-[var(--container-padding)] py-28 lg:py-40">
        <div className="max-w-[var(--text-max-width)]">
          <Reveal>
            <span className="text-caption" style={{ color: GOLD }}>
              {cateringFinalCta.eyebrow}
            </span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-6 font-display text-display" style={{ color: FG }}>
              {cateringFinalCta.heading}
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-7 text-body-lg" style={{ color: FG_MUTED }}>
              {cateringFinalCta.copy}
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <Link
              href={cateringFinalCta.cta.href}
              className="mt-10 inline-flex h-[52px] items-center justify-center rounded-[var(--radius-md)] px-8 text-button uppercase tracking-[0.04em] transition-transform hover:-translate-y-0.5"
              style={{ backgroundColor: FG, color: "#2c2418" }}
            >
              {cateringFinalCta.cta.label}
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
