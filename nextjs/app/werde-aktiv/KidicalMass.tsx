import styles from "./aktiv.module.css";

export default function KidicalMass() {
  return (
    <>
      <p className={styles.lead}>
        Die Critical Mass für Kinder – sicher und gemeinsam durch die Stadt.
      </p>
      <div className={styles.actions}>
        <a
          className={styles.button}
          href="https://velorution.ch/kidical-mass.html"
          target="_blank"
          rel="noopener noreferrer"
        >
          Zur Kidical Mass
        </a>
      </div>
    </>
  );
}
