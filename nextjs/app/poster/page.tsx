import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { OPEN_GRAPH_DEFAULTS } from "@/lib/site";
import formStyles from "../kontakt/kontakt.module.css";
import pageStyles from "../rides/[id]/ride.module.css";
import SiteChrome from "../SiteChrome";
import PosterOrder from "./PosterOrder";
import styles from "./poster.module.css";

export const metadata: Metadata = {
  title: "Poster 2027 bestellen",
  description: "Bestelle gratis das Poster der Critical Mass Bern mit allen Daten für 2027.",
  alternates: { canonical: "/poster" },
  openGraph: { ...OPEN_GRAPH_DEFAULTS, url: "/poster" },
};

export default function PosterPage() {
  return (
    <div className={pageStyles.page}>
      <SiteChrome />

      <main className={pageStyles.main}>
        <Link href="/" className={pageStyles.back}>
          ← Startseite
        </Link>
        <h1 className={pageStyles.title}>Poster 2027</h1>

        <div className={formStyles.intro}>
          <p>
            Alle Daten der Critical Mass Bern für 2027 auf einem Poster. Es ist gratis, Spenden sind willkommen.
          </p>
          <p>
            Wir liefern in und um Bern. Wohnst du weiter weg? Bestell trotzdem, wir melden uns dann bei dir.
          </p>
        </div>

        <div className={styles.layout}>
          <Image
            src="/poster/poster-2027.webp"
            alt="Poster Critical Mass Bern 2027: gezeichnete Hände stemmen weisse Velos in die Höhe, darunter die zwölf Daten des Jahres"
            width={1000}
            height={1408}
            className={styles.poster}
            priority
            unoptimized
          />
          <PosterOrder />
        </div>
      </main>
    </div>
  );
}
