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
  const origin = site.business.siteUrl.replace(/\/$/, "");
  const canonical = path === "/" ? `${origin}/` : `${origin}${path}`;
  const imagePath = ogImage ?? site.meta.ogImage;
  const imageUrl = imagePath.startsWith("http")
    ? imagePath
    : `${origin}${imagePath}`;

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
          url: imageUrl,
          alt: site.business.name,
          width: 1200,
          height: 630,
        },
      ],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
  };
}
