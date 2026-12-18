"use client";

import type { ReactNode } from "react";
import { MotionConfig, motion } from "framer-motion";

const EASE_OUT_SMOOTH: [number, number, number, number] = [0.22, 1, 0.36, 1];

/** Applies user reduced-motion preferences across homepage animations. */
export function HomeMotionConfig({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  immediate?: boolean;
};

/** Lightweight entrance reveal wrapper (immediate for hero, scroll-triggered below). */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 14,
  immediate = false,
}: RevealProps) {
  if (immediate) {
    return (
      <motion.div
        initial={{ opacity: 0, y }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay, ease: EASE_OUT_SMOOTH }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.65, delay, ease: EASE_OUT_SMOOTH }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
