# AutoGlass Pro — Technical Specification

**Project:** AutoGlass Pro  
**Document Version:** 1.1  
**Status:** Updated (Phase 1B.4.1 documentation sync) — awaiting user review  
**Phase:** 0A — Documentation & Project Planning (updated in Phase 1B.4.1)

**Change note (v1.1):** Records the technical implications of the approved sitemap and information architecture (`08-SITEMAP_INFORMATION_ARCHITECTURE.md` v0.4): the 28 approved routes including the HTML Sitemap `/sitemap`, the indexing and sitemap behavior, canonical rules, breadcrumb data and timing, and conceptual content-model requirements. The architecture and technology stack are unchanged.

---

## 1. Technology Stack

### Frontend

- Next.js App Router.
- React.
- TypeScript.
- Tailwind CSS 4.
- Lucide React.

### Animation

- GSAP.
- GSAP ScrollTrigger.
- Motion for React where appropriate.
- Lenis only if smooth scrolling is justified by the final design.

Avoid using multiple animation libraries for the same interaction.

### Forms

- React Hook Form.
- Zod.

### Backend / API

The initial project does not require a standalone backend application.

Use Next.js Route Handlers for server-side functionality when needed.

Potential future integration:

- Resend or another transactional email provider.
- Server-side spam protection.
- Additional lead-management functionality if approved.

### Deployment

- Vercel.
- GitHub.

## 2. Technical Principles

### 2.1 TypeScript

- Always use TypeScript.
- Enable strict TypeScript settings.
- Avoid `any`.
- Define explicit types for reusable data structures.
- Keep API input and output types predictable.

### 2.2 Next.js

- Use App Router.
- Prefer Server Components.
- Use Client Components only when interaction requires them.
- Use route-level metadata.
- Use dynamic routes for service and location pages.
- Avoid unnecessary client-side data fetching.

### 2.3 Tailwind CSS 4

- Use CSS-first configuration.
- Define design tokens with `@theme`.
- Avoid maintaining an unnecessary legacy Tailwind configuration.
- Use reusable component classes where appropriate.
- Avoid duplicated long utility combinations.

### 2.4 Component Architecture

Components should be reusable and focused.

Recommended component categories:

- Layout components.
- Navigation components.
- UI components.
- Marketing sections.
- Service components.
- Location components.
- Form components.
- Animation components.

Avoid creating abstractions for components that are only used once without a clear reason.

## 3. Proposed Folder Structure

```text
autoglass-pro/
├── docs/
│   ├── 01-PROJECT_BRIEF_PRD.md
│   ├── 02-TECHNICAL_SPEC.md
│   ├── 03-IMPLEMENTATION_ROADMAP.md
│   ├── 04-CLAUDE.md
│   ├── 05-PHASE_0_ACCEPTANCE.md
│   ├── 06-BRAND_GUIDELINES.md
│   ├── 07-FUNCTIONAL_REQUIREMENTS.md
│   ├── 08-SITEMAP_INFORMATION_ARCHITECTURE.md
│   └── decisions/
│
├── public/
│   ├── images/
│   ├── icons/
│   └── fonts/
│
├── src/
│   ├── app/
│   │   ├── (marketing)/
│   │   ├── services/
│   │   ├── service-areas/
│   │   ├── about/
│   │   ├── insurance/
│   │   ├── contact/
│   │   ├── privacy-policy/
│   │   ├── terms/
│   │   ├── sitemap/            (HTML Sitemap page, route /sitemap)
│   │   ├── sitemap.ts          (XML sitemap, route /sitemap.xml)
│   │   ├── robots.ts
│   │   ├── layout.tsx
│   │   └── not-found.tsx
│   │
│   ├── components/
│   │   ├── ui/
│   │   ├── layout/
│   │   ├── navigation/
│   │   ├── sections/
│   │   ├── services/
│   │   ├── locations/
│   │   ├── forms/
│   │   └── animations/
│   │
│   ├── content/
│   │   ├── services/
│   │   ├── locations/
│   │   ├── navigation/
│   │   └── site.ts
│   │
│   ├── hooks/
│   ├── lib/
│   ├── types/
│   └── styles/
│
├── .env.example
├── .gitignore
├── CLAUDE.md
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── pnpm-lock.yaml
├── postcss.config.mjs
├── tsconfig.json
└── README.md
```

This is a proposed structure, not a requirement to create every directory in Phase 0.

The `docs/` list shows files that exist now. The SEO Content Strategy and the Implementation Log are planned documents. They are not created yet and their file numbers are not assigned.

The final structure may be adjusted when the implementation architecture is approved.

## 4. Routing Strategy

Use Next.js App Router.

Approved routes (28 URL routes, from `08-SITEMAP_INFORMATION_ARCHITECTURE.md` v0.4):

| Group | Count | Routes |
| ----- | ----- | ------ |
| Main | 6 | `/`, `/services`, `/service-areas`, `/insurance`, `/about`, `/contact` |
| Service | 11 | `/services/[slug]`: `windshield-repair`, `windshield-replacement`, `auto-glass-repair`, `auto-glass-replacement`, `car-window-replacement`, `window-regulator-repair`, `rear-glass-replacement`, `side-window-replacement`, `adas-calibration`, `tesla-windshield-repair-replacement`, `rv-windshield-repair-replacement` |
| Location | 8 | `/service-areas/[slug]`: `phoenix`, `scottsdale`, `glendale`, `peoria`, `tempe`, `mesa`, `chandler`, `gilbert` |
| Legal | 2 | `/privacy-policy`, `/terms` |
| Utility | 1 | `/sitemap` (HTML Sitemap page) |

The Custom 404 is one more page, shown for unknown URLs, without its own URL (29 pages in total).

Rules:

- URLs are lowercase kebab-case, with no trailing slash except `/`.
- `/sitemap` (HTML page for visitors) and `/sitemap.xml` (XML resource) are different routes and stay distinct.
- `/sitemap.xml` and `/robots.txt` are technical resources, not pages. The quote form handler is not a page.
- A service or location slug that is not in the content data shows the custom 404 page.
- No combined service-and-city routes and no additional system routes are created.

Service and location content should be data-driven rather than duplicated across individual page files.

## 5. Content Architecture

Service content and location content should be maintained separately from presentation components.

Example conceptual service structure:

```ts
interface Service {
  slug: string;
  title: string;
  description: string;
  heroImage: string;
  introduction: string;
  benefits: string[];
  faqs: {
    question: string;
    answer: string;
  }[];
  relatedServices: string[];
}
```

Example conceptual location structure:

```ts
interface ServiceArea {
  slug: string;
  name: string;
  introduction: string;
  description: string;
  services: string[];
  faqs: {
    question: string;
    answer: string;
  }[];
}
```

These are initial domain models. They may be expanded after content architecture is finalized.

Conceptual requirements (field names and schemas are not finalized here; detailed modeling belongs to Phase 1B.5):

- A service has a page role: overview-type (Auto Glass Repair, Auto Glass Replacement, Car Window Replacement) or specific.
- Related-service references are a content-model concept. The actual mapping is not decided here and is deferred to Phase 1B.5. The number of related links is not fixed. A related-services section is omitted when it has no items.
- A location references the services that its content explicitly selects. A selection is content data. It is not proof of service availability and must not be presented as an availability commitment.
- No nearby-location references exist until geographic relationships are verified.
- Breadcrumb labels and paths come from the same page data as the routes.

## 6. Environment Variables

Use `.env.example` to document required environment variables.

Never commit real secrets.

Potential future variables:

```env
NEXT_PUBLIC_SITE_URL=http://localhost:3000

RESEND_API_KEY=
CONTACT_EMAIL=
```

Only introduce variables when the corresponding functionality is implemented.

Do not add unused environment variables.

`NEXT_PUBLIC_SITE_URL` is the public base URL used to build absolute canonical URLs and the `/sitemap.xml` reference in `robots.txt`. No new environment variable is added for the indexing policy. How `noindex` is applied is decided in the SEO implementation phase.

## 7. Code Quality Rules

- Use meaningful file and component names.
- Prefer named exports for reusable components.
- Keep components focused.
- Avoid giant page components.
- Avoid unnecessary abstractions.
- Avoid duplicated content.
- Keep server-only code separate from client code.
- Use semantic HTML.
- Use accessible interaction patterns.
- Handle loading, error, and success states.
- Avoid hardcoded content in reusable components.

## 8. SEO Architecture

Use Next.js metadata APIs.

Requirements:

- Centralized site metadata.
- Page-specific metadata.
- Canonical URLs.
- Open Graph metadata.
- Sitemap generation.
- Robots configuration.
- Structured data components or utilities where appropriate.

SEO content and keyword mapping will be defined separately.

### 8.1 Indexing, Sitemap, and Robots

- AutoGlass Pro is a fictional portfolio demonstration. All 28 URL routes must carry a `noindex` directive.
- The Custom 404 response and the quote form handler are not indexable and are not listed in any sitemap.
- The mechanism for applying `noindex` (metadata, response header, or a single site-level setting) is not decided. It is chosen in the SEO implementation phase.
- `/sitemap.xml` may exist as a technical endpoint. It must not list `noindex` URLs. An empty valid sitemap is acceptable.
- `/robots.txt` references `/sitemap.xml` using the public base URL. It must not use `Disallow` rules that stop crawlers from reading the `noindex` directive.
- `/sitemap` is the HTML Sitemap page. It links to the other 27 URL routes, does not list the Custom 404, and is also `noindex`.

### 8.2 Canonical URLs

- Every page has one self-referencing canonical URL: absolute (from `NEXT_PUBLIC_SITE_URL`), lowercase, no query string, and no trailing slash except `/`.
- Canonical does not replace `noindex`.
- The Contact page may receive a pre-selected service or location. The canonical URL of `/contact` is set explicitly and does not depend on query parameters. The preselection mechanism is chosen at implementation and must not create indexable duplicate pages.

### 8.3 Breadcrumbs and Structured Data

- Breadcrumbs exist only on service and location detail pages.
- The visible trail and the structured data are generated from the same source data.
- Visible breadcrumbs are built with the service and location templates (Roadmap Phases 7 and 8). Breadcrumb structured data is built in the SEO phase (Roadmap Phase 12) and only for pages with a visible breadcrumb.
- Structured data describes only what the site states. It contains no review or rating data and does not present the demo as a verified business.

## 9. Animation Architecture

Animation components should be reusable.

Potential components:

- RevealText.
- RevealImage.
- RevealSection.
- StaggerContainer.
- ParallaxImage.
- SplitText.
- ScrollProgress.

Do not create all animation components in Phase 0.

Animation implementation belongs to Phase 3 and later.

When using GSAP:

- Register plugins appropriately.
- Use scoped animation contexts.
- Clean up animations and ScrollTriggers.
- Avoid direct DOM manipulation that conflicts with React.
- Respect reduced-motion preferences.

## 10. Validation and Build Commands

The project should support:

```bash
pnpm dev
pnpm lint
pnpm typecheck
pnpm build
```

Do not introduce unit tests, integration tests, E2E tests, Playwright, or other test tasks into the project workflow.

Use typecheck, lint, build, and manual browser smoke checks for validation.
