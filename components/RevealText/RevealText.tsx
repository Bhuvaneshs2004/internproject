"use client";

import { motion } from "framer-motion";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { lineReveal, staggerContainer } from "@/lib/animations";
import styles from "./RevealText.module.css";

type RevealTextProps = {
  /** One array entry per visual line. */
  lines: string[];
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  /** Reveal immediately on mount instead of waiting for scroll (e.g. hero). */
  immediate?: boolean;
  delay?: number;
};

/**
 * Renders text as a set of masked lines that slide upward into view,
 * either on mount (`immediate`) or when scrolled into the viewport.
 */
export function RevealText({
  lines,
  as = "p",
  className,
  immediate = false,
  delay = 0,
}: RevealTextProps) {
  const { ref, isInView } = useScrollReveal<HTMLDivElement>();
  const Tag = as;
  const shouldAnimate = immediate || isInView;

  return (
    <div ref={ref} className={className}>
      <motion.div
        variants={staggerContainer(0.12, delay)}
        initial="hidden"
        animate={shouldAnimate ? "visible" : "hidden"}
      >
        {lines.map((line, i) => (
          <Tag key={i} className={styles.lineWrap}>
            <motion.span variants={lineReveal} className={styles.line}>
              {line}
            </motion.span>
          </Tag>
        ))}
      </motion.div>
    </div>
  );
}
