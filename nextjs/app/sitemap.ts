import type { MetadataRoute } from "next";
import { getPastRides } from "@/lib/rides";
import { absoluteUrl } from "@/lib/site";

// Rides come from Directus, which isn't reachable while the Docker image is built.
export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const rides = await getPastRides();
  const latestRide = rides[0]?.timestamp;

  return [
    { url: absoluteUrl("/"), changeFrequency: "weekly", priority: 1 },
    { url: absoluteUrl("/rides"), lastModified: latestRide, changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/ueber-critical-mass"), changeFrequency: "yearly", priority: 0.7 },
    { url: absoluteUrl("/werde-aktiv"), changeFrequency: "monthly", priority: 0.7 },
    { url: absoluteUrl("/poster"), changeFrequency: "yearly", priority: 0.6 },
    { url: absoluteUrl("/kontakt"), changeFrequency: "yearly", priority: 0.4 },
    ...rides.map((ride) => ({
      url: absoluteUrl(`/rides/${ride.id}`),
      lastModified: ride.timestamp,
      changeFrequency: "yearly" as const,
      priority: 0.6,
      images: ride.flyerId ? [absoluteUrl(`/rides/${ride.id}/flyer?w=1600`)] : undefined,
    })),
  ];
}
