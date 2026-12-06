# AutoGlass Pro — SEO & Content Strategy

| Field | Value |
| ----- | ----- |
| Document Version | 0.1 (draft) |
| Status | Approved by the user as a whole (v0.1). It applies decisions already approved in other documents. Rules that are new here are marked **Recommended** and are approved with the document. |
| Phase | 1B.6 — SEO & Content Strategy |
| Source documents | `01-PROJECT_BRIEF_PRD.md` v1.2, `02-TECHNICAL_SPEC.md` v1.1, `03-IMPLEMENTATION_ROADMAP.md` v1.1, `06-BRAND_GUIDELINES.md` v1.0, `07-FUNCTIONAL_REQUIREMENTS.md` v0.4, `08-SITEMAP_INFORMATION_ARCHITECTURE.md` v0.4, `09-SERVICE_LOCATION_CONTENT_ARCHITECTURE.md` v0.1 |

This is a practical, lightweight strategy. It contains **no** search volumes, keyword difficulty, rankings, backlink data, or competitor data, because none was collected and none is invented. It defines rules, patterns, and a checklist for implementation. It does not contain final copy for the 28 routes.

---

## 1. SEO Objectives and Constraints

### 1.1 Objectives

- Show portfolio-quality technical SEO: clean URLs, unique metadata, correct headings, accurate structured data, useful internal links, and original content.
- Make every page clear to a reader first. Search engines are a secondary reader.
- Keep each page's purpose distinct, so no two pages compete for the same intent.

### 1.2 Constraints (all approved elsewhere)

| Constraint | Detail | Source |
| ---------- | ------ | ------ |
| Portfolio demonstration | AutoGlass Pro is a fictional business. Nothing implies that it is real. | PRD 8, IA 14.1 |
| Region | Phoenix Metropolitan Area, Arizona, USA. | PRD 4 |
| Language | English (US). The page language is `en`. | FR-ACCESSIBILITY-006 |
| Indexing | **All 28 URL routes carry `noindex`.** The Custom 404 and the form handler are not indexable. Building SEO structure is portfolio work and does not ask for indexing. | IA-13, FR-GLOBAL-051 |
| Sitemap and robots | `/sitemap.xml` lists no `noindex` URL. `/robots.txt` references it and does not block crawlers. | IA-21, FR-GLOBAL-044 |
| Architecture | Next.js App Router, TypeScript, static content. No database or CMS. | Technical Spec |
| Content claims | No unsupported claims about availability, prices, warranties, credentials, partnerships, reviews, or capabilities. | PRD 8.3, Doc 09 Section 13 |
| Outcomes | No ranking, traffic, or conversion result is promised or measured. | IA Section 14 |

### 1.3 What "SEO" means for this site

Because every page is `noindex`, this document does not aim at search rankings. SEO work here means: the structure is correct and complete, the content is honest and distinct, and the same work could be reused for a real business after the indexing policy is reassessed (IA 14.1).

---

## 2. Search Intent Mapping

### 2.1 Method

- Each page has **one primary search intent**: the question a visitor is trying to answer. No two pages share a primary intent.
- The page's own name is its primary topic term. Secondary vocabulary is the natural language of the topic, written for the reader. No keyword list is built from tools.
- Intent types used: **Informational** (understand a topic), **Decision** (choose between options), **Vehicle-specific** (information for a vehicle type). The site's conversion step is the Quote CTA, a demo action only.
- If keyword research is done later for a real business, each term is recorded with its source and date. None is recorded here.

### 2.2 The 11 service pages

| # | Page and URL | Primary search intent | Intent type | Not this page's intent (covered by) |
| - | ------------ | --------------------- | ----------- | ----------------------------------- |
| 1 | Windshield Repair `/services/windshield-repair` | "Can my windshield damage be repaired?" | Informational | Replacing a windshield (#2). Repair of other glass or mechanisms (#3, #6). |
| 2 | Windshield Replacement `/services/windshield-replacement` | "When is a windshield replaced, and what happens?" | Informational | Whether damage is repairable (#1). Calibration detail (#9). |
| 3 | Auto Glass Repair `/services/auto-glass-repair` | "Which of my vehicle's glass problems can be repaired, and where do I go?" | Decision (overview) | The detail of each repair page (#1, #6). |
| 4 | Auto Glass Replacement `/services/auto-glass-replacement` | "Which of my vehicle's glass can be replaced, and where do I go?" | Decision (overview) | The detail of each replacement page (#2, #7, #8). |
| 5 | Car Window Replacement `/services/car-window-replacement` | "My car window is broken or will not move. Is it the glass or the mechanism?" | Decision (overview) | Windshield (#2). The detail of side, rear, and mechanism pages (#8, #7, #6). |
| 6 | Window Regulator Repair `/services/window-regulator-repair` | "My window will not go up or down. What is the regulator?" | Informational | Replacing the glass (#8). |
| 7 | Rear Glass Replacement `/services/rear-glass-replacement` | "What is involved in replacing rear glass?" | Informational | Side windows (#8). The broad overview (#4, #5). |
| 8 | Side Window Replacement `/services/side-window-replacement` | "What is involved in replacing a side window?" | Informational | Rear glass (#7). Mechanism problems (#6). |
| 9 | ADAS Calibration `/services/adas-calibration` | "What is ADAS calibration, and why might glass work involve it?" | Informational | Windshield replacement itself (#2). |
| 10 | Tesla Windshield Repair & Replacement `/services/tesla-windshield-repair-replacement` | "What should I know about windshield work on a Tesla?" | Vehicle-specific | General windshield information (#1, #2). |
| 11 | RV Windshield Repair & Replacement `/services/rv-windshield-repair-replacement` | "What should I know about windshield work on an RV?" | Vehicle-specific | General windshield information (#1, #2). |

Supporting pages: Services Overview `/services` answers "What glass services are listed?" and Service Areas Overview `/service-areas` answers "Which locations are listed?". Insurance answers general insurance information (FR-INSURANCE). Neither duplicates a service or location intent.

### 2.3 Intent rules

- **Overlap watch.** The pairs most likely to compete are #1/#3, #2/#4, #4/#5, #5/#7/#8, and #10/#11 with #1/#2. Each pair is separated by the table above. Overview pages stay decision-led and send visitors on. They do not repeat specific pages (FR-SERVICE-013).
- **No combined URLs.** Service-and-city pages are not created (IA Section 6.3, Option D). Each location is not a copy of each service.
- **Language.** Use US English terms the reader uses (for example "windshield"). Explain technical terms when they are needed (Brand Guidelines Section 15).
- **No keyword stuffing.** The page's name appears naturally in the H1, introduction, and title. It is not repeated to raise a count.
- **No availability or capability wording** in any heading, summary, or metadata (FR-SERVICE-019, FR-LOCATION-014).

---

## 3. Location Page Strategy

### 3.1 Purpose of a location page

A location page gives a visitor something specific about a place within the Phoenix Metropolitan Area, within what can be verified. It is not a copy of a service page with another city name, and it does not claim that the business is present there.

The 8 pages and their approved routes (IA Section 6.2). Their structure, readiness states, and linking are in Doc 09 Sections 6 and 8.

| Location | Route |
| -------- | ----- |
| Phoenix | `/service-areas/phoenix` |
| Scottsdale | `/service-areas/scottsdale` |
| Glendale | `/service-areas/glendale` |
| Peoria | `/service-areas/peoria` |
| Tempe | `/service-areas/tempe` |
| Mesa | `/service-areas/mesa` |
| Chandler | `/service-areas/chandler` |
| Gilbert | `/service-areas/gilbert` |

### 3.2 Unique content requirements

Each location page needs all of these (FR-LOCATION-011, 012, 016; Doc 09 Section 6):

- An H1 naming the location, and a unique title and description.
- A local introduction built on at least one local context item with a recorded public source.
- A location-specific FAQ with at least one item that is not used on any other location page.
- The availability qualification block and a link to `/services` (Option B, Doc 09 Section 8).
- A page purpose that can be stated in one sentence and differs from the other seven.

### 3.3 Local facts: what needs a reliable public source

Any statement about the place itself needs a source recorded in the content review. This covers, for example, geography, roads and routes, named areas or landmarks, population or demographic statements, climate or driving conditions, distances, and local organizations. This document names none of them and states no local fact.

Acceptable source types for a recorded fact:

- Official municipal, county, or state websites.
- Public map services.
- Official national or regional statistical publications.

For each fact record: the statement, the source, the date checked, and the reviewer (Doc 09 "Local context item"). A fact with no recorded source is not used.

Never use: response times, coverage claims, "we serve" statements, business presence, local customer stories, local reviews, local statistics that cannot be sourced, or any claim about local competitors.

### 3.4 Avoiding city-name substitution and doorway-page patterns

A doorway page is a near-identical page made for a place only to capture searches for that place. To avoid the pattern:

- **Test:** replace the city name in two location pages. If the pages read the same, they fail (FR-LOCATION-012).
- Each page's introduction and FAQ differ in substance, not only in the name.
- Do not create service-and-city URLs, city lists in footers or body text meant to collect searches, or hidden text.
- Do not point all location pages at the same single conversion path with the same text. Each page links to `/services` and the Quote CTA, and the unique content is the reason for the page.
- Do not create pages for places outside the 8. The `Other / Not Listed` form option and FR-LOCATION-003 handle other cities.
- Do not add nearby-location links until geographic relationships are verified (OQ-09, IA-15).

### 3.5 When no verified local information exists

This is the current state for all 8 locations (Doc 09 Section 6.4).

- The page may be drafted in a development build, but its release status is **Not Ready** and it is not treated as complete.
- Do not fill the gap with generic text, invented facts, or a city-name substitution.
- Do not lower the bar to make a page Ready. A page becomes Ready only through the workflow in Doc 09 Section 11.4.
- If sources are never found for a location, that is a content decision for the user. Dropping or merging pages is not decided here, because the 8 locations are an approved inventory.

---

## 4. Metadata Requirements

All rules apply to each of the 28 URL routes. The Custom 404 follows Section 8.9. FR-GLOBAL-043 is the base requirement. Everything here beyond it is **Recommended**.

### 4.1 Title tag

| Rule | Detail |
| ---- | ------ |
| Unique | No two pages share a title (FR-GLOBAL-043). |
| Pattern | `{Page name} \| AutoGlass Pro` for service and main pages. For a location: `{Location} Service Area \| AutoGlass Pro`. |
| Length | Keep titles short enough to read in a browser tab, about 60 characters or fewer. This is practical guidance, not a measured limit. |
| Content | Names the page's own topic. No prices, offers, guarantees, superlatives, "near me", or availability wording. |
| Demo clarity | The Home title may state that the site is a demonstration. Other titles need not. |

### 4.2 Meta description

| Rule | Detail |
| ---- | ------ |
| Unique | No two pages share a description (FR-GLOBAL-043). |
| Content | One or two plain sentences saying what the reader will learn on the page. Written for people, not keyword lists. |
| Length | About 120 to 160 characters is a practical guide. Do not pad it to fill the space. |
| Must not contain | Prices, time promises, guarantees, availability claims, ratings, or claims about the business. |
| Demo clarity | Home and Contact descriptions say it is a portfolio demonstration. Elsewhere it is optional. |

### 4.3 H1 and headings

- Exactly one H1 per page, naming the service or location. Directory pages and their children have different H1s (IA Section 14).
- Headings follow the order H1, H2, H3 with no skipped levels (FR-GLOBAL-043, FR-ACCESSIBILITY-004).
- The H1 may differ in wording from the title, but both name the same topic.
- Headings describe the content below. They are not keyword lists.

### 4.4 Canonical URLs

From IA Section 14.5 and FR-GLOBAL-043:

- Absolute, built from `NEXT_PUBLIC_SITE_URL`.
- Lowercase, no trailing slash except `/`, no query string.
- Self-referencing on every page, including `noindex` pages. Canonical does not replace `noindex`.
- `/contact` with preselect parameters keeps the canonical `/contact`.
- Overview and detail pages never share a canonical.

### 4.5 Open Graph metadata

| Property | Rule |
| -------- | ---- |
| Title and description | Same meaning as the page's title and description. |
| URL | The canonical URL. |
| Type | `website`. |
| Site name | `AutoGlass Pro`. |
| Locale | `en_US`. |
| Image | Omit it until a licensed or generated, approved image exists (OQ-20). Never use a copied or invented image. If present, it has alt text. |

### 4.6 Image alt text

- Describe what the image shows, in a short plain phrase (FR-GLOBAL-045).
- Decorative images use empty alt text.
- Do not stuff keywords, and do not start with "image of".
- Do not describe an image as a real shop, team, or customer job. Images are licensed or generated, and an illustration is not presented as a photo of the business.

### 4.7 Representative examples

These show the pattern. They are not final copy.

| Page | Title | Description |
| ---- | ----- | ----------- |
| Windshield Repair | `Windshield Repair \| AutoGlass Pro` | `Learn when windshield damage may be repairable, how repair differs from replacement, and what a technician looks at. A portfolio demonstration.` |
| ADAS Calibration | `ADAS Calibration \| AutoGlass Pro` | `A plain-language guide to driver assistance systems and why calibration may be relevant after some glass work. A portfolio demonstration.` |
| Services Overview | `Auto Glass Services \| AutoGlass Pro` | `See the glass services in this demonstration and find the page that fits your vehicle's problem.` |
| A location | `{Location} Service Area \| AutoGlass Pro` | `{One sentence built on a verified, sourced local context item}. Availability depends on the vehicle and the request.` |

The location description is a pattern only. It cannot be written until a verified item exists (Section 3.3).

---

## 5. Internal Linking

The approved structure is in IA Section 12 and Doc 09 Sections 7 and 8. No new route is introduced. Links are added for the reader, not to raise a count.

| Link type | Rule | Source |
| --------- | ---- | ------ |
| Navigation | Header dropdowns, footer, and the HTML Sitemap reach every page. No orphan page. | IA Section 14 |
| Breadcrumbs | Visible on service and location detail pages only. | FR-GLOBAL-035 |
| Overview routing | #3, #4, #5 link to their specific pages (Doc 09 Section 7.1). | FR-SERVICE-013 |
| Related services | Only Approved relationships (Doc 09 Section 7.2). Proposed ones are not published. No fixed number. A page never lists itself. | FR-SERVICE-014, IA-10 |
| Service to locations | Every service page links to `/service-areas`. No individual location link is approved. | FR-SERVICE-016, IA-09 |
| Location to services | Every location page links to `/services` only. | Doc 09 Section 8 |
| Location to location | None. | OQ-09, IA-15 |
| Insurance | Only where the content mentions insurance. | FR-SERVICE-017 |
| Quote CTA | Passes the service or location. Before Phase 10 it opens `/contact`. | FR-GLOBAL-031, 050 |

Anchor text rules (IA Section 12.4):

- Descriptive text based on the target page's name.
- Do not repeat the same keyword phrase as the anchor on many links.
- No anchor implies availability, such as "Windshield repair in Tempe".
- Query parameters on `/contact` links carry no personal data.

---

## 6. Structured Data

Structured data may describe only what the site states. It does not make a page indexable and does not replace the demo notices (IA 14, PRD 8.3).

### 6.1 May be used

| Type | Use | Notes |
| ---- | --- | ----- |
| `BreadcrumbList` | Service and location detail pages | Generated from the same data as the visible trail, only where a visible breadcrumb exists (FR-GLOBAL-037, IA-08). Roadmap Phase 12. |
| `WebSite` | Home | Optional. Only the site name and URL. No search action, since the site has no search. |
| `WebPage` or `CollectionPage` | Each page | Optional. Name, description, and URL that match the page's metadata. |
| `FAQPage` | Pages with a visible FAQ | Optional, low value. Only if every question and answer is visible on the page and is the page's own. Decide in Phase 12. |

### 6.2 Must not be used

| Type or property | Why |
| ---------------- | --- |
| `LocalBusiness`, `AutoRepair`, or any subtype, or `Organization` with business details | Would present a fictional business as a real one. |
| `PostalAddress`, `geo`, `openingHours` | No address, location, or hours exist. They are not shown (FR-CONTACT-002, 008). |
| `telephone`, `email`, or `contactPoint` | The phone and email are demo placeholders (FR-CONTACT-005). |
| `AggregateRating`, `Review`, `Rating` | No reviews or ratings exist and none may be created (PRD 8.2). |
| `areaServed`, or a list of the 8 cities as a served area | Would assert service coverage, which is unverified. |
| `Service` or `Offer` with price, provider, or availability | Would assert capability or availability (FR-SERVICE-019). |
| `sameAs` social profiles, `award`, `brand` claims about partners | No such facts exist. No Tesla or other brand relationship. |

### 6.3 Implementation phase

Structured data belongs to **Roadmap Phase 12 — SEO & Content Optimization**. Visible breadcrumbs are built earlier in Phases 7 and 8. All structured data is checked in Phase 12 for accuracy against the visible page.

---

## 7. Content Quality Rules

This section applies Doc 09 Section 11 to SEO work. Doc 09 stays the source for the detailed rules.

| Area | Rule |
| ---- | ---- |
| Original content | Written for this project. Not copied or lightly reworded from another site (Brand Guidelines Section 15). |
| Service differentiation | Any two service pages differ in introduction, key points, and FAQ. Only the shared blocks in Doc 09 Section 10 repeat. |
| Overview pages | They explain which page fits which need and do not repeat the specific pages. Their key points and process follow Doc 09 Section 5.4. |
| Location differentiation | Introduction and FAQ differ beyond the city name, each resting on a sourced local context item. |
| FAQ uniqueness | At least one FAQ item per page that is specific to that page. No item repeated word for word across pages. The number of items is not fixed. |
| Claim verification | Every factual statement about a place, a vehicle system, or a process is checked before use. Statements about repair or replacement suitability are qualified ("depends on the damage and the vehicle"). |
| Forbidden content | The list in Doc 09 Section 13: reviews, testimonials, offices, staff, partnerships, prices, warranties, guarantees, response times, certifications, compatibility or safety claims, and statistics. |
| Brand voice | Professional but not overly formal, clear and reassuring, friendly, customer-focused. No exaggerated marketing language or unsupported superlatives. |
| Thin or repetitive pages | A page that has nothing specific to say is not padded. Location pages without verified context stay Not Ready. A section with no content is omitted, not filled. |
| Readability | Short sentences and plain words. Technical terms are explained when needed. |
| Demo honesty | The demo notice stays where FR-GLOBAL-046 requires it. No content makes the business look real. |

---

## 8. Technical SEO Implementation Checklist

Use as a verification list in Phase 12 unless a row names another phase. All items fit the approved architecture. Nothing here adds a dependency, a database, or a CMS.

### 8.1 `robots.txt`

- [ ] `/robots.txt` responds with valid content (`app/robots.ts` per the Technical Spec).
- [ ] It references `/sitemap.xml` using the public base URL from `NEXT_PUBLIC_SITE_URL`.
- [ ] It contains no `Disallow: /` and no rule that stops crawlers from reading pages and their `noindex` (IA-21).

### 8.2 `sitemap.xml`

- [ ] `/sitemap.xml` responds with valid XML (`app/sitemap.ts`).
- [ ] It lists none of the 28 URL routes, the 404, the form handler, `/sitemap.xml`, or `/robots.txt`. An empty valid sitemap is acceptable (IA-21).
- [ ] `/sitemap` (the HTML Sitemap) is a separate page that links to the other 27 URL routes (FR-GLOBAL-042).

### 8.3 Canonical URLs

- [ ] Every page has one self-referencing canonical that is absolute, lowercase, without a query string, and without a trailing slash except `/`.
- [ ] A request such as `/contact?service=windshield-repair` keeps the canonical `/contact`.

### 8.4 Noindex policy

- [ ] All 28 URL routes carry `noindex`. The Custom 404 and form handler responses are not indexable.
- [ ] The mechanism (metadata, response header, or a single site-level setting) is chosen in Phase 12. It is the open item IA-22.
- [ ] The directive is verified by inspecting each route, with no claim that it removes already-indexed URLs on any date (IA 14.1).

### 8.5 Metadata

- [ ] Every page has a unique title and description, an Open Graph block, and one H1 (FR-GLOBAL-043).
- [ ] No title or description contains a price, offer, guarantee, availability claim, or "near me".

### 8.6 Semantic HTML and headings

- [ ] Landmarks: header, navigation, main, footer. Lists use list markup (FR-ACCESSIBILITY-004).
- [ ] Heading order has no skipped level. Navigation regions have accessible names.
- [ ] The `lang` attribute is `en`.

### 8.7 Image handling

- [ ] Images are licensed or generated, with alt text (Section 4.6).
- [ ] Images state their dimensions so the layout does not shift, and use descriptive file names.
- [ ] Image delivery and size optimization use what Next.js provides, in Phase 13. No new dependency is added for this. No Lighthouse target is set before the Phase 13 baseline (PRD 12.6).

### 8.8 Internal links

- [ ] Every link in Section 5 resolves. No page links to itself in Related services.
- [ ] Only Approved relationships are published. A page with none shows no empty heading (FR-GLOBAL-048).
- [ ] No orphan page. The HTML Sitemap lists every route except itself and the 404.

### 8.9 404 handling

- [ ] An unknown URL, and an unknown service or location slug, shows the custom 404 page with HTTP status 404 (FR-GLOBAL-040, 041).
- [ ] The 404 has one H1, links to Home, Services, and Contact, and is not indexable or listed in any sitemap.

### 8.10 Structured data

- [ ] Only the types in Section 6.1 are present. None of Section 6.2 appears.
- [ ] Breadcrumb data matches the visible trail.

---

## 9. Deferred SEO Work

These items belong to later phases. None is added to the current scope.

| Item | Where it belongs |
| ---- | ---------------- |
| Choosing the `noindex` mechanism (IA-22) and applying it to all 28 routes | Phase 12 |
| `robots.txt` and `sitemap.xml` implementation and checks | Phase 12 |
| Page metadata for the service and location pages | Phases 7 and 8, reviewed in Phase 12 |
| Breadcrumb structured data and any other approved structured data | Phase 12 |
| Final titles, descriptions, and page copy for all pages | Content production in Phases 6 to 9 |
| Verified local context items and their sources for the 8 locations | Before each location page is Ready (Doc 09 Section 11) |
| Review of the Proposed related-service relationships P-01 to P-08 | Content review (Doc 09 Section 7.3) |
| Image delivery and performance measurement | Phase 13 |
| Open Graph image | After imagery is approved (OQ-20) |
| Search-engine webmaster tools, rank tracking, and analytics | Not planned. Indexing is not wanted and the MVP has no analytics (OQ-11). |
| Keyword research, search volumes, and competitor study | Not part of this project. Only if AutoGlass Pro becomes a real, verified business. |
| Reassessing the indexing policy, the XML sitemap, `robots.txt`, demo notices, and legal pages | Only if the business becomes real and verified (IA 14.1) |

---

## 10. Consistency with Approved Documents

| Topic | This document | Matches |
| ----- | ------------- | ------- |
| Routes and slugs | 11 service and 8 location routes as listed in Section 2.2 and Section 3.1 | IA Sections 5 and 6.2 |
| Indexing | `noindex` on all 28 routes | IA-13, FR-GLOBAL-051, Tech Spec 8.1 |
| Sitemap and robots | No `noindex` URL in `sitemap.xml`. `robots.txt` references it and does not block crawlers. | IA-21, FR-GLOBAL-044 |
| Canonical | Absolute, lowercase, no query, no trailing slash except `/` | IA 14.5, FR-GLOBAL-043 |
| Structured data | Breadcrumbs in Phase 12. No review, rating, address, or business data. | FR-GLOBAL-037, PRD 8.3, Tech Spec 8.3 |
| Location linking | Location pages link to `/services` only. No nearby links. | Doc 09 Section 8, IA-15 |
| Related services | Approved relationships only | Doc 09 Section 7 |
| Open items kept open | IA-22 (noindex mechanism), OQ-20 (imagery), OQ-19 (demo notice wording) | IA, FRD |

No conflict with the PRD, FRD, Technical Spec, or Roadmap was found. The Technical Spec's note that SEO content and keyword mapping would be defined separately is met by this document, except that no keyword data was collected (Section 2.1).
