import Image from "next/image";
import { Clock, MapPin, Navigation, Phone, Sprout } from "lucide-react";
import type { SiteContent } from "@/types/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/ButtonLink";

/**
 * About the nursery: story paragraphs + strength points, beside a compact
 * "business card" (address, 24/7 hours, phone) with the directions CTA.
 */
export function About({ site }: { site: SiteContent }) {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="bg-paper py-16 lg:py-24"
    >
      <div className="mx-auto grid max-w-[75rem] gap-10 px-5 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
        <div>
          <SectionHeading
            kicker={site.about.kicker}
            title={site.about.title}
            titleId="about-title"
          />
          <div className="flex flex-col gap-4 text-[17px] leading-[1.95] text-ink-soft">
            {site.about.paragraphs.map((paragraph, index) => (
              <p key={index} className="m-0">
                {paragraph}
              </p>
            ))}
          </div>

          <ul className="mt-6 grid grid-cols-1 gap-3 border-t border-line pt-6 sm:grid-cols-2">
            {site.about.points.map((point) => (
              <li key={point} className="flex items-start gap-2.5">
                <span
                  aria-hidden="true"
                  className="mt-0.5 flex h-7 w-7 flex-none items-center justify-center rounded-full bg-tea text-teal-deep"
                >
                  <Sprout className="h-4 w-4" />
                </span>
                <span className="text-[15px] font-medium leading-relaxed text-ink">
                  {point}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Nursery life: a real look inside the nursery, above the
            compact "business card" (address, 24/7 hours, phone). */}
        <aside className="flex h-fit flex-col gap-6">
          <figure className="gallery-item relative m-0 overflow-hidden rounded-[1.75rem] border border-line shadow-[0_18px_44px_rgba(22,62,88,0.12)]">
            <Image
              src={site.about.image.src}
              alt={site.about.image.alt}
              width={640}
              height={480}
              sizes="(max-width: 1024px) 92vw, 340px"
              className="block aspect-[4/3] w-full object-cover"
            />
            <figcaption className="absolute bottom-3 inset-x-3 flex flex-col leading-tight">
              <span className="w-fit rounded-xl bg-baltic-deep/85 px-3.5 py-2 text-white backdrop-blur-sm">
                <b className="block font-display text-[15px]">
                  {site.about.imageCaption.title}
                </b>
                <small className="block text-xs text-on-dark">
                  {site.about.imageCaption.subtitle}
                </small>
              </span>
            </figcaption>
          </figure>

          <div className="rounded-[1.75rem] border border-line bg-mist p-6 shadow-[0_18px_44px_rgba(22,62,88,0.08)]">
          <b className="mb-5 block font-display text-lg text-baltic">
            بطاقة المشتل
          </b>
          <dl className="m-0 flex flex-col divide-y divide-line">
            <div className="flex items-start gap-3 py-3.5">
              <dt className="flex items-center gap-2 text-sm font-semibold text-teal-deep">
                <MapPin aria-hidden="true" className="h-4 w-4" />
                {site.locationSection.addressLabel}
              </dt>
              <dd className="m-0 text-[15px] leading-relaxed text-ink">
                {site.locationSection.addressValue}
                <span className="mt-1 block text-xs text-ink-soft">
                  {site.locationSection.plusCodeLabel}:{" "}
                  <span dir="ltr" className="nums">
                    {site.business.plusCode}
                  </span>
                </span>
              </dd>
            </div>
            <div className="flex items-start gap-3 py-3.5">
              <dt className="flex items-center gap-2 text-sm font-semibold text-teal-deep">
                <Clock aria-hidden="true" className="h-4 w-4" />
                {site.locationSection.hoursLabel}
              </dt>
              <dd className="m-0 text-[15px] leading-relaxed text-ink">
                {site.business.hoursShort}
                <span className="mt-1 block text-xs text-ink-soft">
                  جميع أيام الأسبوع
                </span>
              </dd>
            </div>
            <div className="flex items-start gap-3 py-3.5">
              <dt className="flex items-center gap-2 text-sm font-semibold text-teal-deep">
                <Phone aria-hidden="true" className="h-4 w-4" />
                {site.locationSection.phoneLabel}
              </dt>
              <dd className="m-0 text-[15px] leading-relaxed">
                <a
                  href={`tel:${site.business.phoneTel}`}
                  dir="ltr"
                  className="nums font-semibold text-baltic hover:text-teal-deep"
                >
                  {site.business.phoneDisplay}
                </a>
              </dd>
            </div>
          </dl>
            <ButtonLink
              href={site.business.mapsUrl}
              variant="baltic"
              icon={Navigation}
              external
              className="mt-5 w-full"
            >
              {site.locationSection.directionsCta.label}
            </ButtonLink>
          </div>
        </aside>
      </div>
    </section>
  );
}
