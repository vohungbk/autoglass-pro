import type { Metadata } from "next";
import { ContactDetailsSection, ContactHero } from "@/components/contact/contact-sections";
import { contactPage } from "@/content/contact";

export const metadata: Metadata = {
  title: contactPage.metaTitle,
  description: contactPage.metaDescription,
};

/**
 * Contact Us (Roadmap Phase 9, FR-CONTACT-001 to FR-CONTACT-012).
 * From Phase 10 the quote form section holds the demo quote form (FR-FORM). Its demonstration notice
 * is shown before the first field (FR-FORM-002).
 */
export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <ContactDetailsSection />
    </>
  );
}
