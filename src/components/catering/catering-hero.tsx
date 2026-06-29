"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { cateringHero } from "@/lib/catering";
import { durations, easings } from "@/lib/animations";
import { Parallax } from "@/components/motion/parallax";

const FG = "#f8f5f0";
const FG_MUTED = "rgba(248, 245, 240, 0.82)";
const GOLD = "#b8956a";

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
    <section className="relative h-[100svh] min-h-[640px] w-full overflow-hidden">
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

      {/* Refined directional scrim */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to top, rgba(26,23,20,0.82) 0%, rgba(26,23,20,0.35) 45%, rgba(26,23,20,0.2) 100%)",
        }}
      />

      <div className="relative z-10 mx-auto flex h-full max-w-[var(--container-wide)] flex-col justify-end px-[var(--container-padding)] pb-16 sm:pb-20 lg:pb-28">
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: durations.slow, ease: easings.out }}
          className="mb-8 h-px w-16 origin-left"
          style={{ backgroundColor: GOLD }}
        />

        <motion.span
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: durations.slow, ease: easings.out, delay: 0.1 }}
          className="text-caption"
          style={{ color: FG_MUTED }}
        >
          {cateringHero.eyebrow}
        </motion.span>

        <h1 className="mt-5 max-w-[16ch] font-display text-display" style={{ color: FG }}>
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
          className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4"
        >
          <Link
            href={cateringHero.primaryCta.href}
            className="inline-flex h-12 items-center justify-center rounded-[var(--radius-md)] px-7 text-button uppercase tracking-[0.04em] transition-transform hover:-translate-y-0.5"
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
