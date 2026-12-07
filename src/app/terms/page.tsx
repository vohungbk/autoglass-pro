import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/json-ld";
import { pageMetadata, pageStructuredData } from "@/lib/seo";
import { LegalPage } from "@/components/legal/legal-page";
import { termsPage } from "@/content/legal";

const seo = {
  path: "/terms",
  title: termsPage.metaTitle,
  description: termsPage.metaDescription,
} as const;

export const metadata: Metadata = pageMetadata(seo);

/** Terms & Conditions (Roadmap Phase 9, FR-LEGAL). Draft demonstration text, not legal advice. */
export default function TermsPage() {
  return (
    <>
      <JsonLd data={pageStructuredData(seo)} />
      <LegalPage content={termsPage} />
    </>
  );
}
