import type { Weather } from "./rides";

const TIME_ZONE = "Europe/Zurich";

/** e.g. "Freitag, 27. November 2026" */
export function formatDate(date: Date | string): string {
  return new Intl.DateTimeFormat("de-CH", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: TIME_ZONE,
  }).format(new Date(date));
}

/** e.g. "18:30" */
export function formatTime(date: Date | string): string {
  return new Intl.DateTimeFormat("de-CH", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: TIME_ZONE,
  }).format(new Date(date));
}

/** e.g. "November 2026" */
export function formatMonth(date: Date | string): string {
  return new Intl.DateTimeFormat("de-CH", {
    month: "long",
    year: "numeric",
    timeZone: TIME_ZONE,
  }).format(new Date(date));
}

export const WEATHER_LABELS: Record<Weather, { label: string; icon: "sun" | "cloud" | "rain" | "snow" | "moon" }> = {
  sunny: { label: "Sonnig", icon: "sun" },
  cloudy: { label: "Bewölkt", icon: "cloud" },
  rainy: { label: "Regnerisch", icon: "rain" },
  snowy: { label: "Verschneit", icon: "snow" },
  night: { label: "Nacht", icon: "moon" },
};
