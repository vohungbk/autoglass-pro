import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/json-ld";
import { pageMetadata, pageStructuredData } from "@/lib/seo";
import { ContactDetailsSection, ContactHero } from "@/components/contact/contact-sections";
import { contactPage } from "@/content/contact";

const seo = {
  path: "/contact",
  title: contactPage.metaTitle,
  description: contactPage.metaDescription,
} as const;

export const metadata: Metadata = pageMetadata(seo);

/**
 * Contact Us (Roadmap Phase 9, FR-CONTACT-001 to FR-CONTACT-012).
 * From Phase 10 the quote form section holds the demo quote form (FR-FORM). Its demonstration notice
 * is shown before the first field (FR-FORM-002).
 */
export default function ContactPage() {
  return (
    <>
      <JsonLd data={pageStructuredData(seo)} />
      <ContactHero />
      <ContactDetailsSection />
    </>
  );
}
