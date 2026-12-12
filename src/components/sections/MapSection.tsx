import { Clock, MapPin, MessageCircle, Navigation, Phone } from "lucide-react";
import type { SiteContent } from "@/types/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { whatsappLink } from "@/lib/content";

/**
 * Location — the creative map section: an embedded Google map of the
 * nursery beside an info panel (address, 24/7 hours, phone) with three
 * actions: call (primary), directions via the canonical Maps link, and
 * WhatsApp. The embed is pinned on the listing's exact coordinates.
 */
export function MapSection({ site }: { site: SiteContent }) {
  const { locationSection } = site;

  return (
    <section
      id="location"
      aria-labelledby="location-title"
      className="bg-leaf py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[75rem] px-5">
        <SectionHeading
          kicker={locationSection.kicker}
          title={locationSection.title}
          lead={locationSection.lead}
          titleId="location-title"
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          {/* Info panel */}
          <div className="flex flex-col gap-5 rounded-[1.75rem] border border-line bg-paper p-7 shadow-[0_14px_36px_rgba(22,62,88,0.08)]">
            <address className="m-0 flex flex-col gap-4 not-italic">
              <span className="flex items-start gap-3">
                <MapPin aria-hidden="true" className="mt-1 h-5 w-5 flex-none text-teal-deep" />
                <span className="text-[15px] leading-relaxed text-ink">
                  <b className="block text-sm font-semibold text-teal-deep">
                    {locationSection.addressLabel}
                  </b>
                  {locationSection.addressValue}
                </span>
              </span>
              <span className="flex items-start gap-3">
                <Clock aria-hidden="true" className="mt-1 h-5 w-5 flex-none text-teal-deep" />
                <span className="text-[15px] leading-relaxed text-ink">
                  <b className="block text-sm font-semibold text-teal-deep">
                    {locationSection.hoursLabel}
                  </b>
                  {site.business.hoursFull}
                </span>
              </span>
              <span className="flex items-start gap-3">
                <Phone aria-hidden="true" className="mt-1 h-5 w-5 flex-none text-teal-deep" />
                <span className="text-[15px] leading-relaxed text-ink">
                  <b className="block text-sm font-semibold text-teal-deep">
                    {locationSection.phoneLabel}
                  </b>
                  <a
                    href={`tel:${site.business.phoneTel}`}
                    dir="ltr"
                    className="nums font-semibold text-baltic hover:text-teal-deep"
                  >
                    {site.business.phoneDisplay}
                  </a>
                </span>
              </span>
            </address>

            <div className="flex flex-wrap gap-2.5 border-t border-line pt-5">
              <ButtonLink
                href={`tel:${site.business.phoneTel}`}
                variant="baltic"
                icon={Phone}
              >
                {locationSection.callCta.label}
              </ButtonLink>
              <ButtonLink
                href={site.business.mapsUrl}
                variant="line"
                icon={Navigation}
                external
              >
                {locationSection.directionsCta.label}
              </ButtonLink>
              <ButtonLink
                href={whatsappLink()}
                variant="whatsapp"
                icon={MessageCircle}
                external
              >
                {locationSection.whatsappCta.label}
              </ButtonLink>
            </div>

            <p className="m-0 text-[13px] leading-relaxed text-ink-soft">
              {locationSection.note}
            </p>
          </div>

          {/* Embedded map */}
          <div className="overflow-hidden rounded-[1.75rem] border border-line bg-paper shadow-[0_18px_44px_rgba(22,62,88,0.12)]">
            <iframe
              title={locationSection.embedTitle}
              src={site.business.mapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block h-[26rem] w-full border-0 lg:h-full lg:min-h-[30rem]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
