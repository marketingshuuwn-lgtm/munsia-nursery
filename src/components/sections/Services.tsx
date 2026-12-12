import type { LucideIcon } from "lucide-react";
import { MessageCircle, Shovel, Sprout, Truck } from "lucide-react";
import type { SiteContent } from "@/types/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { whatsappLink } from "@/lib/content";

const serviceIcons: Record<string, LucideIcon> = {
  supply: Truck,
  landscaping: Shovel,
  consultation: MessageCircle,
  aftercare: Sprout,
};

/**
 * Services — the dark baltic section. Four service cards on deep
 * baltic with mint accents, and a WhatsApp CTA closing the section.
 */
export function Services({ site }: { site: SiteContent }) {
  const { servicesSection } = site;

  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="relative overflow-hidden bg-baltic-deep py-16 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="dot-pattern absolute inset-x-0 top-0 h-40 opacity-20"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-32 start-[-10rem] h-[26rem] w-[26rem] rounded-full bg-teal/25 blur-3xl"
      />

      <div className="relative mx-auto max-w-[75rem] px-5">
        <SectionHeading
          kicker={servicesSection.kicker}
          title={servicesSection.title}
          lead={servicesSection.lead}
          titleId="services-title"
          dark
        />

        <ul className="m-0 grid list-none grid-cols-1 gap-4 p-0 md:grid-cols-2">
          {servicesSection.items.map((item, index) => {
            const Icon = serviceIcons[item.id] ?? Sprout;
            return (
              <li
                key={item.id}
                className="flex flex-col gap-3.5 rounded-2xl border border-white/15 bg-white/5 p-6 backdrop-blur-sm"
              >
                <span className="flex items-center gap-3.5">
                  <span
                    aria-hidden="true"
                    className="flex h-12 w-12 flex-none items-center justify-center rounded-xl bg-mint/20 text-mint-soft"
                  >
                    <Icon className="h-6 w-6" strokeWidth={1.7} />
                  </span>
                  <b className="font-display text-lg text-white">
                    {item.title}
                  </b>
                  <span
                    aria-hidden="true"
                    className="ms-auto font-display text-4xl leading-none text-white/15"
                  >
                    {index + 1}
                  </span>
                </span>
                <p className="m-0 text-[15px] leading-relaxed text-on-dark">
                  {item.description}
                </p>
              </li>
            );
          })}
        </ul>

        <div className="mt-8">
          <ButtonLink
            href={whatsappLink()}
            variant="whatsapp"
            size="lg"
            icon={MessageCircle}
            external
          >
            {servicesSection.cta.label}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
