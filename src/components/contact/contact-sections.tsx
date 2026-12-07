import Link from "next/link";
import { Container } from "@/components/layout/container";
import { OrbitRings } from "@/components/decor/orbit-rings";
import { PointerGlow } from "@/components/decor/pointer-glow";
import { Section } from "@/components/layout/section";
import { QuoteForm } from "@/components/forms/quote-form";
import { SectionHeading } from "@/components/sections/section-heading";
import { Card } from "@/components/ui/card";
import { MailIcon, PhoneIcon } from "@/components/ui/icons";
import { contactPage } from "@/content/contact";
import { locationOptions, quoteFormOptions, serviceOptions } from "@/content/quote-form-options";
import { contact, demoNotice } from "@/content/site";

/**
 * Dark Contact hero with the page H1 and the demonstration statement (Figma "Contact hero").
 * Only the CSS entrance of the other heroes. The H1 stays fully visible.
 */
export function ContactHero() {
  const { hero } = contactPage;
  return (
    <section
      data-surface="dark"
      className="relative isolate overflow-hidden bg-background-dark text-text-inverse"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="dot-grid hero-fade absolute inset-y-0 left-0 w-1/2 opacity-40 [mask-image:linear-gradient(to_right,black,transparent)]" />
        <OrbitRings className="hero-fade absolute top-1/2 right-[-220px] w-[640px] -translate-y-1/2 tablet:right-[-120px]" />
        <div className="absolute bottom-0 left-0 h-px w-full bg-linear-to-r from-transparent via-brand-primary/50 to-transparent" />
        <PointerGlow />
      </div>
      <Container className="grid gap-10 py-16 tablet:grid-cols-2 tablet:py-20 desktop:gap-16">
        <div className="flex flex-col gap-6">
          <p className="text-nav hero-rise flex items-center gap-3 text-text-link-inverse">
            <span aria-hidden="true" className="h-0.5 w-8 bg-brand-primary" />
            {hero.eyebrow}
          </p>
          <h1 className="text-display hero-settle [--hero-order:1]">{hero.title}</h1>
          <p className="text-body-large hero-rise text-text-inverse [--hero-order:2]">{hero.description}</p>
        </div>
        <div className="hero-rise flex flex-col gap-3 self-start rounded-large border border-white/15 bg-white/5 p-6 backdrop-blur-sm [--hero-order:3] tablet:mt-10">
          <p className="text-h4">{hero.asideTitle}</p>
          <p className="text-body text-text-inverse">{demoNotice}</p>
        </div>
      </Container>
    </section>
  );
}

/**
 * Demo contact details and the quote form section (FR-CONTACT-001, FR-CONTACT-002, FR-CONTACT-005,
 * FR-FORM-001). The demo quote form replaces the Phase 9 unavailable message.
 */
export function ContactDetailsSection() {
  const { details, quote, related } = contactPage;
  return (
    <Section>
      <Container className="grid gap-12 tablet:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] desktop:gap-16">
        <div className="flex flex-col gap-6">
          <SectionHeading {...details.heading} />
          <Card className="flex flex-col gap-3">
            <h3 className="text-h5">{details.cardTitle}</h3>
            <ul className="flex flex-col gap-1">
              <li>
                <a
                  href={contact.phoneHref}
                  className="text-body inline-flex min-h-[44px] items-center gap-2 rounded-small text-text-link underline underline-offset-4"
                >
                  <PhoneIcon className="shrink-0" />
                  {contact.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={contact.emailHref}
                  className="text-body inline-flex min-h-[44px] items-center gap-2 rounded-small break-all text-text-link underline underline-offset-4"
                >
                  <MailIcon className="shrink-0" />
                  {contact.email}
                </a>
              </li>
            </ul>
            <p className="text-body-small text-text-secondary">{demoNotice}</p>
          </Card>
          <div className="flex flex-col gap-1">
            <h3 className="text-label text-text-primary">{details.scope.title}</h3>
            <p className="text-body text-text-primary">{details.scope.value}</p>
            <p className="text-body-small text-text-secondary">{details.scope.note}</p>
          </div>
        </div>

        <div className="flex flex-col gap-8">
          <section id={quote.id} aria-labelledby={`${quote.id}-heading`} className="flex flex-col gap-6">
            <div className="flex flex-col gap-3">
              <p className="text-nav text-text-link">{quote.heading.eyebrow}</p>
              <h2 id={`${quote.id}-heading`} className="text-h2">
                {quote.heading.title}
              </h2>
              <p className="text-body-large text-text-secondary">{quote.heading.description}</p>
            </div>
            <QuoteForm
              serviceOptions={serviceOptions}
              locationOptions={locationOptions}
              options={quoteFormOptions}
            />
          </section>
          <nav aria-labelledby="contact-related-heading" className="flex flex-col gap-2">
            <h2 id="contact-related-heading" className="text-h5">
              {related.heading.title}
            </h2>
            <ul className="flex flex-wrap gap-x-6">
              {related.links.map((link) => (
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
        </div>
      </Container>
    </Section>
  );
}
