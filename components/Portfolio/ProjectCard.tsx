"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/constants";
import { cx } from "@/lib/utils";
import styles from "./ProjectCard.module.css";

type ProjectCardProps = {
  project: Project;
  priority?: boolean;
};

export function ProjectCard({ project, priority = false }: ProjectCardProps) {
  return (
    <motion.a
      href="#contact"
      className={cx(styles.card, styles[project.size])}
      whileHover="hover"
      initial="rest"
      animate="rest"
    >
      <motion.div
        className={styles.imageWrap}
        variants={{ rest: { scale: 1 }, hover: { scale: 1.06 } }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      >
        <Image
          src={project.image}
          alt={`${project.title} — ${project.category} project thumbnail`}
          fill
          sizes="(max-width: 760px) 100vw, (max-width: 1100px) 50vw, 33vw"
          className={styles.image}
          priority={priority}
        />
      </motion.div>

      <motion.div
        className={styles.overlay}
        variants={{ rest: { opacity: 0 }, hover: { opacity: 1 } }}
        transition={{ duration: 0.3 }}
      />

      <span className={styles.category}>{project.category}</span>

      <div className={styles.footer}>
        <motion.h3
          className={styles.title}
          variants={{ rest: { y: 0 }, hover: { y: -4 } }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        >
          {project.title}
        </motion.h3>
        <motion.span
          className={styles.linkIcon}
          variants={{ rest: { opacity: 0, x: -6 }, hover: { opacity: 1, x: 0 } }}
          transition={{ duration: 0.3 }}
        >
          <ArrowUpRight size={20} />
        </motion.span>
      </div>

      <span className={styles.year}>{project.year}</span>
    </motion.a>
  );
}
