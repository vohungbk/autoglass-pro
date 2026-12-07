import Link from "next/link";
import { MailIcon, PhoneIcon } from "@/components/ui/icons";
import { footerGroups } from "@/content/navigation";
import { contact, demoNotice, site } from "@/content/site";
import { Container } from "./container";
import { Logo } from "./logo";

const linkStyles =
  "text-body-small transition-emphasis inline-flex min-h-[32px] items-center rounded-small py-1 text-text-inverse/80 hover:text-brand-primary motion-safe:hover:translate-x-1";

/** Group heading with a short cyan bar before it. */
const groupHeadingStyles =
  "text-nav flex items-center gap-2 pb-1 text-text-inverse before:h-0.5 before:w-4 before:bg-brand-primary";

/**
 * Global footer (FR-GLOBAL-020 to 026). Server rendered, so every link is in the HTML.
 * One column on mobile, two on tablet, brand block plus four link groups on desktop.
 */
export function Footer() {
  return (
    <footer
      data-surface="dark"
      className="relative overflow-hidden border-t border-white/10 bg-background-dark text-text-inverse"
    >
      <Container className="grid gap-10 py-12 tablet:grid-cols-2 tablet:py-16 desktop:grid-cols-12 desktop:gap-8">
        <div className="flex flex-col gap-6 desktop:col-span-4">
          <div className="flex flex-col gap-2">
            <div className="self-start">
              <Logo className="h-[28.6px]" />
            </div>
            <p className="text-body">{site.tagline}</p>
            <p className="text-body-small text-text-inverse/80">{site.descriptor}</p>
          </div>

          <div className="flex flex-col gap-2">
            <h2 className={groupHeadingStyles}>Contact</h2>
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
              <h2 className={groupHeadingStyles}>{group.heading}</h2>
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
