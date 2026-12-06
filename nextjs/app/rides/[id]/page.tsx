import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import HandIcon from "@/app/HandIcon";
import { formatDate, formatMonth, formatTime, WEATHER_LABELS } from "@/lib/format";
import { getRide } from "@/lib/rides";
import { OPEN_GRAPH_DEFAULTS } from "@/lib/site";
import { isRideOpenForUploads } from "@/lib/uploads";
import FlyerImage from "../../FlyerImage";
import RideMedia from "./RideMedia";
import RideMap from "./RideMap";
import SiteChrome from "../../SiteChrome";
import rideStyles from "../../rides.module.css";
import styles from "./ride.module.css";

export const dynamic = "force-dynamic";

async function loadRide(params: Promise<{ id: string }>) {
  const { id } = await params;
  const rideId = Number(id);
  return Number.isInteger(rideId) ? getRide(rideId) : null;
}

export async function generateMetadata({ params }: PageProps<"/rides/[id]">): Promise<Metadata> {
  const ride = await loadRide(params);
  if (!ride) return { title: "Ride nicht gefunden", robots: { index: false } };

  const month = formatMonth(ride.timestamp);
  const title = `Critical Mass Bern ${month}`;
  const description = rideDescription(ride);
  const path = `/rides/${ride.id}`;
  const images = ride.flyerId
    ? [{ url: `${path}/flyer?w=1600`, alt: `Flyer der Critical Mass ${month}` }]
    : OPEN_GRAPH_DEFAULTS.images;

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: { ...OPEN_GRAPH_DEFAULTS, type: "article", url: path, title, description, images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

/** One or two sentences about a ride for search results and link previews. */
function rideDescription(ride: { timestamp: string; participants: number | null; text: string | null }): string {
  const facts = [`Critical Mass Bern vom ${formatDate(ride.timestamp)}`];
  if (ride.participants) facts.push(`mit ${ride.participants.toLocaleString("de-CH")} Teilnehmenden`);
  const intro = `${facts.join(" ")}: Bilder, Videos und Route der Velofahrt.`;
  if (!ride.text) return intro;
  const text = ride.text.replace(/\s+/g, " ").trim();
  return `${intro} ${text.length > 160 ? `${text.slice(0, 157).trimEnd()}…` : text}`;
}

export default async function RidePage({ params, searchParams }: PageProps<"/rides/[id]">) {
  const ride = await loadRide(params);
  if (!ride) notFound();

  // Opened from the all-rides page → back to it; otherwise (frontpage, direct link) → home.
  const fromAllRides = (await searchParams).von === "alle-rides";
  const back = fromAllRides
    ? { href: "/rides", label: "← Alle Rides" }
    : { href: "/#rides", label: "← Home" };

  const month = formatMonth(ride.timestamp);
  const weather = ride.weather ? WEATHER_LABELS[ride.weather] : null;
  const hasRoute = ride.route.some((line) => line.length > 1);

  return (
    <div className={styles.page}>
      <SiteChrome />

      <main className={styles.main}>
        <Link href={back.href} className={styles.back}>
          {back.label}
        </Link>

        <h1 className={styles.title}>Critical Mass {month}</h1>
        {ride.title && ride.title !== month && <p className={styles.subtitle}>{ride.title}</p>}

        <div className={styles.layout}>
          <RideMedia
            rideId={ride.id}
            media={ride.media}
            label={`Critical Mass ${month}`}
            canUpload={isRideOpenForUploads(ride.timestamp)}
            flyer={
              <FlyerImage
                rideId={ride.id}
                hasFlyer={false}
                alt={`Flyer der Critical Mass ${month}`}
                width={960}
                sizes="(max-width: 800px) 100vw, 380px"
              />
            }
          />

          <div className={styles.details}>
            <dl className={styles.facts}>
              <div className={styles.fact}>
                <dt>Datum</dt>
                <dd>
                  {formatDate(ride.timestamp)}, {formatTime(ride.timestamp)} Uhr
                </dd>
              </div>
              {ride.meetingPoint && (
                <div className={styles.fact}>
                  <dt>Treffpunkt</dt>
                  <dd>{ride.meetingPoint}</dd>
                </div>
              )}
              <div className={styles.fact}>
                <dt>Wetter</dt>
                <dd>
                  {weather ? (
                    <>
                      <HandIcon name={weather.icon} className={styles.weatherIcon} /> {weather.label}
                    </>
                  ) : (
                    "Keine Angabe"
                  )}
                </dd>
              </div>
              <div className={styles.fact}>
                <dt>Teilnehmende</dt>
                <dd>{ride.participants != null ? ride.participants.toLocaleString("de-CH") : "Keine Angabe"}</dd>
              </div>
            </dl>

            {ride.text && <p className={styles.text}>{ride.text}</p>}
          </div>
        </div>

        <section className={styles.routeSection} aria-labelledby="route-title">
          <h2 id="route-title" className={styles.sectionTitle}>
            Route
          </h2>
          {hasRoute ? (
            <RideMap route={ride.route} />
          ) : (
            <p className={rideStyles.cardMonth}>Für diesen Ride ist keine Route erfasst.</p>
          )}
        </section>
      </main>
    </div>
  );
}
