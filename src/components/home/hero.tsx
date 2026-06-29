"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { hero } from "@/lib/content";
import { durations, easings } from "@/lib/animations";
import { Parallax } from "@/components/motion/parallax";

/** Always light — immune to prefers-color-scheme token inversion */
const HERO_FG = "#faf7f2";
const HERO_FG_MUTED = "rgba(250, 247, 242, 0.82)";
const HERO_PANEL = "rgba(26, 23, 20, 0.88)";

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

      <div className="relative z-10 mx-auto flex h-full max-w-[var(--container-wide)] flex-col justify-end px-[var(--container-padding)] pb-16 sm:pb-20 lg:pb-24">
        {/* Editorial text panel — legibility lives on the text, not the image */}
        <div
          className="max-w-2xl px-8 py-10 sm:px-10 sm:py-12"
          style={{ backgroundColor: HERO_PANEL }}
        >
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: durations.slow, ease: easings.out }}
            className="text-caption"
            style={{ color: HERO_FG_MUTED }}
          >
            {hero.eyebrow}
          </motion.span>

          <h1
            className="mt-5 max-w-[16ch] font-display text-display"
            style={{ color: HERO_FG }}
          >
            {hero.headline.map((l, i) => (
              <span key={l} className="block overflow-hidden">
                <motion.span
                  custom={i}
                  variants={line}
                  initial="hidden"
                  animate="visible"
                  className="block"
                  style={{ color: HERO_FG }}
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
            className="mt-7 max-w-[46ch] text-body-lg"
            style={{ color: HERO_FG_MUTED }}
          >
            {hero.copy}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: durations.reveal,
              ease: easings.reveal,
              delay: 0.78,
            }}
            className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4"
          >
            <Link
              href="#brands"
              className="inline-flex h-12 items-center justify-center rounded-[var(--radius-md)] px-7 text-button uppercase tracking-[0.04em] transition-colors hover:opacity-90"
              style={{ backgroundColor: HERO_FG, color: "#2c2418" }}
            >
              Explore Our Brands
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
