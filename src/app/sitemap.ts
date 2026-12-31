import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: site.url,
      lastModified: new Date(site.updated),
      changeFrequency: "monthly",
      priority: 1,
      images: [new URL(site.image, site.url).toString()],
    },
  ];
}
