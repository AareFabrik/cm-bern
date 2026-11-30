import { directusFetch, getFlyerId } from "@/lib/rides";

// Serves the flyer of a published ride. Directus files are private, so the image is
// fetched with the server's API key; only flyers of published rides are exposed.

const WIDTHS = [480, 960, 1600];

export async function GET(request: Request, ctx: RouteContext<"/rides/[id]/flyer">) {
  const { id } = await ctx.params;
  const rideId = Number(id);
  if (!Number.isInteger(rideId)) return new Response("Not found", { status: 404 });

  const fileId = await getFlyerId(rideId);
  if (!fileId) return new Response("Not found", { status: 404 });

  const requested = Number(new URL(request.url).searchParams.get("w"));
  const width = WIDTHS.find((w) => w >= requested) ?? WIDTHS[WIDTHS.length - 1];

  const asset = await directusFetch(
    `/assets/${encodeURIComponent(fileId)}?width=${width}&fit=inside&withoutEnlargement=true&quality=80`,
  );
  const type = asset.headers.get("content-type") ?? "";
  if (!asset.ok || !type.startsWith("image/")) {
    return new Response("Not found", { status: 404 });
  }

  return new Response(asset.body, {
    headers: {
      "Content-Type": type,
      "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
    },
  });
}
