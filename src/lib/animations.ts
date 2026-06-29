/**
 * Priyaanshii Tasteworks — Motion Presets
 * Subtle, refined animations. Never flashy.
 */

export const durations = {
  instant: 0.1,
  fast: 0.2,
  normal: 0.35,
  slow: 0.6,
  reveal: 0.8,
} as const;

export const easings = {
  default: [0.25, 0.1, 0.25, 1] as const,
  in: [0.4, 0, 1, 1] as const,
  out: [0, 0, 0.2, 1] as const,
  inOut: [0.4, 0, 0.2, 1] as const,
  reveal: [0.16, 1, 0.3, 1] as const,
};

export const fadeIn = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
  transition: { duration: durations.normal, ease: easings.out },
};

export const fadeInUp = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: 12 },
  transition: { duration: durations.reveal, ease: easings.reveal },
};

export const fadeInDown = {
  initial: { opacity: 0, y: -16 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
  transition: { duration: durations.slow, ease: easings.reveal },
};

export const revealFromLeft = {
  initial: { opacity: 0, x: -32 },
  animate: { opacity: 1, x: 0 },
  transition: { duration: durations.reveal, ease: easings.reveal },
};

export const revealFromRight = {
  initial: { opacity: 0, x: 32 },
  animate: { opacity: 1, x: 0 },
  transition: { duration: durations.reveal, ease: easings.reveal },
};

export const imageZoom = {
  whileHover: { scale: 1.03 },
  transition: { duration: durations.slow, ease: easings.out },
};

export const hoverLift = {
  whileHover: { y: -2 },
  transition: { duration: durations.fast, ease: easings.out },
};

export const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

export const staggerItem = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: durations.normal, ease: easings.reveal },
};

export const viewportOnce = {
  once: true,
  margin: "-80px",
  amount: 0.2 as const,
};
