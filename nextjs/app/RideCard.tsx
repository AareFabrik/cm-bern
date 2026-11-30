import Link from "next/link";
import { formatMonth } from "@/lib/format";
import type { Ride } from "@/lib/rides";
import FlyerImage from "./FlyerImage";
import styles from "./rides.module.css";

/**
 * A past ride: its flyer and month, linking to the ride's detail page.
 * `fromAllRides` tells the detail page to point its back link at /rides.
 */
export default function RideCard({ ride, fromAllRides = false }: { ride: Ride; fromAllRides?: boolean }) {
  const month = formatMonth(ride.timestamp);
  const href = fromAllRides ? `/rides/${ride.id}?von=alle-rides` : `/rides/${ride.id}`;
  return (
    <Link href={href} className={styles.card}>
      <div className={styles.cardFlyer}>
        <FlyerImage
          rideId={ride.id}
          hasFlyer={Boolean(ride.flyerId)}
          alt={`Flyer der Critical Mass ${month}`}
          width={480}
          sizes="(max-width: 700px) 100vw, 320px"
        />
      </div>
      <span className={styles.cardMonth}>{month}</span>
    </Link>
  );
}
