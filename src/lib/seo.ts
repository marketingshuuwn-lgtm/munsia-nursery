import type { Metadata } from "next";
import { getSiteContent } from "@/lib/content";

/**
 * Page metadata builder — canonical, Open Graph and Twitter card.
 * Absolute URLs derive from business.siteUrl (NEXT_PUBLIC_SITE_URL).
 */
export function buildMetadata({
  path = "/",
  title,
  description,
  ogImage,
}: {
  path?: string;
  title: string;
  description: string;
  ogImage?: string;
}): Metadata {
  const site = getSiteContent();
  const origin = site.business.siteUrl;
  const canonical = path === "/" ? origin + "/" : origin + path;

  return {
    title,
    description,
    keywords: site.meta.keywords,
    alternates: { canonical },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: site.business.name,
      locale: "ar_SA",
      images: [
        {
          url: origin + (ogImage ?? site.meta.ogImage),
          alt: site.business.name,
        },
      ],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage ?? site.meta.ogImage],
    },
  };
}
