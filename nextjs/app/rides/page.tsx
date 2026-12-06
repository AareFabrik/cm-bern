import type { Metadata } from "next";
import { OPEN_GRAPH_DEFAULTS } from "@/lib/site";
import Link from "next/link";
import { getPastRides } from "@/lib/rides";
import RideCard from "../RideCard";
import SiteChrome from "../SiteChrome";
import rideStyles from "../rides.module.css";
import styles from "./[id]/ride.module.css";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Alle Rides",
  description: "Bilder, Videos und Routen aller vergangenen Critical-Mass-Velofahrten in Bern.",
  alternates: { canonical: "/rides" },
  openGraph: { ...OPEN_GRAPH_DEFAULTS, url: "/rides" },
};

export default async function RidesPage() {
  const rides = await getPastRides();

  return (
    <div className={styles.page}>
      <SiteChrome />

      <main className={styles.main}>
        <Link href="/" className={styles.back}>
          ← Startseite
        </Link>
        <h1 className={styles.title}>Alle Bern Rides</h1>
        {rides.length > 0 ? (
          <div className={rideStyles.grid}>
            {rides.map((ride) => (
              <RideCard key={ride.id} ride={ride} fromAllRides />
            ))}
          </div>
        ) : (
          <p>Noch keine vergangenen Rides.</p>
        )}
      </main>
    </div>
  );
}
