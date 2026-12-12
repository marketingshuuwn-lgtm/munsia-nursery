import type { MetadataRoute } from "next";
import { getSiteContent } from "@/lib/content";

// Required for static export (output: "export") of metadata routes.
export const dynamic = "force-static";

/**
 * Single-page sitemap — the site is one focused home page.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const site = getSiteContent();

  return [
    {
      url: `${site.business.siteUrl}/`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
