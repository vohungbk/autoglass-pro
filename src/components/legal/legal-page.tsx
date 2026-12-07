import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { InfoNote } from "@/components/sections/info-note";
import type { LegalPageContent } from "@/content/legal";
import { legalNotice } from "@/content/legal";
import { demoNotice } from "@/content/site";

/**
 * Legal document template for the Privacy Policy and Terms & Conditions (FR-LEGAL-002 to FR-LEGAL-005,
 * FR-LEGAL-011). Demonstration and not-legal-advice notice at the top, last-updated date, sections
 * with headings, cross links. No Quote CTA.
 */
export function LegalPage({ content }: { content: LegalPageContent }) {
  return (
    <Section>
      <Container>
        <article className="flex max-w-[760px] flex-col gap-10">
          <header className="flex flex-col gap-4">
            <h1 className="text-h1">{content.title}</h1>
            <p className="text-body-small text-text-secondary">Last updated: {content.lastUpdated}</p>
            <InfoNote title={legalNotice.title}>
              <p>{demoNotice}</p>
              <p className="mt-1">{legalNotice.text}</p>
            </InfoNote>
          </header>

          {content.sections.map((section) => (
            <section key={section.id} aria-labelledby={section.id} className="flex flex-col gap-3">
              <h2 id={section.id} className="text-h3">
                {section.title}
              </h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph} className="text-body text-text-secondary">
                  {paragraph}
                </p>
              ))}
              {section.list ? (
                <ul className="text-body flex list-disc flex-col gap-1 pl-6 text-text-secondary">
                  {section.list.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : null}
              {section.afterList?.map((paragraph) => (
                <p key={paragraph} className="text-body text-text-secondary">
                  {paragraph}
                </p>
              ))}
            </section>
          ))}

          <nav aria-label="Related pages" className="border-t border-border-subtle pt-6">
            <ul className="flex flex-wrap gap-x-6">
              {content.related.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-nav transition-feedback inline-flex min-h-[44px] items-center rounded-small text-text-link underline underline-offset-4 hover:text-text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </article>
      </Container>
    </Section>
  );
}
