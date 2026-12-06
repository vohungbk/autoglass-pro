# AutoGlass Pro — Functional Requirements Document (FRD)

**Project:** AutoGlass Pro  
**Document Version:** 0.4 (draft)  
**Status:** Approved by the user as a whole (v0.4). Open questions that are marked Open or Not approved in Section 18 stay open and are decided in the phase named there.  
**Phase:** 1B.3 — Functional Requirements Specification

---

**Change note (v0.2):** Applies the user's decisions on the open questions (see the status column in Section 18). Main changes: OQ-01 is deferred to a separate Sitemap & IA step; OQ-02 and OQ-03 are approved; field validation limits (OQ-05, OQ-06) are marked as not approved and a per-field review table is added; location pages no longer list all 11 services by default (OQ-07); nearby locations are not implemented until verified (OQ-09); fixed FAQ counts are removed (OQ-17); the demo notice rule is stronger (OQ-19); a transitional CTA rule is added (FR-GLOBAL-050). The PRD and roadmap were not changed.

**Change note (v0.4):** Review fixes. (1) The Contact page now has three explicit states (shell in Phase 4, complete page without form in Phase 9, quote form in Phase 10); FR-CONTACT-001, FR-CONTACT-012, the Section 10 header and Journeys 2, 3, 4 and 5 are aligned to it. (2) The acceptance criteria of FR-GLOBAL-014 and FR-GLOBAL-031 are split into "before Phase 10" and "from Phase 10". (3) FR-LOCATION-017 no longer requires 2 to 4 nearby locations: only verified and approved neighbours are shown, and the section is omitted when there are none. (4) FR-SERVICE-011 separates six required sections from the conditional related-services section. No requirement ID was added or removed.

**Change note (v0.3):** Synchronized with `08-SITEMAP_INFORMATION_ARCHITECTURE.md` v0.4 (Phase 1B.4.1). Routes and slugs are now approved. Dropdown parents are a link plus a separate toggle. Mobile menu focus rules depend on the open modal decision (IA-23). Breadcrumb scope and timing, the HTML Sitemap definition, the global noindex policy, sitemap and robots behavior, canonical rules, the interim Contact state, and the deferral of the related-service mapping are recorded. Existing requirement IDs are kept. New IDs added because no existing ID fits: FR-GLOBAL-026 (responsive footer), FR-GLOBAL-037 (breadcrumb structured data), FR-GLOBAL-051 (indexing policy), FR-CONTACT-012 (Contact before the form exists). This FRD is still a draft.

---

## Table of Contents

1. [Document Information](#1-document-information)
2. [Conventions](#2-conventions)
3. [Pages, Routes, and Shared Terms](#3-pages-routes-and-shared-terms)
4. [Global Application Behavior (FR-GLOBAL)](#4-global-application-behavior-fr-global)
5. [Home Page (FR-HOME)](#5-home-page-fr-home)
6. [About Us Page (FR-ABOUT)](#6-about-us-page-fr-about)
7. [Service Pages (FR-SERVICE)](#7-service-pages-fr-service)
8. [Location Pages (FR-LOCATION)](#8-location-pages-fr-location)
9. [Quote Request Form (FR-FORM)](#9-quote-request-form-fr-form)
10. [Contact Page and Contact Actions (FR-CONTACT)](#10-contact-page-and-contact-actions-fr-contact)
11. [Insurance Page (FR-INSURANCE)](#11-insurance-page-fr-insurance)
12. [Legal Pages (FR-LEGAL)](#12-legal-pages-fr-legal)
13. [Accessibility and Responsive Behavior (FR-ACCESSIBILITY)](#13-accessibility-and-responsive-behavior-fr-accessibility)
14. [Animation and Interaction Behavior (FR-INTERACTION)](#14-animation-and-interaction-behavior-fr-interaction)
15. [User Journeys](#15-user-journeys)
16. [Out of Scope](#16-out-of-scope)
17. [Architecture Alignment](#17-architecture-alignment)
18. [Open Questions and Decisions Required](#18-open-questions-and-decisions-required)
19. [Documentation Inconsistencies Found](#19-documentation-inconsistencies-found)

---

## 1. Document Information

| Item             | Value                                                                                   |
| ---------------- | --------------------------------------------------------------------------------------- |
| Purpose          | Turn the approved PRD into specific, verifiable functional requirements.                |
| Source of truth  | `01-PROJECT_BRIEF_PRD.md` v1.1 (product scope and approved decisions D1–D13).           |
| Also based on    | `02-TECHNICAL_SPEC.md`, `03-IMPLEMENTATION_ROADMAP.md`, `04-CLAUDE.md`, `06-BRAND_GUIDELINES.md`, `08-SITEMAP_INFORMATION_ARCHITECTURE.md` (v0.4) |
| Audience         | Developers, designers, content writers, and reviewers.                                  |
| Out of this document | Page copy, visual design, source code, component design, URL/sitemap design, SEO strategy. |

This document describes **expected behavior**. It does not prescribe components, libraries, or code.

### 1.1 Preliminary Review Result

- The PRD in the repository is version 1.1. It contains decisions D1–D13 and the later approved additions (`Other / Not Listed` location option; Phase 6 and Phase 10 roadmap sync).
- The PRD header still says "waiting for user review". This FRD treats the PRD content as the working source of truth because the user has continued the work on top of it.
- Items that the PRD does not decide are **not** decided here. They are listed in Section 18 as open questions.
- Requirements marked `FRD proposal` in the Source column define details that the PRD does not specify (for example exact field limits). They need approval together with Section 18.

## 2. Conventions

### 2.1 Requirement Format

Every requirement has the same fields.

| Field               | Meaning                                              |
| ------------------- | ---------------------------------------------------- |
| ID                  | Unique identifier, `FR-<AREA>-<NNN>`                 |
| Name                | Short name                                           |
| Description         | Expected behavior                                    |
| Priority            | Must / Should / Could                                |
| Source              | PRD section, approved decision, or `FRD proposal`    |
| Acceptance Criteria | Observable conditions that define completion         |

### 2.2 Priority Mapping

| FRD priority | PRD (MoSCoW) mapping |
| ------------ | -------------------- |
| Must         | Must Have            |
| Should       | Should Have          |
| Could        | Nice to Have         |

### 2.3 ID Areas

`FR-GLOBAL`, `FR-HOME`, `FR-ABOUT`, `FR-SERVICE`, `FR-LOCATION`, `FR-FORM`, `FR-CONTACT`, `FR-INSURANCE`, `FR-LEGAL`, `FR-ACCESSIBILITY`, `FR-INTERACTION`.

`FR-ABOUT` is added to the requested list so that the About page has its own requirements. Service and location overview pages are covered in `FR-SERVICE` and `FR-LOCATION`. The 404 page, sitemap page, and basic SEO behavior are covered in `FR-GLOBAL`.

### 2.4 Content Rules That Apply to Every Requirement

- No fabricated testimonials, customer identities, star ratings, review counts, or review-site references.
- No invented certifications, credentials, partnerships, warranties, prices, response times, years in business, or customer outcomes.
- No claim that service is available for every vehicle or in every location without qualification.
- The site never claims that AutoGlass Pro is a real operating business.

## 3. Pages, Routes, and Shared Terms

### 3.1 Page Inventory (29 pages, from PRD Section 5)

| Group           | Pages                                                                                          | Count |
| --------------- | ---------------------------------------------------------------------------------------------- | ----- |
| Main            | Home, About Us, Services Overview, Service Areas Overview, Insurance Information, Contact Us   | 6     |
| Service detail  | 11 services (Section 7.3)                                                                      | 11    |
| Location detail | Phoenix, Scottsdale, Glendale, Peoria, Tempe, Mesa, Chandler, Gilbert                          | 8     |
| Legal           | Privacy Policy, Terms & Conditions                                                             | 2     |
| Utility         | HTML Sitemap, Custom 404                                                                       | 2     |

The PRD names the legal page "Terms & Conditions". This FRD uses that name.

Of the 29 pages, 28 have their own URL (6 main, 11 service, 8 location, 2 legal, and the HTML Sitemap). The Custom 404 is a template without its own URL.

### 3.2 Routes

The routes below are approved in `08-SITEMAP_INFORMATION_ARCHITECTURE.md` v0.4 (IA-01 to IA-04). That document is still a draft as a whole. URLs are lowercase kebab-case, with no trailing slash except `/`.

| Page                    | Route                        |
| ----------------------- | ---------------------------- |
| Home                    | `/`                          |
| About Us                | `/about`                     |
| Services Overview       | `/services`                  |
| Service detail          | `/services/{slug}`           |
| Service Areas Overview  | `/service-areas`             |
| Location detail         | `/service-areas/{slug}`      |
| Insurance Information   | `/insurance`                 |
| Contact Us              | `/contact`                   |
| Privacy Policy          | `/privacy-policy`            |
| Terms & Conditions      | `/terms`                     |
| HTML Sitemap            | `/sitemap`                   |
| Custom 404              | no URL; served for unknown routes |

Service slugs: `windshield-repair`, `windshield-replacement`, `auto-glass-repair`, `auto-glass-replacement`, `car-window-replacement`, `window-regulator-repair`, `rear-glass-replacement`, `side-window-replacement`, `adas-calibration`, `tesla-windshield-repair-replacement`, `rv-windshield-repair-replacement`.

Location slugs: `phoenix`, `scottsdale`, `glendale`, `peoria`, `tempe`, `mesa`, `chandler`, `gilbert`.

`/sitemap.xml` and `/robots.txt` are technical resources, not pages. The quote form handler is not a page. `/sitemap` (HTML page) and `/sitemap.xml` (XML resource) are different things.

### 3.3 Shared Terms

| Term                  | Meaning                                                                                   |
| --------------------- | ----------------------------------------------------------------------------------------- |
| Demo notice           | Visible text that says the site is a portfolio demonstration and that contact details are placeholders. |
| Quote CTA             | A "Get a Quote" action that leads the visitor to the quote form.                          |
| Quote form            | The demonstration quote request form on the Contact page (Section 9).                     |
| Overview service page | Services #3, #4, and #5. They guide visitors to specific service pages.                   |
| Specific service page | Services #1, #2, #6, #7, #8, #9, #10, and #11.                                            |
| Listed location       | One of the 8 approved locations.                                                          |
| Demo contact details  | Phone `+1 202-555-0147` and email `hello@autoglasspro.example`.                           |

---

## 4. Global Application Behavior (FR-GLOBAL)

### 4.1 Header and Navigation

| ID | Name | Description | Priority | Source | Acceptance Criteria |
| -- | ---- | ----------- | -------- | ------ | ------------------- |
| FR-GLOBAL-001 | Global header | Every page, including the 404 page, shows the same header with the logo or wordmark, primary navigation, the primary quote CTA, and a phone action. | Must | PRD 6.1 | Open each of the 29 pages: the header is present with the same items in the same order. |
| FR-GLOBAL-002 | Logo link | The logo or wordmark links to the home page. A logo image, if used, has the alt text "AutoGlass Pro". The visible name is "AutoGlass Pro". | Must | PRD 6.1; FRD proposal (see OQ-10) | Activating the logo from any page except Home loads `/`. On Home, activating it keeps the visitor on Home and scrolls to the top. The accessible name is "AutoGlass Pro". |
| FR-GLOBAL-003 | Sticky header | The header stays at the top of the viewport while the page scrolls, on desktop and mobile. It is compact. It does not hide or reappear based on scroll direction. | Must | PRD 6.1, D10 | Scroll down and up on desktop and mobile widths: the header stays visible at the same position and size at all times. The header never changes visibility on scroll. |
| FR-GLOBAL-004 | Header does not block content | The sticky header never covers focused elements, in-page anchor targets, or page content that a visitor tries to reach. | Must | PRD 6.1, D10; WCAG 2.2 (2.4.11) | Tab through a long page: a focused element is never fully hidden behind the header. Follow an in-page anchor link: the target heading is visible below the header. |
| FR-GLOBAL-005 | Primary navigation items | The primary navigation contains: Services (dropdown), Service Areas (dropdown), Insurance, About, and Contact. Home is reached through the logo. The navigation label is "About"; the page title and H1 stay "About Us". | Must | PRD 6.1; approved (OQ-02, IA-05) | The five items appear on desktop in the stated order and in the mobile menu. Each leads to its page. |
| FR-GLOBAL-006 | Services dropdown | The Services item opens a dropdown with a link to the Services Overview and links to all 11 service pages. The list is flat, in PRD order, with no group labels, headings, or dividers (IA-06). | Must | PRD 6.1 | Open the dropdown: 12 links appear (1 overview and 11 services). Each loads the correct page. |
| FR-GLOBAL-007 | Service Areas dropdown | The Service Areas item opens a dropdown with a link to the Service Areas Overview and links to all 8 location pages. The list is flat, in PRD order, with no group labels, headings, or dividers (IA-06). | Must | PRD 6.1 | Open the dropdown: 9 links appear (1 overview and 8 locations). Each loads the correct page. |
| FR-GLOBAL-008 | Desktop dropdown interaction | On desktop, each dropdown parent is made of two separate elements: a link to its overview page and a toggle button that opens and closes the dropdown. The link never acts as a toggle and the toggle never navigates. The toggle has an accessible name (for example "Show services menu") and reports its expanded state. A dropdown may also open on pointer hover or keyboard focus of the parent. It closes on Esc, on moving the pointer away, and when focus leaves it. | Must | PRD 6.1; IA-07 | With a mouse, hover opens and leaving closes. With a keyboard, the link and the toggle are separate focus stops: Enter on the link loads the overview page, Enter or Space on the toggle opens the dropdown, Tab moves through the links, and Esc closes it and returns focus to the toggle button. |
| FR-GLOBAL-009 | Dropdown without hover | Dropdowns work on touch devices that have a wide viewport and no hover. | Should | PRD 8; FRD proposal | On a touch device at desktop width, a tap on the toggle button opens the dropdown, a tap on the parent link loads the overview page, and a tap outside closes the dropdown. |
| FR-GLOBAL-010 | Mobile menu | Below the desktop breakpoint, a menu button opens a mobile navigation panel with the same items as the desktop navigation. Services and Service Areas expand in place. Each expandable item has a toggle button that reports its expanded or collapsed state. Each group starts with its overview link ("All services" or "All service areas"), followed by the detail links as a flat list with no group labels (IA-06, IA-07). | Must | PRD 6.1 | At 360px width, the button opens the panel. All five items and all 21 dropdown links (12 service links and 9 location links) are reachable. |
| FR-GLOBAL-011 | Mobile menu control | The menu button has an accessible name and a state (expanded or collapsed). The panel closes with the close button, the Esc key, and after a link is chosen. | Must | PRD 6.1, 8; WCAG 2.2 | The button reports expanded state. Each of the three actions closes the panel. The first two return focus to the menu button. After a link is chosen, the new page loads and focus moves to its main content or its H1, not to the menu button. |
| FR-GLOBAL-012 | Mobile menu focus and scroll | Focus and scroll handling depend on the mobile menu pattern, which is not decided yet (IA-23, open). The decision is made at the Wireframes deliverable of Roadmap Phase 1 (its sub-phase number is not assigned yet). If the menu is a modal drawer (it covers the page and blocks what is behind it): focus stays inside it while open, the page behind is inert and does not scroll, and Esc closes it. If it is a non-modal panel: focus is not trapped, the page behind stays usable, and no scroll lock applies. A focus trap is applied only for a true modal drawer. | Must | PRD 6.1; IA-23 (open) | Modal drawer: Tab and Shift+Tab cycle only inside the panel, and scrolling gestures do not move the page behind. Non-modal panel: focus can leave the panel in the normal order, and the panel closes with Esc and returns focus to the menu button. In both cases a keyboard user always has a way to close the menu. |
| FR-GLOBAL-013 | Current page indication | The navigation item for the current section is visually and programmatically marked as current. | Should | PRD 8; FRD proposal | On `/services/[slug]` the Services item is marked current and exposes the current state to assistive technology. |
| FR-GLOBAL-014 | Header quote CTA | The header contains one primary "Get a Quote" CTA. It leads to the quote form (FR-FORM-001) or, before the form is built, to the Contact page shell (FR-GLOBAL-050). On mobile it stays visible without opening the menu. | Must | PRD 6.1 | On every page at 360px and 1280px width, the CTA is visible in the header without opening the menu. On every page at 360px and 1280px width, the CTA is visible in the header without opening the menu. Before Phase 10: activating it opens `/contact` with the "form not available yet" message and no form. From Phase 10: activating it opens the quote form. | | Header phone action | The header contains a phone action that uses the demo phone number as a `tel:` link. On narrow screens it may show an icon with an accessible name instead of the number. | Must | PRD 6.1, D3 | The link target is `tel:+12025550147`. At 360px it remains reachable and has an accessible name that includes the number. |
| FR-GLOBAL-016 | Skip link | The first focusable element on every page is a "Skip to main content" link that moves focus to the main content. | Must | PRD 8 | Press Tab once on page load: the skip link appears. Activating it moves focus to the main content. |

### 4.2 Footer

| ID | Name | Description | Priority | Source | Acceptance Criteria |
| -- | ---- | ----------- | -------- | ------ | ------------------- |
| FR-GLOBAL-020 | Global footer | Every page shows the same footer. | Must | PRD 6.1 | Open each of the 29 pages: the footer is present. |
| FR-GLOBAL-021 | Footer navigation | The footer contains links to the main pages, all 11 services, all 8 locations, Privacy Policy, Terms & Conditions, and the HTML Sitemap. | Must | PRD 6.1, 6.6 | The footer contains 6 main-page links, 11 service links, 8 location links, and 3 links for Privacy Policy, Terms & Conditions, and HTML Sitemap. Every link loads the correct page. |
| FR-GLOBAL-022 | Footer brand block | The footer shows the brand name, the tagline "Clear Vision. Complete Confidence.", and the descriptor "Professional Automotive Glass Services". | Should | Brand Guidelines 3 | The three strings appear exactly as written. |
| FR-GLOBAL-023 | Footer contact details | The footer shows the demo phone number and demo email as `tel:` and `mailto:` links. | Must | PRD 4.1, 6.1 | The links use `tel:+12025550147` and `mailto:hello@autoglasspro.example`. |
| FR-GLOBAL-024 | Footer demo notice | The footer shows the demo notice next to the contact details. | Must | PRD 4.1, 8.1 | On every page the footer contains text that says the site is a portfolio demonstration and the contact details are placeholders. |
| FR-GLOBAL-025 | No unapproved footer content | The footer does not show a street address, social media links, certification badges, review badges, or a newsletter form. | Must | PRD 4.1, 8.2 | The footer contains none of these items. |
| FR-GLOBAL-026 | Responsive footer layout | The 19 service and location links are real links in the page content and do not depend on a script. Services and Service Areas are separate groups, each with its own heading, in the same order as the dropdowns. At 320 to 360px the groups stack in one column with no horizontal scrolling and enough spacing to tap. Tablet and desktop may use several columns. Collapsing is not required; if a group is collapsed, it follows the toggle rules of the mobile menu. The demo phone, demo email, and demo notice stay visible together at every size. Visual order and keyboard order match. | Must | IA v0.4 Section 9.1 (new ID: no existing requirement covers the responsive footer) | At 360px the footer has no horizontal scrolling and all 19 links are reachable. With scripts disabled all links are present. Keyboard order matches visual order. |

### 4.3 CTAs, Links, and Breadcrumbs

| ID | Name | Description | Priority | Source | Acceptance Criteria |
| -- | ---- | ----------- | -------- | ------ | ------------------- |
| FR-GLOBAL-030 | CTA hierarchy | Each page has one primary CTA, as listed in PRD Section 7. "Get a Quote" is the primary CTA on most pages. A phone action is the secondary CTA. A page does not show two competing primary CTAs in the same section. | Must | PRD 7 | For each page type, the primary CTA matches the PRD table. No section shows two primary-styled CTAs. |
| FR-GLOBAL-031 | Quote CTA destination | From Phase 10, every Quote CTA leads to the single quote form on the Contact page. Before Phase 10 it leads to `/contact` (FR-GLOBAL-050). A Quote CTA on a service page passes the service. A Quote CTA on a location page passes the location. The service or location may be passed as a query parameter on the Contact URL. It never carries personal data, and the canonical URL of the Contact page stays `/contact` without query parameters. | Must | PRD 6.2, 6.3, 7; approved (OQ-03, IA-16) | Before Phase 10: activating the CTA on `Windshield Repair` opens `/contact` with the "form not available yet" message, and no form or pre-selection exists (FR-GLOBAL-050). From Phase 10: it opens the Contact page at the form with `Windshield Repair` pre-selected (FR-FORM-003); the same applies to a location CTA and the location (FR-LOCATION-018). |
| FR-GLOBAL-032 | Internal links | Internal links open in the same tab. No internal link leads to a missing page. | Must | PRD 7 | A link check over all 29 pages finds no broken internal link. |
| FR-GLOBAL-033 | External links | External links (map links) open in a new tab, use `noopener noreferrer`, and have visible text or an accessible name that says they open an external site. `tel:` and `mailto:` links are not treated as external links. | Must | PRD 6.5, D11 | Activating a map link opens a new tab and does not give the new page access to the original page. The link announces that it is external. |
| FR-GLOBAL-034 | Link text | Link text describes the destination. Phrases such as "click here" and "read more" alone are not used. | Should | PRD 8 | Reviewing all links finds no link whose text has no destination meaning. Cards with a "Learn more" label also include the service name in the accessible name. |
| FR-GLOBAL-035 | Breadcrumbs | Service detail pages and location detail pages show a breadcrumb trail: Home > Services > [Service], and Home > Service Areas > [Location]. Each earlier level is a link. The current page is plain text and marked as current. The trail is a navigation region with a clear accessible name, uses page names, and stays visible on mobile (labels may wrap, with no horizontal overflow). No other page shows a breadcrumb (not Home, overview pages, About, Insurance, Contact, legal pages, HTML Sitemap, or the 404). Visible breadcrumbs are built with the service and location templates (Roadmap Phases 7 and 8). | Should | PRD 14 (Should Have); approved for these pages (OQ-16, IA-08) | Open a service page: the trail has three levels with the first two as links. Open a location page: the trail has three levels with the first two as links. No other page shows a trail. |
| FR-GLOBAL-036 | Return-to-home behavior | Home is reachable from every page by the logo, the first breadcrumb level (where shown), and the footer. | Must | PRD 6.6 | From every page, one activation of the logo loads Home. |
| FR-GLOBAL-037 | Breadcrumb structured data | Breadcrumb structured data is built in the SEO phase (Roadmap Phase 12). It is generated from the same source data as the visible trail and only for pages that show a visible breadcrumb (service and location detail pages). It is accurate and does not make a page indexable. | Should | IA-08; IA v0.4 Section 13.4 (new ID: no existing requirement covers structured data for breadcrumbs) | On a service or location page the structured data matches the visible trail. No other page has breadcrumb structured data. |

### 4.4 Utility Pages, States, and Basic SEO Behavior

| ID | Name | Description | Priority | Source | Acceptance Criteria |
| -- | ---- | ----------- | -------- | ------ | ------------------- |
| FR-GLOBAL-040 | Custom 404 page | An unknown URL shows a custom page inside the normal header and footer. It has one H1 with a clear message, and links to Home, Services, and Contact. It returns an HTTP 404 status. It is not indexable and is not listed in any sitemap. | Must | PRD 6.6, 15.1 | Request a URL that does not exist: the page shows the message and three links, and the response status is 404. |
| FR-GLOBAL-041 | Unknown slugs | A service or location URL with an unknown slug shows the same custom 404 page. | Must | PRD 15.1 | Open `/services/not-a-service` and `/service-areas/not-a-city`: both show the 404 page with status 404. |
| FR-GLOBAL-042 | HTML Sitemap page | The HTML Sitemap at `/sitemap` links to the other 27 URL routes in groups: Main (including Home), Services, Locations, Legal. It does not list itself or the Custom 404. Every entry is a working link. The list uses the same content data as the site navigation, so it does not drift. It is a separate page from the XML sitemap `/sitemap.xml`. | Must | PRD 6.6; IA v0.4 Section 14.4 | The page links to the other 27 URL routes (6 main, 11 services, 8 locations, 2 legal). No route is missing, the 404 is not listed, and every link loads. Adding a service to the content data adds it to the page after a rebuild. |
| FR-GLOBAL-043 | Page metadata | Every public page has a unique title, a unique meta description, a self-referencing canonical URL, Open Graph metadata, and exactly one H1. Headings do not skip levels. The canonical URL is absolute (built from the public base URL), lowercase, without a query string, and without a trailing slash except `/`. Overview pages and detail pages never share a canonical URL. | Must | PRD 12.5, 15.7; IA-12 | Inspect each page: titles are unique across the site, descriptions are unique, one canonical and Open Graph tags exist, one H1 exists. Canonical URLs follow the stated form, also when the page is opened with query parameters. |
| FR-GLOBAL-044 | XML sitemap and robots | `/sitemap.xml` may exist as a technical resource, but it lists no `noindex` URL (an empty valid sitemap is acceptable). `/robots.txt` exists, references `/sitemap.xml` using the public base URL, and does not use `Disallow` rules that stop crawlers from reaching pages and reading `noindex`. | Must | PRD 12.5, 15.7; IA-13, IA-21 | Request both: both respond with valid content. The sitemap lists none of the 28 URL routes. `robots.txt` references `/sitemap.xml` and contains no `Disallow: /`. |
| FR-GLOBAL-045 | Image alt text | Meaningful images have descriptive alt text. Decorative images have empty alt text. | Must | PRD 8.4, 12.5 | Inspect all images: none lacks an `alt` attribute and decorative ones have `alt=""`. |
| FR-GLOBAL-046 | Demo notice on key pages | The demo notice is visible on the Contact page, next to the quote form, in the footer, and on both legal pages. | Must | PRD 8.1 | Each of these locations contains the notice text. |
| FR-GLOBAL-047 | Route error state | If a page fails unexpectedly, the visitor sees a simple error page with the site header and footer, a short message, and links to Home and Contact. It shows no technical details. | Should | FRD proposal | Force an unexpected error in a test build: the error page appears with the two links and no stack trace. |
| FR-GLOBAL-048 | Empty related content | A related-services or nearby-locations section that has no items is not shown. No empty heading appears. | Should | FRD proposal | A page with no related items shows no related section and no empty heading. |
| FR-GLOBAL-049 | No JavaScript-only reading | All page content, navigation links, and contact links are present in the server-rendered HTML. Only interactive behavior (menu, dropdowns, form states, animation) depends on JavaScript. | Should | Tech Spec 2.2 | With scripts disabled, all text and links are still readable and reachable. |
| FR-GLOBAL-050 | Transitional CTA behavior | At every stage of development, a Quote CTA never leads to an error page, a missing page, or a form that does not work. From Phase 4 a minimal Contact shell exists (IA-14): it shows the demo contact details, the demo notice, and a clear message that the quote form is not available yet. Until the form is built, every Quote CTA leads to `/contact`. The shell shows no control that looks like a usable form and never shows a success state or a message that suggests a request was sent. | Must | PRD 6.1; OQ-14; IA-14 | In each build before the form exists, activating every Quote CTA on every page reaches `/contact` with the unavailable message. No CTA returns a 404 or leads to a form that cannot be submitted. No success state is shown. |
| FR-GLOBAL-051 | Indexing policy | Every one of the 28 URL routes carries a `noindex` directive. The Custom 404 and the quote form handler are not indexable and are not listed in any sitemap. The site keeps portfolio-quality technical SEO (metadata, canonical URLs, headings, accurate structured data) without implying that indexing is wanted. How `noindex` is applied is decided in the SEO implementation phase (IA-22, open). Indexing is reassessed only if AutoGlass Pro becomes a real, verified business. `noindex` is a directive that search engines may honor on their next fetch. It does not guarantee immediate removal. | Must | IA-13 (approved); new ID: no existing requirement covers the indexing policy | Inspect each of the 28 URL routes: a `noindex` directive is present. The 404 response and form handler responses are not indexable. No sitemap lists any of them. |

---

## 5. Home Page (FR-HOME)

**Purpose:** Introduce AutoGlass Pro, explain what it does, and lead visitors to a service, a location, or the quote form.  
**Visitor needs:** Understand the services quickly; see how the process works; check whether their city is listed; start a quote.  
**Primary CTA:** Get a Quote. **Secondary CTA:** phone action.

| ID | Name | Description | Priority | Source | Acceptance Criteria |
| -- | ---- | ----------- | -------- | ------ | ------------------- |
| FR-HOME-001 | Hero | The first section has one H1, a short supporting text, the primary Quote CTA, and the phone action. The brand tagline "Clear Vision. Complete Confidence." is shown on the page. The hero may show an approved image. | Must | PRD 7; Brand Guidelines 3 | The page has exactly one H1. The hero has two actions with correct targets. The tagline text matches exactly. |
| FR-HOME-002 | Featured services | A section lists featured services as cards. Each card shows the service name and a short description and links to that service page. The section also links to the Services Overview. | Must | PRD 7 | Every card links to the correct service page. The section has a link to `/services`. The number of featured cards is not fixed. No card links to a missing page. |
| FR-HOME-003 | Service process | A section explains the service process in ordered steps. It describes the steps of the visitor journey and the service in general terms. It does not promise times, prices, or results. | Must | PRD 7, 8.2 | The steps are in an ordered list. No step contains a time promise, price, or guarantee. |
| FR-HOME-004 | Location summary | A section lists the 8 locations as links and links to the Service Areas Overview. Text is clear that these are the listed locations and does not state or imply that service exists elsewhere. | Must | PRD 7, 4.2 | Eight location links and one overview link exist. The text does not say or imply that service exists outside the 8 locations. |
| FR-HOME-005 | Final CTA | The last content section before the footer has the primary Quote CTA and the phone action. | Must | PRD 7 | The section exists on Home and both actions work. |
| FR-HOME-006 | Insurance teaser | A short section links to the Insurance page. It uses general wording only. | Should | PRD 7 | The section links to `/insurance`. It contains no partner names, no coverage promise, and no billing claim. |
| FR-HOME-007 | FAQ preview | A small FAQ accordion shows general questions. Each item follows FR-ACCESSIBILITY-040. | Should | PRD 7, 14 | The accordion works with mouse, keyboard, and touch. Answers contain no unsupported claims. |
| FR-HOME-008 | Quality and safety principles | A section states quality and safety principles as intentions in neutral language. It does not state certifications, standards compliance, or guarantees. | Should | PRD 8.2, Brand Guidelines 4 | The section contains no certification name, warranty term, or compliance claim. |
| FR-HOME-009 | No social proof | The Home page contains no testimonial, customer identity, star rating, review count, or business-history claim. | Must | PRD 8.2, D5 | Search the page content: none of these items exist. |
| FR-HOME-010 | Responsive Home | The Home sections stack in one column on mobile, with the primary CTA visible without scrolling horizontally. | Must | PRD 12.2 | At 360px, no horizontal scrolling; the hero CTA is visible in the first screen of content. |

---

## 6. About Us Page (FR-ABOUT)

**Purpose:** Explain the brand and how the service works, and state the demonstration status.  
**Visitor needs:** Understand who AutoGlass Pro is and what it values.  
**Primary CTA:** Get a Quote.

| ID | Name | Description | Priority | Source | Acceptance Criteria |
| -- | ---- | ----------- | -------- | ------ | ------------------- |
| FR-ABOUT-001 | Brand introduction | The page has an H1 and an introduction based on the approved brand description. | Must | PRD 7; Brand Guidelines 4 | One H1 exists. The introduction does not state founding year, team size, or history. |
| FR-ABOUT-002 | Core values | The four approved values are shown: Professional Service, Customer Confidence, Convenient Experience, Automotive Expertise. | Must | PRD 7; Brand Guidelines 4 | All four names appear exactly as written. |
| FR-ABOUT-003 | How the service works | The page explains the mobile service model in general terms: the business is described as a mobile service with no storefront. | Must | PRD 7; D3 | The text says the service is mobile. No street address appears. |
| FR-ABOUT-004 | Demonstration notice | The page states that the site is a portfolio demonstration. | Must | PRD 1.3, 8.1 | The notice text is visible on the page. |
| FR-ABOUT-005 | CTA and links | The page ends with the Quote CTA and links to Services and Contact. | Must | PRD 7 | The three links work. |
| FR-ABOUT-006 | No unsupported company claims | The page does not name team members, awards, certifications, partners, or customer numbers. | Must | PRD 8.2 | Review the page content: none of these appear. |

---

## 7. Service Pages (FR-SERVICE)

### 7.1 Services Overview

**Purpose:** Present all 11 services and help visitors pick the right one.  
**Visitor needs:** Find the service that matches their problem.  
**Primary CTA:** Get a Quote.

| ID | Name | Description | Priority | Source | Acceptance Criteria |
| -- | ---- | ----------- | -------- | ------ | ------------------- |
| FR-SERVICE-001 | Service cards | The page shows 11 service cards. Each card has the service name, a short description of that service's distinct purpose, and a link to its page. | Must | PRD 7, 5.1 | Eleven cards exist. Each links to the correct page. No two descriptions are identical. |
| FR-SERVICE-002 | Guidance to the right service | The page includes short guidance that helps visitors choose between repair and replacement and between overview and specific pages. It links to the specific pages. | Must | PRD 5.1, 7 | The guidance links to at least the pages for services #1, #2, #6, #7, and #8. |
| FR-SERVICE-003 | Grouping | Cards may be grouped by need (repair, replacement, specialty). If grouping is used, every service appears in exactly one group. | Could | PRD 7 (optional) | If grouping exists, the sum of cards across groups is 11 with no duplicates. |
| FR-SERVICE-004 | Overview CTA and links | The page has the Quote CTA and a link to the Insurance page. | Must | PRD 7 | Both links work. |

### 7.2 Service Detail Template

All 11 service pages share one template and are built from content data. The template provides structure only. Each page must have distinct content (Section 7.3).

| ID | Name | Description | Priority | Source | Acceptance Criteria |
| -- | ---- | ----------- | -------- | ------ | ------------------- |
| FR-SERVICE-010 | Data-driven pages | Adding or editing a service in the content data creates or changes its page without adding a page file for that service. | Must | PRD 15.4; Tech Spec 4 | Add a test entry to the content data: after a build, its page exists. (Verified manually, no tests are added to the project.) |
| FR-SERVICE-011 | Required sections | Each service page has six required sections: a hero with the H1 and a short summary, an introduction, benefits or key points, a process section, a FAQ, and a Quote CTA. A seventh section, related services, is conditional: it appears only where genuinely relevant links exist (FR-SERVICE-014). No link is created to fill the template. | Must | PRD 6.2, 7 | Each of the 11 pages contains the six required sections. A page shows the related-services section only when it has at least one relevant link from the approved mapping, and omits it otherwise (FR-GLOBAL-048). No page is required to have related services. |
| FR-SERVICE-012 | Distinct content | The introduction, key points, and FAQ of each service page are written for that service. They are not the same text with a changed title. | Must | PRD 5.1, D4 | A reviewer compares any two service pages: main text is not shared, apart from a short common process or disclaimer. |
| FR-SERVICE-013 | Overview pages guide | Pages #3, #4, and #5 each link to the relevant specific service pages and explain which specific page fits which need. The set of relevant pages is decided in Phase 1B.5 (Section 7.3 is an unapproved draft). | Must | PRD 5.1, 15.4 | Each overview page links to the relevant specific pages and explains which one fits which need. |
| FR-SERVICE-014 | Related services | A page shows related service links, chosen from the content data, when genuinely relevant links exist. It does not need a fixed number of links (an earlier draft said 2 to 4; that count is not required). A page never lists itself. The actual mapping is not approved and is decided in Phase 1B.5 (IA-10). | Must | PRD 6.2; IA-10 (deferred) | No page lists itself. Related links come from the approved mapping once it exists. A page with no relevant link shows no related section (FR-GLOBAL-048). |
| FR-SERVICE-015 | Quote CTA with service | The page's Quote CTA passes the page's service to the form. | Must | PRD 6.2, 9.2 | Activating the CTA on any service page opens the form with that service selected. |
| FR-SERVICE-016 | Service to location navigation | Each service page links to the Service Areas Overview. It may also link to listed locations where the page context and content support it (contextual only, never required; IA-09). It states that availability depends on the vehicle and the location and is not guaranteed. | Must | PRD 6.2, D4 | A link to `/service-areas` exists. The qualification text is present. No page claims availability at every location. |
| FR-SERVICE-017 | Insurance link | Each service page links to the Insurance page where insurance is relevant. | Should | PRD 7 | Link exists on pages where the content mentions insurance. |
| FR-SERVICE-018 | FAQ | The FAQ is an accordion that follows FR-ACCESSIBILITY-040. Each service has FAQ items specific to that service. | Should | PRD 6.2, 14 | Each page has at least one FAQ item specific to that service. The number of items is not fixed. Items are not repeated across pages. |
| FR-SERVICE-019 | No unsupported claims | Service pages contain no prices, warranty terms, time promises, certifications, compatibility guarantees, or safety guarantees. | Must | PRD 5.1, 8.3 | Review all 11 pages: none of these appear. Statements about repair or replacement suitability are qualified (for example "depends on the damage and the vehicle"). |
| FR-SERVICE-020 | Imagery | Each page may show a relevant image with proper alt text. Images are licensed or generated. | Should | PRD 6.2, 8.4 | Each image has alt text. No image is copied from another site. |
| FR-SERVICE-021 | Breadcrumb and metadata | Each page has breadcrumbs (FR-GLOBAL-035) and unique metadata (FR-GLOBAL-043). | Should | PRD 12.5 | Both exist on each service page. |
| FR-SERVICE-022 | Responsive layout | Sections stack in a single column on mobile. The Quote CTA is reachable without opening the menu. | Must | PRD 12.2 | At 360px there is no horizontal scrolling; the header CTA is visible. |

### 7.3 Distinct Content Intent and Initial Related Links

The table sets the content intent for each service. The last column is an **unapproved first draft and is not adopted**. The final related-service mapping is decided in Phase 1B.5 (IA-10). No link in that column is final.

| # | Service | Type | Distinct content focus | Draft related links (not approved) |
| - | ------- | ---- | ---------------------- | ---------------------- |
| 1 | Windshield Repair | Specific | Windshield damage that may be repairable, how repair differs from replacement, and that a technician decides case by case. | Windshield Replacement (2), Auto Glass Repair (3) |
| 2 | Windshield Replacement | Specific | When a windshield is replaced, the general replacement steps, and a note that some vehicles have driver assistance features. | Windshield Repair (1), Auto Glass Replacement (4), ADAS Calibration (9), Tesla (10) |
| 3 | Auto Glass Repair | Overview | Which vehicle glass types and problems repair may apply to, and where to go for each. | Windshield Repair (1), Window Regulator Repair (6), Auto Glass Replacement (4) |
| 4 | Auto Glass Replacement | Overview | Which vehicle glass types can be replaced and where to go for each. | Windshield Replacement (2), Rear Glass Replacement (7), Side Window Replacement (8), Car Window Replacement (5) |
| 5 | Car Window Replacement | Overview | Replacement of car windows in general, with routing to side, rear, and mechanism-related pages. | Side Window Replacement (8), Rear Glass Replacement (7), Window Regulator Repair (6), Auto Glass Replacement (4) |
| 6 | Window Regulator Repair | Specific | The window lifting mechanism, general signs of a problem, and how this differs from replacing the glass. | Side Window Replacement (8), Car Window Replacement (5), Auto Glass Repair (3) |
| 7 | Rear Glass Replacement | Specific | Rear vehicle glass and general considerations that apply to it. | Side Window Replacement (8), Auto Glass Replacement (4), Car Window Replacement (5) |
| 8 | Side Window Replacement | Specific | Side vehicle glass and general considerations that apply to it. | Rear Glass Replacement (7), Window Regulator Repair (6), Car Window Replacement (5) |
| 9 | ADAS Calibration | Specific | What driver assistance systems are in plain language, and why calibration may be relevant for some vehicles after glass work. The text is qualified by vehicle. | Windshield Replacement (2), Tesla (10), Auto Glass Replacement (4) |
| 10 | Tesla Windshield Repair & Replacement | Specific | Information for Tesla vehicles specifically. It states no affiliation with or endorsement by Tesla. | Windshield Replacement (2), ADAS Calibration (9), Windshield Repair (1) |
| 11 | RV Windshield Repair & Replacement | Specific | Information for recreational vehicles, noting that vehicle size and type vary and availability is qualified. | Windshield Replacement (2), Windshield Repair (1), Auto Glass Replacement (4) |

Rules for all services (from PRD 5.1):

- Content must be factual, original, and general. It must not state technical specifications, safety performance, or compatibility that has not been verified.
- Overview pages must not repeat the full content of the specific pages they link to.
- The Tesla page uses the name only to describe the vehicle. It must not suggest authorization or partnership.

---

## 8. Location Pages (FR-LOCATION)

### 8.1 Service Areas Overview

**Purpose:** Show the 8 listed locations and explain what to do if the visitor's city is not listed.  
**Visitor needs:** Check whether their city is listed.  
**Primary CTA:** Get a Quote.

| ID | Name | Description | Priority | Source | Acceptance Criteria |
| -- | ---- | ----------- | -------- | ------ | ------------------- |
| FR-LOCATION-001 | Location list | The page shows the 8 locations as links: Phoenix, Scottsdale, Glendale, Peoria, Tempe, Mesa, Chandler, Gilbert. No other city is listed. | Must | PRD 4.2, D1 | Eight location links exist and each loads the right page. No other city name appears as a listed location. |
| FR-LOCATION-002 | Region statement | The page states that all locations are in the Phoenix Metropolitan Area, Arizona. | Must | PRD 4 | The statement is visible and names Arizona. |
| FR-LOCATION-003 | City not listed guidance | The page explains what a visitor can do if their city is not listed: use the quote form option `Other / Not Listed` or the Contact page. It does not say or imply that service is available there. | Must | PRD 7, 11 | The guidance links to the form. The text contains no availability promise. |
| FR-LOCATION-004 | Overview CTA and links | The page has the Quote CTA and a link to Services. | Must | PRD 7 | Both work. |
| FR-LOCATION-005 | No search or filter in MVP | The page has no search box and no filter. Filtering is a Could requirement. | Must | PRD 14 | The page has no search or filter control unless FR-LOCATION-006 is approved and built. |
| FR-LOCATION-006 | Location filter | A simple filter over the 8 locations, if approved later. | Could | PRD 14 (Nice to Have) | Not required for MVP. If built, it works with a keyboard and states the result count. |

### 8.2 Location Detail Template

All 8 location pages share one template and are built from content data. The content on each page must be genuinely different.

| ID | Name | Description | Priority | Source | Acceptance Criteria |
| -- | ---- | ----------- | -------- | ------ | ------------------- |
| FR-LOCATION-010 | Data-driven pages | Adding or editing a location in the content data creates or changes its page without adding a page file. | Must | PRD 15.4 | Add a test entry to the content data: after a build, its page exists. (Verified manually.) |
| FR-LOCATION-011 | Required sections | Each location page has: a hero with the H1 naming the location, a distinct local introduction, a services section (FR-LOCATION-014 and 015), a location-specific FAQ, and a Quote CTA. A nearby-locations section is added only after OQ-09 is resolved (FR-LOCATION-017). | Must | PRD 6.3, 7 | Each of the 8 pages contains all five sections. |
| FR-LOCATION-012 | Genuinely distinct content | The introduction, FAQ, and local context differ meaningfully between locations. A page that only swaps the city name does not pass. | Must | PRD 4.2, D1 | A reviewer compares any two location pages: the main text and FAQ items are not the same sentences with a changed city name. |
| FR-LOCATION-013 | Local context is verifiable | Local information (for example named areas or general driving context) is limited to facts that can be verified from public sources. It does not claim response times, coverage promises, or business presence. | Must | PRD 4.2, 8.3 | Every local fact has a source noted in the content review. No unsupported claim exists. |
| FR-LOCATION-014 | Qualified service availability | The services section does not list all 11 services by default, so it does not present every service as available at every location. It lists only services that the content data explicitly selects for that location. It states that availability depends on the vehicle and the request. The rule for choosing services per location is still open (OQ-07). A selected service is relevant information, not a commitment: the section uses no headings, labels, checkmarks, badges, or phrasing that confirm availability (for example "Available in {city}" or "We serve {city}"). | Must | PRD 5.1, 6.3 | The qualification text appears on each location page. No heading, label, or visual cue confirms availability. |
| FR-LOCATION-015 | Service links | The services section links to the relevant service pages. | Must | PRD 6.3 | Every link loads the right page. If no service is selected for a location, the section links to the Services Overview instead of listing services. |
| FR-LOCATION-016 | Location FAQ | Each location page has its own FAQ accordion that follows FR-ACCESSIBILITY-040. FAQ items are not reused across locations. | Must | PRD 6.3 | Each page has at least one FAQ item specific to that location. The number of items is not fixed. No FAQ item is repeated word for word on another location page. |
| FR-LOCATION-017 | Nearby locations | Not implemented until the geographic relationships between the 8 locations are verified and approved (OQ-09). Until then, no nearby-locations section appears. After approval, a page shows only the nearby listed locations that are verified and approved, as links, never to itself. There is no required number of links. A page with no verified neighbour shows no nearby-locations section. | Should | PRD 14 (related locations); see OQ-09 | Before approval, no nearby-locations section appears on any page. After approval, each link on a page is to a verified, approved neighbour that is a listed location, and none is to the page itself. A page without such a neighbour has no section. |
| FR-LOCATION-018 | Quote CTA with location | The CTA passes the page's location to the form. | Must | PRD 6.3, 9.2 | Before Phase 10: the CTA on a location page opens `/contact` with the "form not available yet" message (FR-GLOBAL-050). From Phase 10: it opens the form with that location selected. |
| FR-LOCATION-019 | External map link | A location page may include one external map link for that city. It opens in a new tab (FR-GLOBAL-033). No map is embedded and no map API key is used. | Could | PRD 6.5, D11 | If present, the link opens an external site. The page has no embedded map. |
| FR-LOCATION-020 | Breadcrumb and metadata | Each page has breadcrumbs and unique metadata with the location name. | Should | PRD 12.5 | Both exist on every location page. |
| FR-LOCATION-021 | Responsive layout | Sections stack in a single column on mobile. | Must | PRD 12.2 | At 360px, no horizontal scrolling. |

---

## 9. Quote Request Form (FR-FORM)

The quote form is a **portfolio demonstration only**. It lives on the Contact page. No submitted data is stored, logged, emailed, or forwarded.

### 9.1 Placement and Entry

| ID | Name | Description | Priority | Source | Acceptance Criteria |
| -- | ---- | ----------- | -------- | ------ | ------------------- |
| FR-FORM-001 | Form location | There is exactly one quote form on the whole site. It is on the Contact page, in a section with a heading and an anchor so that Quote CTAs can lead directly to it. | Must | PRD 7, 6.5; approved (OQ-03) | Activating any Quote CTA lands on the form with its heading visible below the sticky header. |
| FR-FORM-002 | Demo notice before submission | Before the first field, the form shows a notice that this is a portfolio demonstration and that visitors should not enter real personal information. The notice is easy to notice: it is not hidden in a tooltip, a collapsed section, or small print, and it cannot be dismissed before submission. Its wording must not suggest that the request will be sent to or received by a business. It may be repeated above the submit button. | Must | PRD 9.4, D7 | The notice appears before the first field without any interaction, is visible at 360px and 1280px width, cannot be dismissed, and contains no wording that suggests a real business receives the request. |
| FR-FORM-003 | Pre-selection | A Quote CTA from a service page pre-selects the service. A Quote CTA from a location page pre-selects the location. Unknown or invalid values are ignored. The visitor can change a pre-selected value. The context carries no personal data and does not change the canonical URL of the Contact page (IA-16). | Must | PRD 6.2, 6.3, 15.5 | Open the form from `Windshield Repair`: that service is selected. Open it with an unknown service value: nothing is selected and no error shows. The visitor can change the value. |
| FR-FORM-004 | No personal data in the URL | Submitting the form never places field values in the page URL. | Must | PRD 9.4 | After submission, the URL contains no entered value. |

### 9.2 Fields

All labels are visible text and are associated with their controls. Required fields are marked in text (for example "Required"), not by color alone. Limits below are `FRD proposal` values. **They are not approved.** Each field rule and its reason must be reviewed (OQ-05, OQ-06) using the review table at the end of this section. Validation limits must not be implemented until they are approved.

| ID | Name | Description | Priority | Source | Acceptance Criteria |
| -- | ---- | ----------- | -------- | ------ | ------------------- |
| FR-FORM-010 | Full name | Single-line text, required. After trimming spaces, 2 to 80 characters. | Must | PRD 9.2; limits: FRD proposal | An empty value or a single character is rejected. A 2-character name is accepted. 81 characters is rejected. |
| FR-FORM-011 | Email | Email-type input, conditional. If filled, it must be a valid email address of at most 254 characters. | Must | PRD 9.2 | `name@example.com` is accepted. `name@` and `name` are rejected. |
| FR-FORM-012 | Phone | Telephone-type input, conditional. If filled, it must be a valid US phone number. Common formats are accepted (for example `2025550100`, `202-555-0100`, `(202) 555-0100`, `+1 202-555-0100`). | Must | PRD 9.2, D2; format: FRD proposal | The four example formats are accepted. `12345` and `abc` are rejected. |
| FR-FORM-013 | Contact method rule | At least one of email or phone must be provided and valid. Both are not required. If a field is filled, it must be valid even when the other field is valid. | Must | PRD 9.2, D6; second rule: FRD proposal (OQ-06) | Only a valid email: accepted. Only a valid phone: accepted. Neither: rejected with FR-FORM-040. Valid email and invalid phone: rejected on the phone field. |
| FR-FORM-014 | Service type | Required dropdown. Options are the approved services (see OQ-04). The first option is a prompt such as "Select a service" that is not a valid value. | Must | PRD 9.2 | Submitting with the prompt selected is rejected. Each real option is accepted. |
| FR-FORM-015 | Service location | Required dropdown. Options are the 8 listed locations followed by `Other / Not Listed`. The first option is a prompt that is not a valid value. | Must | PRD 9.2, D1; approved addition | The dropdown lists 9 selectable options in the stated order. The prompt is rejected. |
| FR-FORM-016 | City or ZIP Code | Text input shown only when `Other / Not Listed` is selected. Required while shown. It accepts either a 5-digit ZIP code (optionally ZIP+4) or a city name of 2 to 60 letters, spaces, hyphens, apostrophes, or periods. It is hidden and ignored when another location is selected. | Must | PRD 9.2, 15.5; format: FRD proposal | Select `Other / Not Listed`: the field appears and is required. `85001` and `Flagstaff` are accepted. An empty value is rejected. Select a listed location: the field is not shown and its value is not submitted. |
| FR-FORM-017 | Vehicle make | Single-line text, required, 2 to 40 characters after trimming. | Must | PRD 9.2; limits: FRD proposal (OQ-05) | Empty is rejected. `Ford` is accepted. |
| FR-FORM-018 | Vehicle model | Single-line text, required, 1 to 40 characters after trimming. | Must | PRD 9.2; limits: FRD proposal (OQ-05) | Empty is rejected. `F-150` is accepted. |
| FR-FORM-019 | Vehicle year | Optional. If filled, it must be a 4-digit year between 1900 and the next calendar year. | Must | PRD 9.2; range: FRD proposal | Empty is accepted. `2021` is accepted. `21` and `3000` are rejected. |
| FR-FORM-020 | Issue description | Optional multi-line text of up to 1,000 characters. A character count is shown. | Must | PRD 9.2; limit: FRD proposal | 1,000 characters is accepted. 1,001 is rejected with a message. |
| FR-FORM-021 | Preferred contact method | Optional choice (Email or Phone). It is shown only when both a valid email and a valid phone are entered. If it is hidden, its value is ignored. | Must | PRD 9.2, D6 | With only one contact method the choice is hidden. With both, it appears. |
| FR-FORM-022 | Privacy acknowledgment | Required checkbox. Its label states that the visitor has read the Privacy Policy and understands this is a portfolio demonstration. The label contains a link to the Privacy Policy that opens the policy page. | Must | PRD 9.2 | Submitting unchecked is rejected. The link loads the Privacy Policy. |
| FR-FORM-023 | No upload fields | The form has no file or image upload control. | Must | PRD 9.2, D8 | The form contains no file input. |
| FR-FORM-024 | Honeypot field | The form has one hidden field that real visitors cannot see or reach with a keyboard. If it is filled, the server treats the request as spam, retains nothing, and returns the same neutral response. | Should | PRD 9.3, 14 | A request with the hidden field filled is not processed further and nothing is stored. Keyboard users never land on the field. See OQ-13. |

Field rule review table (for user review; none of these rules is approved yet):

| Field | Proposed rule | Reason | Question for review |
| ----- | ------------- | ------ | ------------------- |
| Full name | Required, 2 to 80 characters after trimming | Blocks empty and one-letter values. 80 characters fits long names. | Is 2 too strict for a one-letter or very short name? Is a maximum needed at all? |
| Email | Valid format, at most 254 characters | 254 is the standard maximum email length. | Is a format check enough, or should a stricter check apply? |
| Phone | Valid US number, common formats accepted | The demo business is in the United States (PRD 4). | Should non-US numbers be rejected? |
| Email or phone | At least one valid; a filled field must be valid (OQ-06) | PRD requires one valid method. Rejecting a wrong value avoids silently dropping it. | Should an invalid value in the second field be ignored when the first is valid? |
| Service type | Required selection | Core data for any quote. | Which options appear (OQ-04)? |
| Service location | Required selection with `Other / Not Listed` | Approved in PRD. | None. |
| City or ZIP Code | Required with `Other / Not Listed`; 5-digit ZIP (optional ZIP+4) or city name of 2 to 60 characters | Checks that something usable was entered. | Is a ZIP-only or city-only rule better? What characters are allowed? |
| Vehicle make | Required, 2 to 40 characters | Keeps free text short. | Should make be a fixed list? A list adds data to maintain. |
| Vehicle model | Required, 1 to 40 characters | Models can be very short (for example "3"). | Same as make. |
| Vehicle year | Optional; 4 digits from 1900 to next calendar year | Rejects typing mistakes. | Is 1900 a sensible lower limit? |
| Issue description | Optional, up to 1,000 characters | Keeps the demo input small. | Is 1,000 the right limit? Is a counter wanted? |
| Preferred contact method | Optional; shown when both email and phone are valid | Approved in PRD (D6). | None. |
| Privacy acknowledgment | Required checkbox | Approved in PRD. | None. |

### 9.3 Validation Behavior

| ID | Name | Description | Priority | Source | Acceptance Criteria |
| -- | ---- | ----------- | -------- | ------ | ------------------- |
| FR-FORM-030 | Client validation timing | A field is validated when the visitor leaves it after typing, and again on submit. After a field shows an error, it is re-checked as the visitor types and the error clears as soon as the value is valid. | Must | PRD 9.3 | Type an invalid email and leave the field: an error appears. Fix it: the error clears without leaving the field again. |
| FR-FORM-031 | Submit with errors | When the visitor submits with errors, the form is not sent. Every invalid field shows its message. Keyboard focus moves to the first invalid field. | Must | PRD 15.5 | Submit an empty form: all required fields show errors and focus is on the first invalid field. |
| FR-FORM-032 | Server validation | The server applies the same rules as the client and does not trust client results. It returns field-level errors for invalid input. | Must | PRD 9.3, D7 | Send a request that bypasses the client with invalid values: the response lists errors for each invalid field and no success is returned. |
| FR-FORM-033 | Server errors shown | Field errors returned by the server are shown on the matching fields in the same way as client errors. | Must | PRD 9.3 | After a server rejection, the fields show their messages and focus moves to the first invalid field. |
| FR-FORM-034 | Input cleaning | The server trims leading and trailing spaces and rejects values over the limits. It does not execute or render submitted text as markup. | Must | PRD 9.3; FRD proposal | A value containing `<script>` is treated as plain text and is never rendered as HTML anywhere. |
| FR-FORM-035 | Field messages | Field-level messages use the texts in the table below, or approved variants. They name the problem and the fix in plain language. | Must | PRD 9.3; texts: FRD proposal | Each invalid case shows the stated text. |
| FR-FORM-036 | Required-field marking | Required fields are marked in text and the form explains the marking once near the top. | Must | PRD 8 | The explanation exists and each required field shows the marking. |

Field-level and form-level message texts (proposal):

| Case | Message |
| ---- | ------- |
| Name empty or too short | "Enter your full name." |
| Email invalid | "Enter a valid email address, like name@example.com." |
| Phone invalid | "Enter a valid US phone number, like 202-555-0100." |
| Neither email nor phone (FR-FORM-040) | "Enter an email address or a phone number." |
| Service not selected | "Select a service." |
| Location not selected | "Select a service location." |
| City or ZIP empty or invalid | "Enter a city or a 5-digit ZIP code." |
| Make empty | "Enter your vehicle make." |
| Model empty | "Enter your vehicle model." |
| Year invalid | "Enter a 4-digit year, like 2021." |
| Description too long | "Keep your description to 1,000 characters or fewer." |
| Privacy unchecked | "Confirm that you have read the Privacy Policy." |

| ID | Name | Description | Priority | Source | Acceptance Criteria |
| -- | ---- | ----------- | -------- | ------ | ------------------- |
| FR-FORM-040 | Contact-method error placement | When neither contact method is given, the message from the table is shown once, attached to both the email and phone fields (for example as the shared description of both), and the email field receives focus first. | Must | PRD 15.5 | Submit with both empty: one message appears for the pair, and focus is on the email field. |

### 9.4 States

| ID | Name | Description | Priority | Source | Acceptance Criteria |
| -- | ---- | ----------- | -------- | ------ | ------------------- |
| FR-FORM-050 | Loading state | While a submission is processing, the submit button shows a loading label (for example "Submitting…"), is not usable, and the fields cannot be changed. The state is announced to assistive technology. | Must | PRD 9.3 | Submit a valid form: the button label changes, repeated activation does nothing, and a screen reader announces the state. |
| FR-FORM-051 | Duplicate-submission prevention | A second submission cannot start while one is processing. This includes double-clicks and pressing Enter repeatedly. | Must | PRD 9.3, 15.5 | Double-click the button and press Enter twice quickly: exactly one request is sent. |
| FR-FORM-052 | Success state | After a valid submission, the form is replaced by a success message that contains exactly this sentence: "This is a portfolio demonstration. Your information has not been sent to a business or stored." The message may add neutral text, such as a link back to Services. It must not say that a business received the request, that someone will contact the visitor, or that service is available. | Must | PRD 9.4, D7 | The success message contains the exact sentence. It contains no promise of contact, response time, or availability. |
| FR-FORM-053 | Success for Other / Not Listed | When the location was `Other / Not Listed`, the success message is the same and does not state or imply that service is available in that city or ZIP code. | Must | PRD 9.4; approved addition | Submit with `Other / Not Listed` and `85001`: the message contains no availability statement. |
| FR-FORM-054 | Success focus and announcement | When the success message appears, keyboard focus moves to it (for example to its heading) and it is announced to assistive technology. | Must | PRD 8; WCAG 2.2 | After submit, focus is on the success message and a screen reader reads it. |
| FR-FORM-055 | Reset after success | The success state offers an action to start a new demo request. The entered values are cleared after success. | Should | FRD proposal | Activating the action shows an empty form. No earlier value remains in any field. |
| FR-FORM-056 | Failure state | If the request fails (server error or lost connection), the form stays visible with all entered values kept. A form-level message appears at the top of the form: "Something went wrong. Your information has not been sent anywhere. Please try again." The submit button becomes usable again. | Must | PRD 9.3, D7 | Simulate a failure: all values remain, the message appears, and the visitor can submit again. |
| FR-FORM-057 | Failure announcement and focus | The form-level failure message is announced to assistive technology and receives keyboard focus. | Must | PRD 8 | A screen reader reads the message when it appears. |
| FR-FORM-058 | Validation failure keeps values | When validation fails (client or server), all entered values stay in the form. | Must | PRD 9.3 | After a validation failure, no field is cleared. |
| FR-FORM-059 | Server-side rejected request | A request with an unsupported method or an invalid body shape receives a safe error response that does not echo submitted values. | Should | FRD proposal | A malformed request returns an error response with no submitted data in it. |

### 9.5 Data Handling

| ID | Name | Description | Priority | Source | Acceptance Criteria |
| -- | ---- | ----------- | -------- | ------ | ------------------- |
| FR-FORM-070 | No storage | The server does not store submitted data in a database, file, cache, cookie, or any persistent storage. The client does not keep submitted data in local storage or session storage. | Must | PRD 9.4, D7 | A code and runtime review finds no write of submitted values anywhere. |
| FR-FORM-071 | No logging of values | No submitted field value is written to application logs, including in error handling and debugging output. | Must | PRD 9.4; request wording | Review shows no logging of the request body or any field value. |
| FR-FORM-072 | No email and no forwarding | The server does not send email and does not call an external service with submitted data. | Must | PRD 9.4, D7 | A review finds no outbound call that contains submitted data and no email code. |
| FR-FORM-073 | No false claims | No text near or after the form says that a business received, will review, or will respond to the request. | Must | PRD 9.4 | Search the Contact page and form states: no such claim exists. |
| FR-FORM-074 | No extra environment variables | The demo form needs no new environment variables or dependencies beyond those approved in the Technical Spec for the form phase. | Must | PRD 13 | The form works without any new environment variable. |
| FR-FORM-075 | Real email is out of scope | Real email delivery is not part of the MVP. It needs a separate approval and updates to the PRD, Privacy Policy, and success messaging first. | Must | PRD 9.4; Roadmap Phase 10 Part B | No email feature exists in the MVP. |

### 9.6 Keyboard and Accessibility Behavior of the Form

| ID | Name | Description | Priority | Source | Acceptance Criteria |
| -- | ---- | ----------- | -------- | ------ | ------------------- |
| FR-FORM-080 | Keyboard operation | Every control is reachable and usable by keyboard in a logical order that matches the visual order. The form submits with Enter on the submit button and with Space on it. | Must | PRD 12.3 | Complete and submit the whole form using only the keyboard. |
| FR-FORM-081 | Error association | Each error message is linked to its field so assistive technology reads it with the field. An invalid field is marked as invalid. | Must | PRD 12.3 | A screen reader announces the error when the invalid field is focused. |
| FR-FORM-082 | Error summary announcement | When submit finds errors, the number of errors is announced (for example "3 errors in the form"). | Should | PRD 12.3; FRD proposal | A screen reader announces the count on a failed submit. |
| FR-FORM-083 | Input hints | Fields use appropriate input types and autocomplete hints for name, email, and phone so devices can help fill them. The vehicle and description fields do not use sensitive autocomplete. | Should | WCAG 2.2; FRD proposal | A mobile keyboard shows the email keypad and the phone keypad for the matching fields. |
| FR-FORM-084 | Touch targets | All controls, including the checkbox and the dropdowns, have a touch target of at least 24 by 24 CSS pixels. Important controls aim for 44 by 44 (design preference). | Must | WCAG 2.2 (2.5.8) | Measure each control: none is smaller. |
| FR-FORM-085 | Reduced motion in form | Form transitions (for example showing the City or ZIP field) respect the reduced-motion preference. | Must | PRD 12.4 | With reduced motion on, the field appears without animated movement. |

---

## 10. Contact Page and Contact Actions (FR-CONTACT)

**Purpose:** Give the demo contact details and, from Phase 10, host the quote form.  
**Visitor needs:** Reach the business directly or request a quote.  
**Primary CTA:** From Phase 10: submit the quote form. Before Phase 10 there is no form, and the visitor's action is the phone or email link (FR-CONTACT-003, 004).

**Contact page states** (the form is built only in Phase 10):

| Phase | Contact behavior |
| ----- | ---------------- |
| Phase 4 | Contact shell: demo contact details, demo notice, "form not available yet" message. No form. |
| Phase 9 | Complete Contact page: all other content and links of this section. The form is still not available, with the same message. |
| Phase 10 | The quote form is built and replaces the unavailable message (FR-FORM). |

| ID | Name | Description | Priority | Source | Acceptance Criteria |
| -- | ---- | ----------- | -------- | ------ | ------------------- |
| FR-CONTACT-001 | Page structure | The Contact page has one H1, the demo contact details, the demo notice, and a quote form section. The quote form section holds the quote form from Phase 10 (FR-FORM-001). Before Phase 10 it holds the "form not available yet" message instead (FR-CONTACT-012), and no form. | Must | PRD 7 | From Phase 10: the H1, the contact details, the quote form, and the notice are present, in that order or an approved order. Before Phase 10: the H1, the contact details, the notice, and the unavailable message are present, and no form control is shown. |
| FR-CONTACT-002 | Demo contact details | The page shows the phone `+1 202-555-0147` and the email `hello@autoglasspro.example`. No other phone, email, street address, or social account appears. | Must | PRD 4.1, D3 | The page shows exactly these two details and no street address. |
| FR-CONTACT-003 | Phone link | The phone is a `tel:` link with the target `tel:+12025550147`. The visible text is `+1 202-555-0147`. | Must | PRD 4.1, 15.6 | The link target and text match. On a phone, activating it opens the dialer with the number. |
| FR-CONTACT-004 | Email link | The email is a `mailto:` link with the target `mailto:hello@autoglasspro.example`. The visible text is `hello@autoglasspro.example`. | Must | PRD 4.1, 15.6 | The link target and text match. Activating it opens the default mail app. |
| FR-CONTACT-005 | Demo versus real | The page clearly says that the phone and email are demonstration placeholders and not real contact channels. | Must | PRD 4.1, 8.1 | Text next to the details says they are placeholders. |
| FR-CONTACT-006 | Same behavior everywhere | Phone and email links behave the same in the header, the footer, and the Contact page (same targets, same demo notice nearby where details are prominent). | Must | PRD 4.1 | Compare all instances: targets are identical. |
| FR-CONTACT-007 | Desktop without a dialer | On devices without a calling app, the number remains visible as text so the visitor can copy it. | Must | PRD 4.1 | The number is selectable text on desktop. |
| FR-CONTACT-008 | Demo hours | Business hours are not shown. No hours are created unless a decision is made. | Must | PRD 7 (optional); decided (OQ-15) | The page shows no hours by default. |
| FR-CONTACT-009 | External map link | The page may include one external map link. No embedded map exists, and no street address is shown. | Could | PRD 6.5, D11 | If present, it opens externally and follows FR-GLOBAL-033. |
| FR-CONTACT-010 | Mobile contact interactions | On mobile, the phone and email actions are single taps with no extra steps. The floating mobile call button is not part of the MVP. | Must | PRD 14 | One tap on the phone link starts the call dialog. No floating button exists unless approved later. |
| FR-CONTACT-011 | Links to related pages | The page links to Services, Insurance, and the Privacy Policy. | Should | PRD 7 | All three links work. |
| FR-CONTACT-012 | Contact before the form exists | Phase 4: a minimal Contact shell. Phase 9: the complete Contact page, with the form still unavailable. Phase 10: the quote form is built and this requirement ends. Until the quote form is built, the Contact page shows the demo contact details, the demo notice, and a clear message that the quote form is not available yet. It shows no control that looks like a usable form and never shows a success state or a message that suggests a request was sent. | Must | IA-14; FR-GLOBAL-050 (new ID: no existing requirement covers the interim page) | Open `/contact` in a Phase 4 build and in a Phase 9 build: the contact details, the notice, and the unavailable message are present. No form control is shown and no success message can appear. In a Phase 10 build the unavailable message is gone and the form is present. |

---

## 11. Insurance Page (FR-INSURANCE)

**Purpose:** Give general, educational information about how insurance may relate to glass work.  
**Visitor needs:** Understand the general process and its limits.  
**Primary CTA:** Get a Quote or Contact.

| ID | Name | Description | Priority | Source | Acceptance Criteria |
| -- | ---- | ----------- | -------- | ------ | ------------------- |
| FR-INSURANCE-001 | General explanation | The page has one H1 and a general explanation of how auto glass and insurance may relate. It says that coverage depends on the visitor's own policy and insurer. | Must | PRD 7 | The statement about the policy and insurer is present. |
| FR-INSURANCE-002 | General steps | The page lists general steps a vehicle owner may consider (for example checking their policy and contacting their insurer). The steps are neutral and do not describe a claim process run by AutoGlass Pro. | Must | PRD 7 | Steps are in an ordered list. None says AutoGlass Pro files, submits, processes, or negotiates a claim. |
| FR-INSURANCE-003 | Disclaimer | The page contains a visible disclaimer: the content is general information, not insurance or legal advice, and AutoGlass Pro is a portfolio demonstration. | Must | PRD 7 | The disclaimer is visible near the top or before the CTA. |
| FR-INSURANCE-004 | Prohibited claims | The page contains no insurer names, no partnership or network claims, no direct billing, no claim handling, no approval promise, no coverage promise, and no deductible or payment statements. | Must | PRD 7; request 3.6 | A reviewer finds none of these on the page. |
| FR-INSURANCE-005 | FAQ | The page has a FAQ accordion with general questions whose answers follow the same limits. | Should | PRD 7, 14 | Answers contain no prohibited claim. The accordion follows FR-ACCESSIBILITY-040. |
| FR-INSURANCE-006 | Checklist | The page may include a checklist of general items to prepare (for example vehicle details). | Could | PRD 7 (optional) | If present, it contains no promise about any process. |
| FR-INSURANCE-007 | CTA and links | The page has the Quote CTA and links to Services and Contact. | Must | PRD 7 | All links work. |
| FR-INSURANCE-008 | Linked from services | Service pages and the Home page link to this page where insurance is relevant. | Should | PRD 7 | The links exist and load `/insurance`. |

---

## 12. Legal Pages (FR-LEGAL)

**Purpose:** Explain the demonstration status and how the demo handles data.  
Both pages are original demonstration content. They are not legal advice.

| ID | Name | Description | Priority | Source | Acceptance Criteria |
| -- | ---- | ----------- | -------- | ------ | ------------------- |
| FR-LEGAL-001 | Original content | Both pages are written for this project. They are not copied or adapted from another company's documents. | Must | PRD 10, D12 | The content review confirms the text is original. |
| FR-LEGAL-002 | Demonstration statement | Both pages state at the top that AutoGlass Pro is a portfolio demonstration and not a real operating business. | Must | PRD 10 | The statement is visible without scrolling on desktop. |
| FR-LEGAL-003 | Not legal advice | Both pages state that they are not legal advice and that the text is for demonstration. | Must | PRD 10 | The statement is present. |
| FR-LEGAL-004 | Last-updated date | Each page shows a last-updated date in the format "Month D, YYYY". | Must | PRD 10; D2 | The date is present and uses that format. It changes when the page content changes. |
| FR-LEGAL-005 | Structure | Each page has one H1 and sections with headings. The Privacy Policy includes at least: demonstration status, information the demo form asks for, how the demo form handles information, contact, and last-updated date. The Terms include at least: demonstration status, use of the site, no real services or offers, content and trademarks, and contact. | Must | PRD 10 | The headings exist on each page. |
| FR-LEGAL-006 | Accurate form description | The Privacy Policy describes the demo form exactly as FR-FORM-070 to FR-FORM-072 describe it: not stored, not logged by the application, not emailed, not forwarded, and not sent to a business. It lists the fields the form asks for. | Must | PRD 9.4, 10; request 3.8 | A reviewer compares the policy with the form behavior: no statement is contradicted by the implementation. |
| FR-LEGAL-007 | Hosting and technical data | The Privacy Policy does not claim that no data at all is ever recorded. It states only what has been verified about the application, and notes that the hosting platform may record standard technical request data. The final wording is checked against the deployed setup. | Must | PRD 10; agreed principle (OQ-11) | The policy contains no absolute claim that has not been verified. |
| FR-LEGAL-008 | No false business statements | The pages make no claim of a real business, real customers, real data processing partners, or real data retention periods. | Must | PRD 8.3, 10 | A reviewer finds none of these. |
| FR-LEGAL-009 | Demo contact details | The pages refer to the demo email only as a placeholder and say it is not a real contact channel. | Must | PRD 4.1 | The email appears with the placeholder note. |
| FR-LEGAL-010 | Linked from the footer and the form | Both legal pages are linked from the footer on every page. The Privacy Policy is also linked from the form's acknowledgment (FR-FORM-022). | Must | PRD 6.1, 9.2 | The links exist and load the right pages. |
| FR-LEGAL-011 | Cross links and no CTA | The pages link to each other and to Contact. They have no quote CTA. | Should | PRD 7 | The links exist. |
| FR-LEGAL-012 | Metadata and indexing | Both pages have unique metadata. Both carry the same `noindex` directive as every other page (FR-GLOBAL-051). | Must | PRD 12.5; IA-13 | Metadata exists and is unique. The `noindex` directive is present. |

---

## 13. Accessibility and Responsive Behavior (FR-ACCESSIBILITY)

**Target:** WCAG 2.2 AA (PRD 12.3, D9). These requirements describe behavior that will be reviewed. This document does not claim compliance. Compliance is only reported after implementation and review, and no accessibility certification is claimed.

| ID | Name | Description | Priority | Source | Acceptance Criteria |
| -- | ---- | ----------- | -------- | ------ | ------------------- |
| FR-ACCESSIBILITY-001 | Keyboard access | Every link, button, menu, dropdown, accordion item, and form control can be reached and used with the keyboard alone. Tab order follows the visual order. | Must | PRD 12.3 | Move through each page type with the keyboard only: every control works and no control is skipped or trapped (except the intentional focus trap of a modal mobile menu, if that pattern is chosen; see FR-GLOBAL-012). |
| FR-ACCESSIBILITY-002 | Visible focus | Every focusable element shows a visible focus indicator that is distinct from its normal state. | Must | PRD 12.3 | Tab through each page: the focused element is clearly identifiable. |
| FR-ACCESSIBILITY-003 | Focus not obscured | The sticky header and other fixed elements do not fully cover a focused element. | Must | WCAG 2.2 (2.4.11) | Tab through each page at 360px and 1280px: no focused element is fully hidden. |
| FR-ACCESSIBILITY-004 | Semantic structure | Pages use landmarks (header, navigation, main, footer), one H1, and ordered headings. Lists are marked as lists. | Must | PRD 12.3, 12.5 | Inspect each page type: landmarks exist, there is one H1, and heading levels do not skip. |
| FR-ACCESSIBILITY-005 | Accessible navigation | Navigation regions have a clear accessible name. Dropdown and mobile menu buttons expose their expanded state. | Must | PRD 12.3 | A screen reader announces the name and the state. |
| FR-ACCESSIBILITY-006 | Page language and titles | The page language is set to English. Each page has a descriptive title. | Must | PRD 4; FR-GLOBAL-043 | The language attribute is `en`. Titles are descriptive. |
| FR-ACCESSIBILITY-007 | Color contrast | Text and interactive elements meet WCAG 2.2 AA contrast. The approved palette is evaluated in Phase 2 and the results guide which color pairs are allowed. | Must | PRD 12.3; Brand Guidelines 11 | After Phase 2, each text and control color pair used on the site has a recorded passing result. |
| FR-ACCESSIBILITY-008 | Not color alone | Information (errors, required fields, current page, link state) is never shown by color alone. | Must | WCAG 2.2 | Each state also has text, an icon, or another visible cue. |
| FR-ACCESSIBILITY-009 | Text resize and reflow | Content stays usable when text is enlarged to 200% and at 320 CSS pixels width. No content is lost or needs two-direction scrolling. | Must | WCAG 2.2; PRD 12.2 | At 320px width and 200% text size, all content and actions remain usable. |
| FR-ACCESSIBILITY-010 | Touch targets | Interactive elements have a target of at least 24 by 24 CSS pixels, or enough spacing around smaller ones. Important controls (menu button, close button, dropdown and expander toggles, mobile menu links, header Get a Quote CTA, phone action) aim for 44 by 44 CSS pixels. This is a design preference, not a compliance claim. | Must | WCAG 2.2 (2.5.8); IA v0.4 Section 8 | Measure targets on mobile: none fails. |
| FR-ACCESSIBILITY-011 | No hover-only actions | No action or information depends on hover alone. Touch and keyboard offer the same result. | Must | PRD 12.3 | Each hover interaction has a keyboard and a touch equivalent. |
| FR-ACCESSIBILITY-012 | No dragging requirement | No feature requires a drag gesture. | Must | WCAG 2.2 (2.5.7) | No page needs dragging. |
| FR-ACCESSIBILITY-013 | Consistent help | The phone action and Contact link are in the same place relative to the header and footer on every page. | Must | WCAG 2.2 (3.2.6) | Compare the header and footer on all page types: positions match. |
| FR-ACCESSIBILITY-014 | Redundant entry | The form does not ask the visitor to enter the same information twice. | Must | WCAG 2.2 (3.3.7) | The form contains no duplicate asked values. |
| FR-ACCESSIBILITY-020 | Form labels | Every form field has a visible, associated label. Placeholders are not used as labels. | Must | PRD 12.3 | Each field's accessible name matches its label. |
| FR-ACCESSIBILITY-021 | Form errors | Errors are shown in text next to the field, tied to the field programmatically, and announced when they appear. | Must | PRD 12.3 | See FR-FORM-081 and FR-FORM-082. |
| FR-ACCESSIBILITY-022 | Form state announcements | The loading, success, and failure states are announced to screen readers without the visitor searching for them. | Must | PRD 12.3 | See FR-FORM-050, 054, and 057. |
| FR-ACCESSIBILITY-030 | Reduced motion | When the operating system reduced-motion setting is on, large movement (scroll reveals, parallax, large slides) is removed or reduced to simple fades or no motion. Content is fully visible and usable. | Must | PRD 12.4, 15.8 | With the setting on, no large movement occurs and all content is visible. |
| FR-ACCESSIBILITY-031 | Motion never hides content | Content is visible and operable if animation does not run. | Must | PRD 12.4 | With animation disabled, no content is missing or hidden. |
| FR-ACCESSIBILITY-040 | Accordion behavior | An accordion item has a button as its header with a name and an expanded state. Enter and Space toggle it. Several items may be open. The panel content is reachable by keyboard when open. | Must | PRD 12.3, 14 | Operate an accordion with the keyboard and a screen reader: state and content are announced and reachable. |
| FR-ACCESSIBILITY-050 | Responsive layouts | Every page works at 360px, 768px, 1280px, and 1920px width with no horizontal scrolling, no clipped text, and a usable primary CTA. | Must | PRD 12.2, 15.3 | Check each page type at the four widths. |
| FR-ACCESSIBILITY-051 | Orientation and zoom | Pages work in both portrait and landscape and are not locked against zoom. | Must | WCAG 2.2 | Rotate a phone and pinch zoom: the page still works. |
| FR-ACCESSIBILITY-052 | Mobile-specific interactions | Mobile uses a menu button, large tap targets, single-tap contact links, and no interaction that needs a hover. | Must | PRD 12.2 | Check the mobile menu, forms, and contact links with touch. |

---

## 14. Animation and Interaction Behavior (FR-INTERACTION)

Animation is part of the visual identity but is **never a functional dependency**. Every feature works with animation off. This section describes behavior only. It does not choose libraries or techniques.

### 14.1 Classification

| Class | Meaning | Items |
| ----- | ------- | ----- |
| Required | Must exist in the MVP. | Visible hover and focus states on links, buttons, and cards. Accordion open and close with a short, simple transition that respects reduced motion. Mobile menu and dropdown open and close that respect reduced motion. Reduced-motion support everywhere. |
| Recommended | Should exist where it adds value. | Selective reveal of sections on scroll. Staggered entrance of cards. Subtle hero entrance. Button hover effects. Subtle navigation interaction. |
| Optional | Could be added if time allows, never needed for MVP. | Parallax image movement. Scroll storytelling. Page transitions. Smooth scrolling library. Floating mobile call button. Location filtering. |
| Out of scope | Not part of this project's MVP. | Animation that hides content until a script runs. Autoplay audio. Animation that is the only way to understand information. Looping motion that cannot be paused and lasts more than five seconds. Choice of animation libraries (decided in the animation phase). |

### 14.2 Requirements

| ID | Name | Description | Priority | Source | Acceptance Criteria |
| -- | ---- | ----------- | -------- | ------ | ------------------- |
| FR-INTERACTION-001 | Interactive states | Links, buttons, cards, and form controls show a visible change on hover, focus, and press. | Must | PRD 12.4 | Each control type shows the three states. |
| FR-INTERACTION-002 | Reduced-motion compliance | Every animation follows FR-ACCESSIBILITY-030. | Must | PRD 12.4 | See FR-ACCESSIBILITY-030. |
| FR-INTERACTION-003 | No layout shift | Animation does not move content in a way that causes layout shift. It prefers movement and fade effects that do not change layout. | Must | PRD 12.4, 15.9 | No visible jump of surrounding content when animations run. |
| FR-INTERACTION-004 | Accordion transition | Opening and closing an accordion item takes a short time and does not delay access to the content. | Must | PRD 6 | The content is reachable by keyboard immediately after opening. |
| FR-INTERACTION-005 | Section reveal | Sections may fade or slide in once when they first enter the viewport. They do not repeat on every scroll. Content is present in the page source and visible without scripts. | Should | PRD 14 | Reveal runs once per section and content remains readable if it fails. |
| FR-INTERACTION-006 | Staggered cards | Cards in a group may appear one after another with short delays. The total sequence is short. | Should | PRD 14 | The last card appears shortly after the first and the sequence does not delay interaction. |
| FR-INTERACTION-007 | Mobile restraint | On mobile, animations are fewer and simpler than on desktop. | Should | PRD 12.4 | Mobile has no parallax and no heavy effects. |
| FR-INTERACTION-008 | Parallax | Parallax image movement may be added. | Could | PRD 14 | If built, it is disabled with reduced motion. |
| FR-INTERACTION-009 | Scroll storytelling | Scroll-based storytelling may be added. | Could | PRD 14 | If built, it is disabled with reduced motion and keeps content readable. |
| FR-INTERACTION-010 | Page transitions | Page transitions may be considered in the animation phase. They must not be needed to complete the MVP. | Could | PRD 12.4, D13 | The site works fully without them. |
| FR-INTERACTION-011 | Smooth scrolling | A smooth-scroll library is not required. If added, it is disabled with reduced motion and does not break anchor links or the sticky header. | Could | PRD 14 | If built, anchors and keyboard scrolling still work. |
| FR-INTERACTION-012 | Floating mobile call button | A floating call button on mobile is not part of the MVP. | Could | PRD 14 | If built, it never covers form fields, links, or the menu. |
| FR-INTERACTION-013 | Header stays simple | The header has no scroll-direction behavior (see FR-GLOBAL-003). | Must | PRD 6.1, D10 | The header never hides or reappears on scroll. |

---

## 15. User Journeys

### Journey 1 — Visitor discovers the website and explores services

- **Entry point:** Home page (for example from a search result or a direct link).
- **User actions:**
  1. Reads the hero and the featured services.
  2. Opens the Services dropdown or the Services Overview.
  3. Reads the guidance and chooses a service card.
- **System response:**
  1. Home shows the hero, services, process, and locations (FR-HOME-001 to 004).
  2. The dropdown lists 12 links (FR-GLOBAL-006).
  3. The service page loads with its sections (FR-SERVICE-011).
- **Final state:** The visitor is on the service page that matches their need.
- **Alternative paths:** If the visitor is unsure, the overview guidance (FR-SERVICE-002) links to specific pages. If the visitor opens an overview service page (#3, #4, #5), its links lead to specific pages (FR-SERVICE-013).

### Journey 2 — Visitor opens a specific service page and requests a quote

- **Entry point:** A service page, for example Windshield Repair.
- **User actions:**
  1. Reads the page.
  2. Activates "Get a Quote".
  3. Reads the demo notice and completes the form.
  4. Submits.
- **Availability:** This journey works from Phase 10, when the form exists. Before Phase 10, step 2 opens `/contact` with the "form not available yet" message and the journey ends there (FR-CONTACT-012, FR-GLOBAL-050).
- **System response (from Phase 10):**
  1. The page shows the template sections.
  2. The Contact page opens at the form with the service pre-selected (FR-FORM-003).
  3. The demo notice is visible (FR-FORM-002).
  4. The form shows the loading state, then the success message (FR-FORM-050, 052).
- **Final state:** The visitor sees: "This is a portfolio demonstration. Your information has not been sent to a business or stored."
- **Alternative paths:** If a field is invalid, see Journey 7. If the privacy box is unchecked, see Journey 8. If the request fails, the failure state keeps the values (FR-FORM-056).

### Journey 3 — Visitor navigates from a location page to a service page

- **Entry point:** A location page, for example Tempe.
- **User actions:**
  1. Reads the local introduction.
  2. Finds the services section.
  3. Activates a service link.
- **System response:**
  1. The page shows the template sections (FR-LOCATION-011).
  2. The services section shows links and the availability qualification (FR-LOCATION-014, 015).
  3. The service page loads.
- **Final state:** The visitor is on the chosen service page. Its breadcrumb and Service Areas link allow the visitor to return (FR-GLOBAL-035, FR-SERVICE-016).
- **Alternative paths:** From Phase 10 the visitor may use the Quote CTA with the location pre-selected (FR-LOCATION-018). Before Phase 10 the CTA opens `/contact` with the "form not available yet" message.

### Journey 4 — Visitor visits the Insurance page for general insurance information

- **Entry point:** The Insurance item in the navigation, or a link from a service page or Home.
- **User actions:**
  1. Opens the Insurance page.
  2. Reads the explanation, steps, disclaimer, and FAQ.
  3. Chooses the Quote CTA or Contact.
- **System response:**
  1. The page loads with the sections in FR-INSURANCE-001 to 003.
  2. The FAQ accordion opens and closes (FR-ACCESSIBILITY-040).
  3. From Phase 10 the Contact page loads at the form. Before Phase 10 it loads at the contact details with the "form not available yet" message (FR-CONTACT-012).
- **Final state:** The visitor understands that coverage depends on their own policy and insurer and that this site is a demonstration.
- **Alternative paths:** None of the content states any partnership, billing, or claim handling (FR-INSURANCE-004).

### Journey 5 — Visitor opens the Contact page and uses the demonstration contact links

- **Entry point:** The Contact item in the navigation, the header phone action, or the footer.
- **User actions:**
  1. Opens the Contact page.
  2. Reads the demo notice.
  3. Activates the phone or email link.
- **System response:**
  1. The page shows the contact details (FR-CONTACT-001, 002). From Phase 10 it also shows the form; before Phase 10 it shows the "form not available yet" message and no form (FR-CONTACT-012).
  2. The notice says the details are placeholders (FR-CONTACT-005).
  3. The device opens the dialer with `+1 202-555-0147`, or the mail app with `hello@autoglasspro.example` (FR-CONTACT-003, 004).
- **Final state:** The visitor's device shows the demo number or email in its own app.
- **Alternative paths:** On a desktop without a calling app, the number stays visible and can be copied (FR-CONTACT-007).

### Journey 6 — Visitor submits the demo quote form successfully

- **Entry point:** The Contact page, directly or through a Quote CTA.
- **User actions:**
  1. Enters full name, a valid email or phone, service, location, make, and model.
  2. Optionally adds year, description, and preferred contact method.
  3. Checks the privacy acknowledgment.
  4. Activates Submit.
- **System response:**
  1. Fields accept valid values and show no errors.
  2. If both email and phone are valid, the preferred method choice appears (FR-FORM-021).
  3. The checkbox is checked.
  4. The button shows the loading state; the server validates; the form is replaced by the success message and focus moves to it (FR-FORM-050 to 054).
- **Final state:** The success message with the required sentence. Nothing is stored, logged, emailed, or forwarded (FR-FORM-070 to 072).
- **Alternative paths:** If the location is `Other / Not Listed`, the City or ZIP Code field is required and the success message makes no availability claim (FR-FORM-016, 053). The visitor may start a new demo request (FR-FORM-055).

### Journey 7 — Visitor submits invalid information and corrects the errors

- **Entry point:** The quote form.
- **User actions:**
  1. Submits with some fields empty or invalid (for example no contact method and an invalid year).
  2. Reads the messages and corrects the fields.
  3. Submits again.
- **System response:**
  1. The form is not sent. Each invalid field shows its message. Focus moves to the first invalid field. The error count is announced (FR-FORM-031, 082).
  2. Errors clear as each value becomes valid (FR-FORM-030). All entered values stay (FR-FORM-058).
  3. The form is sent and the success message appears.
- **Final state:** The success message.
- **Alternative paths:** If the client check is bypassed, the server returns field errors that appear in the same way (FR-FORM-032, 033).

### Journey 8 — Visitor attempts to submit a quote without accepting the privacy acknowledgment

- **Entry point:** The quote form with all other fields valid.
- **User actions:**
  1. Leaves the privacy checkbox unchecked.
  2. Activates Submit.
  3. Reads the error, checks the box, and submits again.
- **System response:**
  1. The checkbox is unchecked.
  2. The form is not sent. The message "Confirm that you have read the Privacy Policy." appears next to the checkbox, and focus moves to the checkbox (FR-FORM-022, 031, 035).
  3. The form is sent and the success message appears.
- **Final state:** The success message after the checkbox is checked.
- **Alternative paths:** The visitor may open the Privacy Policy through the link in the label. The link opens in a new tab so the form values are kept (see OQ-12).

---

## 16. Out of Scope

These are not part of this FRD or the MVP (PRD Section 14):

- Separate NestJS backend or any separate backend service.
- Database or persistent quote storage.
- Authentication or user accounts.
- Admin dashboard or CMS.
- CRM integration.
- Booking or payment functionality.
- Real email delivery in the MVP.
- File or image uploads.
- Embedded maps, map API keys, or geocoding.
- Real customer reviews, testimonials, ratings, or review integrations.
- Blog.
- Insurance partner listings.
- Site search, and any filter not approved in the PRD (the location filter is a Could item only).
- More than the 8 approved locations.

## 17. Architecture Alignment

| Topic | Expected behavior in this FRD | Aligned with |
| ----- | ----------------------------- | ------------ |
| Framework | Next.js App Router, TypeScript, Tailwind CSS 4 | Tech Spec 1, 2 |
| Service and location pages | Static, content-driven pages built from shared templates and data | PRD 13; Tech Spec 4, 5 |
| Form processing | Server-side validation in a Route Handler or Server Action. The choice is made at implementation. | PRD 13; Tech Spec 1 |
| Backend and data | No separate backend. No database. No persisted submissions. | PRD 13, 14 |
| Dependencies and environment | No new dependency or environment variable is required by this FRD. | PRD 13; Tech Spec 6 |
| Rendering | Content is server-rendered. Interactive parts use client behavior only where needed. | Tech Spec 2.2 |

The form libraries listed in the Technical Spec (React Hook Form, Zod) are not required by this FRD. They stay deferred to the phase where the form is built.

## 18. Open Questions and Decisions Required

"Approval before implementation" tells whether the item must be answered before the related phase starts.

| ID | Question or ambiguity | Why it matters | Recommended option | Approval needed before implementation? | Status (v0.2) |
| -- | --------------------- | -------------- | ------------------ | -------------------------------------- | ------------- |
| OQ-01 | What is the final URL structure and slug list? The PRD says it is defined in "Phase 1B.3 (sitemap)", but Phase 1B.3 is now this FRD. The proposed routes in this FRD come from the Technical Spec only. | Routes affect navigation, links, SEO, and the content data. | Use the Technical Spec routes. Approve slugs in a short sitemap step before Phase 4. | Yes, before Phase 4. | Resolved by `08-SITEMAP_INFORMATION_ARCHITECTURE.md` v0.4 (IA-01 to IA-04). That document is still a draft as a whole. |
| OQ-02 | What are the primary navigation items and their order? The PRD does not list them. | The header, mobile menu, footer, and HTML sitemap depend on this. | Services, Service Areas, Insurance, About, Contact, plus the Quote CTA (FR-GLOBAL-005). | Yes, before Phase 4. | Approved. |
| OQ-03 | Where does the quote form live and how does a CTA pass the service or location? The PRD puts the form on the Contact page but does not say how CTAs pre-select. | Defines CTA targets on every page. | One form on the Contact page. CTAs link to the form with the service or location in the URL (not personal data). No second form on service or location pages. | Yes, before Phase 9. | Approved: one shared form on Contact; CTAs may pass service or location. Mechanism not prescribed. |
| OQ-04 | Which options does the Service type dropdown list? | Overview pages (#3, #4, #5) are not repairs themselves, but visitors may still pick them. | List all 11 services in the PRD order. | Yes, before Phase 10. | Open. |
| OQ-05 | Are the field limits and formats in FR-FORM-010 to 020 acceptable? | They decide validation behavior, which the PRD leaves open. | Accept them as proposed. | Yes, before Phase 10. | Not approved. Each field rule and reason must be reviewed (table in Section 9.2). |
| OQ-06 | If one contact field is filled but invalid and the other is valid, should the form reject it? | It changes validation behavior. | Reject, so an incorrect value is never silently dropped (FR-FORM-013). | Yes, before Phase 10. | Not approved. Needs review with OQ-05. |
| OQ-07 | How are services chosen for each location page? The PRD requires qualified availability but gives no list. | It affects how strongly each page implies availability. | Do not list all 11 by default. Select services per location in the content data, with the qualification in FR-LOCATION-014. The selection criteria need a decision. | Yes, before Phase 8. | Partly decided: not all 11 services by default. Selection rule still open. |
| OQ-08 | May the success message for `Other / Not Listed` include extra neutral text, such as "Availability is not confirmed"? | It makes the non-promise explicit. | Add one neutral sentence only for this case. | Yes, before Phase 10. | Open. |
| OQ-09 | Which locations are "nearby" each other, and what is the source for local context? | Nearby links must be accurate. Local facts must be verifiable. | Do not implement nearby locations until the relationships are verified against public map sources. | Yes, before nearby locations are built. | Decided: not implemented until geographic relationships are verified. |
| OQ-10 | Is there a logo? The Brand Guidelines defer logo design. | The header and footer need something to show. | Use the text wordmark "AutoGlass Pro" until a logo is approved. | Yes, before Phase 4. | Open. |
| OQ-11 | Does the site use analytics or cookies? What does the hosting platform record? | The Privacy Policy must match reality (FR-LEGAL-006, 007). | No analytics or cookies in the MVP. State only verified facts and note that hosting may record standard technical data. | Yes, before Phase 9. | Principle agreed: content must match actual app and hosting behavior. Final wording at deployment. |
| OQ-12 | Should the Privacy Policy link in the form open in a new tab? | A same-tab link could lose values. | Open in a new tab and say so in the link text. | Yes, before Phase 10. | Open. |
| OQ-13 | What should a honeypot hit return? | A bot response can reveal the trap. | Return the same neutral success response and retain nothing. | No (Should item). Decide at Phase 10. | Open. |
| OQ-14 | The Contact page is built in Phase 9 and the form in Phase 10. What do Quote CTAs do in the phases before? A CTA must not lead to an error page or a form that does not work. | CTAs exist from Phase 4. | Option A: build a Contact page shell early (demo contact details, demo notice, and a clear message that the quote form is not available yet) and point CTAs there. This needs a roadmap sync. Option B: do not show Quote CTAs until the form works. Option A keeps the design complete during development. | Yes, before Phase 4. | Decided (IA-14): a minimal Contact shell in Roadmap Phase 4 with demo contact details and a form-unavailable state. The complete Contact page is Phase 9 and the form is Phase 10. |
| OQ-15 | Are demo business hours shown on the Contact page? The PRD lists hours as optional. | Hours are a business claim. | Do not show hours in the MVP. | Yes, before Phase 9. | Decided: no hours without a decision. |
| OQ-16 | On which pages do breadcrumbs appear? The PRD marks breadcrumbs as Should Have in general. | It affects templates and metadata. | Service and location detail pages only (FR-GLOBAL-035). | Yes, before Phase 7. | Approved for service and location pages. Visible breadcrumbs in Roadmap Phases 7 and 8. Structured data in Phase 12 (IA-08). |
| OQ-17 | How many FAQ items and featured services must pages have? | It defines how complete a page is and avoids thin pages. | No fixed count. Each page needs at least one FAQ item specific to it, and quality is checked in content review. | No. | Decided: no fixed FAQ or card counts. |
| OQ-18 | Is demo-only treatment needed for visitors without JavaScript? | Server-side form handling could work without scripts. | Not required for the MVP. The form needs JavaScript for its states. | No. | Open. |
| OQ-19 | What is the exact wording and placement of the demo notice? The PRD names where it appears but not its text. | The notice must be clear and consistent. | One short, shared sentence reused in every location listed in FR-GLOBAL-046. | Yes, before Phase 4. | Principle agreed: shown before submit, easy to notice, not misleading. Wording open. |
| OQ-20 | Should the Home page and other pages show imagery before image assets exist? | No assets exist. The Brand Guidelines defer imagery style. | Use only licensed or generated images approved in the design phases. | Yes, before Phase 5. | Open. |

## 19. Documentation Inconsistencies Found

These were reported in v0.2. Their status after the Phase 1B.4.1 sync is listed under the table.

| # | Where | Inconsistency | Suggested handling |
| - | ----- | ------------- | ------------------ |
| I-1 | PRD Sections 5 and 17 | They say the URL structure and sitemap belong to "Phase 1B.3". Phase 1B.3 is now the FRD. The FRD does not decide URLs or the sitemap. | Fix the PRD and the roadmap in a separate documentation sync step, and add a separate Sitemap & Information Architecture step. Track as OQ-01. This FRD does not hide the inconsistency. |
| I-2 | PRD vs task wording | The PRD calls the legal page "Terms & Conditions". The Phase 1B.3 request called it "Terms of Service". | This FRD uses the PRD name. |
| I-3 | PRD header | The status still reads "waiting for user review". | Update after the user approves. |
| I-4 | Roadmap Phases 4 to 10 | Quote CTAs appear from Phase 4 on, but the Contact page is Phase 9 and the form is Phase 10. | Track as OQ-14. |
| I-5 | Tech Spec Section 5 | The conceptual `Service` and `ServiceArea` models do not include a page type (overview or specific), nearby locations, related links, or metadata. | Extend the models in the content architecture step. The spec calls them initial models. |
| I-6 | Roadmap Phase 12 | Breadcrumbs are listed as a Phase 12 deliverable, while FR-GLOBAL-035 places them on service and location templates built earlier. | Decide when breadcrumbs are built (Phase 7 and 8 templates or Phase 12). |
| I-7 | Tech Spec Section 6 | The spec lists `RESEND_API_KEY` and `CONTACT_EMAIL` as potential future variables. | No conflict if they stay future items. They must not be added in the MVP (FR-FORM-074, FR-FORM-075). |

Status after the Phase 1B.4.1 sync: I-1 is resolved (the PRD now refers to Phase 1B.4). I-4 is handled by IA-14 (Contact shell in Phase 4). I-5 stays open: content-model details belong to Phase 1B.5. I-6 is resolved (visible breadcrumbs in Phases 7 and 8, structured data in Phase 12). I-2, I-3, and I-7 are unchanged.
