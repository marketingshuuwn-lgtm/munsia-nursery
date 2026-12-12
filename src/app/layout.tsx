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
  alternates: { canonical: "/" },
  openGraph: {
    siteName: site.business.name,
    type: "website",
    locale: "ar_SA",
    images: [{ url: site.meta.ogImage, alt: site.business.name }],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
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
