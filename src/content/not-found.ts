/** Custom 404 copy (FR-GLOBAL-040, PRD Section 7). Review status: draft, not approved copy. */
export const notFoundPage = {
  metaTitle: "Page Not Found | AutoGlass Pro",
  title: "Page not found",
  description: "The page you are looking for does not exist or has moved.",
  links: [
    { label: "Go to Home", href: "/" },
    { label: "Explore Services", href: "/services" },
    { label: "Contact Us", href: "/contact" },
  ],
} as const;
