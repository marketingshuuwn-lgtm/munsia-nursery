import { ChevronDown } from "lucide-react";
import type { SiteContent } from "@/types/content";
import { SectionHeading } from "@/components/ui/SectionHeading";

/**
 * FAQ — native <details>/<summary> accordion: keyboard accessible with
 * zero client JS. Content feeds both this list and the FAQPage schema.
 */
export function FaqSection({ site }: { site: SiteContent }) {
  const { faqSection } = site;

  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="bg-paper py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[75rem] px-5">
        <SectionHeading
          kicker={faqSection.kicker}
          title={faqSection.title}
          lead={faqSection.lead}
          titleId="faq-title"
        />

        <div className="mx-auto flex max-w-[52rem] flex-col gap-3">
          {faqSection.items.map((item) => (
            <details
              key={item.question}
              className="group rounded-2xl border border-line bg-mist px-5 py-1 open:bg-leaf"
            >
              <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 py-3.5 font-display text-[16.5px] font-semibold text-baltic [&::-webkit-details-marker]:hidden">
                {item.question}
                <ChevronDown
                  aria-hidden="true"
                  className="faq-chev h-5 w-5 flex-none text-teal-deep transition-transform duration-200"
                />
              </summary>
              <p className="m-0 pb-4 text-[15px] leading-[1.85] text-ink-soft">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
