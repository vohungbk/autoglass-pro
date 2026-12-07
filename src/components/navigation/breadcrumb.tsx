import Link from "next/link";
import { Container } from "@/components/layout/container";
import { JsonLd } from "@/components/seo/json-ld";
import type { NavLink } from "@/content/navigation";
import { breadcrumbStructuredData } from "@/lib/seo";

type BreadcrumbProps = {
  /** Earlier levels, from Home down. Each one is a link. */
  trail: ReadonlyArray<NavLink>;
  /** Name of the current page. Plain text, marked as current. */
  current: string;
  /** Path of the current page, used only in the breadcrumb structured data. */
  currentHref: string;
};

/**
 * Visible breadcrumb trail (FR-GLOBAL-035). Used on service and location detail pages only.
 * Labels wrap on narrow screens, so there is no horizontal overflow.
 * Also renders the `BreadcrumbList` structured data from the same trail (FR-GLOBAL-037), so the
 * two never differ and only pages with a visible breadcrumb have it.
 */
export function Breadcrumb({ trail, current, currentHref }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className="border-b border-border-subtle bg-background-main">
      <Container>
        <ol className="text-body-small flex flex-wrap items-center gap-x-2 py-1">
          {trail.map((item) => (
            <li key={item.href} className="flex items-center gap-2">
              <Link
                href={item.href}
                className="transition-feedback inline-flex min-h-[44px] items-center rounded-small text-text-link underline-offset-4 hover:underline"
              >
                {item.label}
              </Link>
              <span aria-hidden="true" className="text-text-secondary">
                ›
              </span>
            </li>
          ))}
          <li className="flex min-h-[44px] items-center">
            <span aria-current="page" className="text-text-primary">
              {current}
            </span>
          </li>
        </ol>
      </Container>
      <JsonLd data={breadcrumbStructuredData([...trail, { label: current, href: currentHref }])} />
    </nav>
  );
}
