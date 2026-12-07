import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/json-ld";
import { pageMetadata, pageStructuredData } from "@/lib/seo";
import { LegalPage } from "@/components/legal/legal-page";
import { privacyPolicy } from "@/content/legal";

const seo = {
  path: "/privacy-policy",
  title: privacyPolicy.metaTitle,
  description: privacyPolicy.metaDescription,
} as const;

export const metadata: Metadata = pageMetadata(seo);

/** Privacy Policy (Roadmap Phase 9, FR-LEGAL). Draft demonstration text, not legal advice. */
export default function PrivacyPolicyPage() {
  return (
    <>
      <JsonLd data={pageStructuredData(seo)} />
      <LegalPage content={privacyPolicy} />
    </>
  );
}
