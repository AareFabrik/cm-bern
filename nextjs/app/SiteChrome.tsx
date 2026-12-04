import Image from "next/image";
import Link from "next/link";
import SiteNav from "./SiteNav";
import styles from "./SiteChrome.module.css";

/**
 * Logo (top left, linking home) and, on the frontpage only, the main menu (right side on
 * wide screens, next to the logo on small ones). The parent needs `position: relative`.
 */
export default function SiteChrome({ nav = false }: { nav?: boolean }) {
  return (
    <>
      <Link href="/" className={styles.logoContainer} aria-label="Zur Startseite">
        <Image
          src="/logo.svg"
          alt="Critical Mass Bern Logo"
          className={styles.logo}
          width={220}
          height={220}
          priority
        />
        <Image
          src="/logo-hover.svg"
          alt=""
          aria-hidden
          className={`${styles.logo} ${styles.logoHover}`}
          width={220}
          height={220}
          priority
        />
      </Link>

      {nav ? (
        <aside className={styles.sidebar}>
          <SiteNav />
        </aside>
      ) : (
        // Without the menu, still keep room under the logo on small screens.
        <div className={styles.logoSpacer} aria-hidden />
      )}
    </>
  );
}
