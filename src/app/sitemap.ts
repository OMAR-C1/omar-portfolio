import type { MetadataRoute } from "next";
import { SITE, SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: SITE.lastUpdated,
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
