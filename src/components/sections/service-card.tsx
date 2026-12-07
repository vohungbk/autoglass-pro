import type { ReactNode } from "react";
import { ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

type ServiceCardProps = {
  title: string;
  description: string;
  href: string;
  /** Visible link text. It should describe the target page. */
  linkLabel: string;
  /** Extra words for screen readers only, added after the link text, for example the service name. */
  linkContext?: string;
  /** Optional image area above the title, for example an approved image or `ImagePending`. */
  media?: ReactNode;
  /** Heading level of the title, so the page outline stays correct. Defaults to 3. */
  headingLevel?: 2 | 3 | 4;
};

/** Service card (Figma "Service / Card"): optional media, title, short description and one link. */
export function ServiceCard({
  title,
  description,
  href,
  linkLabel,
  linkContext,
  media,
  headingLevel = 3,
}: ServiceCardProps) {
  const Heading = `h${headingLevel}` as const;
  return (
    <Card
      as="article"
      className="transition-feedback flex w-full flex-col gap-4 has-[a:hover]:border-border-default has-[a:hover]:shadow-card"
    >
      {media}
      <Heading className="text-h4">{title}</Heading>
      <p className="text-body-small flex-1 text-text-secondary">{description}</p>
      <ButtonLink href={href} variant="text" size="sm" className="self-start">
        {linkLabel}
        {linkContext ? <span className="sr-only"> for {linkContext}</span> : null}
      </ButtonLink>
    </Card>
  );
}
