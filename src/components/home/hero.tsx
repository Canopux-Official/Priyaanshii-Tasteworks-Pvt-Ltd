"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Truck } from "lucide-react";
import { hero } from "@/lib/content";
import { durations, easings } from "@/lib/animations";
import { Parallax } from "@/components/motion/parallax";

/** Always light — immune to prefers-color-scheme token inversion */
const HERO_FG = "#faf7f2";
const HERO_FG_MUTED = "rgba(250, 247, 242, 0.92)";
const HERO_TEXT_SHADOW =
  "0 2px 12px rgba(0, 0, 0, 0.85), 0 4px 32px rgba(0, 0, 0, 0.7), 0 8px 56px rgba(0, 0, 0, 0.55)";
const HERO_HEADLINE_SHADOW =
  "0 2px 8px rgba(0, 0, 0, 0.95), 0 4px 24px rgba(0, 0, 0, 0.85), 0 8px 48px rgba(0, 0, 0, 0.65)";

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

export function Hero() {
  return (
    <section className="relative h-[100svh] min-h-[640px] w-full overflow-hidden">
      <Parallax className="absolute inset-0" amount={50}>
        <Image
          src={hero.image.src}
          alt={hero.image.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </Parallax>

      <div className="relative z-10 mx-auto flex h-full max-w-[var(--container-wide)] flex-col items-center justify-center px-[var(--container-padding)] text-center">
        <h1
          className="mx-auto max-w-5xl font-display text-display max-sm:text-[clamp(1.65rem,6.5vw,2.75rem)]"
          style={{ color: HERO_FG }}
        >
          {hero.headline.map((l, i) => (
            <span key={l} className="block overflow-hidden">
              <motion.span
                custom={i}
                variants={line}
                initial="hidden"
                animate="visible"
                className="block sm:whitespace-nowrap"
                style={{ color: HERO_FG, textShadow: HERO_HEADLINE_SHADOW }}
              >
                {l}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: durations.reveal,
            ease: easings.reveal,
            delay: 0.6,
          }}
          className="mx-auto mt-7 max-w-[46ch] text-body-lg"
          style={{ color: HERO_FG_MUTED, textShadow: HERO_TEXT_SHADOW }}
        >
          {hero.copy}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: durations.reveal,
            ease: easings.reveal,
            delay: 0.72,
          }}
          className="mt-8"
        >
          <div
            className="inline-flex max-w-sm items-start gap-3 rounded-[var(--radius-md)] border border-white/15 bg-[rgba(26,23,20,0.72)] px-4 py-3 text-left shadow-[0_8px_32px_rgba(0,0,0,0.35)] backdrop-blur-md sm:px-5 sm:py-4"
            style={{ textShadow: HERO_TEXT_SHADOW }}
          >
            <span
              aria-hidden
              className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10"
            >
              <Truck className="h-4 w-4" style={{ color: HERO_FG }} strokeWidth={1.5} />
            </span>
            <div>
              <p className="text-nav" style={{ color: HERO_FG }}>
                {hero.deliveryOffer.title}
              </p>
              <p className="mt-1 text-small" style={{ color: HERO_FG_MUTED }}>
                {hero.deliveryOffer.detail}
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: durations.reveal,
            ease: easings.reveal,
            delay: 0.84,
          }}
          className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-4"
        >
          <Link
            href="#brands"
            className="inline-flex h-12 items-center justify-center rounded-[var(--radius-md)] px-7 text-button uppercase tracking-[0.04em] shadow-[0_4px_24px_rgba(0,0,0,0.45)] transition-colors hover:opacity-90"
            style={{ backgroundColor: HERO_FG, color: "#2c2418" }}
          >
            Explore Our Brands
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
