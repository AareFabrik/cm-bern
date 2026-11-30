import Link from "next/link";
import styles from "./SiteFooter.module.css";

export default function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <p>Willkommen auf einer Fanpage der Critical Mass Bern</p>
      <Link href="/kontakt" className={styles.contact}>
        Kontakt
      </Link>
    </footer>
  );
}
