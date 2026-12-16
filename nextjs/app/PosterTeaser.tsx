import Image from "next/image";
import Link from "next/link";
import styles from "./PosterTeaser.module.css";

/** Frontpage link to the order page of the yearly poster. */
export default function PosterTeaser() {
  return (
    <Link href="/poster" className={styles.teaser}>
      <Image src="/poster/poster-2027.webp" alt="" width={1000} height={1408} className={styles.image} unoptimized />
      <span className={styles.text}>
        <strong className={styles.title}>Das Poster für 2027</strong>
        <span>Neu und frisch aus der Presse! Gratis per Velo direkt zu dir nach Hause.</span>
        <span className={styles.more}>Poster bestellen →</span>
      </span>
    </Link>
  );
}
