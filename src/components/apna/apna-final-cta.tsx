import Image from "next/image";
import Link from "next/link";
import { apnaFinalCta } from "@/lib/apna";
import { Reveal } from "@/components/motion/reveal";

const FG = "#faf5f0";
const FG_MUTED = "rgba(250, 245, 240, 0.82)";

export function ApnaFinalCta() {
  return (
    <section className="relative overflow-hidden">
      <Image
        src={apnaFinalCta.image.src}
        alt={apnaFinalCta.image.alt}
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to top, rgba(43,24,18,0.86) 0%, rgba(43,24,18,0.5) 50%, rgba(43,24,18,0.4) 100%)",
        }}
      />

      <div className="relative mx-auto flex max-w-[var(--container-max)] flex-col items-center px-[var(--container-padding)] py-28 text-center lg:py-40">
        <Reveal>
          <h2 className="font-display text-display" style={{ color: FG }}>
            {apnaFinalCta.heading}
          </h2>
        </Reveal>
        <Reveal delay={0.08}>
          <p
            className="mt-6 max-w-[48ch] text-body-lg"
            style={{ color: FG_MUTED }}
          >
            {apnaFinalCta.copy}
          </p>
        </Reveal>
        <Reveal delay={0.16}>
          <Link
            href={apnaFinalCta.cta.href}
            className="mt-10 inline-flex h-[52px] items-center justify-center rounded-[var(--radius-md)] px-8 text-button uppercase tracking-[0.04em] transition-transform hover:-translate-y-0.5"
            style={{ backgroundColor: "var(--brand-apna-accent)", color: "#2b1812" }}
          >
            {apnaFinalCta.cta.label}
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
