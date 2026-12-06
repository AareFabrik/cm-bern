// When the frontpage shows the live Critical Maps map: on ride day from the meeting time
// (18:45 Bern time) until the end of the day.

import { usualMeetingTime } from "@/lib/structuredData";

const TIME_ZONE = "Europe/Zurich";

/** Critical Maps live map, centered on Bern (zoom 13 is the most the map allows). */
export const CRITICAL_MAPS_BERN_URL = "https://www.criticalmaps.net/map#13/46.9480/7.4474";

/** The calendar day (in Bern) of a timestamp, as a local Date at midnight. */
export function bernDay(timestamp: string | Date): Date {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date(timestamp));
  const get = (type: string) => Number(parts.find((part) => part.type === type)?.value);
  return new Date(get("year"), get("month") - 1, get("day"));
}

/** Start and end (ISO with offset) of the live-map window on the given ride day. */
export function liveMapWindow(rideDay: Date): { start: string; end: string } {
  const start = usualMeetingTime(rideDay);
  return { start, end: start.replace("T18:45:00", "T23:59:59") };
}

export function isInWindow(window: { start: string; end: string }, now = new Date()): boolean {
  const t = now.getTime();
  return new Date(window.start).getTime() <= t && t <= new Date(window.end).getTime();
}
