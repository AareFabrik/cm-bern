// Rules for visitor uploads of ride images and videos. Pure functions without server access,
// so both the upload route and the upload form use them.

export const MAX_UPLOAD_BYTES = 200 * 1024 * 1024;

export const MAX_CREDIT_LENGTH = 80;

/**
 * Cleans the optional uploader name: whitespace-like control characters become spaces, other control and
 * format characters (bidi overrides, ...) are removed, whitespace is collapsed and the text cut to
 * MAX_CREDIT_LENGTH. Null if nothing is left. Does not decode anything, so applying it twice changes nothing.
 */
export function sanitizeCredit(raw: string | null | undefined): string | null {
  let text = (raw ?? "").replace(/[\t\n\v\f\r\u0085\u2028\u2029]/g, " ").replace(/[\p{Cc}\p{Cf}]/gu, "");
  text = text.replace(/\s+/g, " ").trim();
  text = Array.from(text).slice(0, MAX_CREDIT_LENGTH).join("").trim();
  return text || null;
}

/** Decodes a URI-encoded header value; malformed encoding is used as sent. */
export function decodeHeaderValue(raw: string | null | undefined): string {
  const text = raw ?? "";
  try {
    return decodeURIComponent(text);
  } catch {
    return text;
  }
}

/** Slack on top of the file size limit. */
const MULTIPART_OVERHEAD = 64 * 1024;

export const UPLOAD_MESSAGES = {
  closed: "Für diese Ausfahrt sind keine Uploads möglich.",
  consent: "Bitte bestätige die Einwilligung.",
  tooLarge: "Die Datei ist grösser als 200 MB.",
  type: "Nur Bilder und Videos sind möglich.",
  rateLimit: "Zu viele Uploads. Bitte versuche es später nochmals.",
  heicUnsupported: "Dieses Format kann nicht angezeigt werden. Bitte als JPEG senden.",
  failed: "Der Upload hat nicht geklappt. Bitte versuche es später nochmals.",
} as const;

/** Uploads open when the ride starts: before that there's nothing to photograph. */
export function isRideOpenForUploads(timestamp: string, now = new Date()): boolean {
  return new Date(timestamp).getTime() <= now.getTime();
}

/** The only file types visitors may upload. Anything else (SVG, HTML, ...) could carry scripts. */
export const ALLOWED_UPLOAD_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
  "image/avif",
  "video/mp4",
  "video/quicktime",
  "video/webm",
] as const;

/** True for allow-listed types; case-insensitive, `;` parameters are ignored. */
export function isMediaType(type: string | null | undefined): boolean {
  if (!type) return false;
  const base = type.split(";")[0].trim().toLowerCase();
  return (ALLOWED_UPLOAD_TYPES as readonly string[]).includes(base);
}

export type UploadCheck =
  | { ok: true }
  | { ok: false; status: number; message: string }
  /** A bot filled in the hidden field: answer as if it worked, store nothing. */
  | { ok: "discard" };

export function checkUploadRequest(input: {
  rideTimestamp: string | null;
  consent: string | null;
  honeypot: string | null;
  contentLength: string | null;
  now?: Date;
}): UploadCheck {
  if (!input.rideTimestamp || !isRideOpenForUploads(input.rideTimestamp, input.now)) {
    return { ok: false, status: 404, message: UPLOAD_MESSAGES.closed };
  }
  if (input.honeypot) return { ok: "discard" };
  if (input.consent !== "1") return { ok: false, status: 400, message: UPLOAD_MESSAGES.consent };

  const length = Number(input.contentLength);
  if (!input.contentLength || !Number.isFinite(length) || length <= 0) {
    return { ok: false, status: 411, message: UPLOAD_MESSAGES.failed };
  }
  if (length > MAX_UPLOAD_BYTES + MULTIPART_OVERHEAD) {
    return { ok: false, status: 413, message: UPLOAD_MESSAGES.tooLarge };
  }
  return { ok: true };
}
