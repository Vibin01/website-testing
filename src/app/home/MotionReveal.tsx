"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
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

/**
 * Reliable entrance reveal wrapper.
 * Small screens (< 768px) and scrolled-past elements become visible immediately
 * so tall mobile sections never stay stuck at opacity: 0.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 14,
  immediate = false,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState<boolean>(immediate);
  const [noDelay, setNoDelay] = useState<boolean>(immediate);

  useEffect(() => {
    if (immediate) {
      setVisible(true);
      setNoDelay(true);
      return;
    }

    if (typeof window === "undefined") return;

    // On small screens or reduced motion, reveal sections immediately so nothing stays hidden.
    const isSmallScreen = window.innerWidth < 768;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (isSmallScreen || prefersReduced) {
      setNoDelay(true);
      setVisible(true);
      return;
    }

    const node = ref.current;
    if (!node) {
      setVisible(true);
      return;
    }

    const checkInView = () => {
      const rect = node.getBoundingClientRect();
      if (rect.top <= window.innerHeight + 140) {
        setVisible(true);
        return true;
      }
      return false;
    };

    if (checkInView()) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "140px 0px", threshold: 0.01 }
    );

    observer.observe(node);

    const onScrollOrResize = () => {
      if (checkInView()) {
        window.removeEventListener("scroll", onScrollOrResize);
        window.removeEventListener("resize", onScrollOrResize);
        observer.disconnect();
      }
    };

    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
    };
  }, [immediate]);

  return (
    <motion.div
      ref={ref}
      initial={immediate ? { opacity: 0, y } : { opacity: 0, y }}
      animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y }}
      transition={{
        duration: noDelay ? 0.35 : 0.55,
        delay: noDelay ? 0 : delay,
        ease: EASE_OUT_SMOOTH,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
