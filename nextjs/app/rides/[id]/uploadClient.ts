// Browser-side helpers for the ride upload form.

import { UPLOAD_MESSAGES } from "@/lib/uploads";

const MAX_EDGE = 2560;
const JPEG_QUALITY = 0.85;
/** Formats the browser can redraw; others (GIF, SVG, …) are uploaded unchanged. */
const RESIZABLE = ["image/jpeg", "image/png", "image/webp", "image/heic", "image/heif"];

/** HEIC/HEIF: browsers other than Safari can't show it, so we convert it to JPEG before uploading. */
export function isHeic(type: string): boolean {
  return type === "image/heic" || type === "image/heif";
}

/** The file's MIME type; some browsers leave it empty for .heic/.heif files, so fall back to the name. */
export function effectiveType(file: { name: string; type: string }): string {
  if (file.type) return file.type.toLowerCase();
  return /\.(heic|heif)$/i.test(file.name) ? "image/heic" : "";
}

/**
 * Shrinks large photos to MAX_EDGE as JPEG and always converts HEIC/HEIF to JPEG when the browser
 * can decode it. Returns the original if it's small or can't be drawn.
 */
export async function resizeImage(file: File): Promise<File> {
  const type = effectiveType(file);
  if (!RESIZABLE.includes(type)) return file;
  let bitmap: ImageBitmap | undefined;
  try {
    bitmap = await createImageBitmap(file); // applies EXIF orientation
    const scale = Math.min(1, MAX_EDGE / Math.max(bitmap.width, bitmap.height));
    if (scale === 1 && !isHeic(type)) return file;
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    const context = canvas.getContext("2d");
    if (!context) return file;
    context.fillStyle = "#fff"; // JPEG has no transparency
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/jpeg", JPEG_QUALITY));
    if (!blob) return file;
    return new File([blob], `${file.name.replace(/\.[^.]+$/, "")}.jpg`, { type: "image/jpeg" });
  } catch {
    return file;
  } finally {
    bitmap?.close();
  }
}

/** Uploads one file with progress. Resolves to null on success, otherwise a message to show. */
export function uploadFile(
  rideId: number,
  file: File,
  honeypot: string,
  credit: string | null,
  onProgress: (fraction: number) => void,
): Promise<string | null> {
  return new Promise((resolve) => {
    const query = new URLSearchParams({ consent: "1" });
    if (honeypot) query.set("website", honeypot);

    const xhr = new XMLHttpRequest();
    xhr.open("POST", `/rides/${rideId}/upload?${query}`);
    // The endpoint takes the raw file as the body; type and name travel in headers.
    xhr.setRequestHeader("Content-Type", file.type);
    xhr.setRequestHeader("X-Filename", encodeURIComponent(file.name));
    if (credit) xhr.setRequestHeader("X-Credit", encodeURIComponent(credit));
    xhr.upload.onprogress = (event) => {
      if (event.lengthComputable) onProgress(event.loaded / event.total);
    };
    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) return resolve(null);
      // nginx answers 413 with HTML, not JSON.
      if (xhr.status === 413) return resolve(UPLOAD_MESSAGES.tooLarge);
      try {
        resolve((JSON.parse(xhr.responseText) as { message?: string }).message ?? UPLOAD_MESSAGES.failed);
      } catch {
        resolve(UPLOAD_MESSAGES.failed);
      }
    };
    xhr.onerror = () => resolve(UPLOAD_MESSAGES.failed);
    xhr.send(file);
  });
}
