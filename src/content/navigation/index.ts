import { locationHref, locations } from "@/content/locations";
import { serviceHref, services } from "@/content/services";

export type NavLink = {
  label: string;
  href: string;
};

/** A primary item. Items with `children` get a dropdown (desktop) or an expander (mobile). */
export type PrimaryNavItem = NavLink & {
  children?: {
    /** Accessible name of the toggle button, for example "Show services menu". */
    toggleLabel: string;
    /** First link inside the group, for example "All services". */
    overview: NavLink;
    links: ReadonlyArray<NavLink>;
  };
};

/** Before Phase 10 every Quote CTA leads to the Contact shell (FR-GLOBAL-050). */
export const quoteCta: NavLink = { label: "Get a Quote", href: "/contact" };

/** Approved order and labels (IA-05, IA-06, IA-07). */
export const primaryNav: ReadonlyArray<PrimaryNavItem> = [
  {
    label: "Services",
    href: "/services",
    children: {
      toggleLabel: "Show services menu",
      overview: { label: "All services", href: "/services" },
      links: services.map((service) => ({ label: service.name, href: serviceHref(service.slug) })),
    },
  },
  {
    label: "Service Areas",
    href: "/service-areas",
    children: {
      toggleLabel: "Show service areas menu",
      overview: { label: "All service areas", href: "/service-areas" },
      links: locations.map((location) => ({
        label: location.name,
        href: locationHref(location.slug),
      })),
    },
  },
  { label: "Insurance", href: "/insurance" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export type FooterGroup = {
  heading: string;
  links: ReadonlyArray<NavLink>;
};

/** Footer groups use page names, not the short header labels (IA Section 9). */
export const footerGroups: ReadonlyArray<FooterGroup> = [
  {
    heading: "Main pages",
    links: [
      { label: "Home", href: "/" },
      { label: "About Us", href: "/about" },
      { label: "Services Overview", href: "/services" },
      { label: "Service Areas Overview", href: "/service-areas" },
      { label: "Insurance", href: "/insurance" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
  {
    heading: "Services",
    links: services.map((service) => ({ label: service.name, href: serviceHref(service.slug) })),
  },
  {
    heading: "Service Areas",
    links: locations.map((location) => ({ label: location.name, href: locationHref(location.slug) })),
  },
  {
    heading: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms & Conditions", href: "/terms" },
      { label: "Sitemap", href: "/sitemap" },
    ],
  },
];
