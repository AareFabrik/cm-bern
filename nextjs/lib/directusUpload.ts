// Server-side Directus calls for visitor uploads. Uses the API key: import only from route handlers.

import { authHeaders, directusEndpoint, directusFetch } from "@/lib/rides";

export type UploadedFile = { id: string; type: string | null };

type RawFile = { id?: unknown; type?: unknown };

/** Directus answers POST /files with one object for one file, an array for several. */
export function parseUploadedFiles(json: unknown): UploadedFile[] {
  const data = (json as { data?: unknown } | null)?.data;
  const list = Array.isArray(data) ? data : data ? [data] : [];
  return list.flatMap((item) => {
    const file = (item ?? {}) as RawFile;
    return typeof file.id === "string" ? [{ id: file.id, type: typeof file.type === "string" ? file.type : null }] : [];
  });
}

/** Passes the browser's multipart body unchanged to Directus, without buffering it. */
export async function streamToDirectus(body: ReadableStream<Uint8Array>, contentType: string): Promise<UploadedFile[]> {
  // Node's fetch needs `duplex` for a streamed body; the DOM RequestInit type doesn't list it.
  const init: RequestInit & { duplex: "half" } = {
    method: "POST",
    body,
    duplex: "half",
    cache: "no-store",
    headers: { ...authHeaders(), "Content-Type": contentType },
  };
  const response = await fetch(directusEndpoint("/files"), init);
  if (!response.ok) throw new Error(`Directus upload responded ${response.status}: ${await response.text()}`);
  return parseUploadedFiles(await response.json());
}

const noStore = { cache: "no-store", next: undefined } as const;

/** Moves a new file into the "Einsendungen" folder and names it. */
export async function prepareFile(fileId: string, title: string): Promise<void> {
  const folder = process.env.DIRECTUS_UPLOAD_FOLDER;
  if (!folder) console.warn("DIRECTUS_UPLOAD_FOLDER is not set; upload stays in the root folder.");
  const response = await directusFetch(`/files/${encodeURIComponent(fileId)}`, {
    ...noStore,
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(folder ? { title, folder } : { title }),
  });
  if (!response.ok) throw new Error(`Directus file update responded ${response.status}: ${await response.text()}`);
}

/** Records the upload for review; its status starts as `pending`. */
export async function createSubmission(rideId: number, fileId: string): Promise<void> {
  const response = await directusFetch("/items/ride_submissions", {
    ...noStore,
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ride: rideId, file: fileId, consent: true }),
  });
  if (!response.ok) throw new Error(`Directus submission responded ${response.status}: ${await response.text()}`);
}

/** Deletes uploaded files again. Logs failures instead of throwing: it's cleanup. */
export async function deleteFiles(fileIds: string[]): Promise<void> {
  await Promise.all(
    fileIds.map(async (id) => {
      try {
        const response = await directusFetch(`/files/${encodeURIComponent(id)}`, { ...noStore, method: "DELETE" });
        if (!response.ok) console.error(`Deleting upload ${id} failed: ${response.status}`);
      } catch (error) {
        console.error(`Deleting upload ${id} failed:`, error);
      }
    }),
  );
}
