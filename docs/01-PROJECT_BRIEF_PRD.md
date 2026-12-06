# AutoGlass Pro — Project Brief & PRD

**Project:** AutoGlass Pro  
**Document Version:** 1.2  
**Status:** Updated (Phase 1B.4.1 documentation sync) — awaiting user review  
**Phase:** 1B.2 — PRD Refinement (originally created in Phase 0A); synchronized in Phase 1B.4.1

**Change note (v1.1):** This version applies the decisions approved in Phase 1B.1 (D1–D13). It makes the page inventory, geographic context, content rules, quote-form behavior, and acceptance criteria explicit. Brand identity and technical architecture are unchanged.

**Change note (v1.2):** Synchronized with `08-SITEMAP_INFORMATION_ARCHITECTURE.md` v0.4 (Phase 1B.4.1). It adds the approved routes and slugs (28 URL routes plus the Custom 404), navigation behavior, breadcrumb scope and timing, internal-linking rules, the indexing policy, the HTML Sitemap definition, and the interim Contact state. It corrects outdated Phase 1B.3 references. Product scope is unchanged. The related-service mapping stays deferred to Phase 1B.5.

Related documents:

- `02-TECHNICAL_SPEC.md` — technology and architecture.
- `03-IMPLEMENTATION_ROADMAP.md` — phases.
- `06-BRAND_GUIDELINES.md` — approved brand direction.
- `07-FUNCTIONAL_REQUIREMENTS.md` — functional requirements (draft).
- `08-SITEMAP_INFORMATION_ARCHITECTURE.md` — sitemap and information architecture (draft; source of the route and navigation decisions).

---

## 1. Product Overview

### 1.1 Product Name

AutoGlass Pro

### 1.2 Product Description

AutoGlass Pro is a modern, premium automotive glass service website. It demonstrates the capabilities of a professional automotive glass repair and replacement business.

The website provides information about automotive glass services, service areas, insurance information, and the company's approach.

It focuses on a polished visual experience through modern UI design, carefully crafted animations, responsive layouts, and search-engine-friendly content architecture.

This is an independent portfolio project inspired by modern automotive service websites.

It must use original branding, original written content, and properly licensed or generated visual assets. It must not reproduce another company's identity or copy its website verbatim.

### 1.3 Portfolio Demonstration Status

AutoGlass Pro is **not a real operating business**.

- The website is a portfolio demonstration.
- The business, its contact details, and its offers are fictional.
- The site must identify itself as a portfolio demonstration (see Section 8).
- The brand name and tagline are creative project decisions. Trademark, business registration, and domain availability have not been verified.

### 1.4 Product Vision

Build a visually impressive, production-quality marketing website that demonstrates:

- Advanced frontend development skills.
- Premium visual design.
- Smooth and meaningful animation.
- Reusable component architecture.
- Multi-page website architecture.
- Technical SEO and local SEO implementation.
- Responsive design across devices.
- A functional lead-generation experience (demonstration only, see Section 9).

The final result should be suitable for presentation in a professional full-stack/frontend developer portfolio.

### 1.5 Approved Brand Summary

The approved brand direction is in `06-BRAND_GUIDELINES.md`. In summary:

| Item       | Value                                           |
| ---------- | ----------------------------------------------- |
| Brand name | AutoGlass Pro                                   |
| Tagline    | "Clear Vision. Complete Confidence."            |
| Descriptor | "Professional Automotive Glass Services"        |
| Positioning | Premium Automotive Glass Service               |
| Colors     | Midnight Navy `#101C2C`, Electric Cyan `#19B9E6`, Pure White `#FFFFFF`, Cool Gray `#F3F6F9` (plus secondary colors in the Brand Guidelines) |
| Typography | Manrope (headings, navigation, buttons), Inter (body, forms) |

This PRD does not change the brand.

## 2. Business and Portfolio Goals

Primary goals:

1. Demonstrate the ability to build a complete business marketing website.
2. Create a premium visual experience that differentiates the project from generic templates.
3. Demonstrate reusable architecture for service and location pages.
4. Demonstrate a realistic lead-generation interaction (quote request), clearly labeled as a demonstration.
5. Demonstrate SEO-friendly architecture and content organization.
6. Produce a deployable, maintainable portfolio project.

Secondary goals:

- Establish a reusable foundation for future marketing websites.
- Demonstrate animation implementation without compromising performance.
- Demonstrate strong responsive design and accessibility practices.

## 3. Target Audiences and User Needs

### 3.1 Primary Audience

Homeowners and vehicle owners who need automotive glass services.

Typical needs:

- Windshield repair.
- Windshield replacement.
- Side window replacement.
- Rear glass replacement.
- ADAS calibration.
- Insurance-related information.

### 3.2 Secondary Audience

Potential commercial customers:

- Fleet operators.
- Automotive businesses.
- Rental car companies.
- Commercial vehicle owners.

### 3.3 Visitor Needs

Visitors should be able to:

- Understand available services quickly.
- Find relevant service information.
- Check whether their city is listed as a service location.
- Understand the general service process.
- Request a quote (demonstration).
- Find the demo contact details.
- Find answers to common questions.

## 4. Geographic and Localization Context

The demonstration business uses one consistent context across the whole site.

| Item                | Value                                  |
| ------------------- | -------------------------------------- |
| Country             | United States                          |
| State               | Arizona                                |
| Service region      | Phoenix Metropolitan Area              |
| Language            | English (US)                           |
| Currency            | USD                                    |
| Measurement units   | US customary units                     |

Conventions:

- Use US conventions for addresses, phone formatting, dates, and spelling.
- The site language is English (`lang="en"`).
- The business model is a **mobile auto glass service**. There is no storefront.
- Do not invent or display a real storefront address.
- Do not publish prices unless a later phase approves clearly labeled demonstration pricing. The PRD does not require prices.

### 4.1 Demo Contact Information

These values are demonstration placeholders. They are not real contact channels.

| Item  | Value                          |
| ----- | ------------------------------ |
| Phone | `+1 202-555-0147`              |
| Email | `hello@autoglasspro.example`   |

Rules:

- Phone and email are clickable (`tel:` and `mailto:`) where they appear.
- Where contact details appear prominently (for example the Contact page and footer), the site must make clear that they are demonstration placeholders.
- Do not claim that AutoGlass Pro is a real operating business.
- Do not add other contact channels (chat, social accounts, addresses) without approval.

### 4.2 Service Locations

The MVP has **8 service locations**, all in the Phoenix Metropolitan Area, Arizona, USA:

| #  | Location   |
| -- | ---------- |
| 1  | Phoenix    |
| 2  | Scottsdale |
| 3  | Glendale   |
| 4  | Peoria     |
| 5  | Tempe      |
| 6  | Mesa       |
| 7  | Chandler   |
| 8  | Gilbert    |

Rules:

- The earlier "approximately 19 locations" scope is replaced by these 8 locations.
- Additional locations may be considered in a future scope expansion. They are not part of the current MVP.
- Each location page must provide genuinely distinct, useful content. Do not create thin doorway pages by replacing the city name in shared text.
- Local information must be accurate and must not make unverified claims about the city, response times, or availability.

## 5. Page Inventory

The MVP contains **29 pages in total**: 6 main pages, 11 service detail pages, 8 location detail pages, 2 legal pages, and 2 utility pages. Of these, **28 pages have their own URL** (6 main, 11 service, 8 location, 2 legal, and the HTML Sitemap). The Custom 404 is the 29th page: a template shown for unknown URLs, without its own URL.

| Group            | Page                                               | Count |
| ---------------- | -------------------------------------------------- | ----- |
| Main             | Home                                               | 1     |
| Main             | About Us                                           | 1     |
| Main             | Services Overview                                  | 1     |
| Main             | Service Areas Overview                             | 1     |
| Main             | Insurance Information                              | 1     |
| Main             | Contact Us                                         | 1     |
| Service detail   | 11 service pages (Section 5.1)                     | 11    |
| Location detail  | 8 location pages (Section 4.2)                     | 8     |
| Legal            | Privacy Policy                                     | 1     |
| Legal            | Terms & Conditions                                 | 1     |
| Utility          | HTML Sitemap                                       | 1     |
| Utility          | Custom 404                                         | 1     |
|                  | **Total**                                          | **29** |

The approved URL structure, slugs, navigation, and sitemap are defined in `08-SITEMAP_INFORMATION_ARCHITECTURE.md` (Phase 1B.4). Section 5.3 summarizes the routes.

### 5.1 Service Detail Pages (11)

All 11 service URLs are part of the MVP. Each page has a distinct content intent.

| #  | Service                                      | Page type | Content intent                                                                 |
| -- | -------------------------------------------- | --------- | ------------------------------------------------------------------------------ |
| 1  | Windshield Repair                            | Specific  | Repair of windshield damage where appropriate.                                 |
| 2  | Windshield Replacement                       | Specific  | Replacement of the windshield.                                                 |
| 3  | Auto Glass Repair                            | Overview  | Overview of repair services across vehicle glass types.                        |
| 4  | Auto Glass Replacement                       | Overview  | Overview of vehicle glass replacement services.                                |
| 5  | Car Window Replacement                       | Overview  | Overview of car window replacement, with links to relevant specific services.  |
| 6  | Window Regulator Repair                      | Specific  | Repair of the window lifting mechanism.                                        |
| 7  | Rear Glass Replacement                       | Specific  | Replacement of rear vehicle glass.                                             |
| 8  | Side Window Replacement                      | Specific  | Replacement of side vehicle glass.                                             |
| 9  | ADAS Calibration                             | Specific  | Explanation of calibration related to applicable driver assistance systems.    |
| 10 | Tesla Windshield Repair & Replacement        | Specific  | Service information specifically for Tesla vehicles.                           |
| 11 | RV Windshield Repair & Replacement           | Specific  | Service information for recreational vehicles.                                 |

Service content rules:

- Avoid duplicate or near-duplicate content between service pages.
- Overview pages (#3, #4, #5) must have a distinct purpose from specific pages. They guide visitors to the most relevant specific service through internal links.
- Do not make unsupported technical, safety, warranty, pricing, or compatibility claims.
- Do not imply that every service is available for every vehicle or in every location without qualification.
- Tesla is a trademark of its owner. The Tesla page describes service for Tesla vehicles. It must not imply any affiliation, authorization, or endorsement.

### 5.2 Location Detail Pages (8)

One page for each location in Section 4.2. Each page follows the content rules in Section 4.2 and Section 8.

### 5.3 Routes and Slugs (approved in Phase 1B.4)

| Group    | Count | Routes |
| -------- | ----- | ------ |
| Main     | 6     | `/`, `/services`, `/service-areas`, `/insurance`, `/about`, `/contact` |
| Service  | 11    | `/services/{slug}`: `windshield-repair`, `windshield-replacement`, `auto-glass-repair`, `auto-glass-replacement`, `car-window-replacement`, `window-regulator-repair`, `rear-glass-replacement`, `side-window-replacement`, `adas-calibration`, `tesla-windshield-repair-replacement`, `rv-windshield-repair-replacement` |
| Location | 8     | `/service-areas/{slug}`: `phoenix`, `scottsdale`, `glendale`, `peoria`, `tempe`, `mesa`, `chandler`, `gilbert` |
| Legal    | 2     | `/privacy-policy`, `/terms` |
| Utility  | 1     | `/sitemap` (HTML Sitemap) |
| **URL routes** | **28** | The Custom 404 is one more page without its own URL (29 pages in total). |

Rules:

- URLs are lowercase kebab-case, with no trailing slash except `/`.
- `/services` and `/service-areas` are standalone overview pages. All service pages are siblings under `/services`. All location pages are siblings under `/service-areas`. There are no nested service URLs and no regional hierarchy.
- No combined service-and-city URLs and no additional system routes are created.
- `/sitemap.xml` and `/robots.txt` are technical resources, not pages. The quote form handler is not a page. `/sitemap` (HTML page) and `/sitemap.xml` (XML resource) are different things.
- Page names stay as in Section 5. The navigation label for `/about` is "About"; its page title and H1 are "About Us".

## 6. Functional Scope

### 6.1 Navigation and Layout

- Responsive desktop navigation.
- Mobile navigation.
- Dropdown menus for services and locations.
- Primary navigation order: Services, Service Areas, Insurance, About, Contact. The logo links to Home.
- Desktop dropdowns are simple dropdowns (no mega menu) and have no group labels in the MVP. The parent label is a link to its overview page. A separate toggle button opens and closes the dropdown. One element never does both.
- On mobile, Services and Service Areas are expandable groups. Each group starts with its overview link, followed by the detail links. The menu must be accessible. Whether it is a modal drawer or a non-modal panel is decided at the Wireframes deliverable of Roadmap Phase 1 (its sub-phase number is not assigned yet). A focus trap applies only if the menu is a true modal drawer. After a link is chosen, focus moves to the main content or the page heading.
- Legal pages and the HTML Sitemap are linked from the footer only.
- **Sticky header** that stays accessible while scrolling, on both desktop and mobile. It must be compact and must not obstruct page content or mobile interactions. Scroll-aware hide/show behavior is not required in the MVP.
- Clear contact and quote-request actions in the header.
- Global footer with links to main pages, services, locations, legal pages, and demo contact details.

### 6.2 Service Pages

- Reusable service-page template.
- Service-specific content following Section 5.1.
- Relevant imagery.
- Benefits and service explanations.
- FAQ section.
- Related services where genuinely relevant. The final mapping is decided in Phase 1B.5. A page does not need to show a fixed number of related links.
- Quote-request CTA with the service pre-selected.
- Visible breadcrumb: Home > Services > service name (built with the service pages, Roadmap Phase 7).

### 6.3 Location Pages

- Reusable location-page template.
- Unique, useful content for each of the 8 locations.
- Relevant services, with qualified availability wording.
- Location-specific FAQs.
- Links only to service pages explicitly selected in the location's content data. If none is selected, the page links to the Services Overview. A selection is not a commitment that the service is available.
- No nearby-location links until the geographic relationships are verified.
- Quote-request CTA with the location pre-selected.
- Visible breadcrumb: Home > Service Areas > location name (built with the location pages, Roadmap Phase 8).
- External map link only when location guidance is useful (see Section 6.5).

### 6.4 Content Presentation

- FAQ accordion.
- Service cards.
- Process steps.
- Process-oriented trust sections (see Section 8).
- Related content.
- CTA sections.

Testimonial sections are **not** part of the MVP (see Section 8).

### 6.5 Contact and Maps

- Demo contact information (Section 4.1).
- Clickable phone number and email address.
- Quote-request form (Section 9).
- **External map links only.** Use them only where location guidance is useful. Do not embed Google Maps or another interactive map provider. Do not introduce map API keys or geocoding integrations.

### 6.6 Legal and Utility Pages

- Privacy Policy and Terms & Conditions follow Section 10.
- HTML Sitemap (`/sitemap`) links to the other 27 URL routes, grouped by type. It does not list the Custom 404 and is a separate page from `/sitemap.xml`.
- Custom 404 page offers links back to Home, Services, and Contact.

## 7. Page-Level Requirements

This section lists required content blocks for each page type. It does not define page copy. Detailed behavior will be defined in `07-FUNCTIONAL_REQUIREMENTS.md`.

| Page type                | Required                                                                                  | Optional                                                    | Primary CTA                         | Key internal links                              |
| ------------------------ | ----------------------------------------------------------------------------------------- | ----------------------------------------------------------- | ----------------------------------- | ----------------------------------------------- |
| Home                     | Hero; featured services; service process; service-location summary; final CTA            | Insurance teaser; FAQ preview; quality and safety principles | Get a Quote                         | Services, Service Areas, Insurance, Contact     |
| About Us                 | Brand introduction; four core brand values; how the service works; demonstration notice; CTA | Audience overview (individual and commercial)               | Get a Quote                         | Services, Contact                               |
| Services Overview        | Short introduction; all 11 services as cards; CTA                                         | Grouping by need (repair, replacement, specialty); FAQ      | Get a Quote                         | Each service page, Insurance                    |
| Service Detail           | Hero; breadcrumb; introduction; benefits; process; FAQ; related services (where genuinely relevant; mapping in Phase 1B.5); CTA | Signs you may need this service; location links (contextual only) | Get a Quote (service pre-selected)  | Related services, Services Overview, Insurance, Service Areas |
| Service Areas Overview   | Short introduction; all 8 locations; "my city is not listed" guidance                     | Grouping; location filter (Nice to Have)                    | Get a Quote                         | Each location page, Services, Contact           |
| Location Detail          | Hero; breadcrumb; distinct local introduction; selected services (qualified, not an availability commitment); location FAQs; CTA | Local considerations; external map link | Get a Quote (location pre-selected) | Selected services (or Services Overview), Service Areas |
| Insurance Information    | General explanation of the insurance-related process; steps; FAQ; disclaimer; CTA         | Document preparation checklist                              | Get a Quote / Contact               | Services, Contact                               |
| Contact Us               | Demo contact details; quote form (until the form is built, a clear unavailable state); demonstration notice | Demo hours; FAQ; external map link                          | Submit the quote form               | Services, Insurance, Privacy Policy             |
| Privacy Policy           | Structured sections; demonstration notice; form data handling; last-updated date          | —                                                           | None                                | Contact, Terms                                  |
| Terms & Conditions       | Structured sections; demonstration notice; last-updated date                              | —                                                           | None                                | Contact, Privacy Policy                         |
| HTML Sitemap             | Grouped links to the other 27 URL routes (not the Custom 404)                             | —                                                           | None                                | The other 27 URL routes                         |
| Custom 404               | Clear message; links to Home, Services, Contact                                           | Popular pages                                               | Go to Home                          | Home, Services, Contact                         |

Insurance page rules:

- It provides general information about the insurance-related process only.
- It must not list real insurance partners, promise coverage, or promise claim outcomes.
- It must state that insurance coverage depends on the customer's own policy and insurer.

## 8. Content Rules and Demonstration-Content Restrictions

### 8.1 Demonstration Identification

- The site must clearly identify itself as a portfolio demonstration. The notice must be visible at least on the Contact page, the quote form, the footer, and the legal pages.
- Contact details are demonstration placeholders (Section 4.1).

### 8.2 No Fabricated Social Proof

The MVP must **not** include:

- Fabricated customer testimonials.
- Customer identities.
- Star ratings or review scores.
- Review counts.
- Google review representations or other third-party review representations.

Instead, use factual, process-oriented content, for example:

- Our Service Process.
- What to Expect.
- Quality and Safety Principles.
- Why Choose This Service.

Trust indicators must not imply:

- Real certifications or credentials.
- Partnerships.
- Customer outcomes.
- Business history (for example years in business or number of vehicles serviced).

If demonstration testimonials are considered in a future phase, they must be visibly identified as fictional demonstration content and must not be included in review-related structured data.

### 8.3 General Claims

- Do not invent credentials, certifications, warranties, insurance partnerships, prices, response times, or other unverified business claims.
- Do not make unsupported technical, safety, warranty, pricing, or compatibility claims.
- Do not imply availability for every vehicle or location without qualification.
- Structured data must describe only what the site actually states. It must not represent the demo business as a verified real business.

### 8.4 Content Quality

- All text must be original.
- Avoid duplicated content between pages.
- Location pages must be genuinely distinct (Section 4.2).
- Explain services in language ordinary vehicle owners can understand, following `06-BRAND_GUIDELINES.md`.
- Use descriptive image alt text. Use licensed or generated images only.

## 9. Quote Form Requirements and Behavior

### 9.1 Purpose

The quote form demonstrates a lead-generation interaction. In the MVP it is a **demonstration-only interaction**. It does not deliver information to anyone.

### 9.2 Fields

| Field                       | Requirement | Notes                                                              |
| --------------------------- | ----------- | ------------------------------------------------------------------ |
| Full name                   | Required    |                                                                    |
| Email                       | Conditional | At least one of email or phone is required.                        |
| Phone number                | Conditional | At least one of email or phone is required.                        |
| Service type                | Required    | Chosen from the approved services. Pre-selected from a service page. |
| Service location            | Required    | Chosen from the 8 locations plus `Other / Not Listed`. Pre-selected from a location page. |
| City or ZIP Code            | Conditional | Shown and required only when `Other / Not Listed` is chosen.       |
| Vehicle make                | Required    |                                                                    |
| Vehicle model               | Required    |                                                                    |
| Vehicle year                | Optional    |                                                                    |
| Issue description           | Optional    |                                                                    |
| Preferred contact method    | Optional    | Shown when both email and phone are provided.                      |
| Privacy acknowledgment      | Required    | Checkbox with a link to the Privacy Policy.                        |

Rules:

- Email and phone must **not** both be mandatory. Validation requires at least one valid contact method.
- A provided email or phone must be in a valid format.
- Image attachments and file uploads are **not** included in the MVP.
- The location dropdown includes an `Other / Not Listed` option. When chosen, a City or ZIP Code field appears and is required.
- The value entered for `Other / Not Listed` is used only to validate the request during demo processing. It is not stored.
- Choosing `Other / Not Listed` must not confirm that service is available in that area. The form and the success message must not imply availability.

### 9.3 Behavior

- **Client-side validation** with field-level, plain-language error messages linked to their fields.
- **Server-side validation** using a Next.js Route Handler or Server Action, applying the same rules as the client.
- **Loading state** while a request is processing.
- **Success state** (see Section 9.4).
- **Error state** with a clear message. Entered values are preserved when a submission fails.
- **Duplicate-submission prevention:** repeated submission is blocked while a request is being processed.
- **Honeypot spam protection** is a Should Have. CAPTCHA and rate limiting are not part of the MVP.

### 9.4 Data Handling in the MVP

The server must not retain or forward submitted data:

- Do not store submitted form data in a database, file, log, or persistent storage.
- Do not send emails or forward information to an external service.
- Do not introduce a separate backend service.
- Do not claim that a real business has received the request.
- Do not encourage visitors to submit real personal information.

The success message must clearly explain that this is a portfolio demonstration and that the submitted information has not been sent to a business or stored. Suggested message:

> "This is a portfolio demonstration. Your information has not been sent to a business or stored."

The form must also show a visible notice before submission that it is a demonstration and that real personal information should not be entered.

Real email delivery is deferred to the later phase already defined in the roadmap. Until that phase is approved, the current MVP behavior above applies.

### 9.5 Placement, Context, and Interim State

- The quote form is part of the Contact page (`/contact`). It is not a separate public page.
- A Quote CTA on a service or location page may pass the service or location to the Contact page. Query parameters are acceptable. They never carry personal data. They do not create indexable duplicate pages, and the canonical URL stays `/contact`.
- A minimal Contact page shell is built in Roadmap Phase 4, so Quote CTAs never lead to a broken route. The complete Contact page is built in Phase 9 and the quote form in Phase 10.
- Until the form exists, the Contact page shows the demo contact details, the demonstration notice, and a clear message that the quote form is not available yet. It shows no control that looks like a usable form. It never shows a success state or any message that suggests a request was sent.

## 10. Legal Pages

Privacy Policy and Terms & Conditions must:

- Be original demonstration content.
- Clearly identify the website as a portfolio demonstration.
- Avoid copying legal documents from other websites.
- Avoid pretending to provide legal advice.
- Explain the demonstration form's data handling accurately (Section 9.4).
- Include a last-updated date.

## 11. User Journeys

| # | Journey                                      | Entry point                                  | Main steps                                                                 | Pages involved                                  | Desired outcome                                        |
| - | -------------------------------------------- | -------------------------------------------- | -------------------------------------------------------------------------- | ----------------------------------------------- | ------------------------------------------------------ |
| 1 | Windshield repair quote                      | Home, or a Windshield Repair page            | Read the service summary, choose Get a Quote, complete the form, submit    | Service detail, Contact (form)                  | Sees the clear demonstration confirmation              |
| 2 | Find service in my area                      | Home or Service Areas menu                   | Open Service Areas, choose a city, view services, request a quote          | Service Areas Overview, Location detail         | Knows whether the city is a listed location            |
| 3 | Learn about insurance information            | Insurance menu or a service page link        | Read the general process and FAQ, then go to Contact or quote              | Insurance, Contact                              | Understands the general process and its limits         |
| 4 | Contact directly                             | Header, footer, or Contact page              | Use the phone or email link                                                | Header, footer, Contact                         | The call or email app opens with the demo detail       |
| 5 | Understand a specific service                | Services Overview or a service dropdown      | Open a service, read, view the FAQ, follow related-service links           | Services Overview, Service detail               | Knows which service fits the need                      |

Known friction points to address in design:

- A visitor's city is not in the 8 listed locations. The Service Areas Overview must explain what to do, and the quote form offers `Other / Not Listed` without confirming availability.
- Visitors may not know whether they need repair or replacement. Overview pages must guide them to specific pages.
- Visitors may expect real contact or real insurance outcomes. Demonstration notices and the insurance disclaimer address this.

## 12. Responsive, Accessibility, Animation, SEO, and Performance Requirements

### 12.1 Design Requirements

The visual direction communicates professionalism, trust, reliability, modern automotive service expertise, and premium service quality. The site should not look like a generic automotive template or a generic SaaS website.

Design principles:

1. Strong visual hierarchy.
2. Clear and readable typography.
3. High-quality imagery.
4. Consistent spacing.
5. Purposeful use of whitespace.
6. Consistent component design.
7. Smooth interactions.
8. Responsive layouts.
9. Accessibility-conscious implementation.

The visual identity follows `06-BRAND_GUIDELINES.md`. The design system is defined in Phase 2.

### 12.2 Responsive Design

Support mobile, tablet, desktop, and large desktop screens. Layouts must not scroll horizontally or hide primary actions at any supported size.

### 12.3 Accessibility

**Target: WCAG 2.2 AA.**

Requirements:

- Keyboard navigation for all interactive elements.
- Visible focus indicators.
- Semantic HTML.
- Accessible labels and form errors.
- Accessible navigation and accordions.
- Appropriate color contrast. Evaluation of the approved palette happens in the design-system phase.
- Reduced-motion support.
- Responsive layouts.

### 12.4 Animation

Animation is an important part of the visual identity.

Potential patterns: hero text reveal, image reveal, scroll-triggered section entrance, staggered cards, parallax, scroll-based storytelling, navigation interactions, button hover effects, accordion transitions.

Requirements:

- Avoid excessive animation.
- Avoid unnecessary animation on mobile.
- Support reduced-motion preferences.
- Avoid layout shifts.
- Maintain reasonable rendering performance.
- Prefer transform and opacity animations when appropriate.

Priority:

- Selective reveal and stagger animations are Should Have.
- Parallax and scroll storytelling are Nice to Have.
- **Page transitions are Nice to Have.** They are not a dependency for MVP completion. Any decision about them belongs to the later animation/design phase.

Detailed animation specifications will be defined in a dedicated document.

### 12.5 SEO

Requirements:

- Unique page titles and meta descriptions.
- Canonical URLs: absolute, lowercase, no query string, no trailing slash except `/`.
- Open Graph metadata.
- An XML sitemap endpoint (`/sitemap.xml`) and `robots.txt`, behaving as described in the indexing policy below.
- Semantic HTML and a proper heading hierarchy (one H1 per page).
- Descriptive image alt text.
- Internal linking.
- Breadcrumb navigation (Should Have) on service and location detail pages only. Visible breadcrumbs are built with those pages (Roadmap Phases 7 and 8). Breadcrumb structured data is built in the SEO phase (Roadmap Phase 12) from the same data.
- Structured data where applicable (Should Have). It must follow Section 8.3.
- Service-specific and location-specific content.

**Indexing policy (approved).** AutoGlass Pro is a fictional portfolio demonstration, not a verified operating business.

- All 28 URL routes carry a `noindex` directive. The Custom 404 and the form handler are not indexable and are not listed in any sitemap.
- Canonical URLs do not replace `noindex`.
- The XML sitemap lists no `noindex` URL. The endpoint may exist and be empty.
- `robots.txt` references `/sitemap.xml` and does not use `Disallow` rules that stop crawlers from reading the `noindex` directive.
- Technical SEO is still built to portfolio quality. It does not imply that indexing is wanted.
- How `noindex` is applied is decided in the SEO implementation phase.
- The policy is reassessed only if the project becomes a real, verified business.

Detailed SEO implementation will be defined in the SEO Content Strategy document.

### 12.6 Performance

- Use Next.js image optimization.
- Optimize image formats and dimensions.
- Avoid unnecessary client-side JavaScript.
- Use Server Components by default.
- Lazy-load non-critical content where appropriate.
- Keep animations efficient.
- **No Lighthouse score target is set now.** Lighthouse performance targets will be established in Phase 13, after a baseline measurement.

## 13. Technical Architecture and Constraints

The architecture follows `02-TECHNICAL_SPEC.md` and is unchanged by this PRD.

- Next.js App Router, TypeScript (strict), Tailwind CSS 4, pnpm.
- Service and location pages are static, content-driven pages built from shared templates and centralized content data.
- Server-side form validation uses a Next.js Route Handler or Server Action.
- No separate backend service (no NestJS).
- No database (no PostgreSQL, no Prisma).
- No authentication and no admin dashboard.
- Do not add dependencies or environment variables unless a requirement genuinely needs them.

Maintainability:

- Reusable components.
- Clear separation of concerns.
- Consistent naming conventions.
- Centralized content data.
- Predictable folder structure.

Validation uses typecheck, lint, production build, and manual browser smoke checks. The project has no test suites.

## 14. MVP Prioritization (MoSCoW)

### Must Have

- All approved public pages and page templates (Section 5).
- 11 service detail pages.
- 8 location detail pages.
- Global header (sticky), navigation, and footer.
- Quote form with client and server validation and transparent demonstration behavior.
- SEO fundamentals (metadata, canonical, Open Graph, the indexing policy in Section 12.5, XML sitemap endpoint, robots, semantic HTML).
- Responsive layouts.
- Core accessibility requirements and reduced-motion support.
- Deployment readiness.

### Should Have

- Breadcrumbs on service and location detail pages.
- Appropriate structured data.
- FAQ accordions.
- Related services (mapping decided in Phase 1B.5). Related locations are not included until geographic relationships are verified.
- Process-oriented trust sections.
- Selective reveal and stagger animations.
- Honeypot spam protection.

### Nice to Have

- Parallax.
- Scroll storytelling.
- Page transitions.
- Location filtering.
- Floating mobile call button.
- Lenis smooth scrolling.

### Out of Scope

- Separate backend service.
- Database and persistent form submissions.
- CMS and admin dashboard.
- Authentication and user accounts.
- CRM, booking, payment, and technician tracking.
- Real email delivery in the current MVP.
- Image uploads.
- Embedded maps and geocoding.
- Real review integrations.
- Blog.
- Real insurance partner listings.
- Fabricated testimonials and ratings.

Also out of scope (carried over from the original PRD): customer dashboard, online payment processing, appointment booking, real-time technician tracking, inventory management, native mobile application, multi-language content management.

Locations beyond the 8 approved ones are outside the current MVP.

## 15. Acceptance Criteria

Criteria describe observable outcomes. They will be refined in `07-FUNCTIONAL_REQUIREMENTS.md`.

### 15.1 Page Inventory

- Given the production site, When each of the 28 URL routes in Section 5.3 is opened, Then it loads without error.
- Given the service list, When counted, Then there are exactly 11 service detail pages matching Section 5.1.
- Given the location list, When counted, Then there are exactly 8 location detail pages matching Section 4.2.
- Given an unknown URL, When opened, Then the custom 404 page appears with links to Home, Services, and Contact.

### 15.2 Navigation

- Given any page on desktop or mobile, When the visitor scrolls, Then the compact header remains visible and does not hide content or block interaction.
- Given a desktop visitor, When they focus or hover a dropdown parent, or activate its toggle button, Then dropdown links appear, work, and are reachable by keyboard. The parent label itself links to its overview page.
- Given a mobile visitor, When they open the menu, Then it can be closed with a close control and the Esc key, and keyboard focus is handled according to the menu pattern chosen at the wireframe step (focus is trapped only if the menu is a modal drawer).

### 15.3 Responsive Behavior

- Given viewports of 360px, 768px, 1280px, and 1920px wide, When any page is viewed, Then there is no horizontal scrolling, no clipped text, and the primary CTA remains usable.

### 15.4 Service and Location Templates

- Given a service in the content data, When the site is built, Then its page is generated from the shared template without a separate page file.
- Given a service page, When viewed, Then it shows a breadcrumb, an introduction, benefits, FAQ, related services where genuinely relevant, and a quote CTA.
- Given the three overview service pages (#3, #4, #5), When viewed, Then each links to relevant specific service pages and its content differs from the specific pages.
- Given a location page, When viewed, Then it shows a breadcrumb, distinct local content, qualified service availability, location FAQs, and a quote CTA.
- Given any two location pages, When compared, Then their main content is not the same text with a different city name.

### 15.5 Quote Form

- Given a required field is empty, When the form is submitted, Then an error appears for that field and focus moves to the first error.
- Given neither email nor phone is provided, When submitted, Then a contact-method error appears.
- Given only a valid email, or only a valid phone, is provided with all other required fields valid, When submitted, Then the form is accepted.
- Given both email and phone are provided, When the form is shown, Then the optional preferred-contact-method field is available.
- Given a service or location page, When the quote CTA is used, Then the matching service or location is pre-selected.
- Given the location dropdown, When viewed, Then it lists the 8 locations and `Other / Not Listed`.
- Given `Other / Not Listed` is chosen, When the form updates, Then a City or ZIP Code field appears and is required. When another location is chosen, Then the field is hidden.
- Given `Other / Not Listed` with a valid City or ZIP Code, When submitted, Then the success message does not state or imply that service is available in that area.
- Given the privacy acknowledgment is not checked, When submitted, Then an error appears. The label links to the Privacy Policy.
- Given a request is processing, When the visitor tries to submit again, Then no second submission starts and a loading state is visible.
- Given a valid submission, When it completes, Then the success message states this is a portfolio demonstration and that the information has not been sent to a business or stored.
- Given a failed submission, When the error appears, Then the entered values are still in the form.
- Given a submission, When it is handled, Then nothing is stored, logged, emailed, or forwarded.
- Given the form, When viewed, Then there is no file or image upload field.

### 15.6 Contact Links and Demo Notices

- Given the phone number and email, When activated on a capable device, Then they open the call or email application with `+1 202-555-0147` and `hello@autoglasspro.example`.
- Given the Contact page, quote form, footer, and legal pages, When viewed, Then each identifies the site as a portfolio demonstration.
- Given any page, When viewed, Then no testimonial, customer identity, star rating, review count, certification, partnership, or business-history claim appears.
- Given any map link, When activated, Then it opens externally. No embedded map or map API key exists.

### 15.7 SEO

- Given any public page, When inspected, Then it has a unique title, a unique meta description, a canonical URL, Open Graph metadata, and exactly one H1.
- Given `/sitemap.xml` and `/robots.txt`, When requested, Then both respond, the sitemap lists no `noindex` URL, and `robots.txt` references `/sitemap.xml` without blocking crawlers.
- Given any of the 28 URL routes, When inspected, Then it carries a `noindex` directive, and its canonical URL has no query string.
- Given any structured data, When inspected, Then it contains no review or rating data and no unverified business facts.

### 15.8 Accessibility

- Given keyboard-only use, When moving through any page, Then every link, button, menu, accordion, and form control is reachable, operable, and shows a visible focus indicator.
- Given any form field, When inspected, Then it has an associated label, and errors are announced in text tied to the field.
- Given the operating system reduced-motion setting is on, When pages load, Then large motion effects are disabled or reduced.
- Given the design-system phase, When completed, Then color pairs used for text and controls are evaluated against WCAG 2.2 AA.

### 15.9 Performance and Deployment

- Given the production build, When animations run, Then they cause no visible layout shift.
- Given Phase 13, When the baseline is measured, Then Lighthouse targets are proposed for approval. No score is required before then.
- Given the main branch, When `pnpm typecheck`, `pnpm lint`, and `pnpm build` run, Then all succeed.
- Given deployment to Vercel, When the main routes are opened, Then they load without console errors.

## 16. Success Criteria

The project is successful when:

1. All pages in Section 5 are implemented: 6 main pages, 11 service pages, 8 location pages, 2 legal pages, and 2 utility pages.
2. Desktop and mobile layouts are polished.
3. Service and location pages use reusable templates and distinct content.
4. Animations are consistent and purposeful.
5. The quote form works as a transparent demonstration (Section 9), with no data stored or sent.
6. SEO fundamentals are implemented.
7. The site meets the WCAG 2.2 AA target.
8. All content respects Section 8 (no fabricated claims, reviews, or business details).
9. The website builds and deploys successfully.
10. The project can be presented professionally in a developer portfolio.

## 17. Document Notes

- Items intentionally left to later documents: related-service mapping and content architecture (Phase 1B.5), SEO strategy, wireframes, design system, detailed functional requirements (`07-FUNCTIONAL_REQUIREMENTS.md`), animation guidelines.
- URL structure, slugs, navigation, and the sitemap are defined in `08-SITEMAP_INFORMATION_ARCHITECTURE.md` (Phase 1B.4).
- This PRD does not define page copy.
