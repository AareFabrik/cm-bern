import styles from "./aktiv.module.css";

export default function Flyern() {
  return (
    <>
      <p className={styles.lead}>
        Bring your own Flyer! Die Critical Mass hat keine Organisator*innen,
        darum braucht es dich. Du brauchst weder Erfahrung noch eine
        Erlaubnis – nur ein bisschen Papier und Lust.
      </p>

      <section className={styles.section}>
        <h4>1. Streifen an Velos tackern</h4>
        <p>
          Die einfachste Art, Velofahrer*innen in Bern zu erreichen: kleine
          Papierstreifen an Lenker und Rahmen von parkierten Velos.
        </p>
        <ol>
          <li>Druckvorlage unten herunterladen und auf A4 drucken.</li>
          <li>Die Streifen ausschneiden.</li>
          <li>
            Einen Tacker schnappen – am besten einen klammerlosen, dann
            bleiben keine Metallklammern liegen.
          </li>
          <li>
            Streifen um Lenker, Rahmen oder Sattelstütze legen und
            festtackern. Mit Freund*innen macht es doppelt Spass!
          </li>
        </ol>
        <figure className={styles.figure}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/flyer/tacker-streifen-a4.jpg"
            alt="A4-Bogen mit zehn schwarzen Critical-Mass-Bern-Streifen: Sei ein Teil der kritischen Masse, 18:45 Helvetiaplatz, immer am letzten Freitag im Monat."
            width={1414}
            height={2000}
          />
          <figcaption>Vorlage: 10 Streifen pro A4-Bogen</figcaption>
        </figure>
        <div className={styles.actions}>
          <a
            className={styles.button}
            href="/flyer/tacker-streifen-a4.jpg"
            download="critical-mass-bern-tacker-streifen-a4.jpg"
          >
            Vorlage herunterladen
          </a>
        </div>
      </section>

      <section className={styles.section}>
        <h4>2. Flyer verteilen</h4>
        <p>
          Sprich Passant*innen, Velofahrer*innen und auch Autofahrer*innen an
          und drück ihnen einen Flyer in die Hand. Ein kleines Geschenk wie ein
          Schoggiriegel oder eine Flasche Wasser macht&apos;s sympathischer.
        </p>
      </section>

      <section className={styles.section}>
        <h4>3. Eigenen Flyer gestalten</h4>
        <p>
          Ein Foto oder eine Zeichnung, ein kurzer Text – fertig. Ob du 50 oder
          5000 druckst, ist dir überlassen. Diese Infos sollten drauf sein:
        </p>
        <ul>
          <li>Immer am letzten Freitag im Monat</li>
          <li>18:45 auf dem Helvetiaplatz</li>
          <li>www.criticalmass-be.ch</li>
        </ul>
        <p>
          Das Logo darfst du gerne verwenden. Teile deinen Flyer danach im
          Chat, damit andere ihn auch drucken können.
        </p>
        <div className={styles.actions}>
          <a className={styles.buttonSecondary} href="/logo.svg" download="critical-mass-bern-logo.svg">
            Logo herunterladen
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
      </section>

      <section className={styles.section}>
        <h4>4. Bestehenden Flyer anpassen</h4>
        <p>
          Du musst nicht bei null anfangen: Nimm einen bestehenden Flyer,
          aktualisiere das Datum oder ergänze ihn mit Infos für deine
          Gemeinde.
        </p>
      </section>
    </>
  );
}
