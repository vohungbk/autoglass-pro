/**
 * Current state of a navigation link for `aria-current`.
 * "page" on the exact route; "true" on a child route of the section (FR-GLOBAL-013).
 */
export function currentState(pathname: string, href: string): "page" | "true" | undefined {
  if (pathname === href) return "page";
  if (href !== "/" && pathname.startsWith(`${href}/`)) return "true";
  return undefined;
}

/** Id of <main>. Target of the skip link and of focus after a menu link is chosen (IA Section 8). */
export const MAIN_CONTENT_ID = "main-content";
