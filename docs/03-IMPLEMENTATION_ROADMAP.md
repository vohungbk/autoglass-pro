# AutoGlass Pro — Implementation Roadmap

**Project:** AutoGlass Pro  
**Document Version:** 1.2  
**Status:** Updated (status sync with the implemented website, December 2026)

**Change note (v1.2):** Phase statuses are updated to match the implementation in the repository. Phase scope, objectives and deliverables are unchanged. Each status notes its evidence and any open item. No phase is added, renamed or reordered.

**Change note (v1.1):** Synchronized with `08-SITEMAP_INFORMATION_ARCHITECTURE.md` v0.4. Phase 1 sub-phases are listed. A minimal Contact shell is added to Phase 4. Visible breadcrumbs move to Phases 7 and 8. Phase 12 now covers the noindex policy, sitemap and robots behavior, and breadcrumb structured data. No phase is added or reordered.

---

## Project Progress Summary

Status terms: **Completed** (implemented and in the repository), **In progress** (partly delivered), **Pending** (not started), **Deferred** (moved out of the current scope), **Blocked** (waiting for a decision). Evidence is the source code and the commit history of the repository.

| Phase | Name | Status |
| ----- | ---- | ------ |
| 0A | Documentation & Project Planning | Completed |
| 0B | Project Initialization & Code Structure | Completed |
| 1 | Product Discovery & Design Direction | Completed, except the Wireframes deliverable (not verifiable, see Phase 1) |
| 2 | Design System & UI Foundation | Completed |
| 3 | Animation Infrastructure | Completed |
| 4 | Global Layout & Navigation | Completed |
| 5 | Homepage | Completed |
| 6 | Reusable Marketing Components | Completed |
| 7 | Service Pages | Completed |
| 8 | Location Pages | Completed (local content is still Draft by design) |
| 9 | Supporting Pages | Completed |
| 10 | Forms & Business Functionality | Part A completed, except the honeypot field (not built). Part B deferred. |
| 11 | Advanced Animation & Interaction Polish | Completed |
| 12 | SEO & Content Optimization | Completed (site-wide `noindex` by policy) |
| 13 | Performance & Responsive Optimization | Completed |
| 14 | Final Review & Deployment | In progress |

**Current state:** the website is implemented and deployed to Vercel at https://autoglass-pro.vercel.app/. Every public page is intentionally `noindex, follow`, so the site is not meant to appear in search results.

**Next planned phase:** complete Phase 14 (full manual review, screenshots, portfolio description and project walkthrough).

**Open decisions that remain:** open questions in `07-FUNCTIONAL_REQUIREMENTS.md` Section 18 and `08-SITEMAP_INFORMATION_ARCHITECTURE.md` Section 16 keep their recorded status. Location pages use Draft content until verified local information exists (`09-SERVICE_LOCATION_CONTENT_ARCHITECTURE.md`).

## Project Delivery Strategy

The project will be delivered through 15 implementation phases, preceded by Phase 0A (documentation and planning) and Phase 0B (project initialization).

Each phase must have a clearly defined scope and deliverables.

Claude Code must not automatically proceed to the next phase without user approval.

## Phase 0A — Documentation & Project Planning

### Objectives

- Establish project requirements.
- Define technical direction.
- Document the proposed architecture.
- Establish project conventions.
- Create an implementation roadmap.

### Deliverables

- Project Brief & PRD.
- Technical Specification.
- Implementation Roadmap.
- Claude Code Instructions.
- Phase 0 Acceptance Criteria.

### Scope Boundary

Documentation only. Do not initialize the application or create source-code structure in this sub-phase.

### Status

Completed. All five deliverables exist in `docs/`.

## Phase 0B — Project Initialization & Code Structure

### Objectives

- Initialize the Next.js application.
- Configure the development environment.
- Establish the initial folder structure.
- Install approved core dependencies.
- Configure TypeScript and linting.
- Confirm that the application runs and builds.

### Deliverables

- Next.js application.
- TypeScript configuration.
- Tailwind CSS 4.
- ESLint.
- pnpm scripts.
- Initial folder structure.
- Root layout and minimal placeholder page.
- README.
- `.env.example`.

### Status

Completed. The Next.js foundation is in place and later phases build on it. The minimal placeholder page and the Phase 0B README have since been replaced by the full website and a project README. See `docs/05-PHASE_0_ACCEPTANCE.md` for the original acceptance criteria.

## Phase 1 — Product Discovery & Design Direction

### Objectives

- Finalize product direction.
- Finalize target audience.
- Review reference website structure.
- Approve sitemap.
- Define page content requirements.
- Establish brand direction.
- Define visual direction.
- Create initial wireframes.
- Define homepage section structure.

### Deliverables

- Final PRD.
- Brand Guidelines.
- Website Architecture.
- SEO Content Strategy.
- Approved sitemap.
- Wireframes.
- Initial Figma design direction.

### Status

Completed, except the Wireframes deliverable, which cannot be verified from the repository. Document approval states below are taken from each document's own header.

| Sub-phase | Scope                             | Status                                  |
| --------- | --------------------------------- | --------------------------------------- |
| 1A        | Brand Direction Documentation     | Completed. Brand direction v1.0 approved by the user. Deliverable: `docs/06-BRAND_GUIDELINES.md`. |
| 1B.1      | PRD Review                        | Completed (review report). |
| 1B.2      | PRD Refinement                    | Completed. Deliverable: `docs/01-PROJECT_BRIEF_PRD.md` (v1.2). |
| 1B.3      | Functional Requirements           | Completed. Approved by the user as a whole (v0.4). Open questions in its Section 18 keep their own status. Deliverable: `docs/07-FUNCTIONAL_REQUIREMENTS.md`. |
| 1B.4      | Sitemap & Information Architecture | Completed as a draft (v0.4). Decisions IA-01 to IA-20 are recorded. The document header still states it is not approved as a whole. Deliverable: `docs/08-SITEMAP_INFORMATION_ARCHITECTURE.md`. |
| 1B.4.1    | Documentation Sync                | Completed. PRD, FRD, Technical Spec, and Roadmap updated to match IA v0.4. |
| 1B.5      | Service & Location Content Architecture | Completed. Approved by the user as a whole (v0.1). Items marked Proposed or Needs Review stay unapproved. Deliverable: `docs/09-SERVICE_LOCATION_CONTENT_ARCHITECTURE.md`. |
| 1B.6      | SEO & Content Strategy            | Completed. Approved by the user as a whole (v0.1). Deliverable: `docs/10-SEO_CONTENT_STRATEGY.md`. |

Other Phase 1 deliverables:

- **Initial Figma design direction:** Completed. The design lives in the project's Figma file, outside this repository. The implemented homepage follows the approved Figma section order.
- **Homepage section structure:** Completed. It is implemented in Phase 5.
- **Wireframes:** Not verifiable from the repository. No wireframe file is stored here. The mobile menu decision that depended on this step (IA-23) was made by the user during Phase 4: a right-side modal drawer.

## Phase 2 — Design System & UI Foundation

### Objectives

- Define design tokens.
- Establish typography.
- Establish colors.
- Define spacing and layout rules.
- Create reusable UI components.

### Deliverables

- Design System.
- Button components.
- Card components.
- Form components.
- Accordion.
- Container and layout utilities.
- Responsive foundations.

### Status

Completed. Design tokens are in `src/app/globals.css`. UI components (button, card, input, select, textarea, choice controls, form field, accordion, icons) are in `src/components/ui/`. Layout utilities (container, section) are in `src/components/layout/`.

## Phase 3 — Animation Infrastructure

### Objectives

- Establish reusable animation architecture.
- Integrate GSAP and ScrollTrigger.
- Define animation conventions.
- Implement core reveal and stagger utilities.
- Support reduced motion.

### Deliverables

- Animation Guidelines.
- Animation infrastructure.
- Reusable animation components.
- Verified cleanup behavior.

### Status

Completed. GSAP with ScrollTrigger, the reduced-motion aware `useMotion` hook, `Reveal`, `StaggerContainer`, and `docs/ANIMATION_GUIDELINES.md`. The infrastructure was extended in Phase 11 and in the later visual rework.

## Phase 4 — Global Layout & Navigation

### Objectives

- Implement global website structure.
- Build header and footer.
- Implement desktop navigation.
- Implement mobile navigation.
- Implement dropdowns.
- Implement a sticky header that stays visible on desktop and mobile. Scroll-aware hide/show behavior is not required.
- Follow the approved navigation in `08-SITEMAP_INFORMATION_ARCHITECTURE.md`: each dropdown parent is a link plus a separate toggle button, with no group labels. Whether the mobile menu is a modal drawer is decided at the Wireframes deliverable of Roadmap Phase 1 (its sub-phase number is not assigned yet).
- Build a minimal Contact page shell at `/contact` (demo contact details, demo notice, and a clear message that the quote form is not available yet), so that Quote CTAs never lead to a broken route. The shell shows no usable-looking form and never a success state (IA-14).

### Deliverables

- Header.
- Footer.
- Desktop navigation.
- Mobile navigation.
- Global layout.
- Minimal Contact page shell.

### Status

Completed. Sticky header, desktop dropdowns (link plus separate toggle), right-side modal mobile drawer (IA-23, decided by the user in this phase), footer, skip link, and the Contact shell. The Contact shell was later replaced by the complete Contact page (Phase 9) and the quote form (Phase 10). The text wordmark was later replaced by the approved Modern Sunrise logo from Figma.

## Phase 5 — Homepage

### Objectives

- Implement the complete homepage.
- Follow approved Figma design.
- Implement all homepage sections.
- Add appropriate animations.
- Ensure responsive behavior.

### Deliverables

- Complete homepage.
- Responsive layouts.
- Homepage animations.

### Status

Completed. Sections follow the approved Figma order. Placeholder imagery used at first (OQ-20) was later replaced by licensed photos listed in `docs/IMAGE_CREDITS.md`.

## Phase 6 — Reusable Marketing Components

### Objectives

- Build reusable marketing sections.
- Standardize content presentation.
- Reduce duplicated implementation.

### Deliverables

- Service cards.
- Feature sections.
- Process sections.
- FAQ sections.
- CTA sections.
- Process / Trust sections (factual, process-oriented; no testimonials, ratings, or review claims).
- Image/text sections.
- Related-content sections.

### Status

Completed. The sections are in `src/components/sections/`.

## Phase 7 — Service Pages

### Objectives

- Build service overview.
- Build reusable service detail template.
- Implement approved service content.
- Implement related-service navigation where the related-service mapping approved in Phase 1B.5 applies. The number of links is not fixed.
- Implement visible breadcrumbs (Home > Services > service name).
- Implement page metadata.

### Deliverables

- Service overview.
- Service detail template.
- All approved service pages.
- Visible breadcrumbs on service detail pages.

### Status

Completed. Services overview and 11 service detail pages from one template, with page metadata, visible breadcrumbs, and related-service links from the approved mapping.

## Phase 8 — Location Pages

### Objectives

- Build location overview.
- Build reusable location detail template.
- Implement unique local content.
- Link each location page only to services explicitly selected in its content data (to the Services Overview if none is selected). A selection does not claim availability. No nearby-location links until geographic relationships are verified.
- Implement visible breadcrumbs (Home > Service Areas > location name).
- Implement page metadata.

### Deliverables

- Service-area overview.
- Location detail template.
- All approved location pages.
- Visible breadcrumbs on location detail pages.

### Status

Completed. Service Areas overview and 8 location pages from one template, with page metadata and visible breadcrumbs. All eight locations are Draft with source Missing, so no local facts are stated. The "unique local content" objective stays open until verified local information exists. Every location page links to `/services` (OQ-07 Option B). No nearby-location links.

## Phase 9 — Supporting Pages

### Objectives

- Implement remaining informational pages.
- Complete supporting navigation.
- Add utility pages.

### Deliverables

- About Us.
- Insurance.
- Contact (complete page; the minimal shell is built in Phase 4 and the quote form in Phase 10).
- Privacy Policy.
- Terms & Conditions.
- HTML Sitemap (`/sitemap`, linking to the other 27 URL routes; separate from `/sitemap.xml`).
- Custom 404 page.

### Status

Completed. All seven deliverables are implemented. Privacy Policy and Terms & Conditions are draft demonstration text. They are not legal advice and have not been legally reviewed.

## Phase 10 — Forms & Business Functionality

### Part A — Demo quote form (MVP)

Objectives:

- Implement the quote-request form as a demonstration-only interaction (see `01-PROJECT_BRIEF_PRD.md`, Section 9).
- Replace the form-unavailable state of the Contact page with the form. Service or location context may be passed to Contact without personal data. The canonical URL stays `/contact`.
- Add client-side and server-side validation (Route Handler or Server Action).
- Implement loading, success, and error states, and duplicate-submission prevention.
- Support the `Other / Not Listed` location option with a City or ZIP Code field.
- Add a honeypot field (Should Have).
- Do not store, log, email, or forward submitted data.

Deliverables:

- Demo quote-request form with validation.
- Submission feedback that states this is a portfolio demonstration.

### Part B — Real email integration (not part of the MVP)

- Integrating an email provider is out of scope for the MVP.
- It starts only after separate user approval, and only if the project scope changes.
- If approved, the PRD, Privacy Policy, and success messaging must be updated first.

### Status

- **Part A:** Completed, except the honeypot field. The demo quote form is on `/contact` with default, validation error, loading, success and submission error states. One validation module is shared by the client and the `/api/quote` Route Handler. The handler only validates and responds. Nothing is stored, logged, emailed or forwarded. The honeypot field (Should Have, OQ-13) is not built.
- **Part B:** Deferred. Out of the MVP scope. Not started.

## Phase 11 — Advanced Animation & Interaction Polish

### Objectives

- Refine animation quality.
- Improve transitions.
- Add advanced scroll interactions where appropriate.
- Review mobile animation behavior.
- Remove unnecessary effects.

### Deliverables

- Refined animations.
- Interaction polish.
- Reduced-motion handling.
- Performance-conscious animation behavior.

### Status

Completed. CSS hero entrance, refined scroll reveals and staggers, and motion-safe hover feedback. A later visual rework added further motion (scroll-linked process line, sticky showcase, ticker, decorative rings, pointer effects). All motion respects reduced motion. See `docs/ANIMATION_GUIDELINES.md`.

## Phase 12 — SEO & Content Optimization

### Objectives

- Complete technical SEO.
- Review metadata.
- Implement structured data.
- Review internal links.
- Review content quality.
- Apply and verify the noindex policy on all 28 URL routes. The mechanism is decided in this phase (IA-22).
- Verify that the XML sitemap lists no noindex URL and that `robots.txt` references `/sitemap.xml` without blocking crawlers.
- Verify canonical URLs (absolute, no query string).

### Deliverables

- SEO metadata.
- Structured data.
- XML sitemap endpoint (lists no noindex URLs).
- Robots configuration (references `/sitemap.xml`; does not block crawlers).
- Noindex policy applied to all 28 URL routes.
- Breadcrumb structured data (visible breadcrumbs are built in Phases 7 and 8).
- SEO content improvements.

### Status

Completed. Central SEO helpers build page metadata, absolute self-referencing canonical URLs and the robots directive. One site-level switch applies `noindex, follow` to all 28 URL routes (IA-22). `robots.txt` allows crawling and references `/sitemap.xml`. The XML sitemap is valid and lists no URL while every page is `noindex`. The form handler sends `X-Robots-Tag: noindex`. Structured data: `WebSite`, `WebPage`, `CollectionPage`, `BreadcrumbList`, `FAQPage`. The site is intentionally not indexable. It is not prepared for search engine indexing.

## Phase 13 — Performance & Responsive Optimization

### Objectives

- Review all responsive layouts.
- Optimize images.
- Optimize client-side JavaScript.
- Review animation performance.
- Improve loading experience.
- Address accessibility issues.

### Deliverables

- Responsive polish.
- Image optimization.
- Performance improvements.
- Accessibility improvements.

### Status

Completed (confirmed by the user). Evidence in the code: AVIF and WebP image formats, responsive `sizes` on photos, a preloaded hero photo at higher quality, an eagerly loaded header logo, statically generated service and location pages, and self-hosted fonts through `next/font`. The responsive and accessibility review itself is not documented in the repository.

## Phase 14 — Final Review & Deployment

### Objectives

- Conduct full manual review.
- Fix visual inconsistencies.
- Fix functional issues.
- Deploy to Vercel.
- Prepare portfolio presentation.

### Deliverables

- Production deployment.
- Updated README.
- Screenshots.
- Portfolio description.
- Project walkthrough.

### Status

In progress.

| Deliverable | Status |
| ----------- | ------ |
| Production deployment | Completed. Live on Vercel at https://autoglass-pro.vercel.app/. |
| Updated README | Completed. |
| Full manual review | Pending. Not documented in the repository. |
| Screenshots | Pending. No screenshots in the repository. |
| Portfolio description | Pending. |
| Project walkthrough | Pending. |

## Phase Completion Rules

A phase is complete only when:

1. All agreed deliverables are implemented.
2. The implementation follows approved documentation.
3. TypeScript typecheck passes.
4. ESLint passes.
5. Production build passes when applicable.
6. Manual browser review is completed where applicable.
7. Remaining limitations are documented.
8. The implementation report is provided.

Do not start the next phase until the user reviews and approves the current phase.
