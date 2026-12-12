"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { Menu, MessageCircle, Phone, X } from "lucide-react";
import type { SiteContent } from "@/types/content";
import { whatsappLink } from "@/lib/content";

interface MobileNavProps {
  site: SiteContent;
}

/**
 * Mobile navigation disclosure — the only interactive client component
 * in the header. Toggles the nav list below the header bar.
 */
export function MobileNav({ site }: MobileNavProps) {
  const [open, setOpen] = useState(false);
  const id = useId();

  return (
    <>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={`${id}-panel`}
        aria-label={open ? site.header.closeMenu : site.header.menuButton}
        onClick={() => setOpen((value) => !value)}
        className="inline-flex h-11 w-11 items-center justify-center rounded-full border-[1.5px] border-line-strong text-ink"
      >
        {open ? (
          <X aria-hidden="true" className="h-5 w-5" />
        ) : (
          <Menu aria-hidden="true" className="h-5 w-5" />
        )}
      </button>

      <div
        id={`${id}-panel`}
        hidden={!open}
        className="absolute inset-x-0 top-full border-b border-line bg-paper shadow-[0_16px_40px_rgba(22,62,88,0.14)]"
      >
        <nav
          aria-label={site.header.menuLabel}
          className="mx-auto flex max-w-[75rem] flex-col gap-1 px-5 py-4"
        >
          {site.header.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="rounded-xl px-3 py-3 text-[15px] font-semibold text-ink hover:bg-leaf"
            >
              {item.label}
            </Link>
          ))}
          <div className="mt-2 grid grid-cols-2 gap-2">
            <a
              href={`tel:${site.business.phoneTel}`}
              onClick={() => setOpen(false)}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border-[1.5px] border-baltic px-4 font-semibold text-baltic"
            >
              <Phone aria-hidden="true" className="h-[1.125rem] w-[1.125rem]" />
              <span dir="ltr" className="nums text-sm">
                {site.business.phoneDisplay}
              </span>
            </a>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener"
              onClick={() => setOpen(false)}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-whatsapp px-4 font-semibold text-white"
            >
              <MessageCircle
                aria-hidden="true"
                className="h-[1.125rem] w-[1.125rem]"
              />
              واتساب
            </a>
          </div>
        </nav>
      </div>
    </>
  );
}
