import type { MetadataRoute } from "next";
import { getSiteContent } from "@/lib/content";

// Required for static export (output: "export") of metadata routes.
export const dynamic = "force-static";

/**
 * robots.txt — allow all crawlers, point at the sitemap.
 */
export default function robots(): MetadataRoute.Robots {
  const site = getSiteContent();

  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${site.business.siteUrl}/sitemap.xml`,
  };
}
