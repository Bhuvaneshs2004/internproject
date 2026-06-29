"use client";

import type { ReactNode, AnchorHTMLAttributes } from "react";
import { motion } from "framer-motion";
import { useMagnetic } from "@/hooks/useMagnetic";
import { cx } from "@/lib/utils";
import styles from "./MagneticButton.module.css";

type MagneticButtonProps = {
  children: ReactNode;
  variant?: "solid" | "outline";
  icon?: ReactNode;
} & AnchorHTMLAttributes<HTMLAnchorElement>;

/**
 * A link styled as a button that gently follows the cursor while
 * hovered. Falls back to a normal anchor with CSS hover when motion
 * is reduced (handled globally via prefers-reduced-motion).
 */
export function MagneticButton({
  children,
  variant = "solid",
  icon,
  className,
  ...anchorProps
}: MagneticButtonProps) {
  const { ref, x, y, onMouseMove, onMouseLeave } = useMagnetic({ strength: 14 });

  return (
    <motion.div
      ref={ref}
      style={{ x, y }}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className={styles.wrap}
    >
      <a
        className={cx(styles.button, variant === "outline" && styles.outline, className)}
        {...anchorProps}
      >
        <span className={styles.label}>{children}</span>
        {icon ? <span className={styles.icon}>{icon}</span> : null}
      </a>
    </motion.div>
  );
}
