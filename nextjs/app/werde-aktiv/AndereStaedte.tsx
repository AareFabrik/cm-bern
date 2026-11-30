import styles from "./aktiv.module.css";
import { cities } from "./cities";

export default function AndereStaedte() {
  return (
    <>
      <p className={styles.lead}>
        Weltweit gibt es in über 300 Städten eine Critical Mass. In diesen
        Schweizer Städten wird ebenfalls regelmässig am letzten Freitag im
        Monat gefahren.
      </p>

      <div className={styles.cities}>
        <article className={`${styles.city} ${styles.cityHome}`}>
          <h4>Bern</h4>
          <p className={styles.cityMeta}>18:45 · Helvetiaplatz</p>
          <div className={styles.cityLinks}>
            <span>Das bist du hier!</span>
          </div>
        </article>

        {cities.map((city) => (
          <article key={city.name} className={styles.city}>
            <h4>{city.name}</h4>
            <p className={styles.cityMeta}>
              {city.time} · {city.place}
            </p>
            {city.links && (
              <div className={styles.cityLinks}>
                {city.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            )}
          </article>
        ))}
      </div>

      <p className={styles.note}>
        Angaben ohne Gewähr, übernommen von{" "}
        <a
          href="https://criticalmass-zh.ch/andere-staedte.html"
          target="_blank"
          rel="noopener noreferrer"
        >
          criticalmass-zh.ch
        </a>
        . Fehlt eine Stadt oder stimmt etwas nicht? Melde dich im Chat.
      </p>
    </>
  );
}
