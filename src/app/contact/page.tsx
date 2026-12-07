import type { Metadata } from "next";
import { ContactDetailsSection, ContactHero } from "@/components/contact/contact-sections";
import { contactPage } from "@/content/contact";

export const metadata: Metadata = {
  title: contactPage.metaTitle,
  description: contactPage.metaDescription,
};

/**
 * Contact Us (Roadmap Phase 9, FR-CONTACT-001 to FR-CONTACT-012).
 * Complete page without the quote form: the form is built in Phase 10. The Figma "Demo transparency"
 * band describes form submissions, so it is added with the form in Phase 10.
 */
export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <ContactDetailsSection />
    </>
  );
}
