"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { cateringHero } from "@/lib/catering";
import { durations, easings } from "@/lib/animations";
import { Parallax } from "@/components/motion/parallax";
import { BrandLogo } from "@/components/site/brand-logo";

const FG = "#f8f5f0";
const FG_MUTED = "rgba(248, 245, 240, 0.82)";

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

export function CateringHero() {
  return (
    <section className="relative flex min-h-[100dvh] w-full items-center justify-center overflow-hidden pt-20 pb-10 sm:h-[100svh] sm:min-h-[640px] sm:pt-0 sm:pb-0">
      <Parallax className="absolute inset-0" amount={50}>
        <Image
          src={cateringHero.image.src}
          alt={cateringHero.image.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </Parallax>

      {/* Refined vignette for a centered, cinematic composition */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 90% at 50% 50%, rgba(26,23,20,0.3) 0%, rgba(26,23,20,0.55) 60%, rgba(26,23,20,0.78) 100%)",
        }}
      />

      <div className="relative z-10 mx-auto flex h-full max-w-[var(--container-wide)] flex-col items-center justify-center px-[var(--container-padding)] text-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: durations.slow, ease: easings.out }}
          className="mb-8"
        >
          <BrandLogo brand="catering" size="hero" />
        </motion.div>

        <h1 className="w-full max-w-[20ch] font-display text-[clamp(1.75rem,7vw,4.5rem)] leading-[1.08] tracking-[-0.03em]" style={{ color: FG }}>
          {cateringHero.headline.map((l, i) => (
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
          transition={{ duration: durations.reveal, ease: easings.reveal, delay: 0.6 }}
          className="mt-7 max-w-[50ch] text-body-lg"
          style={{ color: FG_MUTED }}
        >
          {cateringHero.copy}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: durations.reveal, ease: easings.reveal, delay: 0.78 }}
          className="mt-8 flex w-full flex-col items-stretch justify-center gap-4 sm:mt-9 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-8 sm:gap-y-4"
        >
          <Link
            href={cateringHero.primaryCta.href}
            className="inline-flex h-12 w-full items-center justify-center rounded-[var(--radius-md)] px-7 text-button uppercase tracking-[0.04em] transition-transform hover:-translate-y-0.5 sm:w-auto"
            style={{ backgroundColor: FG, color: "#2c2418" }}
          >
            {cateringHero.primaryCta.label}
          </Link>
          <Link
            href={cateringHero.secondaryCta.href}
            className="group inline-flex items-center gap-2 text-nav transition-opacity hover:opacity-80"
            style={{ color: FG }}
          >
            {cateringHero.secondaryCta.label}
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
