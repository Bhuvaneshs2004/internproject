"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { fadeUp, revealViewport } from "@/lib/animations";
import { SERVICES } from "@/lib/constants";
import { ServiceRow } from "./ServiceRow";
import styles from "./Services.module.css";

export function Services() {
  const [openId, setOpenId] = useState<string | null>(SERVICES[0]?.id ?? null);
  const { ref, isInView } = useScrollReveal<HTMLDivElement>();

  return (
    <section id="services" className={styles.section} aria-labelledby="services-heading">
      <div className="container">
        <div ref={ref} className={styles.header}>
          <motion.p
            className="eyebrow"
            variants={fadeUp}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            Capabilities
          </motion.p>
          <motion.h2
            id="services-heading"
            className={styles.heading}
            variants={fadeUp}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            transition={{ delay: 0.08 }}
          >
            Four disciplines,
            <br />
            one studio.
          </motion.h2>
        </div>

        <motion.ul
          className={styles.list}
          initial="hidden"
          whileInView="visible"
          viewport={revealViewport}
        >
          {SERVICES.map((service, i) => (
            <motion.div
              key={service.id}
              variants={fadeUp}
              transition={{ delay: i * 0.06 }}
            >
              <ServiceRow
                service={service}
                isOpen={openId === service.id}
                onToggle={() =>
                  setOpenId((current) => (current === service.id ? null : service.id))
                }
              />
            </motion.div>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
