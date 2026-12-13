import type { Metadata, Viewport } from "next";
import "@/app/globals.css";
import { getSiteContent } from "@/lib/content";
import { brandFont } from "@/lib/fonts";
import { SiteChrome } from "@/components/layout/SiteChrome";

const site = getSiteContent();

/**
 * Root layout — Arabic, RTL, single locale.
 */
export const metadata: Metadata = {
  metadataBase: new URL(site.business.siteUrl),
  title: {
    default: site.meta.title,
    template: "%s",
  },
  description: site.meta.description,
  keywords: site.meta.keywords,
  applicationName: site.business.name,
  authors: [{ name: site.business.name }],
  creator: site.business.name,
  publisher: site.business.name,
  category: "business",
  alternates: { canonical: "/" },
  openGraph: {
    title: site.meta.title,
    description: site.meta.description,
    url: "/",
    siteName: site.business.name,
    type: "website",
    locale: "ar_SA",
    images: [
      {
        url: site.meta.ogImage,
        alt: site.business.name,
        width: 1200,
        height: 630,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: site.meta.title,
    description: site.meta.description,
    images: [site.meta.ogImage],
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
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
  other: {
    "geo.region": "SA-01",
    "geo.placename": "الرياض",
    "geo.position": `${site.business.geo.lat};${site.business.geo.lng}`,
    ICBM: `${site.business.geo.lat}, ${site.business.geo.lng}`,
  },
};

export const viewport: Viewport = {
  themeColor: site.meta.themeColor,
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl">
      <body className={`${brandFont.variable} font-body`}>
        <SiteChrome site={site}>{children}</SiteChrome>
      </body>
    </html>
  );
}
