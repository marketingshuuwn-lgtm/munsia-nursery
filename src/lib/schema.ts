import { getSiteContent } from "@/lib/content";

/**
 * JSON-LD structured data, built from the same typed content that
 * drives the UI. Only verified facts are asserted (rating, hours, geo,
 * phone, hasMap all come from the business's Google Maps listing).
 */
export function siteSchema(): Record<string, unknown> {
  const site = getSiteContent();
  const b = site.business;
  const origin = b.siteUrl;
  const days = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ];

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "GardenStore",
        "@id": `${origin}/#business`,
        name: b.name,
        alternateName: b.alternateName,
        description: site.meta.description,
        url: `${origin}/`,
        telephone: b.phoneTel,
        image: `${origin}${site.hero.image.src}`,
        address: {
          "@type": "PostalAddress",
          streetAddress: `${b.street}، ${b.district}`,
          addressLocality: b.city,
          addressRegion: b.region,
          postalCode: b.postalCode,
          addressCountry: "SA",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: b.geo.lat,
          longitude: b.geo.lng,
        },
        hasMap: b.mapsUrl,
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: days,
            opens: "00:00",
            closes: "23:59",
          },
        ],
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: b.rating.value,
          bestRating: "5",
          reviewCount: b.rating.count,
        },
        areaServed: { "@type": "City", name: b.city },
      },
      {
        "@type": "WebSite",
        "@id": `${origin}/#website`,
        url: `${origin}/`,
        name: b.name,
        inLanguage: "ar",
        publisher: { "@id": `${origin}/#business` },
      },
      {
        "@type": "WebPage",
        "@id": `${origin}/#webpage`,
        url: `${origin}/`,
        name: site.meta.title,
        description: site.meta.description,
        inLanguage: "ar",
        isPartOf: { "@id": `${origin}/#website` },
        about: { "@id": `${origin}/#business` },
      },
      {
        "@type": "FAQPage",
        "@id": `${origin}/#faq`,
        mainEntity: site.faqSection.items.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    ],
  };
}
