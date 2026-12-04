import Link from "next/link";
import styles from "./SiteFooter.module.css";

export default function SiteFooter() {
  return (
    <>
      {/* The crowd rides along the top of the footer; its street is the footer's colour. */}
      <div className={styles.banner} aria-hidden="true" />
      <footer className={styles.footer}>
        <p>Willkommen auf einer Fanpage der Critical Mass Bern</p>
        <Link href="/kontakt" className={styles.contact}>
          Kontakt
        </Link>
        <a
          href="https://www.instagram.com/criticalmassbern/"
          className={styles.instagram}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Critical Mass Bern auf Instagram"
        >
          <svg
            viewBox="0 0 24 24"
            width="18"
            height="18"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect x="2" y="2" width="20" height="20" rx="5" />
            <circle cx="12" cy="12" r="4.5" />
            <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
          </svg>
          Instagram
        </a>
      </footer>
    </>
  );
}
