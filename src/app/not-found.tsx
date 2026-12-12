import Link from "next/link";
import type { Metadata } from "next";
import { getSiteContent } from "@/lib/content";
import { LogoMark } from "@/components/layout/Logo";

export const metadata: Metadata = {
  title: "الصفحة غير موجودة",
  robots: { index: false, follow: false },
};

/**
 * 404 — friendly Arabic not-found page.
 */
export default function NotFound() {
  const site = getSiteContent();

  return (
    <div className="mx-auto flex min-h-[60vh] max-w-[75rem] flex-col items-center justify-center gap-6 px-5 py-16 text-center">
      <LogoMark className="h-16 w-16 opacity-90" />
      <h1 className="m-0 font-display text-3xl text-baltic">
        هذه الصفحة غير موجودة
      </h1>
      <p className="m-0 max-w-[46ch] text-ink-soft">
        يبدو أن الرابط الذي فتحته قديم أو غير صحيح — لكن نباتاتنا كلها في
        مكانها، ويمكنك العودة إلى الصفحة الرئيسية لمشاهدة كل ما لدينا.
      </p>
      <Link
        href="/"
        className="inline-flex min-h-12 items-center rounded-full bg-baltic px-6 font-semibold text-white hover:bg-baltic-deep"
      >
        العودة إلى {site.business.name}
      </Link>
    </div>
  );
}
