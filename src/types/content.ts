/**
 * Content model for مشتل المونسية (Al Munsia Nursery) — single-locale
 * Arabic site. Components never hardcode business strings; everything
 * lives in the typed content file (src/content/ar.ts) and is read
 * through src/lib/content.ts.
 */

export interface NavLink {
  label: string;
  href: string;
}

export interface TrustChip {
  id: string;
  label: string;
}

export interface CategoryItem {
  id: string;
  title: string;
  description: string;
  image: { src: string; alt: string };
}

export interface WorkPhoto {
  id: string;
  src: string;
  alt: string;
  title: string;
  subtitle: string;
  /** Layout hint for the mosaic: how the tile spans the grid. */
  span: "big" | "tall" | "wide" | "square";
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
}

export interface WhyPoint {
  id: string;
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface SiteContent {
  locale: "ar";
  dir: "rtl";
  htmlLang: "ar";

  meta: {
    title: string;
    description: string;
    keywords: string;
    ogImage: string;
    themeColor: string;
  };

  business: {
    name: string;
    alternateName: string;
    tagline: string;
    schemaType: "GardenStore";
    /** Public origin — override with NEXT_PUBLIC_SITE_URL before deploying. */
    siteUrl: string;
    city: string;
    region: string;
    district: string;
    street: string;
    postalCode: string;
    plusCode: string;
    /** Phone as displayed to customers. */
    phoneDisplay: string;
    /** Phone for tel: links, with country code. */
    phoneTel: string;
    /** WhatsApp international number (digits only). */
    whatsappNumber: string;
    /** Prefilled default WhatsApp message. */
    whatsappMessage: string;
    /**
     * The single canonical Google Maps link for the business.
     * Every geo link on the site points here — never to any other URL.
     */
    mapsUrl: string;
    /** Iframe embed source for the map section (display only, not a link). */
    mapsEmbedUrl: string;
    geo: { lat: number; lng: number };
    /** Verified opening hours from the Google Maps listing. */
    hoursShort: string;
    hoursFull: string;
    /** Verified rating from the Google Maps listing. */
    rating: { value: string; count: number };
    photosCount: number;
  };

  header: {
    nav: NavLink[];
    orderCta: { label: string };
    brandTagline: string;
    menuButton: string;
    menuLabel: string;
    closeMenu: string;
  };

  hero: {
    eyebrow: string;
    headlineLead: string;
    headlineAccent: string;
    srHeadlineSuffix: string;
    description: string;
    /** Primary hero action: a direct phone call. */
    primaryCta: { label: string };
    whatsappCta: { label: string };
    secondaryCta: { label: string; href: string };
    trustChips: TrustChip[];
    image: { src: string; alt: string };
    imageCaption: { title: string; subtitle: string };
    ratingChip: { label: string };
  };

  about: {
    kicker: string;
    title: string;
    paragraphs: string[];
    points: string[];
    image: { src: string; alt: string };
    imageCaption: { title: string; subtitle: string };
  };

  categoriesSection: {
    kicker: string;
    title: string;
    lead: string;
    items: CategoryItem[];
    askLabel: string;
    note: string;
  };

  servicesSection: {
    kicker: string;
    title: string;
    lead: string;
    items: ServiceItem[];
    cta: { label: string };
  };

  whySection: {
    kicker: string;
    title: string;
    lead: string;
    points: WhyPoint[];
    ratingCard: {
      title: string;
      reviewsLabel: string;
      sourceLabel: string;
      cta: { label: string };
    };
  };

  workSection: {
    kicker: string;
    title: string;
    lead: string;
    /** On-site works mosaic — photos are viewed here, not off-site. */
    items: WorkPhoto[];
    /** Primary action after seeing the work: WhatsApp. */
    cta: { label: string };
    /** Small informational escape hatch to the Maps profile (not a funnel). */
    moreLink: { label: string };
  };

  locationSection: {
    kicker: string;
    title: string;
    lead: string;
    addressLabel: string;
    addressValue: string;
    hoursLabel: string;
    phoneLabel: string;
    plusCodeLabel: string;
    directionsCta: { label: string };
    callCta: { label: string };
    whatsappCta: { label: string };
    embedTitle: string;
    note: string;
  };

  faqSection: {
    kicker: string;
    title: string;
    lead: string;
    items: FaqItem[];
  };

  contactSection: {
    kicker: string;
    title: string;
    lead: string;
    whatsappCta: { label: string };
    callCta: { label: string };
    note: string;
  };

  footer: {
    aboutLine: string;
    streetLine: string;
    hoursLine: string;
    quickLinksTitle: string;
    quickLinks: NavLink[];
    contactTitle: string;
    callLabel: string;
    whatsappLabel: string;
    mapsLabel: string;
    copyright: string;
    designCredit: string;
    /** The design credit as a WhatsApp CTA to the design agency. */
    designCreditCta: { label: string; href: string };
    backToTop: string;
    whatsappFabLabel: string;
    callFabLabel: string;
    mapsFabLabel: string;
  };

  skipToContent: string;
}
