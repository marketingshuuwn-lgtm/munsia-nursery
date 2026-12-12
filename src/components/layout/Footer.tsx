import Link from "next/link";
import { ArrowUp, Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import type { SiteContent } from "@/types/content";
import { Logo } from "@/components/layout/Logo";
import { whatsappLink } from "@/lib/content";
interface FooterProps {
  site: SiteContent;
}

/**
 * Site footer on deep baltic: brand block (logo + name + street + hours
 * + phone), quick links, and contact actions with the direct call first.
 * Bottom bar carries the copyright, the design-agency WhatsApp CTA and
 * the back-to-top link.
 */
export function Footer({ site }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-baltic-deep text-on-dark">
      <div className="mx-auto grid max-w-[75rem] grid-cols-1 gap-10 px-5 py-12 sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr]">
        {/* Brand: logo + name, street directly under them, then hours & phone */}
        <div className="flex flex-col gap-4">
          <Logo
            name={site.business.name}
            tagline={site.business.tagline}
            light
          />
          <address className="m-0 flex flex-col gap-2.5 not-italic text-[15px] leading-relaxed">
            <span className="flex items-start gap-2.5">
              <MapPin aria-hidden="true" className="mt-1 h-4 w-4 flex-none text-mint-soft" />
              <span>
                {site.footer.streetLine}
                <a
                  href={site.business.mapsUrl}
                  target="_blank"
                  rel="noopener"
                  className="mt-1 block font-medium text-mint-soft underline-offset-4 hover:text-white hover:underline"
                >
                  {site.footer.mapsLabel}
                </a>
              </span>
            </span>
            <span className="flex items-center gap-2.5">
              <Clock aria-hidden="true" className="h-4 w-4 flex-none text-mint-soft" />
              {site.footer.hoursLine}
            </span>
            <span className="flex items-center gap-2.5">
              <Phone aria-hidden="true" className="h-4 w-4 flex-none text-mint-soft" />
              <a
                href={`tel:${site.business.phoneTel}`}
                dir="ltr"
                className="nums font-medium text-white underline-offset-4 hover:text-mint-soft hover:underline"
              >
                {site.business.phoneDisplay}
              </a>
            </span>
          </address>
          <p className="m-0 max-w-[38ch] text-sm leading-relaxed">
            {site.footer.aboutLine}
          </p>
        </div>

        {/* Quick links */}
        <nav
          aria-label={site.footer.quickLinksTitle}
          className="flex flex-col gap-2.5"
        >
          <b className="mb-1 font-display text-base text-white">
            {site.footer.quickLinksTitle}
          </b>
          {site.footer.quickLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="w-fit text-[15px] text-on-dark hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Contact actions: call comes before WhatsApp site-wide */}
        <div className="flex flex-col gap-3">
          <b className="mb-1 font-display text-base text-white">
            {site.footer.contactTitle}
          </b>
          <a
            href={`tel:${site.business.phoneTel}`}
            aria-label={`${site.footer.callLabel} — ${site.business.name} ${site.business.phoneDisplay}`}
            className="nums inline-flex min-h-12 w-fit items-center gap-2 rounded-full bg-white px-5 font-semibold text-baltic hover:bg-mint-soft"
          >
            <Phone aria-hidden="true" className="h-[1.125rem] w-[1.125rem]" />
            {site.footer.callLabel} — <span dir="ltr">{site.business.phoneDisplay}</span>
          </a>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener"
            className="inline-flex min-h-12 w-fit items-center gap-2 rounded-full bg-whatsapp px-5 font-semibold text-white hover:brightness-110"
          >
            <MessageCircle aria-hidden="true" className="h-[1.125rem] w-[1.125rem]" />
            {site.footer.whatsappLabel}
          </a>
          <a
            href={site.business.mapsUrl}
            target="_blank"
            rel="noopener"
            className="inline-flex min-h-12 w-fit items-center gap-2 rounded-full border-[1.5px] border-white/30 px-5 font-semibold text-white hover:border-white"
          >
            <MapPin aria-hidden="true" className="h-[1.125rem] w-[1.125rem]" />
            {site.footer.mapsLabel}
          </a>
        </div>
      </div>

      {/* Bottom bar: copyright + design-agency CTA + back to top */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[75rem] flex-wrap items-center justify-between gap-3 px-5 py-5 text-sm text-on-dark">
          <span>
            © {year} {site.business.name} — {site.footer.copyright}
          </span>
          {/* Design agency credit → WhatsApp inquiry for a new website */}
          <a
            href={site.footer.designCreditCta.href}
            target="_blank"
            rel="noopener"
            title="راسل وكالة نقرة عبر واتساب لتنفيذ موقعك"
            className="inline-flex min-h-11 items-center gap-1.5 rounded-full border-[1.5px] border-white/20 px-3.5 font-medium text-on-dark transition-colors hover:border-mint-soft hover:text-white"
          >
            <MessageCircle aria-hidden="true" className="h-4 w-4" />
            {site.footer.designCreditCta.label}
          </a>
          <Link
            href="/"
            className="inline-flex min-h-11 items-center gap-1.5 hover:text-white"
          >
            <ArrowUp aria-hidden="true" className="h-4 w-4" />
            {site.footer.backToTop}
          </Link>
        </div>
      </div>
    </footer>
  );
}
