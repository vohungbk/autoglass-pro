import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/legal-page";
import { privacyPolicy } from "@/content/legal";

export const metadata: Metadata = {
  title: privacyPolicy.metaTitle,
  description: privacyPolicy.metaDescription,
};

/** Privacy Policy (Roadmap Phase 9, FR-LEGAL). Draft demonstration text, not legal advice. */
export default function PrivacyPolicyPage() {
  return <LegalPage content={privacyPolicy} />;
}
