import Link from "next/link";
import type { SiteContent } from "@/types/content";
import { Logo } from "@/components/layout/Logo";
import { MobileNav } from "@/components/layout/MobileNav";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Phone } from "lucide-react";

interface HeaderProps {
  site: SiteContent;
}

/**
 * Sticky site header: brand, desktop anchor navigation and the primary
 * call CTA (phone comes before WhatsApp across the site). Mobile
 * navigation collapses into a disclosure panel below the header bar.
 */
export function Header({ site }: HeaderProps) {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-mist/95 backdrop-blur-md">
      <div className="relative mx-auto flex max-w-[75rem] flex-wrap items-center justify-between gap-3.5 px-5 py-3 max-md:flex-nowrap max-md:gap-2 max-md:py-2.5">
        <Link
          href="/"
          className="no-underline max-md:min-w-0"
          aria-label={`${site.business.name} — ${site.header.brandTagline}`}
        >
          <Logo
            name={site.business.name}
            tagline={site.header.brandTagline}
            compact
          />
        </Link>

        <nav
          aria-label={site.header.menuLabel}
          className="hidden flex-wrap gap-x-[1.375rem] gap-y-1 text-[15px] font-medium lg:flex"
        >
          {site.header.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-ink no-underline hover:text-teal-deep"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={`tel:${site.business.phoneTel}`}
            dir="ltr"
            className="nums hidden min-h-11 items-center rounded-full border-[1.5px] border-line-strong px-4 text-[15px] font-semibold text-baltic hover:border-teal-deep hover:text-teal-deep max-lg:hidden"
          >
            {site.business.phoneDisplay}
          </a>
          <ButtonLink
            href={`tel:${site.business.phoneTel}`}
            variant="baltic"
            size="sm"
            icon={Phone}
            ariaLabel={`${site.header.orderCta.label} — ${site.business.name} ${site.business.phoneDisplay}`}
            className="max-sm:gap-0 [&>span]:max-sm:hidden"
          >
            {site.header.orderCta.label}
          </ButtonLink>
          <div className="lg:hidden">
            <MobileNav site={site} />
          </div>
        </div>
      </div>
    </header>
  );
}
