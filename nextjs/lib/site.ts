// Site-wide facts used for search engines and link previews (metadata, sitemap, robots, JSON-LD).

/**
 * Public address of this website. Canonical links, the sitemap and link previews need absolute
 * URLs. NEXT_PUBLIC_SITE_URL (baked into the build) overrides it, e.g. for a staging server.
 */
export const SITE_URL = new URL(
  (process.env.NEXT_PUBLIC_SITE_URL || "https://www.cm-bern.ch").replace(/\/?$/, "/"),
);

export const SITE_NAME = "Critical Mass Bern";

export const SITE_DESCRIPTION =
  "Critical Mass Bern: Jeden letzten Freitag im Monat fahren wir gemeinsam mit dem Velo durch Bern. " +
  "Treffpunkt 18:45 beim Helvetiaplatz, Start 19:15. Alle Daten, Routen, Bilder und Infos zum Mitfahren.";

export const SITE_KEYWORDS = [
  "Critical Mass",
  "Critical Mass Bern",
  "CM Bern",
  "Velo Bern",
  "Velodemo Bern",
  "Velofahren Bern",
  "Helvetiaplatz",
  "letzter Freitag im Monat",
  "Kidical Mass",
  "Velostadt Bern",
];

/** Where the ride usually meets, for structured data. */
export const MEETING_PLACE = {
  name: "Helvetiaplatz",
  streetAddress: "Helvetiaplatz",
  postalCode: "3005",
  locality: "Bern",
  country: "CH",
  latitude: 46.9434,
  longitude: 7.4496,
};

/** Absolute URL of a path on this site. */
export function absoluteUrl(path = "/"): string {
  return new URL(path.replace(/^\//, ""), SITE_URL).toString();
}

/**
 * Open Graph fields every page shares, including the image from app/opengraph-image.tsx. Next.js replaces a parent's `openGraph` object instead of
 * merging it, so pages that set their own `openGraph` spread this in.
 */
export const OPEN_GRAPH_DEFAULTS = {
  type: "website",
  siteName: SITE_NAME,
  locale: "de_CH",
  images: [
    {
      url: "/opengraph-image",
      width: 1200,
      height: 630,
      alt: "Critical Mass Bern – jeden letzten Freitag im Monat, 18:45 beim Helvetiaplatz",
    },
  ],
};
