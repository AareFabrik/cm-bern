// Server-side access to Critical Mass rides stored in Directus (collection `critical_maps`).
// Only import this from server components and route handlers: it uses the Directus API key.

export type Weather = "sunny" | "cloudy" | "rainy";

export type Ride = {
  id: number;
  title: string | null;
  timestamp: string;
  meetingPoint: string | null;
  weather: Weather | null;
  participants: number | null;
  text: string | null;
  /** Directus file id of the flyer (the ride's first file), if any. */
  flyerId: string | null;
};

export type RideWithRoute = Ride & {
  /** Route as a list of lines, each a list of [longitude, latitude] points. */
  route: [number, number][][];
};

/** Shown when the next ride has no meeting point entered in Directus (or no entry yet). */
export const DEFAULT_MEETING_POINT = "Treffpunkt 18:45 beim Helvetiaplatz - Start 19:15";

const DIRECTUS_URL = (
  process.env.DIRECTUS_URL ??
  process.env.NEXT_PUBLIC_BE_URL ??
  "http://localhost:8055"
).replace(/\/$/, "");

/** Seconds before ride data is fetched from Directus again. */
const REVALIDATE_SECONDS = 60;

const RIDE_FIELDS = [
  "id",
  "title",
  "timestamp",
  "meeting_point",
  "weather",
  "number_of_participants",
  "text",
  "files.directus_files_id",
];

type DirectusRide = {
  id: number;
  title: string | null;
  timestamp: string;
  meeting_point?: string | null;
  weather: string | null;
  number_of_participants: number | null;
  text: string | null;
  files?: { directus_files_id: string | null }[];
  tracks?: { type: string; coordinates: unknown } | null;
};

function authHeaders(): HeadersInit {
  const key = process.env.DIRECTUS_API_KEY;
  return key ? { Authorization: `Bearer ${key}` } : {};
}

/** Fetches from Directus with the API key. Falls back to a public request if the key is rejected. */
export async function directusFetch(path: string, init: RequestInit = {}): Promise<Response> {
  const url = `${DIRECTUS_URL}${path}`;
  const options = { next: { revalidate: REVALIDATE_SECONDS }, ...init };
  const response = await fetch(url, { ...options, headers: { ...authHeaders(), ...init.headers } });
  if (response.status === 401 && process.env.DIRECTUS_API_KEY) {
    console.warn("Directus rejected DIRECTUS_API_KEY; retrying without it.");
    return fetch(url, { ...options, headers: init.headers });
  }
  return response;
}

async function queryRides(params: Record<string, string>): Promise<DirectusRide[]> {
  const query = new URLSearchParams({
    "filter[status][_eq]": "published",
    ...params,
  });
  try {
    let response = await directusFetch(`/items/critical_maps?${query}`);

    // `meeting_point` is newer than the rest of the data model. If Directus doesn't have it
    // yet, or the role may not read it, load the rides without it instead of failing.
    const fields = query.get("fields");
    if (response.status === 403 && fields?.includes("meeting_point")) {
      console.warn("Directus refused critical_maps.meeting_point; loading rides without it.");
      query.set("fields", fields.split(",").filter((f) => f !== "meeting_point").join(","));
      response = await directusFetch(`/items/critical_maps?${query}`);
    }

    if (!response.ok) {
      console.error(`Directus rides request failed: ${response.status}`);
      return [];
    }
    const json = (await response.json()) as { data: DirectusRide[] };
    return json.data;
  } catch (error) {
    // Directus unreachable (e.g. during a build without a backend): show the page without rides.
    console.error("Directus rides request failed:", error);
    return [];
  }
}

function toWeather(value: string | null): Weather | null {
  return value === "sunny" || value === "cloudy" || value === "rainy" ? value : null;
}

function toRide(raw: DirectusRide): Ride {
  return {
    id: raw.id,
    title: raw.title,
    timestamp: raw.timestamp,
    meetingPoint: raw.meeting_point?.trim() || null,
    weather: toWeather(raw.weather),
    participants: raw.number_of_participants,
    text: raw.text?.trim() || null,
    flyerId: raw.files?.find((file) => file.directus_files_id)?.directus_files_id ?? null,
  };
}

function toRoute(tracks: DirectusRide["tracks"]): [number, number][][] {
  if (!tracks) return [];
  if (tracks.type === "LineString") return [tracks.coordinates as [number, number][]];
  if (tracks.type === "MultiLineString") return tracks.coordinates as [number, number][][];
  return [];
}

/** A ride counts as upcoming until midnight after its start, so it stays on the frontpage that evening. */
function startOfToday(): string {
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  return now.toISOString();
}

/** The next published ride with a date today or later, or null if none is entered yet. */
export async function getNextRide(): Promise<Ride | null> {
  const [ride] = await queryRides({
    "filter[timestamp][_gte]": startOfToday(),
    sort: "timestamp",
    limit: "1",
    fields: RIDE_FIELDS.join(","),
  });
  return ride ? toRide(ride) : null;
}

/** Published rides that already took place, newest first. */
export async function getPastRides(limit?: number): Promise<Ride[]> {
  const rides = await queryRides({
    "filter[timestamp][_lt]": startOfToday(),
    sort: "-timestamp",
    limit: String(limit ?? -1),
    fields: RIDE_FIELDS.join(","),
  });
  return rides.map(toRide);
}

/** A single published ride with its route, or null if it doesn't exist or isn't published. */
export async function getRide(id: number): Promise<RideWithRoute | null> {
  const [ride] = await queryRides({
    "filter[id][_eq]": String(id),
    limit: "1",
    fields: [...RIDE_FIELDS, "tracks"].join(","),
  });
  return ride ? { ...toRide(ride), route: toRoute(ride.tracks) } : null;
}

/** The flyer file id of a published ride, or null. */
export async function getFlyerId(rideId: number): Promise<string | null> {
  const [ride] = await queryRides({
    "filter[id][_eq]": String(rideId),
    limit: "1",
    fields: "files.directus_files_id",
  });
  return ride?.files?.find((file) => file.directus_files_id)?.directus_files_id ?? null;
}

/** Critical Mass rides on the last Friday of the month: the next such date from today. */
export function nextLastFriday(from = new Date()): Date {
  const lastFriday = (year: number, month: number) => {
    const date = new Date(year, month + 1, 0); // last day of the month
    date.setDate(date.getDate() - ((date.getDay() + 2) % 7)); // back to Friday
    return date;
  };
  const today = new Date(from.getFullYear(), from.getMonth(), from.getDate());
  const thisMonth = lastFriday(from.getFullYear(), from.getMonth());
  return thisMonth >= today ? thisMonth : lastFriday(from.getFullYear(), from.getMonth() + 1);
}
