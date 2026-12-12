import { MessageCircle, Phone, Sprout } from "lucide-react";
import type { SiteContent } from "@/types/content";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { whatsappLink } from "@/lib/content";

/**
 * Final call-to-action strip on deep baltic with the brand sprout mark.
 * The direct call is the primary action; WhatsApp follows for text-first
 * visitors.
 */
export function ContactCTA({ site }: { site: SiteContent }) {
  const { contactSection } = site;

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative overflow-hidden bg-baltic-deep py-16 lg:py-20"
    >
      <div
        aria-hidden="true"
        className="dot-pattern absolute inset-x-0 bottom-0 h-32 opacity-20"
      />
      <div
        aria-hidden="true"
        className="absolute -top-24 end-[-8rem] h-[22rem] w-[22rem] rounded-full bg-mint/20 blur-3xl"
      />

      <div className="relative mx-auto flex max-w-[75rem] flex-col items-center gap-6 px-5 text-center">
        <span
          aria-hidden="true"
          className="flex h-16 w-16 items-center justify-center rounded-2xl bg-mint/20 text-mint-soft"
        >
          <Sprout className="h-8 w-8" strokeWidth={1.6} />
        </span>

        <h2
          id="contact-title"
          className="m-0 max-w-[24ch] font-display text-[clamp(1.8rem,3.6vw,2.6rem)] leading-[1.3] text-white"
        >
          {contactSection.title}
        </h2>

        <p className="m-0 max-w-[58ch] text-[17px] leading-[1.9] text-on-dark">
          {contactSection.lead}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <ButtonLink
            href={`tel:${site.business.phoneTel}`}
            variant="paper"
            size="lg"
            icon={Phone}
          >
            {contactSection.callCta.label}
          </ButtonLink>
          <ButtonLink
            href={whatsappLink()}
            variant="whatsapp"
            size="lg"
            icon={MessageCircle}
            external
          >
            {contactSection.whatsappCta.label}
          </ButtonLink>
        </div>

        <a
          href={`tel:${site.business.phoneTel}`}
          dir="ltr"
          className="nums font-display text-2xl text-white underline-offset-4 hover:text-mint-soft"
        >
          {site.business.phoneDisplay}
        </a>

        <p className="m-0 text-[13px] text-on-dark/80">
          {contactSection.note}
        </p>
      </div>
    </section>
  );
}
