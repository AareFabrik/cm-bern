import Link from "next/link";
import styles from "./page.module.css";

const menuItems = [
  { label: "Bern Rides", href: "/#rides" },
  { label: "Über Critical Mass", href: "/#ueber-critical-mass" },
  { label: "Werde Aktiv", href: "/#werde-aktiv" },
  { label: "Häufige Fragen", href: "/#faq" },
];

export default function SiteNav() {
  return (
    <nav className={styles.nav} aria-label="Hauptnavigation">
      {menuItems.map((item) => (
        <Link key={item.label} href={item.href} className={styles.navItem}>
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
