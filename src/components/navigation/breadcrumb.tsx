import Link from "next/link";
import { Container } from "@/components/layout/container";
import type { NavLink } from "@/content/navigation";

type BreadcrumbProps = {
  /** Earlier levels, from Home down. Each one is a link. */
  trail: ReadonlyArray<NavLink>;
  /** Name of the current page. Plain text, marked as current. */
  current: string;
};

/**
 * Visible breadcrumb trail (FR-GLOBAL-035). Used on service and location detail pages only.
 * Labels wrap on narrow screens, so there is no horizontal overflow.
 */
export function Breadcrumb({ trail, current }: BreadcrumbProps) {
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
    </nav>
  );
}
