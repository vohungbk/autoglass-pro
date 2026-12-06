# AutoGlass Pro — Sitemap & Information Architecture

## 1. Document Metadata

| Item              | Value                                                                                          |
| ----------------- | ---------------------------------------------------------------------------------------------- |
| Project           | AutoGlass Pro                                                                                  |
| Document          | Sitemap & Information Architecture (IA)                                                        |
| Document Version  | 0.4 (draft)                                                                                    |
| Status            | Draft (Phase 1B.4) — decisions IA-01 to IA-20 recorded as decided by the user. Open items remain in Section 16. The document as a whole is not yet approved. |
| Phase             | 1B.4 — Sitemap & Information Architecture                                                      |
| Based on          | `01-PROJECT_BRIEF_PRD.md` v1.1, `02-TECHNICAL_SPEC.md`, `03-IMPLEMENTATION_ROADMAP.md`, `04-CLAUDE.md`, `06-BRAND_GUIDELINES.md`, `07-FUNCTIONAL_REQUIREMENTS.md` v0.2 (draft) |

**Change note (v0.2):** Records the user's decisions on IA-01 to IA-20. The 28 URLs, the primary navigation, the dropdown behavior, the breadcrumb scope, the canonical policy, and the transitional Contact state are now approved. Related-service mapping (IA-10) and optional service grouping (IA-18) are deferred to Phase 1B.5. A new indexing policy (IA-13) makes every demo page `noindex`. Two new open items (IA-21, IA-22) come from that policy. The PRD, FRD, Tech Spec, and Roadmap were not changed.

**Change note (v0.3):** Applies the user's Part 2 changes. The primary navigation label "About" is locked while the page title stays "About Us" (IA-05). No group labels are used in the dropdowns in the MVP (IA-06). The dropdown link and toggle are two separate elements (IA-07). A mobile focus trap applies only to a true modal drawer, and after navigation focus moves to the main content or page heading. Important controls aim for 44 by 44 CSS pixels. A responsive footer layout is specified for the 19 service and location links. Related-service mapping stays open for Phase 1B.5. Location service lists must not read as availability commitments. One new open item, IA-23, covers whether the mobile menu is modal.

**Change note (v0.4):** Applies the user's Part 3 decisions. Sections 12, 13, 14, 16 (affected rows only), and 17 are updated. The related-service mapping is not approved and goes to Phase 1B.5. Location-to-service links never prove availability. No standalone Trust or Quality page is created. Visible breadcrumbs are built in Roadmap Phases 7 and 8, and breadcrumb structured data in the SEO phase. Every demo page is `noindex` (IA-13, resolved). The XML sitemap lists no `noindex` URL, and `robots.txt` references `/sitemap.xml` without blocking crawlers (IA-21, now decided). The HTML Sitemap links to the other 27 URL routes. Section 17 entries C-1 to C-10 are updated to the approved resolutions.

### 1.1 Approval Status of Source Documents

| Source                         | Status used in this document                                                                                      |
| ------------------------------ | ----------------------------------------------------------------------------------------------------------------- |
| PRD v1.1                       | Source of truth for page scope. Its header still says "waiting for user review", but its content is used as approved scope. |
| FRD v0.2                       | **Draft.** Decisions the user explicitly approved in chat (OQ-02, OQ-03, OQ-15, OQ-16, and the principles listed for OQ-07, OQ-09, OQ-11, OQ-14, OQ-17, OQ-19) are used. Everything else in the FRD is treated as unapproved. |
| Tech Spec                      | Approved architecture. Its route list is a proposal.                                                              |
| Brand Guidelines               | Approved. Not changed by this document.                                                                           |

The 28 URLs in this document are **approved** (IA-01 to IA-04). Slugs are permanent once published (Section 6.7). IA-20 is a gate: the FRD must be reviewed and approved before Phase 1B.5 begins.

## 2. Executive Summary

- The site has **29 pages** in the approved PRD: 28 pages with their own URL, plus the custom 404 page, which is shown for any unknown URL and has no URL of its own.
- The structure is **shallow and flat**. Home is the root. There are five main-navigation destinations, and two directory pages (Services Overview and Service Areas Overview) that each have flat children: 11 service pages and 8 location pages.
- Approved URL pattern: `/services/{service-slug}` and `/service-areas/{location-slug}`, lowercase kebab-case, no trailing slash.
- Navigation: five items in the approved order (Services, Service Areas, Insurance, About, Contact), simple dropdowns for Services and Service Areas, one primary "Get a Quote" CTA.
- Services stay **siblings**. Their relationships are expressed by related links, not by URL nesting.
- Locations stay **siblings**. No nearby-location relationships are defined until geographic relationships are verified.
- Cross-linking avoids a full service-by-location link mesh.
- Breadcrumbs appear on service and location detail pages only.
- **Indexing:** the public portfolio demo is not indexed. Every page carries `noindex`. No `noindex` URL is listed in the XML sitemap. `robots.txt` references `/sitemap.xml` and does not block crawlers, so they can read the directive. SEO metadata and structure are still built to portfolio quality (Section 14.1).
- Decisions IA-01 to IA-20 are recorded in Section 16. Two items are deferred to Phase 1B.5 (IA-10, IA-18). Two new items are open (IA-22, IA-23). IA-21 is decided. Inconsistencies in existing documents are reported in Section 17. No existing document was changed.

## 3. Scope and Assumptions

### 3.1 In Scope

- Page hierarchy, routes, slugs, navigation, footer, service and location IA, internal linking, breadcrumbs, and structural SEO.

### 3.2 Out of Scope

- Page copy, keyword research, SEO strategy, wireframes, visual design, and source code.
- New pages or new cities.
- Search, filtering, blog, and any item listed as out of scope in the PRD.

### 3.3 Assumptions

| # | Assumption |
| - | ---------- |
| A-1 | The PRD page inventory (29 pages) is the page scope. This includes the Services Overview and Service Areas Overview pages, because PRD 4.1 and 5 list them as pages. |
| A-2 | The approved primary navigation order is Services, Service Areas, Insurance, About, Contact (FRD OQ-02, approved by the user). |
| A-3 | There is exactly one quote form, on the Contact page (FRD OQ-03, approved). |
| A-4 | The 8 locations and 11 services are fixed for the MVP. |
| A-5 | Form success, error, and loading states do not have their own routes. They happen inside the Contact page. |
| A-6 | No nearby-location relationship is defined (FRD OQ-09 decision; IA-15). |
| A-7 | The public portfolio demo is not indexed by search engines (IA-13). The policy must be reassessed if the project becomes a real operating business. |
| A-8 | The FRD is still a draft. Decisions in this document that depend on it follow the user's IA decisions. FRD wording that conflicts with them is listed in Section 17. |

### 3.4 Page Count Clarification

| Count | Meaning |
| ----- | ------- |
| 29 | PRD total: 6 main pages (including two directory pages), 11 service pages, 8 location pages, 2 legal pages, 2 utility pages (HTML Sitemap and Custom 404). |
| 28 | Pages with their own URL. This is the 29 minus the Custom 404. |
| 1 | Custom 404: a system response for any unknown URL. It is a page template without a routable URL. |

The Phase 1B.4 request lists main pages as Home, About Us, Insurance, Contact, Privacy Policy, and Terms & Conditions, and does not list the two directory pages, the HTML Sitemap, or the 404 in the main list. That list adds up to 25 pages (6 + 11 + 8). This document follows the PRD (29 pages). The difference is reported in Section 17.

### 3.5 Non-Page Routes

These are **technical resources, not HTML page routes**. They are not in the page inventory.

| Item | Purpose | In the XML sitemap | Notes |
| ---- | ------- | ------------------ | ----- |
| `/sitemap.xml` | Machine-readable sitemap | No (it is the sitemap) | Named in the Tech Spec (`sitemap.ts`). |
| `/robots.txt` | Crawler directives | No | Named in the Tech Spec (`robots.ts`). |
| Quote form handler | Server-side validation of the demo form | No | A Route Handler or Server Action (PRD 13). Its name or path is an implementation decision. It must not be linked, indexed, or listed in any sitemap. |

## 4. Complete Sitemap

### 4.1 Hierarchy (text)

Legend: **[R]** actual standalone route (URL approved). **[G]** navigation grouping that is not a route (proposal). **[T]** reusable template. **[S]** UI state (no route).

```text
Home [R] /
├── Services [R] /services                      (directory page, PRD "Services Overview")
│   ├── Windshield Repair [R]
│   ├── Windshield Replacement [R]
│   ├── Auto Glass Repair [R]                   (overview-type content)
│   ├── Auto Glass Replacement [R]              (overview-type content)
│   ├── Car Window Replacement [R]              (overview-type content)
│   ├── Window Regulator Repair [R]
│   ├── Rear Glass Replacement [R]
│   ├── Side Window Replacement [R]
│   ├── ADAS Calibration [R]
│   ├── Tesla Windshield Repair & Replacement [R]
│   └── RV Windshield Repair & Replacement [R]
├── Service Areas [R] /service-areas            (directory page, PRD "Service Areas Overview")
│   ├── Phoenix [R]
│   ├── Scottsdale [R]
│   ├── Glendale [R]
│   ├── Peoria [R]
│   ├── Tempe [R]
│   ├── Mesa [R]
│   ├── Chandler [R]
│   └── Gilbert [R]
├── Insurance [R] /insurance
├── About Us [R] /about
├── Contact Us [R] /contact
│   └── Quote form [S]                          (section inside Contact; loading, success, error states are [S])
├── Footer-only group [G]
│   ├── Privacy Policy [R]
│   ├── Terms & Conditions [R]
│   └── HTML Sitemap [R]
└── System
    └── Custom 404 [T]                          (no URL; shown for unknown URLs)
```

### 4.2 Reading the Hierarchy

| Kind | Items | Notes |
| ---- | ----- | ----- |
| Actual standalone routes | 28 | Listed in Section 5. All URLs are approved. |
| Navigation groupings that are not routes | "Footer-only legal group" in the footer; optional dropdown group labels (Section 7.3) | Groupings are labels. They are never links. |
| Reusable templates | Service detail, Location detail, Directory page, Legal document, Content page | Each template produces several routes. |
| Dynamic UI states without routes | Mobile menu open or closed, dropdown open or closed, FAQ accordion open or closed, quote form loading, success, error, and City or ZIP field | No separate URL, no separate sitemap entry. |

### 4.3 Directory Pages

`/services` and `/service-areas` are **PRD-listed pages** (Services Overview, Service Areas Overview). They are not new inventions. Their role as directory pages, main-navigation destinations, and breadcrumb parents is approved (IA-01, IA-02).

## 5. Route Inventory

All 28 URLs are **Approved** (IA-01 to IA-04). The pages themselves are approved in the PRD.

| Page name | URL | Page type | Parent | Template | Navigation visibility | Status |
| --------- | ------------ | --------- | ------ | -------- | --------------------- | ------ |
| Home | `/` | Main | — (root) | Home | Header (logo), Footer | Approved |
| Services Overview | `/services` | Main (directory) | Home | Directory page | Header, Footer | Approved |
| Windshield Repair | `/services/windshield-repair` | Service | Services Overview | Service detail | Header dropdown, Footer, Contextual | Approved |
| Windshield Replacement | `/services/windshield-replacement` | Service | Services Overview | Service detail | Header dropdown, Footer, Contextual | Approved |
| Auto Glass Repair | `/services/auto-glass-repair` | Service | Services Overview | Service detail | Header dropdown, Footer, Contextual | Approved |
| Auto Glass Replacement | `/services/auto-glass-replacement` | Service | Services Overview | Service detail | Header dropdown, Footer, Contextual | Approved |
| Car Window Replacement | `/services/car-window-replacement` | Service | Services Overview | Service detail | Header dropdown, Footer, Contextual | Approved |
| Window Regulator Repair | `/services/window-regulator-repair` | Service | Services Overview | Service detail | Header dropdown, Footer, Contextual | Approved |
| Rear Glass Replacement | `/services/rear-glass-replacement` | Service | Services Overview | Service detail | Header dropdown, Footer, Contextual | Approved |
| Side Window Replacement | `/services/side-window-replacement` | Service | Services Overview | Service detail | Header dropdown, Footer, Contextual | Approved |
| ADAS Calibration | `/services/adas-calibration` | Service | Services Overview | Service detail | Header dropdown, Footer, Contextual | Approved |
| Tesla Windshield Repair & Replacement | `/services/tesla-windshield-repair-replacement` | Service | Services Overview | Service detail | Header dropdown, Footer, Contextual | Approved |
| RV Windshield Repair & Replacement | `/services/rv-windshield-repair-replacement` | Service | Services Overview | Service detail | Header dropdown, Footer, Contextual | Approved |
| Service Areas Overview | `/service-areas` | Main (directory) | Home | Directory page | Header, Footer | Approved |
| Phoenix | `/service-areas/phoenix` | Location | Service Areas Overview | Location detail | Header dropdown, Footer, Contextual | Approved |
| Scottsdale | `/service-areas/scottsdale` | Location | Service Areas Overview | Location detail | Header dropdown, Footer, Contextual | Approved |
| Glendale | `/service-areas/glendale` | Location | Service Areas Overview | Location detail | Header dropdown, Footer, Contextual | Approved |
| Peoria | `/service-areas/peoria` | Location | Service Areas Overview | Location detail | Header dropdown, Footer, Contextual | Approved |
| Tempe | `/service-areas/tempe` | Location | Service Areas Overview | Location detail | Header dropdown, Footer, Contextual | Approved |
| Mesa | `/service-areas/mesa` | Location | Service Areas Overview | Location detail | Header dropdown, Footer, Contextual | Approved |
| Chandler | `/service-areas/chandler` | Location | Service Areas Overview | Location detail | Header dropdown, Footer, Contextual | Approved |
| Gilbert | `/service-areas/gilbert` | Location | Service Areas Overview | Location detail | Header dropdown, Footer, Contextual | Approved |
| Insurance Information | `/insurance` | Main | Home | Content page | Header, Footer, Contextual | Approved |
| About Us | `/about` | Main | Home | Content page | Header, Footer, Contextual | Approved |
| Contact Us | `/contact` | Main | Home | Contact page (hosts the quote form) | Header (item and CTA), Footer, Contextual | Approved |
| Privacy Policy | `/privacy-policy` | Legal | Home (footer group) | Legal document | Footer, Contextual (quote form acknowledgment) | Approved |
| Terms & Conditions | `/terms` | Legal | Home (footer group) | Legal document | Footer | Approved |
| HTML Sitemap | `/sitemap` | Utility (HTML page) | Home (footer group) | Sitemap list | Footer | Approved |
| Custom 404 | none | System | — | Not-found | None (no link targets it) | Approved as a page in PRD. No URL. |

Totals: **28 routes with URLs** (6 main, 11 service, 8 location, 2 legal, 1 HTML Sitemap), plus the 404 response = **29 pages**. Counting by category: the 6 PRD main pages are Home, Services Overview, Service Areas Overview, Insurance, About, and Contact. Utility pages are the HTML Sitemap and the 404.

### 5.1 Route Classification

| Class | Items | Count | Notes |
| ----- | ----- | ----- | ----- |
| Home (root) | `/` | 1 | Reached through the logo. |
| Directory pages and main navigation destinations | `/services`, `/service-areas` | 2 | In the primary navigation with dropdowns. Parents of the 11 service pages and the 8 location pages. |
| Other main navigation destinations | `/insurance`, `/about`, `/contact` | 3 | In the primary navigation. |
| Detail pages | 11 service pages and 8 location pages | 19 | Built from templates and content data. |
| Legal pages | `/privacy-policy`, `/terms` | 2 | Footer-only. |
| HTML utility page | `/sitemap` | 1 | An HTML page for visitors, linked in the footer. |
| **URL routes (pages)** | | **28** | 1 + 2 + 3 + 19 + 2 + 1 |
| System response without its own URL | Custom 404 | 1 | Shown for unknown URLs with an HTTP 404 status. Counted as the 29th page. |
| Technical resources (not HTML page routes, not counted) | `/sitemap.xml`, `/robots.txt` | 2 | Machine-readable files. |
| Server endpoint (not a page, not counted) | Quote form handler | 1 | Its name is an implementation decision. Not linked, not listed in any sitemap. |

Count: **28 URL routes plus a 404 response = 29 pages.**

### 5.2 Contact Page Before the Quote Form Exists (IA-14)

The Contact page may exist before the quote form is built. Until the form is available:

- `/contact` shows the demonstration contact information (phone, email, and the demo notice).
- It shows a clear message that the quote form is not available yet.
- It shows no form control that looks usable, and it never shows a success state or any message that suggests a request was sent.
- Quote CTAs elsewhere on the site link to `/contact` and never lead to an error page.

The Roadmap still lists the Contact page in Phase 9 and the form in Phase 10. A Roadmap sync is needed (Section 17, C-8). The exact wording of the unavailable message is not defined here.

## 6. URL and Slug Conventions

### 6.1 Rules

| Rule | Policy (approved) |
| ---- | ----------------- |
| Case | Lowercase only. |
| Separator | Hyphens (kebab-case). No underscores, spaces, or special characters. |
| Language | English words. No diacritics needed. |
| Depth | Maximum two segments (`/services/{slug}`). |
| Slugs | Short, readable, stable, and unique within their group. Repeats across groups are not an issue because the first segment differs. |
| Ampersand | `&` in a page name is dropped from the slug (for example `Tesla Windshield Repair & Replacement` becomes `tesla-windshield-repair-replacement`). |
| Page names | The user-facing page names stay as approved. Slugs follow the names. |
| File extensions | None (`.html` is not used). |
| Query parameters | Not part of the page identity. Query parameters may carry service or location context to the Contact page (approved, IA-16). They never carry personal data and are never part of the canonical URL. |

### 6.2 Slug Table

| Service | Slug |
| ------- | ---- |
| Windshield Repair | `windshield-repair` |
| Windshield Replacement | `windshield-replacement` |
| Auto Glass Repair | `auto-glass-repair` |
| Auto Glass Replacement | `auto-glass-replacement` |
| Car Window Replacement | `car-window-replacement` |
| Window Regulator Repair | `window-regulator-repair` |
| Rear Glass Replacement | `rear-glass-replacement` |
| Side Window Replacement | `side-window-replacement` |
| ADAS Calibration | `adas-calibration` |
| Tesla Windshield Repair & Replacement | `tesla-windshield-repair-replacement` |
| RV Windshield Repair & Replacement | `rv-windshield-repair-replacement` |

| Location | Slug |
| -------- | ---- |
| Phoenix | `phoenix` |
| Scottsdale | `scottsdale` |
| Glendale | `glendale` |
| Peoria | `peoria` |
| Tempe | `tempe` |
| Mesa | `mesa` |
| Chandler | `chandler` |
| Gilbert | `gilbert` |

All 19 detail slugs are unique within their group. No slug equals another slug in the same group.

### 6.3 Structure Options Evaluated

| Option | Description | Assessment |
| ------ | ----------- | ---------- |
| A (approved) | `/services/{service-slug}` and `/service-areas/{location-slug}` | Matches the Tech Spec and the PRD names ("Services", "Service Areas"). Predictable. Two levels. Directory pages exist at `/services` and `/service-areas`. |
| B | `/locations/{city}` instead of `/service-areas/{city}` | Equivalent in function. Differs from the Tech Spec and the PRD label. No strong reason to change. |
| C | Flat service URLs such as `/windshield-repair` | Shorter, but loses the grouping and the breadcrumb parent, and makes directory pages less clear. |
| D | Combined service-and-city URLs such as `/windshield-repair-phoenix` | Would create up to 88 pages. High risk of thin or doorway pages. The PRD forbids thin location pages. **Not recommended and not in scope.** |

Approved: Option A (IA-03). The reason is consistency with approved documents, clarity, and low risk.

### 6.4 Canonical URL Policy

- Every page has one self-referencing canonical URL (approved, IA-12). Canonical URLs are kept even though the pages are `noindex` (Section 14.1).
- The canonical URL is absolute, uses the site's public base URL (from `NEXT_PUBLIC_SITE_URL`), is lowercase, and has no trailing slash and no query string.
- A page reached with query parameters (for example a pre-selected service) has the same canonical URL as the page without them.
- Overview pages and detail pages never share a canonical URL.

### 6.5 Trailing Slash Policy

- **Approved (IA-12):** no trailing slash. This is the default behavior of the framework, which redirects a URL with a trailing slash to the one without. It should be confirmed when implemented.
- The home page is `/`.

### 6.6 Unknown Routes and 404

- An unknown URL, an unknown slug under `/services/` or `/service-areas/`, and a case variant such as `/Services` all show the Custom 404 page with an HTTP 404 status (FRD FR-GLOBAL-040 and 041).
- The MVP has no redirect map. No old URLs exist.
- The 404 page is not in the XML sitemap and must not be indexable.
- If a slug is renamed after launch, the old URL must get a permanent redirect to the new one. This is a rule for future change.

### 6.7 Future Expansion

- Adding a service or location means adding one entry to the content data. The URL pattern, the dropdown, the footer, the HTML Sitemap, and the XML sitemap pick it up without a structure change.
- Adding a service or location is **outside the MVP** and needs approval (PRD 4.2).
- Slugs should be treated as permanent once published.

## 7. Desktop Navigation

### 7.1 Primary Navigation

| Order | Label (approved) | Destination | Control |
| ----- | ---------------- | ----------- | ------- |
| — | Logo or wordmark "AutoGlass Pro" | `/` | Link |
| 1 | Services | `/services` | Link with dropdown |
| 2 | Service Areas | `/service-areas` | Link with dropdown |
| 3 | Insurance | `/insurance` | Link |
| 4 | About | `/about` | Link (page title is "About Us") |
| 5 | Contact | `/contact` | Link |
| CTA | Get a Quote | Quote form on the Contact page | Primary button |
| Secondary | Phone action | `tel:+12025550147` | Link or icon with an accessible name |

The order and the five items are approved (FRD OQ-02). Home is reached through the logo. The labels and order are approved (IA-05). The navigation label is "About" (locked). The page title and H1 stay "About Us". Only the header and the mobile menu use the short label. Breadcrumbs, the footer, and the HTML Sitemap use page names.

### 7.2 Dropdown or Mega Menu

| Option | Assessment |
| ------ | ---------- |
| Simple dropdown (approved) | Services has 12 links (overview plus 11) and Service Areas has 9 links (overview plus 8). This is manageable in one dropdown panel. Simpler to build and to make accessible. |
| Mega menu | Useful for very large sites. It adds complexity and accessibility cost with no benefit at this size. Not recommended. |

Approved: simple dropdowns, no mega menu, and no group labels inside the dropdowns in the MVP (IA-06).

### 7.3 Dropdown Contents

**Services dropdown**

1. "All services" (link to `/services`).
2. The 11 service links.

**Service Areas dropdown**

1. "All service areas" (link to `/service-areas`).
2. The 8 location links.

**No group labels in the MVP (IA-06).** Each dropdown shows one flat list in the PRD order, with no category labels, headings, or dividers that suggest categories. Optional service grouping on the Services Overview page is a separate question that is deferred to Phase 1B.5 (IA-18). It does not change the dropdown.

### 7.4 Behavior Expectations

The functional behavior is defined in FRD FR-GLOBAL-003 to FR-GLOBAL-015. In short:

- The header is sticky and never hides (approved decision D10).
- A dropdown opens on hover and on keyboard interaction. Esc closes it and returns focus to its trigger.
- The CTA and phone action are always visible in the header.
- The current section is marked as current in the navigation (for example Services is current on a service page).
- The sticky header must not cover focused elements.
- Important header controls aim for 44 by 44 CSS pixels (Section 8, Touch targets).

### 7.5 Parent Item Control (approved, IA-07)

The dropdown parent is made of **two separate elements**, a link and a toggle button:

- The label ("Services" or "Service Areas") is a link to its overview page.
- A small toggle button next to it opens and closes the dropdown. It has an accessible name and reports its expanded or collapsed state.
- Hover and focus on the parent may also reveal the panel.
- Esc closes the panel and returns focus to the toggle button.
- The toggle is not placed inside the link, and the link never takes the role of a toggle. Each has its own accessible name (for example "Services" for the link and "Show services menu" for the toggle) and its own focus stop.

FRD FR-GLOBAL-008 describes one element that both links and opens with Enter or Space. It does not match this decision and must be corrected when the FRD is next revised (Section 17, C-4).

## 8. Mobile Navigation

| Aspect | Expected structure |
| ------ | ------------------ |
| Opening and closing | A menu button in the header opens a panel. The panel closes with a close button, the Esc key, and after the visitor chooses a link (FRD FR-GLOBAL-011). |
| Hierarchy | Level 1: Services, Service Areas, Insurance, About, Contact. Level 2: inside Services and Service Areas only. |
| Expandable groups | Services and Service Areas expand in place. Each begins with its "All services" or "All service areas" link, followed by the detail links. |
| Expander control (approved, IA-07) | Each expandable item has a toggle button that reports expanded or collapsed. Its overview page is reached with the first link inside the group, not by the toggle. |
| Group labels | None. The expanded Services group is the same flat list as the desktop dropdown (IA-06). |
| CTA visibility | The "Get a Quote" CTA and the phone action stay visible in the header without opening the menu (FRD FR-GLOBAL-014 and 015). The CTA may be repeated inside the panel. |
| Focus and keyboard | Depends on the menu type (IA-23). **If the menu is a modal drawer** (it covers the page and blocks what is behind it): focus stays inside it while open, the page behind is inert and does not scroll, and Esc closes it. **If it is a non-modal panel** (an inline disclosure): focus is not trapped, the page behind stays usable, and no scroll lock is applied. A focus trap is applied only for a true modal drawer. Closing without choosing a link returns focus to the menu button. |
| After navigation | The panel closes and the new page loads. Focus then moves to the main content or the page heading (H1) of the new page. It does not stay on the menu button and does not return to the top of the document. |
| Touch targets | The minimum is 24 by 24 CSS pixels (FRD FR-ACCESSIBILITY-010, WCAG 2.2 AA). **Important controls aim for 44 by 44 CSS pixels:** the menu button, the close button, the dropdown and expander toggles, mobile menu links, the header "Get a Quote" CTA, and the phone action. 44 by 44 is a design preference. It is not a compliance claim. |

## 9. Footer Navigation

The footer is the same on all 29 pages. It contains only links to pages in the approved inventory.

| Group | Contents | Notes |
| ----- | -------- | ----- |
| Brand | "AutoGlass Pro", tagline "Clear Vision. Complete Confidence.", descriptor "Professional Automotive Glass Services" | Brand Guidelines 3. |
| Main pages | Home, About Us, Services Overview, Service Areas Overview, Insurance, Contact Us | Six links (FRD FR-GLOBAL-021). |
| Services | The 11 service links | Same order as the Services dropdown. |
| Service Areas | The 8 location links | Same order as the dropdown. |
| Contact information | Demo phone `+1 202-555-0147`, demo email `hello@autoglasspro.example`, and the demo notice | No street address, no social links (FRD FR-GLOBAL-025). |
| Legal and utility | Privacy Policy, Terms & Conditions, HTML Sitemap | The legal pages are footer-only, and the HTML Sitemap is also linked there (approved, IA-11). Privacy Policy is also linked from the form acknowledgment. |

The footer does not contain links to pages that are not in the inventory (no blog, no careers, no social pages, no search).

### 9.1 Responsive Footer Layout

The footer holds 19 service and location links (11 services and 8 locations), six main-page links, three legal and utility links, and the contact block. The exact layout is a design decision for the wireframe phase. The behavior below applies at every size.

| Aspect | Requirement |
| ------ | ----------- |
| Link availability | All 19 service and location links are real links in the page content. They do not depend on a script to appear. |
| Grouping | Services and Service Areas are separate groups, each with its own heading. The order matches the dropdowns. |
| Narrow screens (320 to 360px) | Groups stack in a single column. No horizontal scrolling. Links have enough spacing to tap without hitting a neighbor. |
| Tablet | Groups may sit in two columns. |
| Desktop and large screens | Groups may sit in several columns so that the 19 links do not make the footer unreasonably tall. |
| Collapsing | Not required. If a group is collapsed on small screens, it follows the same toggle rules as the mobile menu: a button with an expanded state, operable by keyboard. |
| Contact block | The demo phone, demo email, and demo notice stay visible together at every size. |
| Reading order | The visual order and the keyboard order match. |

## 10. Service Information Architecture

### 10.1 Structure

- All 11 service pages are **direct children of the Services Overview** and **siblings of each other**. The URL depth is one level below `/services`. Flat structure approved (IA-17).
- There are no parent-child relationships between services. Nesting such as `/services/windshield/repair` is not recommended, because it would pair pages artificially and would not match the PRD page list.
- Relationships between services are expressed through related links and overview pages, not through URL nesting.

### 10.2 Is a Service Directory Page Necessary?

Yes. The PRD lists "Services Overview" as a main page. It serves three purposes: it gives visitors a place to compare services, it is the breadcrumb parent of the 11 pages, and it is the target of the "All services" link in navigation. Approved (IA-01).

### 10.3 Page Roles

| Role | Services | Purpose |
| ---- | -------- | ------- |
| Specific service | #1 Windshield Repair, #2 Windshield Replacement, #6 Window Regulator Repair, #7 Rear Glass Replacement, #8 Side Window Replacement, #9 ADAS Calibration, #10 Tesla, #11 RV | One clear intent each. |
| Overview-type service | #3 Auto Glass Repair, #4 Auto Glass Replacement, #5 Car Window Replacement | Explain a broad topic and send visitors to the right specific page. |

### 10.4 Where Services Overlap, and How to Link Them

| Overlap | Distinction | Illustrative relationship (not final) |
| ------- | ----------- | ------------------------ |
| #3 Auto Glass Repair and #1 Windshield Repair, #6 Window Regulator Repair | #3 covers repair across glass types. #1 is windshields. #6 is the lifting mechanism. | #3 links to #1 and #6. #1 links back to #3 as the broader topic. |
| #4 Auto Glass Replacement and #2, #7, #8 | #4 is the broad replacement overview. #2, #7, and #8 are specific glass. | #4 links to #2, #7, and #8. Each of these links back to #4. |
| #5 Car Window Replacement and #8, #7, #6 | #5 covers car windows in general with routing to side, rear, and mechanism pages. | #5 links to #8, #7, and #6. |
| #1 and #2 | Repair versus replacement of the same glass. | Link each to the other. |
| #2 and #9 ADAS Calibration | Calibration relates to driver assistance systems that some vehicles have. | #2 and #9 link to each other where relevant, with qualified wording. |
| #10 Tesla and #2, #9 | Vehicle-specific page. | #10 links to #2 and #9. No claim of affiliation. |
| #11 RV and #2, #1 | Vehicle-specific page. | #11 links to #2 and #1. |

The relationships in this table only illustrate the distinctions between overlapping services. The **final related-service mapping is deferred to Phase 1B.5** (IA-10). No related-service link in this table is final or approved. The related-service lists in the FRD draft are not adopted here either.

### 10.5 Navigation Paths

| From | To | Path |
| ---- | -- | ---- |
| Home | Any service | Header dropdown (two actions), the Services Overview (two actions), or the footer (one action). Home featured cards link to featured services. |
| Home | All 11 services | Reachable from every page through the dropdown and the footer. |
| Service page | Contact | Primary Quote CTA (with the service passed on), header CTA, footer contact links. |
| Service page | Other services | Related service links and the breadcrumb to the Services Overview. |
| Service page | Insurance | Contextual link where relevant. |
| Service page | Locations | Link to the Service Areas Overview (required). Direct links to specific locations only where page context and content support them (approved, IA-09). |

## 11. Location Information Architecture

### 11.1 Structure

- The 8 locations are **direct children of the Service Areas Overview** and siblings of each other. No region hierarchy is created, because all 8 are in one metropolitan area (PRD 4).
- No additional city pages are created.

### 11.2 Is a Service Areas Directory Page Necessary?

Yes. The PRD lists "Service Areas Overview" as a main page. It lists all 8 locations, explains what to do when a visitor's city is not listed (FRD FR-LOCATION-003), and is the breadcrumb parent. Approved (IA-02).

### 11.3 Relationships

| Relationship | Rule | Status |
| ------------ | ---- | ------ |
| Location to services | A location page links only to services that its content data explicitly selects, with a qualification about availability. It does not list all 11 services by default. If none is selected, it links to the Services Overview. | User decision on FRD OQ-07 (selection rule still open) |
| Service to locations | Service pages link to the Service Areas Overview. Links to individual locations are contextual only. | Approved (IA-09) |
| Location to location | **No nearby-location links.** No geographic relationship is defined until it is verified. | User decision on FRD OQ-09; approved (IA-15) |
| Location to Contact | Quote CTA, with the location passed on. | FRD FR-LOCATION-018 |

#### Availability Wording Rules

A list of selected services on a location page is **relevant information, not a commitment** that the service is available.

- The services section does not use headings, labels, or phrasing that confirm availability (for example "Available in {city}" or "We serve {city}").
- It does not use checkmarks, badges, or other visual cues that suggest a confirmed service.
- A visible qualification stays next to the list: availability depends on the vehicle and the request, and it is not confirmed by the listing.
- The same rule applies to the location summary on Home, the Service Areas Overview, and any service-page link to a specific location.
- Choosing a location in the quote form, including `Other / Not Listed`, never confirms availability (FRD FR-FORM-053).
- The exact wording is content work. The rule is the constraint on that wording.

### 11.4 Navigation Paths

| From | To | Path |
| ---- | -- | ---- |
| Home | Any location | Header dropdown, the Service Areas Overview, or the footer. Home also shows a location summary. |
| Location | Service | Services section links. |
| Location | Contact | Quote CTA and header CTA. |
| Location | Other locations | Through the breadcrumb to the Service Areas Overview, or the dropdown. Not through nearby links. |

### 11.5 Breadcrumb

Home > Service Areas > {Location}. See Section 13.

### 11.6 Open Geographic Question

Which locations may be shown as "nearby" is a geographic claim. It must be verified against public map sources before it is added. Approved (IA-15): no nearby-location relationships until they are geographically verified.

## 12. Internal Linking Architecture

"Required" means the FRD or PRD already requires it. "Recommended" means this document suggests it.

| # | Source | Destination | Purpose | Placement or context | Level |
| - | ------ | ----------- | ------- | -------------------- | ----- |
| 1 | Home | Services Overview, Service Areas Overview, Insurance, About, Contact | Reach every main section | Header, footer, and Home sections | Required |
| 2 | Home | Featured service pages | Show important services | Featured services section | Required (which services is a content decision) |
| 3 | Home | Services Overview | See all services | Featured services section | Required |
| 4 | Home | Location pages and Service Areas Overview | Show where the business lists service | Location summary section | Required |
| 5 | Home | Insurance | Explain insurance information | Insurance teaser (Should Have) | Recommended |
| 6 | Home | Contact (quote form) | Convert | Hero and final CTA | Required |
| 7 | Services Overview | All 11 service pages | Choose a service | Service cards | Required |
| 8 | Services Overview | Specific service pages from guidance text | Help choose between repair and replacement | Guidance section | Required |
| 9 | Overview-type service (#3, #4, #5) | Relevant specific service pages | Route visitors to the right page | Body content | Required |
| 10 | Specific service page | Related services | Cross-navigation | Related services section | Intended section. The number of links is not fixed. The final mapping is not approved and is deferred to Phase 1B.5 (IA-10). |
| 11 | Specific service page | The broader overview-type page it belongs to (where one applies) | Context | Body content or related section | Recommended (not final; mapping deferred to Phase 1B.5, IA-10) |
| 12 | Service page | Service Areas Overview | Check where the service is listed | Body or CTA area | Required |
| 13 | Service page | Specific location pages | Contextual links | Body content where it helps the reader | Allowed only where page context and content support it (approved, IA-09) |
| 14 | Service page | Insurance | Insurance information | Contextual link where relevant | Recommended |
| 15 | Service page | Contact (quote form) with service passed on | Convert | Quote CTA | Required |
| 16 | Service Areas Overview | All 8 location pages | Choose a location | Location list | Required |
| 17 | Service Areas Overview | Contact quote form with the `Other / Not Listed` option | Help visitors whose city is not listed | Guidance text | Required |
| 18 | Location page | Selected service pages | Show relevant services, qualified | Services section | Conditional: only for services explicitly selected in the location's content data. A selection is not proof of availability. |
| 19 | Location page | Services Overview | Fallback when no service is selected | Services section | Required as fallback |
| 20 | Location page | Contact quote form with location passed on | Convert | Quote CTA | Required |
| 21 | Location page | Service Areas Overview | Return to the list | Breadcrumb | Required |
| 22 | Insurance | Services Overview | Find the service | Body content and CTA | Required |
| 23 | Insurance | Specific service pages | Context for repairs and replacement | Body content | Recommended, only where content supports it |
| 24 | Insurance | Contact | Ask a question or request a quote | CTA | Required |
| 25 | About | Services Overview and Contact | Next steps | CTA area | Required |
| 26 | About | Process or trust content | No standalone Trust or Quality page is created. Process-oriented trust content may appear contextually on Home, About, and service pages. | Contextual only | Not applicable |
| 27 | Contact | Services Overview, Insurance, Privacy Policy | Help and information | Page body and form label | Required for the Privacy Policy link. Recommended for the other two. |
| 28 | Privacy Policy and Terms & Conditions | Each other and Contact | Related legal and contact information | Page body | Recommended |
| 29 | Footer (all pages) | Main pages, services, locations, legal pages, HTML Sitemap | Sitewide access | Footer | Required |
| 30 | Custom 404 | Home, Services Overview, Contact | Recovery | Page body | Required |
| 31 | HTML Sitemap | All other routes | Discovery | Grouped list | Required |

### 12.1 Related Services

- Related-service sections remain part of the intended service-page structure.
- A specific service page does not have to show exactly 2 to 4 links. It shows fewer when fewer links are genuinely relevant.
- The actual related-service mapping is **not approved** in Phase 1B.4. The final mapping is deferred to Phase 1B.5 (Service & Location Content Architecture) (IA-10).
- No additional relationships are invented here.

### 12.2 Location-to-Service Links

- A location page links only to service pages that are explicitly selected in its content data.
- If no service is selected, the page links to the Services Overview.
- A content selection is not proof of actual service availability.
- AutoGlass Pro is a fictional portfolio demonstration. A selected service is never presented as verified real-world availability or as a commitment to serve a location (see the Availability Wording Rules in Section 11.3).

### 12.3 Trust Content

- No standalone Trust or Quality page is created.
- Process-oriented trust content may appear contextually on Home, About, and service pages.
- No fabricated testimonials, customer identities, reviews, star ratings, review counts, or unsupported business claims appear anywhere (PRD 8.2).

### 12.4 General Linking Rules

- Use descriptive anchor text based on the page name. Do not repeat the same keyword phrase as the anchor on many links.
- Do not add links solely to increase the internal-link count.
- No link implies unverified service availability.
- All other relationships in the matrix keep their approved or recommended level.

## 13. Breadcrumb Architecture

### 13.1 Approved Scope

PRD marks breadcrumbs as Should Have. FRD OQ-16 and IA-08 (both approved by the user) place them on **service and location detail pages only**.

### 13.2 Hierarchy

| Page | Breadcrumb | Shown? |
| ---- | ---------- | ------ |
| Home | None | No |
| About, Insurance, Contact | None. These are one level below Home, so a trail adds little. | No (approved, IA-08) |
| Services Overview | Home > Services | No (approved, IA-08). It is one level deep. |
| Service Areas Overview | Home > Service Areas | No (approved, IA-08). It is one level deep. |
| Service detail | Home > Services > {Service name} | Yes |
| Location detail | Home > Service Areas > {Location name} | Yes |
| Privacy Policy, Terms & Conditions | None | No (approved, IA-08) |
| HTML Sitemap | None | No |
| Custom 404 | None | No |

### 13.3 Behavior

| Aspect | Rule |
| ------ | ---- |
| Links | Earlier levels (Home and the directory page) are links. The current page is plain text, not a link. |
| Current page | Marked as the current page for assistive technology. |
| Landmark | The trail is a navigation region with a clearly named landmark (for example "Breadcrumb"). |
| Parent behavior | Each parent link goes to the directory page or Home, matching the sitemap. |
| Mobile | The trail stays visible. Labels may wrap onto additional lines. The trail never causes horizontal overflow. |
| Names | Breadcrumb labels use the page name. "Services" and "Service Areas" are used for the directory levels. |

### 13.4 Structured Data

- The visible breadcrumb and the breadcrumb structured data are generated from the same source data.
- Breadcrumb structured data is generated only for pages that show a visible breadcrumb (service and location detail pages). No breadcrumb structured data is generated for any other page.
- Breadcrumb structured data is implemented in the SEO implementation phase (Roadmap Phase 12, SEO & Content Optimization), after route and metadata decisions are established.
- The structured data must be accurate. It does not make a page indexable (Section 14.1).

### 13.5 Implementation Timing (approved)

- **Visible breadcrumbs** are built with the page templates in Roadmap Phase 7 (Service Pages) and Phase 8 (Location Pages). They are not deferred to Phase 12.
- **Breadcrumb structured data** is built in the SEO implementation phase.
- The Roadmap currently lists "Breadcrumbs" as a Phase 12 deliverable. It needs a later documentation synchronization (Section 17, C-5). The Roadmap is not edited in this task.

## 14. SEO Structural Considerations

This section covers structure only. Keyword strategy and copy belong to the SEO and Content Strategy phase. No ranking or traffic result is promised.

| Topic | Structural requirement |
| ----- | ---------------------- |
| Unique URL per page | Each of the 28 routes has one unique URL. No two pages share content under different URLs. |
| Indexing | Every public demo page carries `noindex` (Section 14.1). |
| Canonical | Self-referencing, absolute, lowercase, no trailing slash (except `/`), no query string (Section 14.5). Kept on every page, including `noindex` pages. Canonical does not replace `noindex`. |
| XML sitemap | The endpoint may exist as a technical resource. It lists no `noindex` URL, so it lists none of the 28 page URLs (Section 14.2). |
| `robots.txt` | References `/sitemap.xml` and does not block crawlers (Section 14.3). |
| HTML Sitemap | `/sitemap` is a separate, user-facing page that links to the other 27 URL routes (Section 14.4). |
| Internal linking hierarchy | Home links to the five main sections. The directory pages link to their children. Children link back through breadcrumbs. Every page is reachable within three clicks of Home through the header dropdowns (two clicks typical). |
| Orphan pages | None. Every page appears in the footer or in navigation, and in the HTML Sitemap. |
| Breadcrumb structured data | Only for service and location detail pages, built in the SEO phase from the same data as the visible trail (Section 13.4). |
| Titles and headings | Each page has a unique title and exactly one H1. Directory pages and their children have different titles and different H1s. |
| Legal and utility routes | Legal pages are footer-only. They have unique metadata (FRD FR-LEGAL-012). The HTML Sitemap is a utility page. All carry `noindex` like every other page (IA-13). |
| Thin and duplicate pages | Service pages must have distinct content and intent. Location pages must be genuinely distinct. Combined service-and-city URLs are not created (Section 6.3, Option D). Overview-type pages must not repeat the full text of the specific pages. |
| Pre-selected form links | Query parameters are acceptable (IA-16). They carry no personal data, and the canonical stays on `/contact` without query parameters. |
| Structured data accuracy | Structured data may describe only what the site states. It must not represent the demo business as a verified real business, and must not contain review or rating data (PRD 8.3). |

### 14.1 Indexing Policy (approved, resolved: IA-13)

AutoGlass Pro is a fictional portfolio demonstration, not a verified operating business.

**Decision: `noindex` on all public demo website pages.** This decision is resolved. It is not an open question.

| Item | Policy |
| ---- | ------ |
| Scope | All 28 URL routes: Home, Services Overview, Service Areas Overview, Insurance, About, Contact, the 11 service pages, the 8 location pages, Privacy Policy, Terms & Conditions, and the HTML Sitemap. The Custom 404 response must also not be indexable. |
| Directive | Every page carries a `noindex` directive (a robots meta tag or an equivalent HTTP header). How it is applied is still open (IA-22). |
| No real-business impression | The pages must not imply that they represent a real operating business. The demo notices stay in place (FRD FR-GLOBAL-046). |
| Technical SEO versus permission to index | The two are separate. The URL structure, unique metadata, absolute canonical URLs, heading hierarchy, internal links, and accurate structured data are built as portfolio work. Building them does not give permission to index the pages. Canonical URLs do not replace `noindex`. |
| Reason | The site describes a fictional business. Public search results could mislead people. |
| Limits | `noindex` is a directive that search engines may honor when they next fetch a page. This document does not claim that it removes already-indexed URLs immediately or on any fixed date. |
| Reassessment | Indexing is reassessed only if AutoGlass Pro becomes a real, verified business. Then the indexing policy, the XML sitemap, `robots.txt`, the demo notices, and the legal pages are reviewed and approved before any `noindex` is removed. |

### 14.2 XML Sitemap (approved, IA-21)

- No `noindex` URL is listed in the XML sitemap.
- All 28 page URLs are excluded. The Custom 404, the form handler, `/sitemap.xml`, and `/robots.txt` are also excluded.
- The `/sitemap.xml` endpoint may be implemented as a technical resource. It must not list `noindex` URLs.
- An empty valid sitemap is acceptable if the implementation needs it, or the implementation may use another standards-compliant approach that does not list `noindex` URLs.
- A sitemap that lists `noindex` URLs is not created just to demonstrate the feature.
- `/sitemap` is the user-facing HTML Sitemap page. `/sitemap.xml` is the XML resource. They are different things.

### 14.3 robots.txt (approved, IA-21)

- `/robots.txt` references `/sitemap.xml` using the public site base URL (from `NEXT_PUBLIC_SITE_URL`).
- It does not use `Disallow: /` or any other rule that stops crawlers from reaching pages and reading their `noindex` directives.
- Public demo pages are not blocked in `robots.txt` to hide them from indexing.
- The exact `robots.txt` implementation belongs to the SEO implementation phase.

### 14.4 HTML Sitemap (approved)

- `/sitemap` stays a distinct HTML page.
- It groups public routes into Main, Services, Locations, and Legal, using the same underlying content data as the navigation where that fits.
- It links to the **other 27 URL routes** in the inventory: 6 main (including Home), 11 services, 8 locations, and 2 legal. It is one of the 28 routes, so it does not need to list itself.
- It does not list the Custom 404, which is not a route.
- It remains useful for human navigation, remains `noindex`, and is not listed in the XML sitemap.

### 14.5 Canonical URLs (approved, IA-12)

- Absolute canonical URL, built from the public base URL in `NEXT_PUBLIC_SITE_URL`.
- Lowercase path. No trailing slash, except the root path `/`.
- No query string in canonical URLs.
- Query parameters that preselect a service or location on `/contact` do not create separate canonical URLs.
- Every page has its own canonical URL. Overview pages and detail pages never share one.
- Canonical and `noindex` serve different purposes. Canonical names the preferred URL for a page. `noindex` asks search engines not to index it. Canonical does not replace `noindex`.

## 15. Mermaid Sitemap Diagram

Legend: blue = main, green = service, orange = location, grey = legal and utility, dashed outline = navigation grouping that is not a route, red outline = system response without its own URL. All URLs in the diagram are approved (IA-01 to IA-04).

```mermaid
flowchart TD
    HOME["Home<br/>/"]:::main

    HOME --> SERV["Services Overview<br/>/services"]:::main
    HOME --> AREAS["Service Areas Overview<br/>/service-areas"]:::main
    HOME --> INS["Insurance<br/>/insurance"]:::main
    HOME --> ABOUT["About Us<br/>/about"]:::main
    HOME --> CONTACT["Contact Us<br/>/contact"]:::main

    CONTACT -.-> FORM(["Quote form<br/>UI state, no route"]):::group

    SERV --> S1["Windshield Repair"]:::service
    SERV --> S2["Windshield Replacement"]:::service
    SERV --> S3["Auto Glass Repair"]:::service
    SERV --> S4["Auto Glass Replacement"]:::service
    SERV --> S5["Car Window Replacement"]:::service
    SERV --> S6["Window Regulator Repair"]:::service
    SERV --> S7["Rear Glass Replacement"]:::service
    SERV --> S8["Side Window Replacement"]:::service
    SERV --> S9["ADAS Calibration"]:::service
    SERV --> S10["Tesla Windshield Repair and Replacement"]:::service
    SERV --> S11["RV Windshield Repair and Replacement"]:::service

    AREAS --> L1["Phoenix"]:::location
    AREAS --> L2["Scottsdale"]:::location
    AREAS --> L3["Glendale"]:::location
    AREAS --> L4["Peoria"]:::location
    AREAS --> L5["Tempe"]:::location
    AREAS --> L6["Mesa"]:::location
    AREAS --> L7["Chandler"]:::location
    AREAS --> L8["Gilbert"]:::location

    HOME -.-> FOOT(["Footer-only group<br/>not a route"]):::group
    FOOT --> PRIV["Privacy Policy<br/>/privacy-policy"]:::legal
    FOOT --> TERMS["Terms and Conditions<br/>/terms"]:::legal
    FOOT --> HSITE["HTML Sitemap<br/>/sitemap"]:::legal

    NF["Custom 404<br/>no URL, shown for unknown URLs"]:::system

    classDef main fill:#dbeafe,stroke:#1e3a8a,color:#111;
    classDef service fill:#dcfce7,stroke:#166534,color:#111;
    classDef location fill:#ffedd5,stroke:#9a3412,color:#111;
    classDef legal fill:#e5e7eb,stroke:#374151,color:#111;
    classDef group fill:#ffffff,stroke:#6b7280,stroke-dasharray: 5 5,color:#111;
    classDef system fill:#fee2e2,stroke:#991b1b,color:#111;
```

Compact route inventory for developers (see Section 5 for full details):

| Group | Count | Routes (approved) |
| ----- | ----- | ----------------- |
| Main | 6 | `/`, `/services`, `/service-areas`, `/insurance`, `/about`, `/contact` |
| Service | 11 | `/services/{slug}` for the 11 slugs in Section 6.2 |
| Location | 8 | `/service-areas/{slug}` for the 8 slugs in Section 6.2 |
| Legal | 2 | `/privacy-policy`, `/terms` |
| Utility | 1 route and 1 response | `/sitemap` (route); Custom 404 (response, no URL) |
| **Total pages** | **29** | 28 routes plus the 404 |

## 16. Decisions and Open Questions

Status values: **Approved** (decided by the user), **Deferred** (moved to a later step), **Gate** (approved as a condition), **Open** (not decided).

| ID | Question | Decision | Status | Why it matters | Alternatives and consequences (original analysis) |
| -- | -------- | -------- | ------ | -------------- | ------------------------------------------------- |
| IA-01 | Is `/services` a standalone Services Overview page? | Approved as a standalone Services Overview page. | Approved | It sets the breadcrumb parent, the "All services" link, and the directory role. | **Yes:** matches the PRD page list. **No:** the PRD page list must change, and breadcrumbs lose their parent. |
| IA-02 | Is `/service-areas` a standalone Service Areas Overview page? | Approved as a standalone Service Areas Overview page. | Approved | Same reasons, and it hosts the "city not listed" guidance (FRD FR-LOCATION-003). | **Yes:** matches the PRD. **No:** the PRD page list must change. |
| IA-03 | What are the final URL pattern and slug conventions? | `/services/{slug}` and `/service-areas/{slug}`, lowercase kebab-case. | Approved | Every route, link, canonical, and sitemap entry depends on it. | **A:** consistent with Tech Spec and PRD. **B** (`/locations`): no strong benefit. **C** (flat): loses grouping. **D** (service-city combos): thin-page risk, not recommended. |
| IA-04 | Final slugs for the Tesla page, RV page, Terms, and HTML Sitemap. | `tesla-windshield-repair-replacement`, `rv-windshield-repair-replacement`, `/terms`, `/sitemap`. | Approved | Slugs become permanent. | Using `and` in slugs gives longer URLs. `/terms-and-conditions` matches the page name but is longer. `/sitemap` sits next to `/sitemap.xml`. They are different paths. This should still be confirmed when implemented. |
| IA-05 | Final primary navigation labels and order. | Services, Service Areas, Insurance, About, Contact. The navigation label is "About". The page title and H1 stay "About Us". | Approved | Labels appear in header, mobile menu, and breadcrumbs. | Using "About Us" as the label makes the header longer. Page titles stay "About Us" and "Contact Us". |
| IA-06 | Dropdown or mega menu? | Simple dropdowns. No mega menu. No group labels in the dropdowns in the MVP. | Approved | Affects navigation complexity and accessibility. | **Dropdown:** simple. **Mega menu:** more complex, no benefit at 12 and 9 links. Group labels are not used in the MVP dropdown. |
| IA-07 | How does a dropdown parent behave? | A separate link for the parent and a separate toggle button for opening and closing the dropdown. They are two separate elements. | Approved | Keyboard and screen-reader behavior. | **Link plus toggle:** clear for assistive technology. **Toggle only:** the overview is reached from the first dropdown item. **Single combined element:** ambiguous for keyboard users. |
| IA-08 | Final breadcrumb hierarchy. | Breadcrumbs only on service and location detail pages. Visible breadcrumbs are built in Roadmap Phases 7 and 8. Breadcrumb structured data is built in the SEO phase. | Approved | Affects templates, structured data, and Roadmap timing. | **More pages with trails:** more markup with little value at one level. **Detail pages only:** matches FRD OQ-16. |
| IA-09 | Do service pages link to all 8 locations, or only relevant ones? | Service pages link to the Service Areas Overview. They link to individual locations only when page context and content support it. | Approved | A full link mesh creates 88 repeated links and implies availability everywhere. | **All:** simple, implies availability everywhere. **Contextual:** accurate, needs content decisions. **Overview only:** safest, least direct. |
| IA-10 | Which related-service mapping is used? | Final related-service mapping deferred to Phase 1B.5. No related-service link is final until then. A page does not have to show a fixed number of related links. | Deferred | Defines related-links content data. | The FRD Section 7.3 mapping is a draft. Using it unapproved risks rework. |
| IA-11 | Are legal pages footer-only? | Legal pages are footer-only. The HTML Sitemap is also linked in the footer. | Approved | Affects the footer and discovery of legal pages. | Adding legal links to the header adds clutter. |
| IA-12 | Final canonical and trailing-slash policy. | Lowercase URLs, kebab-case, no trailing slash, absolute canonical URLs without query parameters. | Approved | Duplicate-URL risk. | A trailing-slash policy would need redirects in the other direction. |
| IA-13 | Indexing policy for the public demo. | The public portfolio demo is not indexed. `noindex` on all 28 URL routes. `noindex` URLs excluded from the XML sitemap. No `robots.txt` rule that prevents crawlers from reading `noindex`. SEO metadata and structure stay portfolio-quality. Reassess only if the project becomes a real, verified business. | Approved (resolved) | The site describes a fictional business. Public indexing could mislead people. | **Index all:** shows full SEO work but may mislead. **Index key pages only:** reduces thin-page risk. **No index (chosen):** avoids misleading people. It conflicts with PRD 15.7 and FRD FR-GLOBAL-044, which expect a sitemap that lists every public page (Section 17, C-11). |
| IA-14 | What do Quote CTAs link to before the form exists? | The Contact page may exist before the form. Before the form is available it shows demonstration contact information and a clear unavailable state. It never shows a false success state. | Approved | CTAs appear from Phase 4. | **Early Contact page:** no broken CTA. **Hide CTAs:** weaker early design. A Roadmap sync is needed (C-8). |
| IA-15 | Which locations may be described as nearby? | No nearby-location relationships until geographically verified. | Approved | It is a geographic claim. | **No links:** accurate, fewer links. **Verified links:** better navigation, needs verification. |
| IA-16 | How does the quote CTA pass the service or location? | Service or location context may be passed to Contact without personal data. Query parameters are acceptable. Canonical URLs exclude query parameters. | Approved | Affects URLs and the canonical policy. | **Query parameters:** simple, need a canonical rule. **Fragment or other state:** no URL variants, less shareable. |
| IA-17 | Are overview-type services nested? | Service pages stay flat under `/services`. | Approved | URL depth and breadcrumb structure. | **Flat:** simple, matches the PRD list. **Nested:** deeper URLs, and several specific pages would sit under more than one overview. |
| IA-18 | Should services be grouped by need? | Optional service grouping deferred to Phase 1B.5. It does not add labels to the MVP dropdown (IA-06). | Deferred | Affects the directory page and optional dropdown labels. | **Grouped:** easier scanning. **Not grouped:** simple. The PRD lists it as optional. |
| IA-19 | Are there additional system routes? | No additional standalone system routes beyond the approved inventory and framework-level error handling. | Approved | The inventory count depends on it. | A separate route would be a new page and needs approval. |
| IA-20 | What is the status of Phase 1B.3? | The FRD must be reviewed and approved before Phase 1B.5 begins. | Gate (condition not met: the FRD is still a draft) | Many decisions depend on it. | Moving on with a draft risks rework. |
| IA-21 | While every page is `noindex`, what does `/sitemap.xml` contain, and does `/robots.txt` reference it? | `/sitemap.xml` may exist as a technical resource but lists no `noindex` URL (an empty valid sitemap is acceptable, or another standards-compliant approach). `/robots.txt` references `/sitemap.xml` with the public base URL and does not block crawlers. | Approved | IA-13 excludes `noindex` URLs from the sitemap, while PRD 15.7 and FRD FR-GLOBAL-044 expect every public page to be listed. | **Empty or no-URL sitemap (chosen):** consistent with IA-13. **List the URLs anyway:** contradicts IA-13 and is not done. The PRD and FRD wording needs a later sync (C-11). |
| IA-22 | How is `noindex` applied and switched? | Not decided. Recommendation: one site-level indexability setting that controls the robots directive on every page and the sitemap contents, so the policy can be reassessed in one place. | Open | A single control avoids pages that are missed or inconsistent. | **Single setting:** may need one configuration value (the project allows new environment variables only when a requirement needs them). **Per page:** easy to miss pages. **Meta tag or header:** either works for pages. Non-page responses such as the form handler must also not be indexable. |
| IA-23 | Is the mobile menu a modal drawer or a non-modal inline panel? | Not decided. Recommendation: decide at the wireframe stage. The focus and scroll rules in Section 8 depend on the answer. | Open | A focus trap is correct only for a true modal drawer. A trap on a non-modal panel traps keyboard users. | **Modal drawer:** focus trap, inert background, scroll lock, Esc. **Non-modal panel:** no trap, page stays usable. |

Remaining open items after this update: **IA-22**, **IA-23**, and the **IA-20 gate**. IA-10 and IA-18 are deferred to Phase 1B.5. Open questions in the FRD (for example OQ-04, OQ-07 selection rule, OQ-08) are outside this document.

## 17. Consistency Review Against Existing Documentation

These are reported only. No existing document was changed.

| # | Documents | Finding | Suggested handling |
| - | --------- | ------- | ------------------ |
| C-1 | Phase 1B.4 request, PRD | The main-page list in the request (Home, About Us, Insurance, Contact, Privacy Policy, Terms & Conditions) is not the complete inventory. The approved inventory is 6 main pages (Home, Services Overview, Service Areas Overview, Insurance, About, Contact), 11 service pages, 8 location pages, 2 legal pages, and 1 HTML Sitemap. That is **28 URL routes**. The Custom 404 is one more page/template without its own URL, so the total is **29 pages/templates** when the 404 is counted. | This document follows the PRD inventory. The original six-page list is not treated as the complete main-page inventory. No other document is edited. |
| C-2 | PRD 5 and 17, FRD | The PRD says URL and sitemap work belong to "Phase 1B.3". That reference is outdated: 1B.3 became the FRD and the sitemap work is Phase 1B.4. | A later documentation synchronization must correct the phase reference. The PRD is not edited now. |
| C-3 | PRD header, FRD header | The PRD says "waiting for user review" and the FRD is a draft v0.2. | Update the status of each document only after it has actually been reviewed and approved. Approval is not claimed here. |
| C-4 | FRD FR-GLOBAL-008 | It assigns both link behavior and toggle behavior to one dropdown parent element (Enter or Space opens the menu, and the item also links to its overview). | Approved pattern (IA-07): the parent navigation label is a link to its overview page, and a separate toggle button opens and closes the dropdown. One element never has both behaviors. The FRD needs correction in a later documentation sync. It is not edited now. |
| C-5 | PRD 12.5 and 14, FRD FR-GLOBAL-035, Roadmap Phase 12 | The PRD marks breadcrumbs as Should Have. The FRD places them on the service and location templates. The Roadmap lists "Breadcrumbs" under Phase 12. | Approved (IA-08): visible breadcrumbs are built in Roadmap Phases 7 and 8. Breadcrumb structured data is built in the SEO phase. The Roadmap needs a later synchronization. It is not edited now. |
| C-6 | Tech Spec Section 3 and 4 | The route list has no HTML Sitemap page route, which the PRD requires. The folder list has `sitemap.ts` for the XML sitemap. | The route `/sitemap` must be added to the Technical Spec in the later documentation synchronization. It stays distinct from `/sitemap.xml`. The Technical Spec is not edited now. |
| C-7 | FRD FR-GLOBAL-042 | The acceptance criterion says the HTML Sitemap lists "the other 28 public pages". The HTML Sitemap is one of the 28 URL routes, so it links to **27 other URL routes** (28 including itself). | The wording must be corrected to 27 other URL routes in a later FRD revision. The FRD is not edited now. |
| C-8 | Roadmap Phases 4 to 10, FRD FR-GLOBAL-050 | The Contact page is built in Phase 9 and the form in Phase 10, while Quote CTAs and navigation appear earlier. | Approved behavior (IA-14): before the Contact page and form are available, CTAs must not lead to broken or fake form behavior. When Contact exists but the form is not implemented, it shows the available demo contact information and a clear form-unavailable state. Once the demo form is implemented, it is prefilled with the approved service or location context where applicable. A successful submission is never faked. The Roadmap and FRD need a later synchronization. |
| C-9 | Tech Spec Section 5 | The conceptual content models lack a page role (overview or specific), related-service references, and location-to-service selections. | Deferred to Phase 1B.5 (Service & Location Content Architecture). The Technical Spec is not edited now. |
| C-10 | FRD FR-LOCATION-017 and this document | "Nearby locations" is a deferred feature in the FRD. | Approved deferral (IA-15): no nearby-location links until the geographic relationships are verified. No document change is needed beyond recording this. |
| C-11 | PRD 12.5 and 15.7, FRD FR-GLOBAL-044, IA-13 | The PRD and FRD expect an XML sitemap that lists every public page. IA-13 makes every demo page `noindex` and excludes `noindex` URLs from the sitemap, so the sitemap would list none. | Resolved by IA-21: the sitemap may list no URLs while every page is `noindex`. The PRD and FRD wording needs a later documentation sync. |
| C-12 | FRD FR-LEGAL-012 | FRD says whether legal pages are indexed is decided in the SEO phase. IA-13 already decides that all demo pages are `noindex`. | Update FRD FR-LEGAL-012 in a later documentation sync. |
| C-13 | FRD FR-GLOBAL-044, PRD 12.5 | The FRD says `robots.txt` references the XML sitemap (the PRD requires both files). | Consistent with IA-21: `robots.txt` references `/sitemap.xml` and does not block crawlers. No change needed except to add the no-blocking rule in a later sync. |
| C-14 | FRD FR-GLOBAL-011, FR-GLOBAL-012 | FR-GLOBAL-012 requires a focus trap whenever the mobile panel is open. The new rule applies a trap only to a true modal drawer (IA-23). FRD does not say where focus goes after a link is chosen. | Correct FRD FR-GLOBAL-012 and add the after-navigation focus rule when the FRD is next revised. |
| C-15 | FRD FR-ACCESSIBILITY-010, FR-FORM-084 | The FRD sets 24 by 24 CSS pixels as the touch-target minimum. This document keeps that as the floor and adds a 44 by 44 preference for important controls. It is not a conflict, but the FRD does not yet mention the preference. | Add the 44 by 44 preference to the FRD when it is next revised. |

## 18. Document Boundaries

- This document creates no code, routes, components, or design files.
- It records the decisions the user approved (IA-01 to IA-20). It does not approve the FRD.
- It does not claim that service is available in any location.
- Phase 1B.5 starts only after the FRD is reviewed and approved (IA-20) and the user approves moving on.
