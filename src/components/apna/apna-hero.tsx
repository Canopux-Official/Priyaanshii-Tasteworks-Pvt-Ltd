"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Truck } from "lucide-react";
import { apnaHero } from "@/lib/apna";
import { durations, easings } from "@/lib/animations";
import { Parallax } from "@/components/motion/parallax";
import { BrandLogo } from "@/components/site/brand-logo";

const FG = "#faf5f0";
const FG_MUTED = "rgba(250, 245, 240, 0.82)";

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

export function ApnaHero() {
  return (
    <section className="relative flex min-h-[100dvh] w-full items-center justify-center overflow-hidden pt-20 pb-10 sm:h-[100svh] sm:min-h-[640px] sm:pt-20 sm:pb-0">
      <Parallax className="absolute inset-0" amount={50}>
        <Image
          src={apnaHero.image.src}
          alt={apnaHero.image.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </Parallax>

      {/* Even vignette for a centered, cinematic composition */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 90% at 50% 50%, rgba(40,24,18,0.3) 0%, rgba(40,24,18,0.55) 60%, rgba(40,24,18,0.78) 100%)",
        }}
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[var(--container-max)] flex-col items-center px-[var(--container-padding)] text-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: durations.slow, ease: easings.out }}
          className="mb-6 mt-2"
        >
          <BrandLogo brand="apna-adda" size="hero" />
        </motion.div>

        <h1 className="w-full max-w-[20ch] font-display text-[clamp(1.75rem,7vw,4.5rem)] leading-[1.08] tracking-[-0.03em]" style={{ color: FG }}>
          {apnaHero.headline.map((l, i) => (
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
          className="mt-7 max-w-[52ch] text-body-lg"
          style={{ color: FG_MUTED }}
        >
          {apnaHero.copy}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: durations.reveal, ease: easings.reveal, delay: 0.62 }}
          className="mt-7 w-full sm:w-auto"
        >
          <div className="mx-auto flex w-full max-w-md items-start gap-3 rounded-[var(--radius-md)] border border-white/15 bg-[rgba(40,24,18,0.78)] px-4 py-3 text-left shadow-[0_8px_32px_rgba(0,0,0,0.35)] backdrop-blur-md sm:max-w-sm sm:px-5 sm:py-4">
            <span
              aria-hidden
              className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10"
            >
              <Truck className="h-4 w-4" style={{ color: FG }} strokeWidth={1.5} />
            </span>
            <div>
              <p className="text-nav" style={{ color: FG }}>
                {apnaHero.deliveryOffer.title}
              </p>
              <p className="mt-1 text-small" style={{ color: FG_MUTED }}>
                {apnaHero.deliveryOffer.detail}
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: durations.reveal, ease: easings.reveal, delay: 0.78 }}
          className="mt-8 flex w-full flex-col items-stretch justify-center gap-4 sm:mt-9 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-8 sm:gap-y-4"
        >
          <Link
            href={apnaHero.primaryCta.href}
            className="inline-flex h-12 w-full items-center justify-center rounded-[var(--radius-md)] px-7 text-button uppercase tracking-[0.04em] transition-transform hover:-translate-y-0.5 sm:w-auto"
            style={{ backgroundColor: "var(--brand-apna-accent)", color: "#2b1812" }}
          >
            {apnaHero.primaryCta.label}
          </Link>
          <Link
            href={apnaHero.secondaryCta.href}
            className="group inline-flex items-center gap-2 text-nav transition-opacity hover:opacity-80"
            style={{ color: FG }}
          >
            {apnaHero.secondaryCta.label}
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
