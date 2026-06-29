"use client";

import { motion, type Variants } from "framer-motion";
import { durations, easings } from "@/lib/animations";

interface StaggerProps {
  children: React.ReactNode;
  className?: string;
  gap?: number;
}

const container: Variants = {
  hidden: {},
  visible: (gap: number) => ({
    transition: { staggerChildren: gap, delayChildren: 0.1 },
  }),
};

const item: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: durations.slow, ease: easings.reveal },
  },
};

export function Stagger({ children, className, gap = 0.08 }: StaggerProps) {
  return (
    <motion.div
      className={className}
      variants={container}
      custom={gap}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px", amount: 0.15 }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
  as = "div",
}: {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "li" | "figure";
}) {
  const MotionTag = motion[as];
  return (
    <MotionTag className={className} variants={item}>
      {children}
    </MotionTag>
  );
}
