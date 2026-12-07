import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/json-ld";
import { pageMetadata, pageStructuredData } from "@/lib/seo";
import { pagePhotos } from "@/content/media";
import { Container } from "@/components/layout/container";
import { CtaSection } from "@/components/sections/cta-section";
import { FaqSection } from "@/components/sections/faq-section";
import { InfoNote } from "@/components/sections/info-note";
import { PageHero } from "@/components/sections/page-hero";
import { ProcessSection } from "@/components/sections/process-section";
import { TextSection } from "@/components/sections/text-section";
import { insurancePage } from "@/content/insurance";
import { serviceQuoteCta } from "@/content/services/pages";

const seo = {
  path: "/insurance",
  title: insurancePage.metaTitle,
  description: insurancePage.metaDescription,
} as const;

export const metadata: Metadata = pageMetadata(seo);

/** Insurance Information (Roadmap Phase 9, FR-INSURANCE-001 to FR-INSURANCE-007). */
export default function InsurancePage() {
  const { hero, disclaimer, explanation, steps, faq } = insurancePage;
  return (
    <>
      <JsonLd data={pageStructuredData(seo)} />
      <PageHero
        eyebrow={hero.eyebrow}
        title={hero.title}
        description={hero.description}
        secondaryAction={hero.secondaryAction}
        photo={pagePhotos.insurance}
      />
      {/* Disclaimer directly below the hero, near the top of the page (FR-INSURANCE-003). */}
      <Container className="pt-12 tablet:pt-16">
        <InfoNote title={disclaimer.title}>{disclaimer.text}</InfoNote>
      </Container>
      <TextSection heading={explanation.heading} paragraphs={explanation.paragraphs} />
      <ProcessSection heading={steps.heading} steps={steps.items} tone="secondary" />
      <FaqSection heading={faq.heading} items={faq.items} tone="main" />
      <CtaSection heading={serviceQuoteCta} />
    </>
  );
}
