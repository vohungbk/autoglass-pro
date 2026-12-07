import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/json-ld";
import { pageMetadata, pageStructuredData } from "@/lib/seo";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { sitemapGroups, sitemapPage } from "@/content/sitemap";

const seo = {
  path: "/sitemap",
  title: sitemapPage.metaTitle,
  description: sitemapPage.metaDescription,
  pageType: "CollectionPage",
} as const;

export const metadata: Metadata = pageMetadata(seo);

/**
 * HTML Sitemap (Roadmap Phase 9, FR-GLOBAL-042). Links to the other 27 URL routes.
 * A separate page from the XML sitemap, which is Roadmap Phase 12.
 */
export default function SitemapPage() {
  return (
    <>
      <JsonLd data={pageStructuredData(seo)} />
      <Section>
        <Container className="flex flex-col gap-10">
          <header className="flex max-w-[760px] flex-col gap-3">
            <h1 className="text-h1">{sitemapPage.title}</h1>
            <p className="text-body-large text-text-secondary">{sitemapPage.description}</p>
          </header>
          <div className="grid gap-10 tablet:grid-cols-2 desktop:grid-cols-4">
            {sitemapGroups.map((group) => (
              <section key={group.heading} aria-labelledby={`sitemap-${group.heading}`} className="flex flex-col gap-3">
                <h2 id={`sitemap-${group.heading}`} className="text-h4">
                  {group.heading}
                </h2>
                <ul className="flex flex-col">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-body transition-feedback inline-flex min-h-[44px] items-center rounded-small text-text-link underline underline-offset-4 hover:text-text-primary"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
