# AutoGlass Pro — Technical Specification

**Project:** AutoGlass Pro  
**Document Version:** 1.0  
**Status:** Initial Draft  
**Phase:** 0A — Documentation & Project Planning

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
│   ├── 08-SEO_CONTENT_STRATEGY.md
│   ├── 09-IMPLEMENTATION_LOG.md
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
│   │   ├── sitemap.ts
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

The final structure may be adjusted when the implementation architecture is approved.

## 4. Routing Strategy

Use Next.js App Router.

Proposed routes:

```text
/
 /about
 /services
 /services/[slug]
 /service-areas
 /service-areas/[slug]
 /insurance
 /contact
 /privacy-policy
 /terms
```

The exact URL structure will be confirmed during Phase 1.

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
