import type { MetadataRoute } from "next";

import { configuredSiteUrl } from "@/lib/site-url";

/** Empty until NEXT_PUBLIC_SITE_URL is set, as there is no real URL to list. */
export default function sitemap(): MetadataRoute.Sitemap {
  if (!configuredSiteUrl) return [];
  return [
    { url: configuredSiteUrl.href, changeFrequency: "monthly", priority: 1 },
  ];
}
