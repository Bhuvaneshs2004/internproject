"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { Service } from "@/lib/constants";
import { cx } from "@/lib/utils";
import styles from "./ServiceRow.module.css";

type ServiceRowProps = {
  service: Service;
  isOpen: boolean;
  onToggle: () => void;
};

export function ServiceRow({ service, isOpen, onToggle }: ServiceRowProps) {
  return (
    <li className={cx(styles.row, isOpen && styles.open)}>
      <button
        type="button"
        className={styles.trigger}
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={`service-panel-${service.id}`}
      >
        <span className={styles.index}>{service.index}</span>
        <span className={styles.title}>{service.title}</span>
        <motion.span
          className={styles.arrow}
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        >
          <ArrowUpRight size={22} />
        </motion.span>
      </button>

      <motion.div
        id={`service-panel-${service.id}`}
        className={styles.panel}
        initial={false}
        animate={{
          height: isOpen ? "auto" : 0,
          opacity: isOpen ? 1 : 0,
        }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className={styles.panelInner}>
          <p className={styles.description}>{service.description}</p>
          <ul className={styles.tags} aria-label={`${service.title} focus areas`}>
            {service.tags.map((tag) => (
              <li key={tag} className={styles.tag}>
                {tag}
              </li>
            ))}
          </ul>
        </div>
      </motion.div>
    </li>
  );
}
