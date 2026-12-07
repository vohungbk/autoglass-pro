import type { Metadata } from "next";
import { Container } from "@/components/layout/container";
import { CtaSection } from "@/components/sections/cta-section";
import { FaqSection } from "@/components/sections/faq-section";
import { ImagePending } from "@/components/sections/image-pending";
import { InfoNote } from "@/components/sections/info-note";
import { PageHero } from "@/components/sections/page-hero";
import { ProcessSection } from "@/components/sections/process-section";
import { TextSection } from "@/components/sections/text-section";
import { insurancePage } from "@/content/insurance";
import { serviceQuoteCta } from "@/content/services/pages";

export const metadata: Metadata = {
  title: insurancePage.metaTitle,
  description: insurancePage.metaDescription,
};

/** Insurance Information (Roadmap Phase 9, FR-INSURANCE-001 to FR-INSURANCE-007). */
export default function InsurancePage() {
  const { hero, disclaimer, explanation, steps, faq } = insurancePage;
  return (
    <>
      <PageHero
        eyebrow={hero.eyebrow}
        title={hero.title}
        description={hero.description}
        secondaryAction={hero.secondaryAction}
        media={<ImagePending className="hidden h-full min-h-[320px] tablet:block" />}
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
