import Link from "next/link";
import { MailIcon, PhoneIcon } from "@/components/ui/icons";
import { footerGroups } from "@/content/navigation";
import { contact, demoNotice, site } from "@/content/site";
import { Container } from "./container";
import { Wordmark } from "./wordmark";

const linkStyles =
  "text-body-small transition-feedback inline-flex min-h-[32px] items-center rounded-small py-1 text-text-inverse hover:text-brand-primary";

/**
 * Global footer (FR-GLOBAL-020 to 026). Server rendered, so every link is in the HTML.
 * One column on mobile, two on tablet, brand block plus four link groups on desktop.
 */
export function Footer() {
  return (
    <footer data-surface="dark" className="bg-background-dark text-text-inverse">
      <Container className="grid gap-10 py-12 tablet:grid-cols-2 tablet:py-16 desktop:grid-cols-12 desktop:gap-8">
        <div className="flex flex-col gap-6 desktop:col-span-4">
          <div className="flex flex-col gap-2">
            <Wordmark className="text-h5 self-start" />
            <p className="text-body">{site.tagline}</p>
            <p className="text-body-small text-text-inverse/80">{site.descriptor}</p>
          </div>

          <div className="flex flex-col gap-2">
            <h2 className="text-nav">Contact</h2>
            <ul className="flex flex-col gap-1">
              <li>
                <a href={contact.phoneHref} className={`${linkStyles} gap-2`}>
                  <PhoneIcon />
                  {contact.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={contact.emailHref} className={`${linkStyles} gap-2 break-all`}>
                  <MailIcon className="shrink-0" />
                  {contact.email}
                </a>
              </li>
            </ul>
            <p className="text-body-small text-text-inverse/80">{demoNotice}</p>
          </div>
        </div>

        <nav
          aria-label="Footer"
          className="grid gap-10 tablet:col-span-2 tablet:grid-cols-2 desktop:col-span-8 desktop:grid-cols-4 desktop:gap-8"
        >
          {footerGroups.map((group) => (
            <div key={group.heading} className="flex flex-col gap-2">
              <h2 className="text-nav">{group.heading}</h2>
              <ul className="flex flex-col">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className={linkStyles}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </Container>
    </footer>
  );
}
