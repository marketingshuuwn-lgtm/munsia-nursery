import { ar } from "@/content/ar";
import type { SiteContent } from "@/types/content";

const CONTENT: SiteContent = ar;

/** Get the site content (single Arabic locale). */
export function getSiteContent(): SiteContent {
  return CONTENT;
}

/** WhatsApp deep link with a prefilled message. */
export function waLink(message: string): string {
  return `https://wa.me/${CONTENT.business.whatsappNumber}?text=${encodeURIComponent(
    message,
  )}`;
}

/** The default WhatsApp conversation link. */
export function whatsappLink(): string {
  return waLink(CONTENT.business.whatsappMessage);
}

/** WhatsApp inquiry link for a catalogue category. */
export function categoryWhatsAppLink(categoryTitle: string): string {
  return waLink(
    `السلام عليكم، أبغي أستفسر عن ${categoryTitle} المتوفرة عندكم في مشتل المونسية.`,
  );
}
