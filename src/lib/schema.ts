import { getSiteContent } from "@/lib/content";

/**
 * JSON-LD structured data, built from the same typed content that
 * drives the UI. Only verified facts are asserted (rating, hours, geo,
 * phone, hasMap all come from the business's Google Maps listing).
 */
export function siteSchema(): Record<string, unknown> {
  const site = getSiteContent();
  const b = site.business;
  const origin = b.siteUrl.replace(/\/$/, "");
  const days = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ];

  const serviceOffers = site.servicesSection.items.map((item) => ({
    "@type": "Offer",
    itemOffered: {
      "@type": "Service",
      name: item.title,
      description: item.description,
      provider: { "@id": `${origin}/#business` },
      areaServed: { "@type": "City", name: b.city },
    },
  }));

  const categoryOffers = site.categoriesSection.items.map((item) => ({
    "@type": "Offer",
    itemOffered: {
      "@type": "Product",
      name: item.title,
      description: item.description,
      image: `${origin}${item.image.src}`,
    },
  }));

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["GardenStore", "LocalBusiness", "Store"],
        "@id": `${origin}/#business`,
        name: b.name,
        alternateName: b.alternateName,
        description: site.meta.description,
        url: `${origin}/`,
        telephone: b.phoneTel,
        image: [
          `${origin}${site.hero.image.src}`,
          `${origin}${site.about.image.src}`,
          `${origin}${site.meta.ogImage}`,
        ],
        logo: `${origin}/icon-512.png`,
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
        areaServed: [
          { "@type": "City", name: b.city },
          { "@type": "AdministrativeArea", name: b.region },
        ],
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: b.phoneTel,
            contactType: "customer service",
            availableLanguage: ["Arabic"],
            areaServed: "SA",
          },
          {
            "@type": "ContactPoint",
            contactType: "customer support",
            url: `https://wa.me/${b.whatsappNumber}`,
            availableLanguage: ["Arabic"],
          },
        ],
        sameAs: [b.mapsUrl],
        makesOffer: [...serviceOffers, ...categoryOffers],
        priceRange: "$$",
      },
      {
        "@type": "WebSite",
        "@id": `${origin}/#website`,
        url: `${origin}/`,
        name: b.name,
        description: site.meta.description,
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
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: `${origin}${site.hero.image.src}`,
        },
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
      {
        "@type": "BreadcrumbList",
        "@id": `${origin}/#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: b.name,
            item: `${origin}/`,
          },
        ],
      },
    ],
  };
}
