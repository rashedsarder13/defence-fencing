import type { MetadataRoute } from "next";

import { configuredSiteUrl } from "@/lib/site-url";

// Crawling stays allowed on previews so that the page's noindex tag is seen.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    ...(configuredSiteUrl && {
      sitemap: new URL("/sitemap.xml", configuredSiteUrl).href,
    }),
  };
}
