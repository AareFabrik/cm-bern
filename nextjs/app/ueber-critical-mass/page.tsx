import type { Metadata } from "next";
import { OPEN_GRAPH_DEFAULTS } from "@/lib/site";
import Link from "next/link";
import SiteChrome from "../SiteChrome";
import pageStyles from "../rides/[id]/ride.module.css";
import styles from "./ueber.module.css";

export const metadata: Metadata = {
  title: "Über Critical Mass",
  description:
    "Was ist die Critical Mass? Woher kommt sie, wie läuft sie ab und warum fahren jeden letzten Freitag im Monat so viele Velos gemeinsam durch Bern?",
  alternates: { canonical: "/ueber-critical-mass" },
  openGraph: { ...OPEN_GRAPH_DEFAULTS, url: "/ueber-critical-mass" },
};

export default function UeberCriticalMassPage() {
  return (
    <div className={pageStyles.page}>
      <SiteChrome />

      <main className={pageStyles.main}>
        <Link href="/#ueber-critical-mass" className={pageStyles.back}>
          ← Startseite
        </Link>
        <h1 className={pageStyles.title}>Über Critical Mass</h1>
        <p className={styles.lead}>
          Eigentlich fahren wir nur zusammen Velo von A nach B. Aber unterwegs stellen sich
          plötzlich grosse Fragen: Wem gehört die Strasse? Wie wollen wir in unserer Stadt leben? Und
          für einen Abend lang sieht man, wie eine Stadt aussehen könnte, in der alle Velo fahren.
        </p>

        <section className={styles.section} aria-labelledby="was-ist">
          <h2 id="was-ist">Was ist die Critical Mass?</h2>
          <p>
            Bei der Critical Mass treffen sich viele Menschen zu einer gemeinsamen Velofahrt durch die
            Stadt – in Bern und in hunderten anderen Städten immer am letzten Freitag des Monats. In
            Bern trifft man sich um 18:45 auf dem Helvetiaplatz, losgefahren wird um 19:15.
          </p>
          <p>
            Im Alltag sind Velofahrer*innen oft gefährdet und werden behandelt, als wären sie
            Verkehrsteilnehmende zweiter Klasse. Wenn aber genug von uns gemeinsam unterwegs sind –
            eben eine «kritische Masse» –, begegnen wir dem Autoverkehr auf Augenhöhe. Die Strasse
            wird für kurze Zeit wieder zu einem Ort, an dem man sich trifft, plaudert, Musik hört und
            lacht.
          </p>
          <p className={styles.slogan}>Wir blockieren nicht den Verkehr – wir sind der Verkehr.</p>
        </section>

        <section className={styles.section} aria-labelledby="wie-laeuft">
          <h2 id="wie-laeuft">Wie läuft das ab?</h2>
          <ul>
            <li>
              <strong>Keine Demo.</strong> Die Critical Mass ist ein spontanes, grosses
              Verkehrsaufkommen von Velos – keine bewilligte Kundgebung mit Parolen und Forderungen.
            </li>
            <li>
              <strong>Keine Organisation.</strong> Es gibt keine Verantwortlichen, keine
              Chef*innen und niemanden, der für die CM spricht. Bekannt sind nur Ort und Zeit. Sobald
              genug Leute da sind, rollt man los.
            </li>
            <li>
              <strong>Keine feste Route.</strong> Wohin es geht, bestimmt, wer zuvorderst fährt.
            </li>
            <li>
              <strong>Friedlich und fröhlich.</strong> Alle sind willkommen – egal ob Rennvelo,
              Cargobike, Tandem oder Kindervelo. Wir fahren gemütlich und bleiben zusammen.
            </li>
          </ul>
          <p>
            Wie wir unterwegs miteinander und mit den anderen Verkehrsteilnehmenden umgehen, findest du
            in den <Link href="/#ueber-critical-mass">Regeln auf der Startseite</Link>. Antworten auf
            weitere Fragen gibt es unter <Link href="/#faq">Häufige Fragen</Link>.
          </p>
        </section>

        <section className={styles.section} aria-labelledby="geschichte">
          <h2 id="geschichte">Geschichte &amp; Philosophie</h2>
          <p>
            Die erste Critical Mass rollte im September 1992 durch San Francisco. Ein paar Dutzend
            Leute verabredeten sich damals nach Feierabend zu einer gemeinsamen Heimfahrt – schon bald
            waren es hunderte. Die Idee verbreitete sich rasend schnell: Heute gibt es die Critical
            Mass in über 300 Städten auf der ganzen Welt.
          </p>
          <p>
            Der Name stammt aus dem Dokumentarfilm «Return of the Scorcher». Darin wird beschrieben,
            wie Velofahrende in China an Kreuzungen ohne Ampeln warten, bis sich genug von ihnen
            gesammelt haben – eine kritische Masse –, um dann gemeinsam und sicher über die Kreuzung zu
            fahren.
          </p>
          <p>
            Aus den Anfangsjahren sind viele Flyer und Texte erhalten, die zeigen, worum es von Beginn
            an ging: um eine «organisierte Zufälligkeit» ohne Hierarchie, in der jede*r mitgestalten
            kann. Wer tiefer eintauchen will, findet im Archiv von{" "}
            <a href="https://scorcher.org/cmhistory/" target="_blank" rel="noopener noreferrer">
              scorcher.org
            </a>{" "}
            Texte aus den Jahren 1993 bis 1998 und im Buch «Shift Happens! Critical Mass at 20» (2012)
            Beiträge von über 50 Autor*innen aus aller Welt. Viel Material auf Deutsch gibt es bei
            unseren Freund*innen der{" "}
            <a
              href="https://criticalmass-zh.ch/was-ist-die-critical-mass.html"
              target="_blank"
              rel="noopener noreferrer"
            >
              Critical Mass Zürich
            </a>
            .
          </p>
        </section>

        <section className={styles.section} aria-labelledby="xerokratie">
          <h2 id="xerokratie">Xerokratie</h2>
          <p>
            Wie funktioniert etwas, das niemand leitet? Die frühe Critical Mass in San Francisco hatte
            dafür ein Wort: <strong>Xerokratie</strong> – die «Herrschaft des Kopierers». Statt
            Sitzungen, Vorstand und Abstimmungen gilt: Wer eine Idee hat, schreibt sie auf, kopiert sie
            und verteilt sie an der nächsten CM. Was anderen gefällt, wird weiterkopiert und setzt sich
            durch, was nicht ankommt, verschwindet wieder.
          </p>
          <p>
            So bekommt jede*r eine Stimme, und keine Gruppe kann die Critical Mass für sich vereinnahmen.
            Jeder Flyer, jede Zeichnung und jeder Text, den du an einer CM verteilst, ist ein Stück
            gelebte Xerokratie.
          </p>
          <p>
            Ganz in diesem Geist entsteht das Fanzine{" "}
            <a href="https://velorution.ch/projekt/xerosoph-in" target="_blank" rel="noopener noreferrer">
              Xerosoph*in
            </a>
            : ein gedrucktes Magazin, dessen Beiträge xerokratisch zusammenkommen – du kannst es lesen,
            weitergeben oder selbst etwas dafür schreiben.
          </p>
        </section>

        <section className={styles.section} aria-labelledby="mitmachen">
          <h2 id="mitmachen">Mach mit!</h2>
          <p>
            Weil niemand die Critical Mass organisiert, lebt sie von allen, die mitfahren. Du musst
            niemanden um Erlaubnis fragen: Gestalte einen Flyer, schmück dein Velo, bau einen Wagen mit
            Musik oder nimm einfach deine Freund*innen zur nächsten CM mit.
          </p>
          <p>
            Ideen und Anleitungen findest du unter <Link href="/werde-aktiv">Werde Aktiv</Link>.
          </p>
        </section>
      </main>
    </div>
  );
}
