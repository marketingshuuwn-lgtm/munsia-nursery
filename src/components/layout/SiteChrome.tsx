import type { ReactNode } from "react";
import { MessageCircle, Navigation, Phone } from "lucide-react";
import type { SiteContent } from "@/types/content";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { whatsappLink } from "@/lib/content";

interface SiteChromeProps {
  site: SiteContent;
  children: ReactNode;
}

/**
 * Shared page chrome: skip link, header, main landmark, footer and the
 * floating quick-action cluster (call, directions, WhatsApp).
 *
 * Call sits first as the broadest action; directions opens the canonical
 * Maps link; WhatsApp stays as the biggest circle at the corner.
 * Desktop: vertical stack in the page margin; mobile: horizontal row
 * hugging the bottom strip so it covers far less scrolling content.
 */
export function SiteChrome({ site, children }: SiteChromeProps) {
  return (
    <>
      <a className="skip-link" href="#main">
        {site.skipToContent}
      </a>
      <Header site={site} />
      <main id="main">{children}</main>
      <Footer site={site} />

      <nav
        aria-label="إجراءات سريعة"
        className="fixed bottom-[calc(0.875rem+env(safe-area-inset-bottom,0px))] end-4 z-30 flex flex-col items-center gap-3 max-md:flex-row max-md:gap-2.5 md:bottom-[calc(1.25rem+env(safe-area-inset-bottom,0px))] md:end-5"
      >
        {/* Call */}
        <a
          href={`tel:${site.business.phoneTel}`}
          aria-label={site.footer.callFabLabel}
          title={site.footer.callFabLabel}
          className="flex h-[3.25rem] w-[3.25rem] items-center justify-center rounded-full bg-baltic text-white shadow-[0_10px_24px_rgba(22,62,88,0.3)] transition-transform hover:scale-105 max-md:h-[3rem] max-md:w-[3rem]"
        >
          <Phone aria-hidden="true" className="h-6 w-6 max-md:h-[1.375rem] max-md:w-[1.375rem]" />
        </a>

        {/* Directions to the nursery */}
        <a
          href={site.business.mapsUrl}
          target="_blank"
          rel="noopener"
          aria-label={site.footer.mapsFabLabel}
          title={site.footer.mapsFabLabel}
          className="flex h-[3.25rem] w-[3.25rem] items-center justify-center rounded-full border-[1.5px] border-line-strong bg-paper text-teal-deep shadow-[0_10px_24px_rgba(22,62,88,0.22)] transition-transform hover:scale-105 max-md:h-[3rem] max-md:w-[3rem]"
        >
          <Navigation aria-hidden="true" className="h-6 w-6 max-md:h-[1.375rem] max-md:w-[1.375rem]" />
        </a>

        {/* WhatsApp */}
        <a
          href={whatsappLink()}
          target="_blank"
          rel="noopener"
          aria-label={site.footer.whatsappFabLabel}
          title={site.footer.whatsappFabLabel}
          className="flex h-[3.75rem] w-[3.75rem] items-center justify-center rounded-full bg-whatsapp text-white shadow-[0_10px_24px_rgba(22,62,88,0.3)] transition-transform hover:scale-105 max-md:h-[3.25rem] max-md:w-[3.25rem]"
        >
          <MessageCircle aria-hidden="true" className="h-7 w-7 max-md:h-[1.5rem] max-md:w-[1.5rem]" />
        </a>
      </nav>
    </>
  );
}
