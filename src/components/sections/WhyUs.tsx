import { Clock, MessageCircle, Sprout, Star, Sun } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { SiteContent } from "@/types/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/ButtonLink";

const whyIcons: Record<string, LucideIcon> = {
  open: Clock,
  climate: Sun,
  honest: MessageCircle,
  support: Sprout,
};

/**
 * Why-us section: four trust points beside the verified Google rating
 * card that links to the business profile on Google Maps.
 */
export function WhyUs({ site }: { site: SiteContent }) {
  const { whySection } = site;

  return (
    <section
      id="why"
      aria-labelledby="why-title"
      className="bg-paper py-16 lg:py-24"
    >
      <div className="mx-auto grid max-w-[75rem] gap-12 px-5 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div>
          <SectionHeading
            kicker={whySection.kicker}
            title={whySection.title}
            lead={whySection.lead}
            titleId="why-title"
          />

          <ul className="m-0 grid list-none grid-cols-1 gap-5 p-0 sm:grid-cols-2">
            {whySection.points.map((point) => {
              const Icon = whyIcons[point.id] ?? Sprout;
              return (
                <li key={point.id} className="flex flex-col gap-2.5">
                  <span
                    aria-hidden="true"
                    className="flex h-11 w-11 items-center justify-center rounded-xl bg-tea text-teal-deep"
                  >
                    <Icon className="h-[1.35rem] w-[1.35rem]" strokeWidth={1.7} />
                  </span>
                  <b className="font-display text-[17px] text-baltic">
                    {point.title}
                  </b>
                  <p className="m-0 text-[14.5px] leading-relaxed text-ink-soft">
                    {point.description}
                  </p>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Verified rating card */}
        <aside className="flex h-fit flex-col items-start gap-5 self-start rounded-[1.75rem] bg-baltic p-8 text-white shadow-[0_24px_60px_rgba(22,62,88,0.25)] lg:sticky lg:top-28">
          <b className="font-display text-lg">
            {whySection.ratingCard.title}
          </b>
          <span className="flex items-end gap-3">
            <span dir="ltr" className="nums font-display text-6xl leading-none text-white">
              {site.business.rating.value}
            </span>
            <span className="pb-1.5 text-sm text-on-dark">
              من 5 — {whySection.ratingCard.reviewsLabel}
            </span>
          </span>
          <span
            aria-label={`${site.business.rating.value} من 5`}
            className="flex items-center gap-1"
          >
            {Array.from({ length: 5 }).map((_, index) => (
              <Star
                key={index}
                aria-hidden="true"
                className="h-6 w-6 fill-mint-soft text-mint-soft"
              />
            ))}
          </span>
          <p className="m-0 text-sm leading-relaxed text-on-dark">
            {whySection.ratingCard.sourceLabel}
          </p>
          <ButtonLink
            href={site.business.mapsUrl}
            variant="light-line"
            icon={Star}
            external
          >
            {whySection.ratingCard.cta.label}
          </ButtonLink>
        </aside>
      </div>
    </section>
  );
}
