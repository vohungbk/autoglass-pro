# AutoGlass Pro — Implementation Roadmap

**Project:** AutoGlass Pro  
**Document Version:** 1.1  
**Status:** Updated (Phase 1B.4.1 documentation sync) — awaiting user review

**Change note (v1.1):** Synchronized with `08-SITEMAP_INFORMATION_ARCHITECTURE.md` v0.4. Phase 1 sub-phases are listed. A minimal Contact shell is added to Phase 4. Visible breadcrumbs move to Phases 7 and 8. Phase 12 now covers the noindex policy, sitemap and robots behavior, and breadcrumb structured data. No phase is added or reordered.

---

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

Implemented. Waiting for user review and approval. See `docs/05-PHASE_0_ACCEPTANCE.md` for details.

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

Phase 1 is in progress. It is not complete.

| Sub-phase | Scope                             | Status                                  |
| --------- | --------------------------------- | --------------------------------------- |
| 1A        | Brand Direction Documentation     | Completed. Waiting for user review. Deliverable: `docs/06-BRAND_GUIDELINES.md`. |
| 1B.1      | PRD Review                        | Completed (review report). |
| 1B.2      | PRD Refinement                    | Completed. Updated. Waiting for user review. Deliverable: `docs/01-PROJECT_BRIEF_PRD.md`. |
| 1B.3      | Functional Requirements           | Draft. Not approved. Deliverable: `docs/07-FUNCTIONAL_REQUIREMENTS.md`. |
| 1B.4      | Sitemap & Information Architecture | Draft (v0.4). Not approved as a whole. Deliverable: `docs/08-SITEMAP_INFORMATION_ARCHITECTURE.md`. |
| 1B.4.1    | Documentation Sync                | Completed. PRD, FRD, Technical Spec, and Roadmap updated to match IA v0.4. Waiting for user review. |
| 1B.5      | Service & Location Content Architecture | Not started. Starts only after the FRD is reviewed and approved (IA-20) and the user approves moving on. |

The other Phase 1 objectives and deliverables (SEO Content Strategy, wireframes, initial Figma design direction, homepage section structure) are not started and have no sub-phase number yet.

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
