import Image from "next/image";
import Link from "next/link";
import { sukoonFinalCta } from "@/lib/sukoon";
import { Reveal } from "@/components/motion/reveal";

const FG = "#f6f8f4";
const FG_MUTED = "rgba(246, 248, 244, 0.82)";

export function SukoonFinalCta() {
  return (
    <section className="relative overflow-hidden">
      <Image
        src={sukoonFinalCta.image.src}
        alt={sukoonFinalCta.image.alt}
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to right, rgba(28,33,26,0.85) 0%, rgba(28,33,26,0.55) 55%, rgba(28,33,26,0.3) 100%)",
        }}
      />

      <div className="relative mx-auto max-w-[var(--container-max)] px-[var(--container-padding)] py-28 lg:py-40">
        <div className="max-w-[var(--text-max-width)]">
          <Reveal>
            <h2 className="font-display text-display" style={{ color: FG }}>
              {sukoonFinalCta.heading}
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="mt-6 text-body-lg" style={{ color: FG_MUTED }}>
              {sukoonFinalCta.copy}
            </p>
          </Reveal>
          <Reveal delay={0.16}>
            <Link
              href={sukoonFinalCta.cta.href}
              className="mt-10 inline-flex h-[52px] items-center justify-center rounded-[var(--radius-md)] px-8 text-button uppercase tracking-[0.04em] transition-transform hover:-translate-y-0.5"
              style={{ backgroundColor: FG, color: "var(--brand-sukoon-primary)" }}
            >
              {sukoonFinalCta.cta.label}
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
