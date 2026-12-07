import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { Card } from "@/components/ui/card";
import { MailIcon, PhoneIcon } from "@/components/ui/icons";
import { contact, demoNotice } from "@/content/site";

/**
 * Contact page shell (Roadmap Phase 4, IA-14, FR-CONTACT-012).
 * Demo contact details, the demo notice and a clear "form not available yet" message.
 * No form control and no success state. The complete page is Phase 9, the form is Phase 10.
 */
export default function ContactPage() {
  return (
    <Section>
      <Container className="flex flex-col gap-8">
        <h1 className="text-h1">Contact Us</h1>

        <p className="text-body rounded-medium border border-feedback-information bg-feedback-information-background p-4 text-feedback-information">
          The quote form is not available yet.
        </p>

        <Card className="flex flex-col gap-4 tablet:max-w-xl">
          <h2 className="text-h4">Demo contact details</h2>
          <ul className="flex flex-col gap-2">
            <li>
              <a
                href={contact.phoneHref}
                className="text-body inline-flex min-h-[44px] items-center gap-2 rounded-small text-text-link underline"
              >
                <PhoneIcon />
                {contact.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={contact.emailHref}
                className="text-body inline-flex min-h-[44px] items-center gap-2 rounded-small break-all text-text-link underline"
              >
                <MailIcon className="shrink-0" />
                {contact.email}
              </a>
            </li>
          </ul>
          <p className="text-body-small text-text-secondary">{demoNotice}</p>
        </Card>
      </Container>
    </Section>
  );
}
