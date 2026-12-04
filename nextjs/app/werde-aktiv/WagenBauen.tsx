import styles from "./aktiv.module.css";

export default function WagenBauen() {
  return (
    <>
      <p className={styles.lead}>
        Musikanlagen, Lichterketten, Riesenfiguren: Viele bauen den ganzen
        Monat an einem Anhänger, der am letzten Freitag durch Bern rollt. Mach
        mit – hier sind die wichtigsten Tipps.
      </p>

      <section className={styles.section}>
        <h4>Regeln & Grenzen</h4>
        <h5>Breite</h5>
        <p>
          Ein Veloanhänger darf höchstens 1 m breit sein (Art. 68 Abs. 7 VRV).
          Zu breite Wagen bleiben an Engstellen hängen. Ladung darf hinten
          maximal 50 cm überstehen.
        </p>
        <h5>Gewicht</h5>
        <p>
          Das Betriebsgewicht eines Anhängers liegt bei maximal 80 kg (Art. 68
          Abs. 7 VRV). Bern hat einige Steigungen – plane nicht zu viel Ladung
          ein und wäge den Wagen vor der CM. Für Cargobikes gelten die
          Angaben der Hersteller*innen.
        </p>
        <h5>Mitfahrende</h5>
        <p>
          Auf einem Velo dürfen so viele Personen mitfahren, wie es Pedalpaare
          hat. Ausnahmen gelten für Kinder sowie für Menschen mit Behinderung
          in einer Velo-Rollstuhl-Kombination. Wer lenkt, muss über 16 sein
          (Art. 63 Abs. 3 VRV).
        </p>
        <h5>Licht</h5>
        <p>Vergiss das Rücklicht am Anhänger nicht!</p>
      </section>

      <section className={styles.section}>
        <h4>Strom für Licht & Sound</h4>
        <ul>
          <li>
            Am einfachsten ist eine alte Autobatterie (12 V). Garagen geben
            ausgediente Batterien oft gratis ab – einfach fragen.
          </li>
          <li>
            Für 230 V brauchst du einen Spannungswandler (Wechselrichter).
            Modifizierter Sinus reicht für die meisten Geräte;{" "}
            <strong>Musikboxen brauchen reinen Sinus</strong>, sonst gehen sie
            kaputt.
          </li>
          <li>
            Die Wattangabe einer Box bezieht sich meist auf Bass-Spitzen: Eine
            500-W-Box läuft oft problemlos an einem 300-W-Wandler mit reinem
            Sinus.
          </li>
          <li>
            Lithium-Ionen-Akkus haben mehr Kapazität und weniger
            Spannungsabfall, sind aber teurer.
          </li>
        </ul>
        <p className={styles.note}>
          Tipp: Starte mit einer einfachen Ausrüstung, sammle Erfahrungen und
          rüste dann gezielt auf.
        </p>
      </section>

      <section className={styles.section}>
        <h4>Keine Werkstatt?</h4>
        <p>
          In Bern gibt es offene Velowerkstätten, in denen du schrauben und
          Werkzeug ausleihen kannst. Frag im Chat nach – sicher hat jemand
          einen Tipp oder hilft beim Bauen.
        </p>
        <div className={styles.actions}>
          <a
            className={styles.button}
            href="https://pedalovelo.ch"
            target="_blank"
            rel="noopener noreferrer"
          >
            Pedalo Velo
          </a>
          <a
            className={styles.button}
            href="https://qx1.org/bern/en/place/rad-au-offene-velowerkstatt/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Rad-au Velowerkstatt
          </a>
          <a
            className={styles.buttonSecondary}
            href="https://t.me/staycritical"
            target="_blank"
            rel="noopener noreferrer"
          >
            Chat «Stay Critical»
          </a>
        </div>
      </section>

      <p className={styles.note}>
        Angaben ohne Gewähr. Massgebend ist die aktuelle Verkehrsregelnverordnung
        (VRV). Sei kreativ – die nächste Critical Mass kommt bestimmt!
      </p>
    </>
  );
}
