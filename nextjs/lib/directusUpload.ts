// Server-side Directus calls for visitor uploads. Uses the API key: import only from route handlers.
// The visitor's raw file bytes are wrapped in a multipart body we build ourselves, so visitors
// can't set Directus file fields (folder, storage, uploaded_by, ...) or upload several files.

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

/** Makes a client-supplied file name safe for a Content-Disposition header. */
export function sanitizeFileName(raw: string | null | undefined): string {
  let name = raw ?? "";
  try {
    name = decodeURIComponent(name);
  } catch {
    // Malformed encoding: use the text as sent.
  }
  name = name.replace(/[\r\n"\\/]/g, "").replace(/[\u0000-\u001f\u007f]/g, "").trim().slice(0, 200).trim();
  return name || "upload";
}

/**
 * Builds the multipart body for Directus: our own text fields, then one file part whose bytes
 * are piped through from `body` without buffering. Visitors never control the fields.
 */
export function buildMultipartStream(input: {
  boundary: string;
  fields: Record<string, string>;
  fileName: string;
  fileType: string;
  body: ReadableStream<Uint8Array>;
}): ReadableStream<Uint8Array> {
  const { boundary, fields, fileName, fileType, body } = input;
  const encoder = new TextEncoder();
  let preamble = "";
  for (const [name, value] of Object.entries(fields)) {
    preamble += `--${boundary}\r\nContent-Disposition: form-data; name="${name}"\r\n\r\n${value}\r\n`;
  }
  preamble += `--${boundary}\r\nContent-Disposition: form-data; name="file"; filename="${fileName}"\r\nContent-Type: ${fileType}\r\n\r\n`;

  const reader = body.getReader();
  let state: "preamble" | "body" | "done" = "preamble";
  return new ReadableStream<Uint8Array>({
    async pull(controller) {
      if (state === "preamble") {
        controller.enqueue(encoder.encode(preamble));
        state = "body";
      } else if (state === "body") {
        const { done, value } = await reader.read();
        if (done) {
          controller.enqueue(encoder.encode(`\r\n--${boundary}--\r\n`));
          state = "done";
        } else {
          controller.enqueue(value);
        }
      } else {
        controller.close();
      }
    },
    cancel(reason) {
      return reader.cancel(reason);
    },
  });
}

/** Uploads one file to Directus, with folder and title set by us. Returns the stored file(s). */
export async function uploadToDirectus(input: {
  body: ReadableStream<Uint8Array>;
  fileName: string;
  fileType: string;
  title: string;
  signal?: AbortSignal;
}): Promise<UploadedFile[]> {
  const boundary = `----cmbern${crypto.randomUUID().replaceAll("-", "")}`;
  const folder = process.env.DIRECTUS_UPLOAD_FOLDER;
  if (!folder) console.warn("DIRECTUS_UPLOAD_FOLDER is not set; upload stays in the root folder.");
  const fields: Record<string, string> = {};
  if (folder) fields.folder = folder;
  fields.title = input.title;

  // Node's fetch needs `duplex` for a streamed body; the DOM RequestInit type doesn't list it.
  const init: RequestInit & { duplex: "half" } = {
    method: "POST",
    body: buildMultipartStream({ boundary, fields, fileName: input.fileName, fileType: input.fileType, body: input.body }),
    duplex: "half",
    cache: "no-store",
    signal: input.signal,
    headers: { ...authHeaders(), "Content-Type": `multipart/form-data; boundary=${boundary}` },
  };
  const response = await fetch(directusEndpoint("/files?fields=id,type"), init);
  if (!response.ok) throw new Error(`Directus upload responded ${response.status}: ${await response.text()}`);
  // With an API key that can't read the file back, Directus answers 204 (or leaves out `type`).
  const text = await response.text();
  let json: unknown = null;
  try {
    json = text ? JSON.parse(text) : null;
  } catch {
    // Not JSON: handled below.
  }
  const files = parseUploadedFiles(json);
  if (files.length === 0) {
    throw new Error(
      "Directus accepted the upload but returned no file: the API-key policy likely lacks read on directus_files (id, type).",
    );
  }
  return files;
}

const noStore = { cache: "no-store", next: undefined } as const;

/** Records the upload for review; its status starts as `pending`. `credit` is only sent when given. */
export async function createSubmission(rideId: number, fileId: string, credit: string | null): Promise<void> {
  const response = await directusFetch("/items/ride_submissions", {
    ...noStore,
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ride: rideId, file: fileId, consent: true, ...(credit ? { credit } : {}) }),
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
