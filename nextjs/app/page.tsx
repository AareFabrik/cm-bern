import Link from "next/link";
import { formatDate } from "@/lib/format";
import { absoluteUrl } from "@/lib/site";
import { jsonLdScript, rideEventJsonLd, usualMeetingTime, websiteJsonLd } from "@/lib/structuredData";
import { bernDay, liveMapWindow } from "@/lib/liveMap";
import { DEFAULT_MEETING_POINT, getNextRide, getPastRides, nextLastFriday } from "@/lib/rides";
import BikePopups from "./BikePopups";
import DiesUndDas from "./DiesUndDas";
import FaqSlideshow from "./FaqSlideshow";
import FlyerImage from "./FlyerImage";
import LiveMap from "./LiveMap";
import PosterTeaser from "./PosterTeaser";
import RideCard from "./RideCard";
import RuleSlideshow from "./RuleSlideshow";
import SiteChrome from "./SiteChrome";
import WerdeAktiv from "./WerdeAktiv";
import aktivStyles from "./werde-aktiv/aktiv.module.css";
import styles from "./page.module.css";
import rideStyles from "./rides.module.css";

// Rides come from Directus, which isn't reachable while the Docker image is built.
export const dynamic = "force-dynamic";

export default async function Home() {
  const [nextRide, pastRides] = await Promise.all([getNextRide(), getPastRides(4)]);

  // Without an entry in Directus, fall back to the usual date: the last Friday of the month.
  const date = nextRide ? formatDate(nextRide.timestamp) : formatDate(nextLastFriday());
  const where = nextRide?.meetingPoint ?? DEFAULT_MEETING_POINT;
  // Today's ride stays the "next ride" all day, so this is ride day while the Mass is rolling.
  const liveWindow = liveMapWindow(nextRide ? bernDay(nextRide.timestamp) : nextLastFriday());

  const nextRideEvent = rideEventJsonLd({
    name: `Critical Mass Bern – ${date}`,
    description: `Gemeinsame Velofahrt durch Bern. ${where}. Alle sind eingeladen, bring dein Velo mit!`,
    start: nextRide ? nextRide.timestamp : usualMeetingTime(nextLastFriday()),
    url: nextRide ? absoluteUrl(`/rides/${nextRide.id}`) : absoluteUrl("/"),
    image: nextRide?.flyerId ? absoluteUrl(`/rides/${nextRide.id}/flyer?w=1600`) : absoluteUrl("/opengraph-image"),
    location: where,
  });

  return (
    <div className={styles.page}>
      <script {...jsonLdScript([websiteJsonLd(), nextRideEvent])} />
      <BikePopups />

      <main className={styles.main}>
        <section className={styles.hero} aria-labelledby="next-ride">
          <LiveMap start={liveWindow.start} end={liveWindow.end} titleClassName={styles.nextDate}>
            <p className={styles.eyebrow}>Nächste Critical Mass</p>
            <h1 id="next-ride" className={styles.nextDate}>
              {date}
            </h1>
            <p className={styles.nextWhere}>{where}</p>
            {nextRide?.flyerId && (
              <div className={styles.nextFlyer}>
                <FlyerImage
                  rideId={nextRide.id}
                  hasFlyer
                  alt={`Flyer der nächsten Critical Mass am ${date}`}
                  width={960}
                  sizes="(max-width: 700px) 50vw, 242px"
                  priority
                />
              </div>
            )}
          </LiveMap>
        </section>

        <PosterTeaser />

        <section id="rides" className={styles.rides} aria-labelledby="rides-title">
          <div className={styles.sectionHeader}>
            <h2 id="rides-title" className={styles.sectionTitle}>
              Bern Rides
            </h2>
            {pastRides.length > 0 && (
              <Link href="/rides" className={styles.allRides}>
                Alle Rides →
              </Link>
            )}
          </div>
          {pastRides.length > 0 ? (
            <div className={`${rideStyles.grid} ${styles.ridesGrid}`}>
              {pastRides.map((ride) => (
                <RideCard key={ride.id} ride={ride} />
              ))}
            </div>
          ) : (
            <p className={styles.empty}>Noch keine vergangenen Rides.</p>
          )}
        </section>

        <section id="ueber-critical-mass" className={styles.about} aria-labelledby="ueber-critical-mass-title">
          <h2 id="ueber-critical-mass-title" className={styles.sectionTitle}>
            Über Critical Mass
          </h2>
          <p className={styles.aboutText}>
            Critical Mass ist eine gemeinsame Velofahrt und ein fröhlicher Protest am
            letzten Freitag jedes Monats – in Städten auf der ganzen Welt und auch in deiner
            Stadt Bern. Bring dein Velo
            oder was sonst Räder hat mit und roll mit! Alle sind eingeladen, und niemand
            hat das Sagen.
          </p>
          <Link href="/ueber-critical-mass" className={aktivStyles.more}>
            <span className={aktivStyles.moreText}>
              <span className={aktivStyles.moreTitle}>Was ist die Critical Mass?</span>
              <span className={aktivStyles.moreTeaser}>Idee, Ablauf und Geschichte – von San Francisco bis Bern.</span>
            </span>
            <span className={aktivStyles.moreArrow} aria-hidden>
              →
            </span>
          </Link>
          <RuleSlideshow />
        </section>

        <WerdeAktiv className={styles.werdeAktiv} titleClassName={styles.sectionTitle} />

        <section id="faq" className={styles.faq} aria-labelledby="faq-title">
          <h2 id="faq-title" className={styles.sectionTitle}>
            Häufige Fragen
          </h2>
          <FaqSlideshow />
        </section>

        <DiesUndDas className={styles.diesUndDas} titleClassName={styles.sectionTitle} />
      </main>

      <SiteChrome nav />
    </div>
  );
}
