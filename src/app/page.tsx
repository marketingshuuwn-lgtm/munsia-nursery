import { getSiteContent } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { siteSchema } from "@/lib/schema";
import { JsonLd } from "@/components/ui/JsonLd";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Categories } from "@/components/sections/Categories";
import { Services } from "@/components/sections/Services";
import { WhyUs } from "@/components/sections/WhyUs";
import { WorkGallery } from "@/components/sections/WorkGallery";
import { MapSection } from "@/components/sections/MapSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { ContactCTA } from "@/components/sections/ContactCTA";

export function generateMetadata() {
  const site = getSiteContent();
  return buildMetadata({
    title: site.meta.title,
    description: site.meta.description,
  });
}

/**
 * Home — the whole site is one focused, conversion-oriented page:
 * hero, about, categories, services, why-us, work, map, FAQ and CTA.
 */
export default function HomePage() {
  const site = getSiteContent();

  return (
    <>
      <JsonLd data={siteSchema()} />
      <Hero site={site} />
      <About site={site} />
      <Categories site={site} />
      <Services site={site} />
      <WhyUs site={site} />
      <WorkGallery site={site} />
      <MapSection site={site} />
      <FaqSection site={site} />
      <ContactCTA site={site} />
    </>
  );
}
