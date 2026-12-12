import Image from "next/image";
import type { LucideIcon } from "lucide-react";
import {
  Flower2,
  MessageCircle,
  Palmtree,
  Shovel,
  Sun,
  Sprout,
  TreePine,
} from "lucide-react";
import type { SiteContent } from "@/types/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { categoryWhatsAppLink } from "@/lib/content";

const categoryIcons: Record<string, LucideIcon> = {
  indoor: Sprout,
  outdoor: TreePine,
  palms: Palmtree,
  flowering: Flower2,
  succulents: Sun,
  supplies: Shovel,
};

/**
 * Catalogue categories: what customers find at the nursery, each shown
 * with a real photo of that category. Every card links straight into
 * WhatsApp with a prefilled question about that category's availability.
 */
export function Categories({ site }: { site: SiteContent }) {
  const { categoriesSection } = site;

  return (
    <section
      id="categories"
      aria-labelledby="categories-title"
      className="bg-leaf py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[75rem] px-5">
        <SectionHeading
          kicker={categoriesSection.kicker}
          title={categoriesSection.title}
          lead={categoriesSection.lead}
          titleId="categories-title"
        />

        <ul className="m-0 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3">
          {categoriesSection.items.map((item) => {
            const Icon = categoryIcons[item.id] ?? Sprout;
            return (
              <li
                key={item.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-paper shadow-[0_10px_28px_rgba(22,62,88,0.05)] transition-transform duration-200 hover:-translate-y-1"
              >
                <div className="gallery-item relative m-0">
                  <Image
                    src={item.image.src}
                    alt={item.image.alt}
                    width={640}
                    height={480}
                    sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 380px"
                    className="block aspect-[4/3] w-full object-cover"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute bottom-3 start-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-paper/95 text-teal-deep shadow-[0_8px_18px_rgba(22,62,88,0.18)] backdrop-blur-sm"
                  >
                    <Icon className="h-5.5 w-5.5" strokeWidth={1.7} />
                  </span>
                </div>

                <div className="flex flex-1 flex-col gap-1.5 p-5">
                  <b className="font-display text-lg text-baltic">
                    {item.title}
                  </b>
                  <p className="m-0 text-[15px] leading-relaxed text-ink-soft">
                    {item.description}
                  </p>
                  <a
                    href={categoryWhatsAppLink(item.title)}
                    target="_blank"
                    rel="noopener"
                    className="mt-3 inline-flex w-fit items-center gap-1.5 text-[13.5px] font-semibold text-teal-deep underline-offset-4 hover:underline"
                  >
                    <MessageCircle
                      aria-hidden="true"
                      className="h-4 w-4"
                    />
                    {categoriesSection.askLabel}
                  </a>
                </div>
              </li>
            );
          })}
        </ul>

        <p className="m-0 mt-6 max-w-[70ch] text-sm leading-relaxed text-ink-soft">
          {categoriesSection.note}
        </p>
      </div>
    </section>
  );
}
