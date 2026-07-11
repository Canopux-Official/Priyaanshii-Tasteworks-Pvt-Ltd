"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { hero } from "@/lib/content";
import { easings } from "@/lib/animations";

/** Always light — immune to prefers-color-scheme token inversion */
const HERO_FG = "#faf7f2";
const HERO_FG_MUTED = "rgba(250, 247, 242, 0.92)";
const HERO_TEXT_SHADOW =
  "0 2px 12px rgba(0, 0, 0, 0.85), 0 4px 32px rgba(0, 0, 0, 0.7), 0 8px 56px rgba(0, 0, 0, 0.55)";
const HERO_HEADLINE_SHADOW =
  "0 2px 8px rgba(0, 0, 0, 0.95), 0 4px 24px rgba(0, 0, 0, 0.85), 0 8px 48px rgba(0, 0, 0, 0.65)";

const enter = {
  duration: 0.35,
  ease: easings.reveal,
};

export function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative flex min-h-[100dvh] w-full items-center overflow-hidden pt-16 pb-10 sm:h-[100svh] sm:min-h-[640px] sm:pt-0 sm:pb-0">
      <div className="absolute inset-0">
        <Image
          src={hero.image.src}
          alt={hero.image.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </div>

      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(26,23,20,0.55)_0%,rgba(26,23,20,0.45)_45%,rgba(26,23,20,0.65)_100%)]"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[var(--container-wide)] flex-col items-center justify-center px-[var(--container-padding)] text-center">
        <motion.h1
          initial={reduceMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...enter, delay: reduceMotion ? 0 : 0.04 }}
          className="mx-auto w-full max-w-5xl font-display text-[clamp(1.75rem,7vw,4.5rem)] leading-[1.08] tracking-[-0.03em]"
          style={{ color: HERO_FG }}
        >
          {hero.headline.map((l) => (
            <span
              key={l}
              className="block"
              style={{ color: HERO_FG, textShadow: HERO_HEADLINE_SHADOW }}
            >
              {l}
            </span>
          ))}
        </motion.h1>

        <motion.p
          initial={reduceMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...enter, delay: reduceMotion ? 0 : 0.12 }}
          className="mx-auto mt-5 max-w-[46ch] text-body-lg sm:mt-7"
          style={{ color: HERO_FG_MUTED, textShadow: HERO_TEXT_SHADOW }}
        >
          {hero.copy}
        </motion.p>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...enter, delay: reduceMotion ? 0 : 0.18 }}
          className="mt-6 flex w-full flex-wrap items-center justify-center gap-x-8 gap-y-4 sm:mt-8 sm:w-auto"
        >
          <Link
            href="#brands"
            className="inline-flex h-12 w-full items-center justify-center rounded-[var(--radius-md)] px-7 text-button uppercase tracking-[0.04em] shadow-[0_4px_24px_rgba(0,0,0,0.45)] transition-colors hover:opacity-90 sm:w-auto"
            style={{ backgroundColor: HERO_FG, color: "#2c2418" }}
          >
            Explore Our Brands
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
