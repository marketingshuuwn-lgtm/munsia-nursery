import Image from "next/image";
import { Clock, MessageCircle, Phone, Star } from "lucide-react";
import type { SiteContent } from "@/types/content";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { whatsappLink } from "@/lib/content";

const chipIcons = {
  hours: Clock,
  rating: Star,
  advice: MessageCircle,
} as const;

/**
 * Home hero: brand promise + CTAs + trust chips, next to a real photo of
 * the nursery's landscaping work framed in an organic arch.
 */
export function Hero({ site }: { site: SiteContent }) {
  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="relative overflow-hidden bg-mist"
    >
      {/* Decorative field: dotted texture + a soft teal glow */}
      <div
        aria-hidden="true"
        className="dot-pattern absolute inset-x-0 bottom-0 h-56 opacity-40"
      />
      <div
        aria-hidden="true"
        className="absolute -top-24 start-[-6rem] h-[22rem] w-[22rem] rounded-full bg-teal/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="absolute top-1/3 end-[-8rem] h-[26rem] w-[26rem] rounded-full bg-mint/15 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-[75rem] items-center gap-12 px-5 pb-20 pt-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:pb-28 lg:pt-20">
        {/* Copy */}
        <div className="animate-fade-up flex flex-col items-start gap-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-paper px-4 py-2 text-[13px] font-semibold text-teal-deep">
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-mint"
            />
            {site.hero.eyebrow}
          </span>

          <h1
            id="hero-title"
            className="m-0 font-display text-[clamp(2.1rem,5.2vw,3.6rem)] leading-[1.25] text-baltic"
          >
            {site.hero.headlineLead}
            <span className="block text-teal-deep">
              {site.hero.headlineAccent}
            </span>
            <span className="sr-only">
              {" "}
              — {site.hero.srHeadlineSuffix}
            </span>
          </h1>

          <p className="m-0 max-w-[58ch] text-[17px] leading-[1.9] text-ink-soft">
            {site.hero.description}
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <ButtonLink
              href={`tel:${site.business.phoneTel}`}
              variant="baltic"
              size="lg"
              icon={Phone}
            >
              {site.hero.primaryCta.label}
            </ButtonLink>
            <ButtonLink
              href={whatsappLink()}
              variant="whatsapp"
              size="lg"
              icon={MessageCircle}
              external
            >
              {site.hero.whatsappCta.label}
            </ButtonLink>
            <ButtonLink
              href={site.hero.secondaryCta.href}
              variant="line"
              size="lg"
            >
              {site.hero.secondaryCta.label}
            </ButtonLink>
          </div>

          <a
            href={`tel:${site.business.phoneTel}`}
            className="flex items-center gap-2 text-[15px] font-semibold text-ink-soft underline-offset-4 hover:text-teal-deep hover:underline"
          >
            <Phone aria-hidden="true" className="h-4 w-4" />
            <span dir="ltr" className="nums">
              {site.business.phoneDisplay}
            </span>
          </a>

          <ul className="m-0 flex list-none flex-wrap gap-2.5 p-0">
            {site.hero.trustChips.map((chip) => {
              const Icon = chipIcons[chip.id as keyof typeof chipIcons] ?? Star;
              return (
                <li
                  key={chip.id}
                  className="flex items-center gap-2 rounded-full bg-leaf px-3.5 py-2 text-[13px] font-medium text-ink"
                >
                  <Icon
                    aria-hidden="true"
                    className="h-4 w-4 text-teal-deep"
                  />
                  {chip.label}
                </li>
              );
            })}
          </ul>
        </div>

        {/* Visual: real work photo in an organic arch */}
        <figure
          className="gallery-item animate-fade-up relative m-0 max-lg:mx-auto max-lg:max-w-[24rem]"
          style={{ animationDelay: "120ms" }}
        >
          <div className="relative overflow-hidden rounded-t-[10rem] rounded-b-[1.75rem] border-4 border-white shadow-[0_24px_60px_rgba(22,62,88,0.18)]">
            <Image
              src={site.hero.image.src}
              alt={site.hero.image.alt}
              width={720}
              height={900}
              sizes="(max-width: 1024px) 90vw, 460px"
              priority
              className="block aspect-[4/5] w-full object-cover"
            />
          </div>

          {/* Rating chip floating on the photo */}
          <a
            href={site.business.mapsUrl}
            target="_blank"
            rel="noopener"
            className="absolute top-6 end-[-0.75rem] flex items-center gap-2 rounded-full bg-paper px-4 py-2.5 text-[13px] font-semibold text-baltic shadow-[0_10px_24px_rgba(22,62,88,0.2)] hover:text-teal-deep max-md:end-2"
          >
            <Star aria-hidden="true" className="h-4 w-4 fill-mint text-mint" />
            {site.hero.ratingChip.label}
          </a>

          {/* Caption card */}
          <figcaption className="absolute bottom-4 inset-x-4 flex items-center justify-between gap-3 rounded-2xl bg-baltic-deep/85 px-4 py-3 text-white backdrop-blur-sm">
            <span className="flex flex-col leading-tight">
              <b className="font-display text-[15px]">
                {site.hero.imageCaption.title}
              </b>
              <small className="text-xs text-on-dark">
                {site.hero.imageCaption.subtitle}
              </small>
            </span>
            <span
              aria-hidden="true"
              className="flex h-9 w-9 flex-none items-center justify-center rounded-full bg-mint/20"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5 text-mint-soft">
                <path
                  d="M12 21c-4-3.5-8-6.2-8-10a4.6 4.6 0 0 1 8-3 4.6 4.6 0 0 1 8 3c0 3.8-4 6.5-8 10Z"
                  fill="currentColor"
                />
              </svg>
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
