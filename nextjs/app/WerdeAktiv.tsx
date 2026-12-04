import Link from "next/link";
import HandIcon from "./HandIcon";
import { BIKE_COLORS } from "./palette";
import styles from "./werde-aktiv/aktiv.module.css";

/** Frontpage section: easy first steps. The bigger ideas live on /werde-aktiv. */
export default function WerdeAktiv({
  className,
  titleClassName,
}: {
  className?: string;
  titleClassName?: string;
}) {
  return (
    <section id="werde-aktiv" className={`${className ?? ""} ${styles.root}`} aria-labelledby="werde-aktiv-title">
      <h2 id="werde-aktiv-title" className={titleClassName}>
        Werde Aktiv
      </h2>
      <p className={styles.lead}>
        Die Critical Mass hat keine Organisator*innen – sie lebt von allen, die mitfahren. Mitmachen
        ist ganz einfach, du brauchst nur ein Velo.
      </p>

      <ul className={styles.steps}>
        <li className={styles.card}>
          <HandIcon name="friends" className={styles.cardIcon} style={{ color: BIKE_COLORS[0] }} />
          <h3>Komm an eine CM und bring deine Freund*innen mit</h3>
          <p>
            Immer am letzten Freitag im Monat, 18:45 auf dem Helvetiaplatz. Keine Anmeldung, kein
            Tempo, keine Erfahrung nötig – je mehr, desto besser.
          </p>
        </li>

        <li className={styles.card}>
          <HandIcon name="calendar" className={styles.cardIcon} style={{ color: BIKE_COLORS[1] }} />
          <h3>Verpasse keine CM mehr</h3>
          <p>
            Lade die Kalenderdatei herunter und alle Termine landen automatisch in deinem Kalender.
          </p>
          <div className={styles.actions}>
            <a className={styles.button} href="/critical-mass-bern.ics" download="critical-mass-bern.ics">
              Kalender herunterladen
            </a>
          </div>
        </li>

        <li className={styles.card}>
          <HandIcon name="chat" className={styles.cardIcon} style={{ color: BIKE_COLORS[2] }} />
          <h3>Vernetze dich</h3>
          <p>
            Tausche dich mit anderen Velofahrer*innen aus, finde Leute für Aktionen oder frag
            einfach, was am Freitag läuft.
          </p>
          <div className={styles.actions}>
            <a className={styles.button} href="https://t.me/staycritical" target="_blank" rel="noopener noreferrer">
              Chat «Stay Critical»
            </a>
            <a
              className={styles.buttonSecondary}
              href="https://t.me/CM_DiesUndDas"
              target="_blank"
              rel="noopener noreferrer"
            >
              Chat «CM Dies+Das»
            </a>
          </div>
        </li>

        <li className={styles.card}>
          <HandIcon name="mug" className={styles.cardIcon} style={{ color: BIKE_COLORS[3] }} />
          <h3>Komm an ein offenes Treffen</h3>
          <p>
            Die offenen Treffen finden immer kurz nach einer CM statt. Ort und Zeit werden im
            Telegram-Chat «Bern - CM» veröffentlicht.
          </p>
        </li>
      </ul>

      <Link href="/werde-aktiv" className={styles.more}>
        <span className={styles.moreText}>
          <span className={styles.moreTitle}>Du willst noch mehr?</span>
          <span className={styles.moreTeaser}>Flyern, Wagen bauen und sonstige verrückte Ideen.</span>
        </span>
        <span className={styles.moreArrow} aria-hidden>
          →
        </span>
      </Link>
    </section>
  );
}
