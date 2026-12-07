import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/legal-page";
import { termsPage } from "@/content/legal";

export const metadata: Metadata = {
  title: termsPage.metaTitle,
  description: termsPage.metaDescription,
};

/** Terms & Conditions (Roadmap Phase 9, FR-LEGAL). Draft demonstration text, not legal advice. */
export default function TermsPage() {
  return <LegalPage content={termsPage} />;
}
