# AutoGlass Pro

**Clear Vision. Complete Confidence.**

Professional Automotive Glass Services — a multi-page marketing website for a fictional automotive glass brand, built as a portfolio project with Next.js, TypeScript and Tailwind CSS.

**[Live Demo](https://autoglass-pro.vercel.app/)** · [Repository](https://github.com/vohungbk/autoglass-pro)

> **Fictional portfolio demonstration.** AutoGlass Pro is an original brand created for this project. It is not a real automotive glass business, and it does not offer services or accept customers.

## Overview

AutoGlass Pro shows how a premium service business website can be built end to end:

- A premium automotive glass service website with an original visual design and motion.
- A responsive multi-page architecture with 28 public routes.
- Reusable page templates that render services and locations from typed content data.
- A service and location information architecture with directory pages, detail pages and cross-links.
- An interactive quote form with client-side and server-side validation.
- SEO and performance work: metadata, canonical URLs, structured data, image optimization and static generation.

## Features

### Website experience and navigation

- Responsive layouts for mobile, tablet and desktop.
- Sticky header with a scroll progress bar. The header never hides.
- Desktop navigation with Services and Service Areas dropdowns.
- Mobile and tablet navigation in a right-side drawer with focus handling, Esc to close and scroll lock.
- Shared footer with service, location and legal links and the demo contact details.
- Skip link and visible breadcrumbs on service and location detail pages.

### Homepage and shared sections

- Homepage with a hero, service ticker, service categories, featured services, value cards, service process, a service areas section with a radar-style diagram, an insurance teaser, FAQ and a final call to action.
- Reusable sections used across pages: page hero, service cards, feature and image-and-text sections, process timeline, FAQ accordion, related content and call to action.

### Services

- Services overview page.
- 11 service detail pages built from one template.
- Related-service links based on approved content relationships.

### Service areas

- Service Areas overview page.
- 8 location pages built from one template.
- Every location page states that availability is not confirmed.

### Supporting pages

- About, Insurance, Contact, Privacy Policy, Terms & Conditions and an HTML sitemap.
- Custom 404 page with links back to Home, Services and Contact.

### Quote form (demonstration only)

- Quote request form on the Contact page.
- One set of validation rules shared by the browser and the server.
- Conditional fields: a City or ZIP field appears for an unlisted location, and a Preferred Contact Method appears only when both email and phone are valid.
- Inline errors with focus on the first invalid field.
- Default, loading, success and error states, with duplicate submissions blocked while a request is in progress.

The form validates input only. Submissions are **not stored, logged, emailed or forwarded**, and no leads are generated.

### Animation and interaction

- GSAP with ScrollTrigger for scroll reveals, staggered lists, photo reveals, a scroll-drawn process line and a sticky photo showcase.
- CSS hero entrance that starts with the first paint.
- Decorative motion: slowly turning rings, a looping service ticker and a radar sweep.
- Pointer effects on desktop: mouse parallax, a soft pointer glow and magnetic buttons.
- Every animation is turned off when the user prefers reduced motion.

### SEO and performance

- Unique title and description on every page, with absolute canonical URLs and Open Graph data.
- JSON-LD structured data, `robots.txt` and an XML sitemap (see [SEO Policy](#seo-policy)).
- Next.js image optimization with AVIF and WebP, responsive sizes and a preloaded hero photo.
- Fonts self-hosted through `next/font`.
- Statically generated service and location pages.

## Routes

The site has 28 public routes. Unknown URLs, including unknown service or location slugs, show the custom 404 page, which is not a separate route.

| Page | Route | Description |
| --- | --- | --- |
| Home | `/` | Brand introduction and overview of services, process and service areas |
| Services | `/services` | Directory of all 11 services |
| Service detail | `/services/[slug]` | One page per service (11 pages, listed below) |
| Service Areas | `/service-areas` | Directory of the 8 Phoenix Metro locations |
| Location detail | `/service-areas/[slug]` | One page per location (8 pages, listed below) |
| Insurance | `/insurance` | General information about auto glass and insurance |
| About | `/about` | The AutoGlass Pro brand and service approach |
| Contact | `/contact` | Demo contact details and the quote form |
| Privacy Policy | `/privacy-policy` | Demonstration privacy text |
| Terms & Conditions | `/terms` | Demonstration terms |
| HTML Sitemap | `/sitemap` | Links to every other page |

**Service slugs:** `windshield-repair`, `windshield-replacement`, `auto-glass-repair`, `auto-glass-replacement`, `car-window-replacement`, `window-regulator-repair`, `rear-glass-replacement`, `side-window-replacement`, `adas-calibration`, `tesla-windshield-repair-replacement`, `rv-windshield-repair-replacement`.

**Location slugs:** `phoenix`, `scottsdale`, `glendale`, `peoria`, `tempe`, `mesa`, `chandler`, `gilbert`.

## Technology Stack

| Area | Technology | Version |
| --- | --- | --- |
| Framework | Next.js (App Router) | 16.5 |
| UI library | React | 19.3 |
| Language | TypeScript (strict mode) | 5.9 |
| Styling | Tailwind CSS (CSS-first, via `@tailwindcss/postcss`) | 4.3 |
| Animation | GSAP with ScrollTrigger and CustomEase | 3.15 |
| Linting | ESLint with `eslint-config-next` | 9.39 |
| Package manager | pnpm | 10 |
| Hosting | Vercel | — |

There is no separate backend, database, authentication or CMS. All content lives in typed TypeScript modules in the repository.

## Architecture

- **Next.js App Router.** Each route is a folder in `src/app`. The quote form endpoint is a Route Handler at `src/app/api/quote/route.ts`.
- **Server Components by default.** Client Components are used only for interaction: navigation menus, the quote form, the accordion, the sticky header and animation components.
- **Content-driven templates.** One template renders all service pages and one renders all location pages. `generateStaticParams` builds them from the content data, and unknown slugs return a 404.
- **Shared content.** Page copy, services, locations and navigation are defined once in `src/content` and reused by pages, menus, the footer and the HTML sitemap.
- **Shared validation.** The quote form and the Route Handler call the same validation module, so the rules cannot drift.
- **Central SEO helpers.** One module builds metadata, canonical URLs, the robots directive and structured data for every page.
- **Animation infrastructure.** A shared GSAP setup, motion tokens, a reduced-motion aware `useMotion` hook and reusable animation components. See [Animation Guidelines](docs/ANIMATION_GUIDELINES.md).

```text
src/
├── app/                # Routes, layout, 404, robots.ts, sitemap.ts, api/quote
├── components/
│   ├── animations/     # Reveal, stagger, media reveal and parallax components
│   ├── decor/          # Decorative rings and pointer effects
│   ├── layout/         # Header, footer, container, site layout
│   ├── navigation/     # Desktop menu, mobile drawer, breadcrumb
│   ├── sections/       # Reusable marketing sections
│   ├── home/           # Homepage sections, ticker and radar diagram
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
```

## Demo Limitations

- AutoGlass Pro is a fictional portfolio project, not a real operating business.
- The phone number and email address are placeholders.
- The Phoenix Metro locations are part of the concept. Service availability is not verified.
- Quote submissions are validated and then discarded. They are not stored or sent anywhere.
- There are no customer accounts, appointments, payments or other business operations.
- No real insurance partnerships, credentials, reviews, ratings or warranties are represented.
- Privacy Policy and Terms & Conditions are demonstration text, not legal documents.

## Getting Started

### Prerequisites

- Node.js 20.9 or newer (required by Next.js 16)
- pnpm 10

### Setup

1. Clone the repository:

   ```bash
   git clone https://github.com/vohungbk/autoglass-pro.git
   cd autoglass-pro
   ```

2. Install dependencies:

   ```bash
   pnpm install
   ```

3. Create a local environment file:

   ```bash
   cp .env.example .env.local
   ```

4. Make sure `.env.local` sets the local site URL:

   ```env
   NEXT_PUBLIC_SITE_URL=http://localhost:3000
   ```

5. Start the development server:

   ```bash
   pnpm dev
   ```

6. Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

| Variable | Description |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public origin of the site, without a path or trailing slash. |

`NEXT_PUBLIC_SITE_URL` is used for canonical URLs, Open Graph URLs, structured data and the sitemap reference in `robots.txt`.

| Environment | Value |
| --- | --- |
| Local | `NEXT_PUBLIC_SITE_URL=http://localhost:3000` |
| Production | `NEXT_PUBLIC_SITE_URL=https://autoglass-pro.vercel.app` |

- The production value must be set in the deployment environment (the Vercel project settings).
- In development, a missing value falls back to `http://localhost:3000`.
- A Vercel production build stops if no valid origin is found or if the origin is a localhost address. When the variable is empty on Vercel, the production domain that Vercel provides is used instead.

No other variables or secrets are needed.

## Available Scripts

| Command | Description |
| --- | --- |
| `pnpm dev` | Start the development server |
| `pnpm build` | Create a production build |
| `pnpm start` | Run the production build |
| `pnpm lint` | Run ESLint |
| `pnpm typecheck` | Run TypeScript without emitting files |

## SEO Policy

The site has a complete SEO setup, but it is intentionally kept out of search results because AutoGlass Pro is not a real business.

- **Metadata:** every page has its own title, description and Open Graph data.
- **Canonical URLs:** absolute and self-referencing.
- **Indexing:** all 28 public routes use `noindex, follow`. The custom 404 page is also `noindex`, and the quote endpoint sends `X-Robots-Tag: noindex`.
- **Robots:** `robots.txt` allows crawling, so crawlers can read the `noindex` directive, and references `/sitemap.xml`.
- **XML sitemap:** valid but empty, because it lists only indexable pages. This is expected while every page is `noindex`.
- **HTML sitemap:** `/sitemap` is a page for visitors, separate from the XML sitemap.
- **Structured data:** `WebSite` and `WebPage` on Home, `WebPage` or `CollectionPage` on other pages, `BreadcrumbList` on service and location detail pages, and `FAQPage` where an FAQ is shown.

One site-level switch controls indexing. It should only change if the site ever represented a real, verified business.

## Documentation

Project documents are in [`docs/`](docs/).

**Current implementation guides**

| Document | Description |
| --- | --- |
| [03-IMPLEMENTATION_ROADMAP.md](docs/03-IMPLEMENTATION_ROADMAP.md) | Phases, deliverables and current status |
| [ANIMATION_GUIDELINES.md](docs/ANIMATION_GUIDELINES.md) | Motion tokens, animation patterns in use and reduced-motion rules |
| [04-CLAUDE.md](docs/04-CLAUDE.md) | Instructions for Claude Code |
| [IMAGE_CREDITS.md](docs/IMAGE_CREDITS.md) | Credits for the photos used on the site |

**Requirements and design references**

| Document | Description |
| --- | --- |
| [01-PROJECT_BRIEF_PRD.md](docs/01-PROJECT_BRIEF_PRD.md) | Project brief and product requirements |
| [02-TECHNICAL_SPEC.md](docs/02-TECHNICAL_SPEC.md) | Technical specification |
| [06-BRAND_GUIDELINES.md](docs/06-BRAND_GUIDELINES.md) | Brand guidelines |
| [07-FUNCTIONAL_REQUIREMENTS.md](docs/07-FUNCTIONAL_REQUIREMENTS.md) | Functional requirements |
| [08-SITEMAP_INFORMATION_ARCHITECTURE.md](docs/08-SITEMAP_INFORMATION_ARCHITECTURE.md) | Sitemap and information architecture |
| [09-SERVICE_LOCATION_CONTENT_ARCHITECTURE.md](docs/09-SERVICE_LOCATION_CONTENT_ARCHITECTURE.md) | Service and location content architecture |
| [10-SEO_CONTENT_STRATEGY.md](docs/10-SEO_CONTENT_STRATEGY.md) | SEO and content strategy |

**Historical**

| Document | Description |
| --- | --- |
| [05-PHASE_0_ACCEPTANCE.md](docs/05-PHASE_0_ACCEPTANCE.md) | Acceptance criteria for the initial project setup |

Planning documents record decisions made before and during development. Where a planning document and the code differ, the code shows what is delivered.

## Deployment

The site is deployed on [Vercel](https://vercel.com/) at **[autoglass-pro.vercel.app](https://autoglass-pro.vercel.app/)**.

To deploy your own copy, import the repository into Vercel and set `NEXT_PUBLIC_SITE_URL` to the deployed origin in the project's production environment variables. The repository has no Vercel configuration file, so Vercel uses its default Next.js settings.

## License

This repository does not include a license file.
