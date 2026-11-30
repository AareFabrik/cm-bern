import Image from "next/image";
import Link from "next/link";
import SiteNav from "../SiteNav";
import styles from "./[id]/ride.module.css";

/** Logo (linking home) and the main menu, for pages other than the frontpage. */
export default function SubpageHeader() {
  return (
    <header className={styles.header}>
      <Link href="/" aria-label="Zur Startseite">
        <Image src="/logo.png" alt="Critical Mass Bern Logo" className={styles.logo} width={220} height={220} priority />
      </Link>
      <SiteNav />
    </header>
  );
}
