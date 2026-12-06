import { createSubmission, deleteFiles, sanitizeFileName, uploadToDirectus } from "@/lib/directusUpload";
import { formatMonth } from "@/lib/format";
import { clientKey, createRateLimiter } from "@/lib/rateLimit";
import { getRideTimestamp } from "@/lib/rides";
import { checkUploadRequest, decodeHeaderValue, isMediaType, sanitizeCredit, UPLOAD_MESSAGES } from "@/lib/uploads";

// Visitor uploads of ride images and videos. The request body is the raw file (Content-Type =
// its MIME type, X-Filename = URI-encoded name, optional X-Credit = URI-encoded uploader name); it is streamed into a multipart body to Directus and recorded as a pending `ride_submissions` item for an admin to approve.

const HOUR = 60 * 60 * 1000;
const GB = 1024 ** 3;
// Per client: number of uploads and bytes; globally: bytes. All per hour.
const allowCount = createRateLimiter({ limit: 30, windowMs: HOUR });
const allowClientBytes = createRateLimiter({ limit: 2 * GB, windowMs: HOUR });
const allowGlobalBytes = createRateLimiter({ limit: 10 * GB, windowMs: HOUR });

/** Checks all limits first, then records, so a refusal by one doesn't use up quota in the others. */
function allowUpload(client: string, bytes: number): boolean {
  const dry = { dryRun: true };
  const now = Date.now();
  if (
    !allowCount(client, 1, now, dry) ||
    !allowClientBytes(client, bytes, now, dry) ||
    !allowGlobalBytes("all", bytes, now, dry)
  ) {
    return false;
  }
  allowCount(client, 1, now);
  allowClientBytes(client, bytes, now);
  allowGlobalBytes("all", bytes, now);
  return true;
}

function reply(status: number, message?: string) {
  return Response.json(message ? { ok: false, message } : { ok: true }, { status });
}

/** nginx sets X-Real-IP; X-Forwarded-For is the fallback for other proxies. */
function clientIp(request: Request): string {
  return clientKey(
    request.headers.get("x-real-ip") ?? request.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown",
  );
}

export async function POST(request: Request, ctx: RouteContext<"/rides/[id]/upload">) {
  const { id } = await ctx.params;
  const rideId = Number(id);
  const params = new URL(request.url).searchParams;
  const timestamp = Number.isInteger(rideId) ? await getRideTimestamp(rideId) : null;

  const check = checkUploadRequest({
    rideTimestamp: timestamp,
    consent: params.get("consent"),
    honeypot: params.get("website"),
    contentLength: request.headers.get("content-length"),
  });
  if (check.ok === "discard") return reply(201);
  if (!check.ok) return reply(check.status, check.message);

  const contentType = request.headers.get("content-type") ?? "";
  if (!request.body) return reply(400, UPLOAD_MESSAGES.failed);
  if (!isMediaType(contentType)) return reply(415, UPLOAD_MESSAGES.type);
  if (!allowUpload(clientIp(request), Number(request.headers.get("content-length")))) return reply(429, UPLOAD_MESSAGES.rateLimit);

  let files;
  try {
    files = await uploadToDirectus({
      body: request.body,
      fileName: sanitizeFileName(request.headers.get("x-filename")),
      fileType: contentType.split(";")[0].trim().toLowerCase(),
      title: `Einsendung Critical Mass ${formatMonth(timestamp!)}`,
      signal: request.signal,
    });
  } catch (error) {
    console.error("Upload to Directus failed:", error);
    return reply(500, UPLOAD_MESSAGES.failed);
  }

  // Cheap guard: Directus stores the type we declared in the multipart part (it doesn't sniff the bytes),
  // so this only catches surprises. The real protection is the allow-list, `nosniff` and admin review.
  const [file] = files;
  if (files.length !== 1 || !isMediaType(file.type)) {
    await deleteFiles(files.map((f) => f.id));
    return reply(files.length === 1 ? 415 : 500, files.length === 1 ? UPLOAD_MESSAGES.type : UPLOAD_MESSAGES.failed);
  }
  try {
    const credit = sanitizeCredit(decodeHeaderValue(request.headers.get("x-credit")));
    await createSubmission(rideId, file.id, credit);
  } catch (error) {
    console.error("Recording upload failed:", error);
    await deleteFiles([file.id]);
    return reply(500, UPLOAD_MESSAGES.failed);
  }
  return reply(201);
}
