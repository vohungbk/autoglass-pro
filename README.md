# AutoGlass Pro

**Clear Vision. Complete Confidence.**

AutoGlass Pro is a premium marketing website for a fictional automotive glass service company, built as a developer portfolio project.

**[Live Demo](https://autoglass-pro.vercel.app/)** · [GitHub Repository](https://github.com/vohungbk/autoglass-pro)

> **Portfolio project, not a real business.** AutoGlass Pro is an original, fictional brand. It does not offer services, accept customers, or process requests. All contact details are placeholders, and the quote form is a demonstration only.

## Project Overview

AutoGlass Pro is a complete website concept for "Professional Automotive Glass Services" in the Phoenix Metro area. It was built to demonstrate:

- Modern marketing website development
- Responsive frontend engineering
- Reusable component architecture
- Dynamic service and location page templates
- Accessible navigation and interactions
- Animation implementation
- SEO infrastructure
- Performance optimization

The site has 28 public pages, a shared design system, a demonstration quote form, and a full SEO setup. It is a finished portfolio website, not a production business platform.

## Features

### Website experience

- Responsive homepage with reusable marketing sections
- Sticky global header with desktop dropdown navigation
- Mobile navigation drawer
- Shared header, footer, and global layout
- Breadcrumb navigation on service and location detail pages
- GSAP-powered animation and interaction polish (reveals, parallax, staggered content)
- Reduced-motion support: animations respect the user's `prefers-reduced-motion` setting

### Service directory

- Services overview page
- 11 service detail pages built from one reusable template
- Related-service links based on approved content relationships

### Service areas

- Service area overview page
- 8 location detail pages built from one reusable template
- Clearly qualified availability notes: the site never confirms real service availability

### Supporting pages

- About
- Insurance information
- Contact
- Privacy Policy
- Terms & Conditions
- HTML sitemap
- Custom 404 page

### Quote form (demonstration only)

- Quote request form on the Contact page
- The same validation rules run in the browser and on the server
- Conditional fields (for example, a City or ZIP field when the location is not listed)
- Inline validation feedback with focus moved to the first invalid field
- Loading, success, and error states
- Duplicate-submission prevention while a request is in progress

Submitted information is **not stored, logged, emailed, or forwarded** to anyone. The server only validates the request and returns a response. The form does not generate real leads.

### SEO and performance

- Page-specific titles and descriptions
- Absolute, self-referencing canonical URLs
- Open Graph metadata
- Structured data (JSON-LD) for approved page types
- `robots.txt` and XML sitemap
- Site-wide `noindex` policy (see [SEO Policy](#seo-policy))
- Next.js image optimization (AVIF and WebP)
- Fonts self-hosted through `next/font` (no requests to external font servers at runtime)
- Statically generated service and location pages

## Pages and Routes

The site has 28 public URL routes.

| Group | Routes |
| --- | --- |
| Main pages | `/`, `/services`, `/service-areas`, `/insurance`, `/about`, `/contact` |
| Legal and utility | `/privacy-policy`, `/terms`, `/sitemap` |

**Service pages** (`/services/[slug]`)

| Route | Route |
| --- | --- |
| `/services/windshield-repair` | `/services/rear-glass-replacement` |
| `/services/windshield-replacement` | `/services/side-window-replacement` |
| `/services/auto-glass-repair` | `/services/adas-calibration` |
| `/services/auto-glass-replacement` | `/services/tesla-windshield-repair-replacement` |
| `/services/car-window-replacement` | `/services/rv-windshield-repair-replacement` |
| `/services/window-regulator-repair` | |

**Location pages** (`/service-areas/[slug]`)

| Route | Route |
| --- | --- |
| `/service-areas/phoenix` | `/service-areas/tempe` |
| `/service-areas/scottsdale` | `/service-areas/mesa` |
| `/service-areas/glendale` | `/service-areas/chandler` |
| `/service-areas/peoria` | `/service-areas/gilbert` |

Any unknown URL, including an unknown service or location slug, shows the custom 404 page. The 404 page is not a separate public route.

## Technology Stack

| Area | Technology |
| --- | --- |
| Framework | Next.js 16 (App Router) |
| UI library | React 19 |
| Language | TypeScript (strict mode) |
| Styling | Tailwind CSS 4 (CSS-first, via `@tailwindcss/postcss`) |
| Animation | GSAP |
| Linting | ESLint 9 (`eslint-config-next`) |
| Package manager | pnpm |
| Hosting | Vercel |

There is no separate backend, database, authentication, or CMS. All content lives in typed TypeScript modules in the repository.

## Architecture

- **Next.js App Router.** Each route is a folder under `src/app`.
- **Server Components by default.** Client Components are used only where interaction needs them: navigation menus, the quote form, accordions, and animations.
- **Components organized by responsibility.** UI primitives, layout, navigation, reusable sections, and page-specific components live in separate folders.
- **Data-driven templates.** One template renders all 11 service pages and one renders all 8 location pages. Routes come from the content data through `generateStaticParams`, and unknown slugs return a 404.
- **Shared content and navigation configuration.** Page copy, services, locations, and menus are defined once in `src/content` and reused across pages, menus, the footer, and the HTML sitemap.
- **Centralized SEO helpers.** One module builds metadata, canonical URLs, the robots directive, and structured data for every page.
- **Route Handler for the quote form.** `POST /api/quote` validates the request with the same rules as the client form.
- **Animation utilities.** A shared GSAP setup, motion tokens, reduced-motion hooks, and reusable animation components.

```text
src/
├── app/                # Routes, layout, 404, robots.ts, sitemap.ts, api/quote
├── components/
│   ├── animations/     # Reusable GSAP animation components
│   ├── layout/         # Header, footer, container, site layout
│   ├── navigation/     # Desktop menu, mobile drawer, breadcrumb
│   ├── sections/       # Reusable marketing sections (hero, FAQ, CTA, ...)
│   ├── services/       # Service overview and detail templates
│   ├── locations/      # Location overview and detail templates
│   ├── forms/          # Quote form
│   ├── seo/            # JSON-LD output
│   └── ui/             # Buttons, inputs, cards, accordion, icons
├── content/            # Site copy, services, locations, navigation
├── hooks/              # Motion and reduced-motion hooks
└── lib/                # SEO helpers, form validation, animation setup
public/
└── images/             # Brand logos and photos
docs/                   # Project documentation
```

## Demo Limitations and Transparency

- AutoGlass Pro is a fictional portfolio demonstration, not a real business.
- The phone number and email address shown on the site are placeholders.
- The Phoenix Metro locations are part of the website concept. They do not confirm actual service availability.
- The quote form is demonstration-only. Submissions are not stored, logged, emailed, or forwarded.
- The site does not represent real insurance partnerships, credentials, reviews, ratings, warranties, or other business claims.

## Getting Started

### Prerequisites

- Node.js 20.9 or newer (required by Next.js 16)
- pnpm 10

### Installation

```bash
pnpm install
```

Create a local environment file:

```bash
cp .env.example .env.local
```

For local development, set:

```env
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

Start the development server:

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

| Variable | Description |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public origin of the site, without a path or trailing slash. |

`NEXT_PUBLIC_SITE_URL` is used for canonical URLs, Open Graph URLs, structured data, and the sitemap reference in `robots.txt`.

- Local development uses `http://localhost:3000`. If the value is missing in development, the site falls back to this origin.
- Production must use the actual deployed origin. A Vercel production build stops if no valid origin is found or if it points to localhost.
- On Vercel, if the variable is empty, the project's production domain provided by Vercel is used instead.

The current live deployment uses:

```env
NEXT_PUBLIC_SITE_URL=https://autoglass-pro.vercel.app
```

No other environment variables or secrets are required.

## Available Scripts

| Command | Description |
| --- | --- |
| `pnpm dev` | Start the development server |
| `pnpm build` | Create a production build |
| `pnpm start` | Run the production build |
| `pnpm lint` | Run ESLint |
| `pnpm typecheck` | Run TypeScript without emitting files |

## SEO Policy

Because AutoGlass Pro is not a real business, the site is intentionally kept out of search results while still having a complete SEO setup.

- All 28 public URL routes use `noindex, follow`. The custom 404 page is also `noindex`.
- Canonical URLs are absolute and self-referencing.
- `robots.txt` allows crawling, so crawlers can read the `noindex` directive, and it references `/sitemap.xml`.
- `sitemap.xml` is valid but contains no URLs, because every public page is `noindex`. This is expected.
- The HTML sitemap at `/sitemap` is a page for visitors. It is separate from the XML sitemap.
- Structured data is limited to approved page types (`WebSite`, `WebPage`, `CollectionPage`, `BreadcrumbList`, `FAQPage`) and reflects only visible page content.
- The quote form endpoint sends an `X-Robots-Tag: noindex` header.

The indexing policy is controlled by one site-level switch. It should only change if the project ever represented a real, verified business.

## Deployment

- The site is hosted on [Vercel](https://vercel.com/): **[autoglass-pro.vercel.app](https://autoglass-pro.vercel.app/)**
- Source code: [github.com/vohungbk/autoglass-pro](https://github.com/vohungbk/autoglass-pro)
- Set `NEXT_PUBLIC_SITE_URL` in the Vercel project's production environment variables to the deployed origin.
- The repository has no Vercel configuration file. Vercel uses its default Next.js settings.

## Project Documentation

Planning and design documents are in [`docs/`](docs/):

| Document | Description |
| --- | --- |
| [01-PROJECT_BRIEF_PRD.md](docs/01-PROJECT_BRIEF_PRD.md) | Project brief and product requirements |
| [02-TECHNICAL_SPEC.md](docs/02-TECHNICAL_SPEC.md) | Technical specification |
| [03-IMPLEMENTATION_ROADMAP.md](docs/03-IMPLEMENTATION_ROADMAP.md) | Implementation roadmap |
| [04-CLAUDE.md](docs/04-CLAUDE.md) | Claude Code instructions |
| [05-PHASE_0_ACCEPTANCE.md](docs/05-PHASE_0_ACCEPTANCE.md) | Phase 0 acceptance criteria |
| [06-BRAND_GUIDELINES.md](docs/06-BRAND_GUIDELINES.md) | Brand guidelines |
| [07-FUNCTIONAL_REQUIREMENTS.md](docs/07-FUNCTIONAL_REQUIREMENTS.md) | Functional requirements |
| [08-SITEMAP_INFORMATION_ARCHITECTURE.md](docs/08-SITEMAP_INFORMATION_ARCHITECTURE.md) | Sitemap and information architecture |
| [09-SERVICE_LOCATION_CONTENT_ARCHITECTURE.md](docs/09-SERVICE_LOCATION_CONTENT_ARCHITECTURE.md) | Service and location content architecture |
| [10-SEO_CONTENT_STRATEGY.md](docs/10-SEO_CONTENT_STRATEGY.md) | SEO and content strategy |
| [ANIMATION_GUIDELINES.md](docs/ANIMATION_GUIDELINES.md) | Animation guidelines |
| [IMAGE_CREDITS.md](docs/IMAGE_CREDITS.md) | Credits for the photos used on the site |

Some planning documents describe earlier decisions or draft content. The implemented website is the source of truth for what is delivered.
