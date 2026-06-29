"use client";

import { useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Mail, MapPin } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { useFloatingLabel } from "@/hooks/useFloatingLabel";
import { fadeUp, revealViewport } from "@/lib/animations";
import { isValidEmail, cx } from "@/lib/utils";
import { SITE } from "@/lib/constants";
import styles from "./Contact.module.css";

type FieldErrors = Partial<Record<"name" | "email" | "message", string>>;

export function Contact() {
  const { ref, isInView } = useScrollReveal<HTMLDivElement>();
  const name = useFloatingLabel();
  const email = useFloatingLabel();
  const message = useFloatingLabel();
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");

  const validate = (): FieldErrors => {
    const next: FieldErrors = {};
    if (name.value.trim().length < 2) {
      next.name = "Tell us your name.";
    }
    if (!isValidEmail(email.value)) {
      next.email = "Enter a valid email address.";
    }
    if (message.value.trim().length < 10) {
      next.message = "Add a few more details about your project.";
    }
    return next;
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setStatus("submitting");
    // No backend is wired up for this assignment — simulate a request
    // so the success state and animation can be demonstrated end to end.
    window.setTimeout(() => {
      setStatus("success");
      name.setValue("");
      email.setValue("");
      message.setValue("");
    }, 900);
  };

  return (
    <section id="contact" className={styles.section} aria-labelledby="contact-heading">
      <div className="container">
        <div ref={ref} className={styles.grid}>
          <div className={styles.intro}>
            <motion.p
              className="eyebrow"
              variants={fadeUp}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
            >
              Start a project
            </motion.p>
            <motion.h2
              id="contact-heading"
              className={styles.heading}
              variants={fadeUp}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              transition={{ delay: 0.08 }}
            >
              Tell us where
              <br />
              you want to go.
            </motion.h2>
            <motion.p
              className={styles.subcopy}
              variants={fadeUp}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              transition={{ delay: 0.14 }}
            >
              Share a few details about your project and timeline. We reply
              to every inquiry within one business day.
            </motion.p>

            <motion.div
              className={styles.contactDetails}
              variants={fadeUp}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              transition={{ delay: 0.2 }}
            >
              <a href={`mailto:${SITE.email}`} className={styles.detailRow}>
                <Mail size={16} />
                {SITE.email}
              </a>
              <span className={styles.detailRow}>
                <MapPin size={16} />
                {SITE.location}
              </span>
            </motion.div>
          </div>

          <motion.div
            className={styles.formWrap}
            variants={fadeUp}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            transition={{ delay: 0.1 }}
          >
            <AnimatePresence mode="wait">
              {status === "success" ? (
                <motion.div
                  key="success"
                  className={styles.successState}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                >
                  <motion.div
                    initial={{ scale: 0, rotate: -45 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ delay: 0.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <CheckCircle2 size={48} className={styles.successIcon} />
                  </motion.div>
                  <h3 className={styles.successTitle}>Message sent</h3>
                  <p className={styles.successCopy}>
                    Thanks for reaching out — we&apos;ll be in touch within
                    one business day.
                  </p>
                  <button
                    type="button"
                    className={styles.successReset}
                    onClick={() => setStatus("idle")}
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  className={styles.form}
                  onSubmit={onSubmit}
                  noValidate
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <div className={styles.field}>
                    <input
                      id="contact-name"
                      type="text"
                      value={name.value}
                      onChange={(e) => name.setValue(e.target.value)}
                      onFocus={name.onFocus}
                      onBlur={name.onBlur}
                      className={cx(styles.input, errors.name && styles.inputError)}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? "contact-name-error" : undefined}
                    />
                    <label
                      htmlFor="contact-name"
                      className={cx(styles.label, name.isFloating && styles.labelFloat)}
                    >
                      Your name
                    </label>
                    {errors.name && (
                      <p id="contact-name-error" className={styles.error}>
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div className={styles.field}>
                    <input
                      id="contact-email"
                      type="email"
                      value={email.value}
                      onChange={(e) => email.setValue(e.target.value)}
                      onFocus={email.onFocus}
                      onBlur={email.onBlur}
                      className={cx(styles.input, errors.email && styles.inputError)}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? "contact-email-error" : undefined}
                    />
                    <label
                      htmlFor="contact-email"
                      className={cx(styles.label, email.isFloating && styles.labelFloat)}
                    >
                      Email address
                    </label>
                    {errors.email && (
                      <p id="contact-email-error" className={styles.error}>
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div className={styles.field}>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message.value}
                      onChange={(e) => message.setValue(e.target.value)}
                      onFocus={message.onFocus}
                      onBlur={message.onBlur}
                      className={cx(
                        styles.input,
                        styles.textarea,
                        errors.message && styles.inputError
                      )}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? "contact-message-error" : undefined}
                    />
                    <label
                      htmlFor="contact-message"
                      className={cx(styles.label, message.isFloating && styles.labelFloat)}
                    >
                      Tell us about your project
                    </label>
                    {errors.message && (
                      <p id="contact-message-error" className={styles.error}>
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <button type="submit" className={styles.submit} disabled={status === "submitting"}>
                    {status === "submitting" ? "Sending…" : "Send message"}
                    {status !== "submitting" && <ArrowUpRight size={18} />}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
