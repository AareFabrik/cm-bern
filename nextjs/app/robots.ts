import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // Upload endpoint only accepts POSTs from the ride page's form.
      disallow: "/rides/*/upload",
    },
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
