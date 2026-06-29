"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { RevealText } from "@/components/RevealText/RevealText";
import { MagneticButton } from "@/components/MagneticButton/MagneticButton";
import { SITE } from "@/lib/constants";
import styles from "./Hero.module.css";

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const blobY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section id="top" ref={sectionRef} className={styles.hero}>
      <motion.div className={styles.blobOne} style={{ y: blobY }} aria-hidden="true" />
      <motion.div className={styles.blobTwo} style={{ y: blobY }} aria-hidden="true" />
      <div className={styles.grain} aria-hidden="true" />

      <motion.div
        className={styles.content}
        style={{ y: contentY, opacity: contentOpacity }}
      >
        <div className="container">
          <motion.p
            className={styles.eyebrow}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            Design &amp; engineering studio — est. 2019
          </motion.p>

          <h1 className={styles.headline}>
            <RevealText
              as="h1"
              immediate
              delay={0.1}
              lines={["Products", "people"]}
              className={styles.headlineInner}
            />
            <div className={styles.echoLine}>
              <RevealText
                as="h1"
                immediate
                delay={0.22}
                lines={["remember"]}
                className={styles.headlineInner}
              />

            </div>
          </h1>

          <div className={styles.bottomRow}>
            <motion.p
              className={styles.subtitle}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              {SITE.tagline} We partner with founders and teams to design,
              build, and ship work that holds up past launch day.
            </motion.p>

            <motion.div
              className={styles.actions}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.75, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <MagneticButton href="#contact" icon={<ArrowUpRight size={16} />}>
                Start a project
              </MagneticButton>
              <MagneticButton href="#portfolio" variant="outline">
                View our work
              </MagneticButton>
            </motion.div>
          </div>
        </div>
      </motion.div>

      <motion.a
        href="#services"
        className={styles.scrollCue}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        aria-label="Scroll to capabilities section"
      >
        <span>Scroll</span>
        <ArrowDown size={14} />
      </motion.a>
    </section>
  );
}
