
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://omar-portfolio-seven-zeta.vercel.app",
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
