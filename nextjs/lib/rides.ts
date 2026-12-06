// Server-side access to Critical Mass rides stored in Directus (collection `critical_maps`).
// Only import this from server components and route handlers: it uses the Directus API key.

import { sanitizeCredit } from "@/lib/uploads";

export type Weather = "sunny" | "cloudy" | "rainy" | "snowy" | "night";

const WEATHERS: readonly string[] = ["sunny", "cloudy", "rainy", "snowy", "night"] satisfies Weather[];

export type Ride = {
  id: number;
  title: string | null;
  timestamp: string;
  meetingPoint: string | null;
  weather: Weather | null;
  participants: number | null;
  text: string | null;
  /** Directus file id of the flyer (the ride's first image), if any. */
  flyerId: string | null;
};

/** An image or video uploaded to a ride. */
export type RideMedia = {
  id: string;
  kind: "image" | "video";
  /** MIME type, e.g. image/jpeg or video/mp4. */
  type: string;
  title: string | null;
  width: number | null;
  height: number | null;
  /** Uploaded by a visitor and approved in Directus (collection `ride_submissions`). */
  submitted: boolean;
  /** Optional uploader name of an approved visitor upload; always null for the ride's own files. */
  credit: string | null;
};

export type RideWithRoute = Ride & {
  /** Route as a list of lines, each a list of [longitude, latitude] points. */
  route: [number, number][][];
  /** All images and videos of the ride, in upload order. */
  media: RideMedia[];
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
  "files.directus_files_id.id",
  "files.directus_files_id.type",
];

const MEDIA_FIELDS = [
  "files.directus_files_id.title",
  "files.directus_files_id.width",
  "files.directus_files_id.height",
];

export type DirectusFile = {
  id: string;
  type: string | null;
  title?: string | null;
  width?: number | null;
  height?: number | null;
};

type DirectusRide = {
  id: number;
  title: string | null;
  timestamp: string;
  meeting_point?: string | null;
  weather: string | null;
  number_of_participants: number | null;
  text: string | null;
  files?: { directus_files_id: DirectusFile | null }[];
  tracks?: { type: string; coordinates: unknown } | null;
};

export function authHeaders(): HeadersInit {
  const key = process.env.DIRECTUS_API_KEY;
  return key ? { Authorization: `Bearer ${key}` } : {};
}

/** Full Directus URL for an API path, e.g. "/files". */
export function directusEndpoint(path: string): string {
  return `${DIRECTUS_URL}${path}`;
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

/** Approved visitor uploads of a ride, oldest first. Empty on any error. */
async function getApprovedSubmissions(rideId: number, withDetails: boolean): Promise<RideMedia[]> {
  const fields = ["credit", "file.id", "file.type", ...(withDetails ? ["file.title", "file.width", "file.height"] : [])];
  const query = new URLSearchParams({
    "filter[ride][_eq]": String(rideId),
    "filter[status][_eq]": "approved",
    sort: "date_created",
    limit: "-1",
    fields: fields.join(","),
  });
  try {
    const response = await directusFetch(`/items/ride_submissions?${query}`);
    if (!response.ok) {
      console.error(`Directus submissions request failed: ${response.status}`);
      return [];
    }
    const json = (await response.json()) as { data: { file: DirectusFile | null; credit?: string | null }[] };
    return toSubmissionMedia(json.data);
  } catch (error) {
    console.error("Directus submissions request failed:", error);
    return [];
  }
}

function toWeather(value: string | null): Weather | null {
  return value !== null && WEATHERS.includes(value) ? (value as Weather) : null;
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
    flyerId: firstImageId(raw.files),
  };
}

function toMediaKind(type: string | null): RideMedia["kind"] | null {
  if (type?.startsWith("image/")) return "image";
  if (type?.startsWith("video/")) return "video";
  return null;
}

function fileToMedia(file: DirectusFile | null | undefined, submitted: boolean, credit: string | null = null): RideMedia[] {
  const kind = toMediaKind(file?.type ?? null);
  if (!file || !kind) return [];
  return [
    {
      id: file.id,
      kind,
      type: file.type!,
      // Visitor uploads get a generic title in Directus; the gallery writes its own alt text.
      title: submitted ? null : file.title?.trim() || null,
      width: file.width ?? null,
      height: file.height ?? null,
      submitted,
      credit,
    },
  ];
}

function toMedia(files: DirectusRide["files"]): RideMedia[] {
  return (files ?? []).flatMap(({ directus_files_id: file }) => fileToMedia(file, false));
}

/** Gallery media of approved visitor uploads. */
export function toSubmissionMedia(rows: { file: DirectusFile | null; credit?: string | null }[]): RideMedia[] {
  // Admins can type anything into `credit` in Directus, so it is cleaned again here.
  return rows.flatMap(({ file, credit }) => fileToMedia(file, true, sanitizeCredit(credit)));
}

function firstImageId(files: DirectusRide["files"]): string | null {
  return toMedia(files).find((media) => media.kind === "image")?.id ?? null;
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
  const [[ride], submissions] = await Promise.all([
    queryRides({
      "filter[id][_eq]": String(id),
      limit: "1",
      fields: [...RIDE_FIELDS, ...MEDIA_FIELDS, "tracks"].join(","),
    }),
    getApprovedSubmissions(id, true),
  ]);
  return ride
    ? { ...toRide(ride), route: toRoute(ride.tracks), media: [...toMedia(ride.files), ...submissions] }
    : null;
}

/** The images and videos of a published ride, including approved uploads (without titles and sizes). */
async function getRideFiles(rideId: number): Promise<RideMedia[]> {
  const [[ride], submissions] = await Promise.all([
    queryRides({
      "filter[id][_eq]": String(rideId),
      limit: "1",
      fields: "files.directus_files_id.id,files.directus_files_id.type",
    }),
    getApprovedSubmissions(rideId, false),
  ]);
  // Uploads only count for rides that are published.
  return ride ? [...toMedia(ride.files), ...submissions] : [];
}

/** The flyer file id of a published ride, or null. Only the ride's own images count, not visitor uploads. */
export async function getFlyerId(rideId: number): Promise<string | null> {
  return (await getRideFiles(rideId)).find((media) => media.kind === "image" && !media.submitted)?.id ?? null;
}

/** Start time of a published ride, or null if it doesn't exist or isn't published. */
export async function getRideTimestamp(rideId: number): Promise<string | null> {
  const [ride] = await queryRides({ "filter[id][_eq]": String(rideId), limit: "1", fields: "id,timestamp" });
  return ride?.timestamp ?? null;
}

/** A file of a published ride, or null if it doesn't belong to one. */
export async function getRideFile(rideId: number, fileId: string): Promise<RideMedia | null> {
  return (await getRideFiles(rideId)).find((media) => media.id === fileId) ?? null;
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
