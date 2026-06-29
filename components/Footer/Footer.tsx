import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { NAV_LINKS, SITE, SOCIAL_LINKS } from "@/lib/constants";
import styles from "./Footer.module.css";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.top}>
          <Link href="#top" className={styles.logo}>
            {SITE.name}
          </Link>
          <Link href="#contact" className={styles.cta}>
            Start a project
            <ArrowUpRight size={18} />
          </Link>
        </div>

        <div className={styles.columns}>
          <nav className={styles.navColumn} aria-label="Footer">
            {NAV_LINKS.map((link) => (
              <Link key={link.href} href={link.href} className={styles.link}>
                {link.label}
              </Link>
            ))}
          </nav>

          <div className={styles.socialColumn}>
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer noopener"
                className={styles.link}
              >
                {social.label}
              </a>
            ))}
          </div>

          <address className={styles.addressColumn}>
            <a href={`mailto:${SITE.email}`} className={styles.link}>
              {SITE.email}
            </a>
            <span className={styles.muted}>{SITE.location}</span>
          </address>
        </div>

        <div className={styles.bottom}>
          <span>
            © {year} {SITE.legalName}. All rights reserved.
          </span>
          <span>Built with Next.js</span>
        </div>
      </div>
    </footer>
  );
}
