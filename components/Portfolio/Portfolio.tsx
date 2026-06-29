"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { fadeUp, revealViewport, staggerContainer } from "@/lib/animations";
import { PROJECTS } from "@/lib/constants";
import { ProjectCard } from "./ProjectCard";
import styles from "./Portfolio.module.css";

export function Portfolio() {
  const { ref, isInView } = useScrollReveal<HTMLDivElement>();

  return (
    <section id="portfolio" className={styles.section} aria-labelledby="portfolio-heading">
      <div className="container">
        <div ref={ref} className={styles.header}>
          <div>
            <motion.p
              className="eyebrow"
              variants={fadeUp}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
            >
              Selected work
            </motion.p>
            <motion.h2
              id="portfolio-heading"
              className={styles.heading}
              variants={fadeUp}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              transition={{ delay: 0.08 }}
            >
              A small sample
              <br />
              of recent projects.
            </motion.h2>
          </div>

          <motion.a
            href="#contact"
            className={styles.allWork}
            variants={fadeUp}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            transition={{ delay: 0.14 }}
          >
            Discuss a project
            <ArrowUpRight size={16} />
          </motion.a>
        </div>

        <motion.div
          className={styles.grid}
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={revealViewport}
        >
          {PROJECTS.map((project, i) => (
            <motion.div key={project.id} variants={fadeUp}>
              <ProjectCard project={project} priority={i === 0} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
