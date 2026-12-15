"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Smooth entrance animation.
 * - `fade={false}` (above-the-fold hero blocks): animates immediately on mount so
 *   hero motion always plays reliably without waiting on IntersectionObserver.
 * - `fade={true}` (scroll sections): reveals once as soon as any part enters view
 *   (`amount: 0.05`) without negative root margins that can trap tall mobile blocks.
 */
export function Reveal({
  children,
  delay = 0,
  y = 24,
  className,
  as = "div",
  fade = true,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  /** false keeps above-the-fold copy visible from first paint (better LCP) */
  fade?: boolean;
  as?: "div" | "section" | "li" | "article" | "figure" | "span";
}) {
  const reduce = useReducedMotion();
  const Comp = motion[as];

  if (!fade) {
    return (
      <Comp
        className={className}
        initial={reduce ? false : { y }}
        animate={{ y: 0 }}
        transition={{ duration: 0.85, ease: EASE, delay }}
      >
        {children}
      </Comp>
    );
  }

  return (
    <Comp
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.85, ease: EASE, delay }}
    >
      {children}
    </Comp>
  );
}
