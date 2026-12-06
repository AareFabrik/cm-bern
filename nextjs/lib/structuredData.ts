// schema.org data (JSON-LD) so search engines understand the site and can list rides as events.

import { MEETING_PLACE, SITE_DESCRIPTION, SITE_NAME, absoluteUrl } from "./site";

export const INSTAGRAM_URL = "https://www.instagram.com/criticalmassbern/";

const TIME_ZONE = "Europe/Zurich";

const ORGANIZER = {
  "@type": "Organization",
  name: SITE_NAME,
  url: absoluteUrl("/"),
  sameAs: [INSTAGRAM_URL],
};

const MEETING_LOCATION = {
  "@type": "Place",
  name: `${MEETING_PLACE.name}, ${MEETING_PLACE.locality}`,
  address: {
    "@type": "PostalAddress",
    streetAddress: MEETING_PLACE.streetAddress,
    postalCode: MEETING_PLACE.postalCode,
    addressLocality: MEETING_PLACE.locality,
    addressCountry: MEETING_PLACE.country,
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: MEETING_PLACE.latitude,
    longitude: MEETING_PLACE.longitude,
  },
};

/** The website itself, with the group behind it. */
export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    alternateName: "CM Bern",
    url: absoluteUrl("/"),
    description: SITE_DESCRIPTION,
    inLanguage: "de-CH",
    publisher: ORGANIZER,
  };
}

/** A ride as a schema.org Event. `start` is an ISO timestamp. */
export function rideEventJsonLd(ride: {
  start: string;
  url: string;
  name: string;
  description: string;
  image?: string;
  location?: string | null;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Event",
    name: ride.name,
    description: ride.description,
    startDate: ride.start,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    isAccessibleForFree: true,
    inLanguage: "de-CH",
    url: ride.url,
    image: ride.image ? [ride.image] : undefined,
    location: ride.location ? { ...MEETING_LOCATION, description: ride.location } : MEETING_LOCATION,
    organizer: ORGANIZER,
    offers: {
      "@type": "Offer",
      price: 0,
      priceCurrency: "CHF",
      availability: "https://schema.org/InStock",
      url: ride.url,
    },
  };
}

/** 18:45 Bern time on the given day, as an ISO timestamp with offset (e.g. 2026-12-25T18:45:00+01:00). */
export function usualMeetingTime(day: Date): string {
  const date = [day.getFullYear(), day.getMonth() + 1, day.getDate()]
    .map((n, i) => String(n).padStart(i === 0 ? 4 : 2, "0"))
    .join("-");
  const offset =
    new Intl.DateTimeFormat("en-US", { timeZone: TIME_ZONE, timeZoneName: "longOffset" })
      .formatToParts(new Date(`${date}T12:00:00Z`))
      .find((part) => part.type === "timeZoneName")
      ?.value.replace("GMT", "") || "+00:00";
  return `${date}T18:45:00${offset}`;
}

/** Props for a <script type="application/ld+json">, escaped so data can't close the tag. */
export function jsonLdScript(data: unknown) {
  return {
    type: "application/ld+json",
    dangerouslySetInnerHTML: { __html: JSON.stringify(data).replace(/</g, "\\u003c") },
  } as const;
}
