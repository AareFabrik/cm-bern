import { directusFetch, getRideFile } from "@/lib/rides";

// Serves an image or video of a published ride for the gallery. Directus files are private,
// so they're fetched with the server's API key; only files of published rides are exposed.
// Images are resized in Directus (?w=); videos are streamed with Range support for seeking.

const WIDTHS = [320, 960, 1920];

const CACHE_CONTROL = "public, max-age=3600, stale-while-revalidate=86400";

/** Response headers passed through from Directus when streaming a video. */
const VIDEO_HEADERS = ["content-type", "content-length", "content-range", "accept-ranges", "etag", "last-modified"];

export async function GET(request: Request, ctx: RouteContext<"/rides/[id]/media/[fileId]">) {
  const { id, fileId } = await ctx.params;
  const rideId = Number(id);
  if (!Number.isInteger(rideId)) return new Response("Not found", { status: 404 });

  const file = await getRideFile(rideId, fileId);
  if (!file) return new Response("Not found", { status: 404 });

  if (file.kind === "video") {
    const range = request.headers.get("range");
    const asset = await directusFetch(`/assets/${encodeURIComponent(file.id)}`, {
      // Video bytes are too large for the data cache.
      cache: "no-store",
      next: undefined,
      headers: range ? { Range: range } : {},
    });
    if (!asset.ok) return new Response("Not found", { status: 404 });

    const headers = new Headers({ "Cache-Control": CACHE_CONTROL, "X-Content-Type-Options": "nosniff" });
    for (const name of VIDEO_HEADERS) {
      const value = asset.headers.get(name);
      if (value) headers.set(name, value);
    }
    if (!headers.has("accept-ranges")) headers.set("Accept-Ranges", "bytes");
    return new Response(asset.body, { status: asset.status, headers });
  }

  const requested = Number(new URL(request.url).searchParams.get("w"));
  const width = WIDTHS.find((w) => w >= requested) ?? WIDTHS[WIDTHS.length - 1];

  const asset = await directusFetch(
    `/assets/${encodeURIComponent(file.id)}?width=${width}&fit=inside&withoutEnlargement=true&quality=80`,
  );
  const type = asset.headers.get("content-type") ?? "";
  if (!asset.ok || !type.startsWith("image/")) {
    return new Response("Not found", { status: 404 });
  }

  return new Response(asset.body, {
    headers: { "Content-Type": type, "Cache-Control": CACHE_CONTROL, "X-Content-Type-Options": "nosniff" },
  });
}
