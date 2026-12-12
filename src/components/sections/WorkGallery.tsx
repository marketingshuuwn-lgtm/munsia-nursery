import Image from "next/image";
import { ExternalLink, MessageCircle } from "lucide-react";
import type { SiteContent, WorkPhoto } from "@/types/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { whatsappLink } from "@/lib/content";

/**
 * Tile-span classes per layout hint. Only `big` and `wide` widen on
 * tablets (2-col); the full bento kicks in from lg (4-col).
 */
const spanClasses: Record<WorkPhoto["span"], string> = {
  big: "sm:col-span-2 lg:col-span-2 lg:row-span-2",
  tall: "lg:row-span-2",
  wide: "lg:col-span-2",
  square: "",
};

/**
 * Works gallery — an on-site mosaic of the nursery's planting and
 * landscaping work. Photos are viewed HERE (never funneled out to
 * Google Maps); the Maps profile remains only a small informational
 * link, and WhatsApp is the single action CTA after viewing.
 */
export function WorkGallery({ site }: { site: SiteContent }) {
  const { workSection } = site;

  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="bg-mist py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[75rem] px-5">
        <SectionHeading
          kicker={workSection.kicker}
          title={workSection.title}
          lead={workSection.lead}
          titleId="work-title"
        />

        <ul className="m-0 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2 lg:grid-cols-4 lg:auto-rows-[12.5rem] max-lg:auto-rows-[11rem]">
          {workSection.items.map((photo) => (
            <li
              key={photo.id}
              className={`gallery-item group relative m-0 overflow-hidden rounded-[1.5rem] border border-line shadow-[0_14px_34px_rgba(22,62,88,0.1)] ${spanClasses[photo.span]}`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                width={960}
                height={720}
                sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 560px"
                className="block h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-baltic-deep/70 via-baltic-deep/10 to-transparent"
              />
              <span className="absolute bottom-3 inset-x-4 flex flex-col leading-tight text-white">
                <b className="font-display text-[15px]">{photo.title}</b>
                <small className="text-xs text-on-dark">
                  {photo.subtitle}
                </small>
              </span>
            </li>
          ))}
        </ul>

        {/* Action row: the one decision we ask for — WhatsApp. The Maps
            profile stays a small informational link, not a funnel. */}
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
          <ButtonLink
            href={whatsappLink()}
            variant="whatsapp"
            size="lg"
            icon={MessageCircle}
            external
          >
            {workSection.cta.label}
          </ButtonLink>
          <a
            href={site.business.mapsUrl}
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-1.5 text-[13.5px] text-ink-soft underline-offset-4 hover:text-teal-deep hover:underline"
          >
            {workSection.moreLink.label}
            <ExternalLink aria-hidden="true" className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
