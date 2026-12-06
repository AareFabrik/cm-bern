import styles from "./aktiv.module.css";

export default function CriticalMaps() {
  return (
    <>
      <p className={styles.lead}>
        Mit der App Critical Maps siehst du live auf der Karte, wo die Mass gerade unterwegs
        ist – praktisch, wenn du später dazustossen willst.
      </p>
      <div className={styles.actions}>
        <a
          className={styles.button}
          href="https://www.criticalmaps.net/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Zu Critical Maps
        </a>
      </div>
    </>
  );
}
