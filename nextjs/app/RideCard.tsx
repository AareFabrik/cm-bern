import Link from "next/link";
import { formatMonth } from "@/lib/format";
import type { Ride } from "@/lib/rides";
import FlyerImage from "./FlyerImage";
import styles from "./rides.module.css";

/** A past ride: its flyer and month, linking to the ride's detail page. */
export default function RideCard({ ride }: { ride: Ride }) {
  const month = formatMonth(ride.timestamp);
  return (
    <Link href={`/rides/${ride.id}`} className={styles.card}>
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
