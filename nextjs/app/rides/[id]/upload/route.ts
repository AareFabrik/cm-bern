import { createSubmission, deleteFiles, prepareFile, streamToDirectus } from "@/lib/directusUpload";
import { formatMonth } from "@/lib/format";
import { createRateLimiter } from "@/lib/rateLimit";
import { getRideTimestamp } from "@/lib/rides";
import { checkUploadRequest, isMediaType, UPLOAD_MESSAGES } from "@/lib/uploads";

// Visitor uploads of ride images and videos. Each request carries one file, which is streamed
// to Directus and recorded as a pending `ride_submissions` item for an admin to approve.

const allowUpload = createRateLimiter({ limit: 30, windowMs: 60 * 60 * 1000 });

function reply(status: number, message?: string) {
  return Response.json(message ? { ok: false, message } : { ok: true }, { status });
}

/** nginx sets X-Real-IP; X-Forwarded-For is the fallback for other proxies. */
function clientIp(request: Request): string {
  return (
    request.headers.get("x-real-ip") ??
    request.headers.get("x-forwarded-for")?.split(",")[0].trim() ??
    "unknown"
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
  if (!contentType.startsWith("multipart/form-data") || !request.body) return reply(400, UPLOAD_MESSAGES.failed);
  if (!allowUpload(clientIp(request))) return reply(429, UPLOAD_MESSAGES.rateLimit);

  let files;
  try {
    files = await streamToDirectus(request.body, contentType);
  } catch (error) {
    console.error("Upload to Directus failed:", error);
    return reply(500, UPLOAD_MESSAGES.failed);
  }

  // One file per request; anything else the body carried is removed again.
  const [file, ...extra] = files;
  if (!file || !isMediaType(file.type)) {
    await deleteFiles(files.map((f) => f.id));
    return reply(415, UPLOAD_MESSAGES.type);
  }
  try {
    if (extra.length > 0) await deleteFiles(extra.map((f) => f.id));
    await prepareFile(file.id, `Einsendung Critical Mass ${formatMonth(timestamp!)}`);
    await createSubmission(rideId, file.id);
  } catch (error) {
    console.error("Recording upload failed:", error);
    await deleteFiles([file.id]);
    return reply(500, UPLOAD_MESSAGES.failed);
  }
  return reply(201);
}
