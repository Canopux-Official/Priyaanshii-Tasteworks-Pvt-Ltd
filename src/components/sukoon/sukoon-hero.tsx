"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { sukoonHero } from "@/lib/sukoon";
import { durations, easings } from "@/lib/animations";
import { Parallax } from "@/components/motion/parallax";
import { BrandLogo } from "@/components/site/brand-logo";

const FG = "#f6f8f4";
const FG_MUTED = "rgba(246, 248, 244, 0.82)";

const line = {
  hidden: { opacity: 0, y: "0.6em" },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: durations.reveal,
      ease: easings.reveal,
      delay: 0.15 + i * 0.12,
    },
  }),
};

export function SukoonHero() {
  return (
    <section className="relative h-[100svh] min-h-[620px] w-full overflow-hidden">
      <Parallax className="absolute inset-0" amount={50}>
        <Image
          src={sukoonHero.image.src}
          alt={sukoonHero.image.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </Parallax>

      {/* Soft directional scrim, weighted to the lower-left */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to top, rgba(28,33,26,0.78) 0%, rgba(28,33,26,0.25) 42%, rgba(28,33,26,0.1) 100%)",
        }}
      />

      <div className="relative z-10 mx-auto flex h-full max-w-[var(--container-wide)] flex-col justify-end px-[var(--container-padding)] pb-16 sm:pb-20 lg:pb-28">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: durations.slow, ease: easings.out }}
          className="mb-6"
        >
          <BrandLogo brand="sukoon" size="hero" onDark />
        </motion.div>

        <h1 className="max-w-[14ch] font-display text-display" style={{ color: FG }}>
          {sukoonHero.headline.map((l, i) => (
            <span key={l} className="block overflow-hidden">
              <motion.span
                custom={i}
                variants={line}
                initial="hidden"
                animate="visible"
                className="block"
                style={{ color: FG }}
              >
                {l}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: durations.reveal, ease: easings.reveal, delay: 0.55 }}
          className="mt-7 max-w-[48ch] text-body-lg"
          style={{ color: FG_MUTED }}
        >
          {sukoonHero.copy}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: durations.reveal, ease: easings.reveal, delay: 0.72 }}
          className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4"
        >
          <Link
            href={sukoonHero.primaryCta.href}
            className="inline-flex h-12 items-center justify-center rounded-[var(--radius-md)] px-7 text-button uppercase tracking-[0.04em] transition-transform hover:-translate-y-0.5"
            style={{ backgroundColor: "var(--brand-sukoon-primary)", color: FG }}
          >
            {sukoonHero.primaryCta.label}
          </Link>
          <Link
            href={sukoonHero.secondaryCta.href}
            className="group inline-flex items-center gap-2 text-nav transition-opacity hover:opacity-80"
            style={{ color: FG }}
          >
            {sukoonHero.secondaryCta.label}
            <ArrowRight
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              strokeWidth={1.5}
            />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
