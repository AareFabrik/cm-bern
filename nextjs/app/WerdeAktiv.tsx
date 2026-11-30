import type { ComponentType } from "react";
import HandIcon from "./HandIcon";
import type { HandIconName } from "./handIcons";
import { BIKE_COLORS } from "./palette";
import AndereStaedte from "./werde-aktiv/AndereStaedte";
import Flyern from "./werde-aktiv/Flyern";
import WagenBauen from "./werde-aktiv/WagenBauen";
import styles from "./werde-aktiv/aktiv.module.css";

const guides: { id: string; icon: HandIconName; color: string; title: string; teaser: string; Content: ComponentType }[] = [
  {
    id: "flyern",
    icon: "megaphone",
    color: BIKE_COLORS[4],
    title: "Flyern & Tackern",
    teaser: "Flyer drucken, Streifen an Velos tackern oder einen eigenen gestalten.",
    Content: Flyern,
  },
  {
    id: "wagen-bauen",
    icon: "tools",
    color: BIKE_COLORS[5],
    title: "Wagen bauen",
    teaser: "Regeln, Gewicht und Strom für deinen geschmückten Veloanhänger.",
    Content: WagenBauen,
  },
  {
    id: "andere-staedte",
    icon: "map",
    color: BIKE_COLORS[6],
    title: "Andere Städte",
    teaser: "Treffpunkte und Zeiten der Critical Mass in der ganzen Schweiz.",
    Content: AndereStaedte,
  },
];

/** Frontpage section: ways to get started, with the longer guides as expandable panels. */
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
        Die Critical Mass hat keine Organisator*innen – sie lebt von allen, die mitfahren. Hier
        findest du Inspiration, um loszulegen und selber aktiv zu werden: Termine, Chats, Flyer und
        Ideen für deinen eigenen Wagen.
      </p>

      <div className={styles.grid}>
        <article className={styles.card}>
          <HandIcon name="calendar" className={styles.cardIcon} style={{ color: BIKE_COLORS[1] }} />
          <h3>Verpasse nie eine CM</h3>
          <p>
            Immer am letzten Freitag im Monat, 18:45 auf dem Helvetiaplatz. Lade die Kalenderdatei
            herunter und alle Termine landen automatisch in deinem Kalender.
          </p>
          <div className={styles.actions}>
            <a className={styles.button} href="/critical-mass-bern.ics" download="critical-mass-bern.ics">
              Kalender herunterladen
            </a>
          </div>
        </article>

        <article className={styles.card}>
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
        </article>

        <article className={styles.card}>
          <HandIcon name="child" className={styles.cardIcon} style={{ color: BIKE_COLORS[3] }} />
          <h3>Kidical Mass</h3>
          <p>Die Critical Mass für Kinder – sicher und gemeinsam durch die Stadt.</p>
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
        </article>
      </div>

      <div className={styles.guides}>
        {guides.map(({ id, icon, color, title, teaser, Content }) => (
          <details key={id} id={id} className={styles.guide}>
            <summary className={styles.guideSummary}>
              <HandIcon name={icon} className={styles.cardIcon} style={{ color }} />
              <span className={styles.guideText}>
                <span className={styles.guideTitle}>{title}</span>
                <span className={styles.guideTeaser}>{teaser}</span>
              </span>
              <span className={styles.guideToggle} aria-hidden>
                +
              </span>
            </summary>
            <div className={styles.guideBody}>
              <Content />
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
