# AutoGlass Pro — Service & Location Content Architecture

| Field | Value |
| ----- | ----- |
| Document Version | 0.1 (draft) |
| Status | Approved by the user as a whole (v0.1). Items marked Proposed or Needs Review (P-01 to P-08) stay unapproved and are not published until they pass the review workflow in Section 11. |
| Phase | 1B.5 — Service & Location Content Architecture |
| Source documents | `01-PROJECT_BRIEF_PRD.md` v1.2, `02-TECHNICAL_SPEC.md` v1.1, `03-IMPLEMENTATION_ROADMAP.md` v1.1, `06-BRAND_GUIDELINES.md` v1.0, `07-FUNCTIONAL_REQUIREMENTS.md` v0.4 (approved), `08-SITEMAP_INFORMATION_ARCHITECTURE.md` v0.4 |

This document defines how the content of the 11 service pages and the 8 location pages is structured, related, reviewed, and kept honest. It is **architecture only**. It contains no final marketing copy, no code, no interfaces, no schemas, and no design files.

---

## 1. Purpose and Scope

### 1.1 Purpose

- Give Phases 7 and 8 of the Roadmap a content structure to build from.
- Decide the items the FRD and the IA deferred to this phase: related-service mapping (IA-10), optional service grouping (IA-18), and the service selection rule for location pages (FRD OQ-07).
- Prevent thin, repeated, or invented content before it is written.

### 1.2 In scope

- Content structure of each service page and each location page.
- Relationships between services, and between locations and services.
- A conceptual content model, reusable content blocks, and review states.
- Content uniqueness, quality, and integrity rules.
- SEO metadata and CTA requirements as they affect content.

### 1.3 Out of scope

- Final copy for the 19 pages, FAQ answers, and page titles.
- TypeScript types, field names, database or CMS design, and component design.
- New services, new locations, new routes, nearby-location links, or new features.
- Changes to the PRD, FRD, Technical Spec, Roadmap, Brand Guidelines, or IA. Where this document differs in detail from them, Section 14 says so.

### 1.4 Source of truth

| Topic | Source of truth |
| ----- | --------------- |
| Service and location inventory, slugs, routes | IA Sections 5 and 6.2 |
| Required sections, rules, and acceptance criteria | FRD Sections 7 and 8 |
| Linking rules | IA Sections 10 to 12 |
| Voice and claims | Brand Guidelines Section 15, PRD Sections 5.1, 8 |
| Content architecture decisions | This document |

If this document and an approved source disagree, the approved source wins and the difference is listed in Section 14.

---

## 2. Decisions Recorded in This Phase

| ID | Decision | Status |
| -- | -------- | ------ |
| D-01 | This document is `docs/09-SERVICE_LOCATION_CONTENT_ARCHITECTURE.md`. | Approved |
| D-02 | The FRD is not changed. For the three overview pages (#3, #4, #5), the required "key points" and "process" sections get an overview-specific interpretation (Section 5.4). | Approved |
| D-03 | FRD OQ-07, Option B: every location page links to `/services` only. No specific service is assigned to a location without verified evidence (Section 8). | Approved |
| D-04 | IA-18: optional Repair, Replacement, and Specialty groups appear on the Services Overview page only. No category labels in the navigation dropdown (Section 5.6). | Approved |
| D-05 | Related services: only well-supported relationships are approved. Uncertain ones stay Proposed / Needs Review and are not published (Section 7). | Approved |
| D-06 | Location pages may have initial drafts, but each is **Not Ready for production** until its unique local context has verifiable public sources. No geographic fact is invented (Section 6). | Approved |

---

## 3. Approved Service Inventory

All 11 services are direct children of the Services Overview (`/services`). There is no nesting (IA-17). Names, order, and slugs are unchanged from the IA.

| # | Service | Slug | Route | Role |
| - | ------- | ---- | ----- | ---- |
| 1 | Windshield Repair | `windshield-repair` | `/services/windshield-repair` | Specific |
| 2 | Windshield Replacement | `windshield-replacement` | `/services/windshield-replacement` | Specific |
| 3 | Auto Glass Repair | `auto-glass-repair` | `/services/auto-glass-repair` | Overview |
| 4 | Auto Glass Replacement | `auto-glass-replacement` | `/services/auto-glass-replacement` | Overview |
| 5 | Car Window Replacement | `car-window-replacement` | `/services/car-window-replacement` | Overview |
| 6 | Window Regulator Repair | `window-regulator-repair` | `/services/window-regulator-repair` | Specific |
| 7 | Rear Glass Replacement | `rear-glass-replacement` | `/services/rear-glass-replacement` | Specific |
| 8 | Side Window Replacement | `side-window-replacement` | `/services/side-window-replacement` | Specific |
| 9 | ADAS Calibration | `adas-calibration` | `/services/adas-calibration` | Specific |
| 10 | Tesla Windshield Repair & Replacement | `tesla-windshield-repair-replacement` | `/services/tesla-windshield-repair-replacement` | Specific |
| 11 | RV Windshield Repair & Replacement | `rv-windshield-repair-replacement` | `/services/rv-windshield-repair-replacement` | Specific |

## 4. Approved Location Inventory

All 8 locations are direct children of the Service Areas Overview (`/service-areas`), in the Phoenix Metropolitan Area, Arizona. No other city is added.

| # | Location | Slug | Route |
| - | -------- | ---- | ----- |
| 1 | Phoenix | `phoenix` | `/service-areas/phoenix` |
| 2 | Scottsdale | `scottsdale` | `/service-areas/scottsdale` |
| 3 | Glendale | `glendale` | `/service-areas/glendale` |
| 4 | Peoria | `peoria` | `/service-areas/peoria` |
| 5 | Tempe | `tempe` | `/service-areas/tempe` |
| 6 | Mesa | `mesa` | `/service-areas/mesa` |
| 7 | Chandler | `chandler` | `/service-areas/chandler` |
| 8 | Gilbert | `gilbert` | `/service-areas/gilbert` |

---

## 5. Service Page Content Architecture

### 5.1 Principle

All 11 pages use one template (FR-SERVICE-010) with the six required sections of FR-SERVICE-011. What goes **inside** each section differs by page type and by service. Sections are not repeated as filler. A section that cannot say anything specific is not padded.

### 5.2 Section map

| Section | Scope | Rule |
| ------- | ----- | ---- |
| 1. Hero: H1 and short summary | All 11 | H1 names the service. Summary states the page's distinct purpose. |
| 2. Introduction | All 11, page-specific | Written for that service. Not shared between pages (FR-SERVICE-012). |
| 3. Key points | All 11 | Specific pages: the situations, symptoms, or considerations for that service. Overview pages: see Section 5.4. |
| 4. Process | All 11 | Specific pages: general steps for that service. Overview pages: see Section 5.4. |
| 5. FAQ | All 11, page-specific | At least one item specific to the page. Not repeated across pages (FR-SERVICE-018). |
| 6. Quote CTA | All 11, shared block | Passes the service to the form (FR-SERVICE-015). See Section 12. |
| Availability qualification and `/service-areas` link | All 11, shared block | Required by FR-SERVICE-016. The wording is a shared block (Section 10). |
| Related services | Conditional | Appears only when the page has at least one approved link in Section 7. Otherwise omitted with no empty heading (FR-GLOBAL-048). |
| Overview routing | Overview pages only | Links to the relevant specific pages (FR-SERVICE-013). Not the same as Related services (Section 7.2). |
| Insurance link | Conditional | Only where the content mentions insurance (FR-SERVICE-017). |
| Image | Optional | Licensed or generated, with alt text (FR-SERVICE-020). |
| Individual location links | None approved now | Allowed by IA-09 only where context supports it. No page has one in this document (Section 8.4). |

### 5.3 Specific services: content intent

The intent column comes from FRD Section 7.3. The "Must not state" column repeats FR-SERVICE-019 for that page. FAQ topics are subjects, not final questions or answers.

| # | Service | Distinct content focus | FAQ topic ideas | Must not state |
| - | ------- | ---------------------- | --------------- | -------------- |
| 1 | Windshield Repair | Windshield damage that may be repairable, how repair differs from replacement, and that a technician decides case by case. | Which damage may be repairable; repair or replace; what a technician looks at. | Damage-size limits, repair strength, time, or price. |
| 2 | Windshield Replacement | When replacement is considered, the general steps, and that some vehicles have driver assistance features. | Why replace instead of repair; what the general steps are; driver assistance after replacement. | Time, adhesive or curing claims, safety ratings, or warranty. |
| 6 | Window Regulator Repair | The window lifting mechanism, general signs of a problem, and how it differs from replacing the glass. | Mechanism or glass; general signs; what a technician checks. | Part brands, repair times, or compatibility. |
| 7 | Rear Glass Replacement | Rear vehicle glass and general considerations for it. | When rear glass is replaced; general considerations. | Features or compatibility for any vehicle. Statements use "may" and name no model. |
| 8 | Side Window Replacement | Side vehicle glass and general considerations for it. | When side glass is replaced; mechanism or glass. | Features or compatibility for any vehicle. |
| 9 | ADAS Calibration | What driver assistance systems are, in plain language, and why calibration may be relevant for some vehicles after glass work. Qualified by vehicle. | What ADAS is; whether a vehicle needs calibration; why glass work may matter. | Equipment, procedures, accuracy, which vehicles need it, or any safety outcome. |
| 10 | Tesla Windshield Repair & Replacement | Information for Tesla vehicles. States no affiliation with or endorsement by Tesla. | Why a Tesla page exists; general considerations. | Any Tesla authorization, partnership, or model-specific technical claim. The name only describes the vehicle. |
| 11 | RV Windshield Repair & Replacement | Information for recreational vehicles. Vehicle size and type vary, and availability is qualified. | Why RV glass differs in general; what to tell a technician about the vehicle. | That any RV size or type can be served, handling, or time. |

### 5.4 Overview pages: interpretation of "key points" and "process" (D-02)

The FRD requires the six sections on all 11 pages and is not changed. For the three overview pages the two sections that do not fit literally are interpreted as follows.

| Overview page | Key points means | Process means |
| ------------- | ---------------- | ------------- |
| #3 Auto Glass Repair | The glass types and problems that repair may apply to, one short point per case, each pointing to the specific page that handles it. | A short decision path: how a visitor decides which repair page fits, and that a technician decides case by case. It is not a repair procedure. |
| #4 Auto Glass Replacement | The vehicle glass types that can be replaced, one short point per type, each pointing to its page. | A short decision path: how a visitor chooses the replacement page that fits the glass. It is not a replacement procedure. |
| #5 Car Window Replacement | The kinds of car windows (side, rear, and the lifting mechanism) and which situation belongs to which page. | A short decision path between glass replacement and mechanism repair. It is not a procedure. |

Rules for overview pages:

- They explain which page fits which need and do not repeat the specific pages' content (FRD 7.3 rules).
- Their key points and process are the routing content. The same links are listed once in Section 7.1 and are not repeated in a Related services section.
- If the FRD is later changed to describe overview sections explicitly, this section is replaced by that text. That change needs a separate synchronization task.

### 5.5 Shared content across service pages

Only these may be shared between service pages, and only through the reusable blocks in Section 10: a short general process note, the availability qualification, the Quote CTA wording, the demo notice, and the Tesla/RV style trademark and non-affiliation note where it applies. Introductions, key points, and FAQ items are never shared.

### 5.6 Service grouping on the Services Overview (D-04)

Grouping is **optional** and appears **only** on the Services Overview page. The navigation dropdown shows no group labels (IA-06). If grouping is used, each service is in exactly one group (FR-SERVICE-003).

| Group | Services |
| ----- | -------- |
| Repair | #1 Windshield Repair, #6 Window Regulator Repair, #3 Auto Glass Repair |
| Replacement | #2 Windshield Replacement, #7 Rear Glass Replacement, #8 Side Window Replacement, #4 Auto Glass Replacement, #5 Car Window Replacement |
| Specialty | #9 ADAS Calibration, #10 Tesla Windshield Repair & Replacement, #11 RV Windshield Repair & Replacement |

Check: 3 + 5 + 3 = 11, with no duplicate. Group names are labels for the overview page only and are not part of any URL.

---

## 6. Location Page Content Architecture

### 6.1 Principle

A location page exists to give a visitor something specific about that place, within what can be verified. If it cannot, it must not pretend to. Swapping the city name in shared text does not make a page distinct (FR-LOCATION-012).

### 6.2 Section map

| Section | Scope | Rule |
| ------- | ----- | ---- |
| Hero: H1 naming the location | Required | H1 names the location. No availability wording. |
| Local introduction | Required, page-specific | Built from at least one local context item that has a public source (Section 6.4). |
| Services section | Required | Short statement plus a link to `/services`. No specific service listed (D-03, Section 8). Carries the availability qualification block. |
| Location FAQ | Required, page-specific | At least one item specific to the location. Not repeated across locations (FR-LOCATION-016). |
| Quote CTA | Required, shared block | Passes the location to the form (FR-LOCATION-018). See Section 12. |
| Local context detail | Optional | Only verified, sourced items. |
| External map link | Optional (Could) | One link, opens externally. No embedded map (FR-LOCATION-019). |
| Nearby locations | Not built | Not implemented until verified and approved (OQ-09, IA-15, FR-LOCATION-017). |
| Breadcrumb and metadata | Required | Home > Service Areas > {Location} (FR-LOCATION-020). |

### 6.3 What a location page never contains

- A fake office, storefront, address, staff profile, response time, customer story, review, or rating.
- Any statement that the business operates, serves, or has a presence in the location.
- Availability headings, checkmarks, badges, or text such as "Available in {city}" or "We serve {city}" (FR-LOCATION-014, IA Section 11.3).
- A specific list of services chosen for that location (D-03).
- Links to other locations.

### 6.4 Local context rule and what is missing

- Local context means information about the place that a reader can check in a public source, for example a map or an official municipal or regional source. This document does **not** list any such fact, and none is stated here as true.
- Each local context item used on a page is recorded with its source in the content review (FR-LOCATION-013).
- The content for the 8 pages differs because each page uses different verified context items and its own FAQ, not because a city name is replaced.
- **Missing information.** At the time of this document, no verified local context exists for any of the 8 locations. This is a content-readiness gap, not a blocker for this architecture (Section 11).

### 6.5 Location status table

| Location | Slug | Services section | Local context source | Page release status |
| -------- | ---- | ---------------- | -------------------- | ------------------- |
| Phoenix | `phoenix` | Link to `/services` only | Missing | Not Ready |
| Scottsdale | `scottsdale` | Link to `/services` only | Missing | Not Ready |
| Glendale | `glendale` | Link to `/services` only | Missing | Not Ready |
| Peoria | `peoria` | Link to `/services` only | Missing | Not Ready |
| Tempe | `tempe` | Link to `/services` only | Missing | Not Ready |
| Mesa | `mesa` | Link to `/services` only | Missing | Not Ready |
| Chandler | `chandler` | Link to `/services` only | Missing | Not Ready |
| Gilbert | `gilbert` | Link to `/services` only | Missing | Not Ready |

Initial drafts are allowed (D-06). A page changes to Ready only through the workflow in Section 11.

---

## 7. Service Relationship Matrix

### 7.1 Overview routing (required by FR-SERVICE-013)

Overview pages link to the relevant specific pages. This is the page's routing content (Section 5.4). The set below follows IA Section 10.4 and the FRD overview rules. It is the approved set of routing targets.

| Overview page | Routes to | Reason for the visitor | Status |
| ------------- | --------- | ---------------------- | ------ |
| #3 Auto Glass Repair | #1 Windshield Repair | Repair of the windshield | Approved |
| #3 Auto Glass Repair | #6 Window Regulator Repair | Repair of the lifting mechanism | Approved |
| #4 Auto Glass Replacement | #2 Windshield Replacement | Replacement of the windshield | Approved |
| #4 Auto Glass Replacement | #7 Rear Glass Replacement | Replacement of rear glass | Approved |
| #4 Auto Glass Replacement | #8 Side Window Replacement | Replacement of side glass | Approved |
| #5 Car Window Replacement | #8 Side Window Replacement | Side windows | Approved |
| #5 Car Window Replacement | #7 Rear Glass Replacement | Rear glass | Approved |
| #5 Car Window Replacement | #6 Window Regulator Repair | A window that does not move may be a mechanism problem | Approved |

### 7.2 Related services: approved relationships

Related services are a separate, optional section. They are directional. A link in one direction does not create the opposite link. A link already shown as routing is not repeated here.

| ID | Source | Related | Reason for the visitor | Priority | Confidence | Status |
| -- | ------ | ------- | ---------------------- | -------- | ---------- | ------ |
| R-01 | #1 Windshield Repair | #2 Windshield Replacement | If the damage cannot be repaired, replacement is the other option. | High | High | Approved |
| R-02 | #2 Windshield Replacement | #1 Windshield Repair | Some damage may be repairable instead of replaced. | High | High | Approved |
| R-03 | #6 Window Regulator Repair | #8 Side Window Replacement | Tells a damaged-glass problem from a mechanism problem. | High | High | Approved |
| R-04 | #8 Side Window Replacement | #6 Window Regulator Repair | A window that does not move may not need new glass. | High | High | Approved |
| R-05 | #9 ADAS Calibration | #2 Windshield Replacement | Windshield replacement is where calibration may be relevant, qualified by vehicle. | High | High | Approved |
| R-06 | #10 Tesla | #2 Windshield Replacement | The general replacement information applies to the same glass. | High | High | Approved |
| R-07 | #10 Tesla | #1 Windshield Repair | The general repair information applies to the same glass. | Medium | High | Approved |
| R-08 | #11 RV | #2 Windshield Replacement | The general replacement information applies to the same glass. | High | High | Approved |
| R-09 | #11 RV | #1 Windshield Repair | The general repair information applies to the same glass. | Medium | High | Approved |
| R-10 | #7 Rear Glass Replacement | #4 Auto Glass Replacement | The broader replacement overview. | Medium | High | Approved |
| R-11 | #8 Side Window Replacement | #5 Car Window Replacement | The broader car window overview. | Medium | High | Approved |

### 7.3 Related services: Proposed / Needs Review (not published)

None of these is shown on a page until it is moved to Section 7.2 through the review workflow. They are kept so that the decision is visible, not so that they are built.

| ID | Source | Related | Reason | Priority | Confidence | Status |
| -- | ------ | ------- | ------ | -------- | ---------- | ------ |
| P-01 | #1 Windshield Repair | #3 Auto Glass Repair | The broader repair topic. A visitor already on a windshield page gets little from it. | Low | Medium | Proposed / Needs Review |
| P-02 | #2 Windshield Replacement | #9 ADAS Calibration | Some vehicles have driver assistance. Needs careful qualified wording and a decision on how much to say. | Medium | Medium | Proposed / Needs Review |
| P-03 | #2 Windshield Replacement | #4 Auto Glass Replacement | The broader replacement topic. Low added value on a windshield page. | Low | Medium | Proposed / Needs Review |
| P-04 | #3 Auto Glass Repair | #4 Auto Glass Replacement | Helps a visitor compare repair and replacement. May overlap the decision path of #3. | Medium | Medium | Proposed / Needs Review |
| P-05 | #4 Auto Glass Replacement | #5 Car Window Replacement | The two overview pages overlap. Linking them could confuse more than help. | Low | Low | Proposed / Needs Review |
| P-06 | #5 Car Window Replacement | #4 Auto Glass Replacement | Same overlap as P-05. | Low | Low | Proposed / Needs Review |
| P-07 | #6 Window Regulator Repair | #5 Car Window Replacement | The broader car window topic. | Low | Medium | Proposed / Needs Review |
| P-08 | #10 Tesla | #9 ADAS Calibration | Tesla vehicles have driver assistance, but any statement about a specific brand's systems is a technical claim that is not verified here. | Medium | Low | Proposed / Needs Review |

### 7.4 Considered and not proposed

| Pair | Reason |
| ---- | ------ |
| #7 Rear Glass and #8 Side Window (either direction) | Both are vehicle glass, but the names are the only link. A visitor needing one rarely needs the other. |
| #11 RV to #4 Auto Glass Replacement | A broad overview adds little to a vehicle-specific page. |
| #9 ADAS to #4 Auto Glass Replacement | The link to #2 (R-05) is the relevant one. |
| #6 Window Regulator Repair to #3 Auto Glass Repair | #3 already routes to #6 (Section 7.1). A link back adds little. |

### 7.5 Result by page

| Page | Related services section | Based on |
| ---- | ------------------------ | -------- |
| #1 | Shown: #2 | R-01 |
| #2 | Shown: #1 | R-02 |
| #3, #4, #5 | Not shown (routing only) | Section 7.1. No approved related link. |
| #6 | Shown: #8 | R-03 |
| #7 | Shown: #4 | R-10 |
| #8 | Shown: #6, #5 | R-04, R-11 |
| #9 | Shown: #2 | R-05 |
| #10 | Shown: #2, #1 | R-06, R-07 |
| #11 | Shown: #2, #1 | R-08, R-09 |

### 7.6 Rules

- A page never lists itself.
- A relationship is added only with a reason a visitor would care about. Similar names are not a reason.
- No fixed number of links per page.
- Every new or changed relationship is recorded with a reason, priority, confidence, and status. Only Approved rows are published.

---

## 8. Location-to-Service Linking Policy (D-03)

### 8.1 Policy

- Every one of the 8 location pages links to `/services` and to no individual service page.
- This follows FR-LOCATION-015: when no service is selected, the section links to the Services Overview.
- No service is assigned to a location, because there is no verified evidence that would justify a difference between locations. Choosing different services for different cities without evidence would invent differences.

### 8.2 Matrix

| Location | Selected services | Reason for selection | Content evidence | Review status |
| -------- | ----------------- | -------------------- | ---------------- | ------------- |
| Phoenix | None. Links to `/services`. | No verified basis to select | None | Decided (Option B) |
| Scottsdale | None. Links to `/services`. | No verified basis to select | None | Decided (Option B) |
| Glendale | None. Links to `/services`. | No verified basis to select | None | Decided (Option B) |
| Peoria | None. Links to `/services`. | No verified basis to select | None | Decided (Option B) |
| Tempe | None. Links to `/services`. | No verified basis to select | None | Decided (Option B) |
| Mesa | None. Links to `/services`. | No verified basis to select | None | Decided (Option B) |
| Chandler | None. Links to `/services`. | No verified basis to select | None | Decided (Option B) |
| Gilbert | None. Links to `/services`. | No verified basis to select | None | Decided (Option B) |

### 8.3 Wording rule

The services section says, in plain words, that availability depends on the vehicle and the request and is not confirmed by the page. It uses no availability headings, labels, checkmarks, or badges. The exact wording is content work (shared block, Section 10).

### 8.4 Service pages linking to locations

Service pages link to `/service-areas` (FR-SERVICE-016). IA-09 allows links to individual locations only where the page context supports it. None is approved in this document, because no service page has content that connects it to a specific location. Adding one needs a content reason and a review entry.

### 8.5 Future change

If verified evidence for selecting services per location is later available, the change is a new decision. It needs the evidence recorded, an update to this section, and the availability wording rules still apply.

---

## 9. Conceptual Content Model

This is a conceptual description. It is not an interface, a schema, or a final list of fields. Static content in the Next.js App Router with TypeScript is the planned storage (Technical Spec). No database or CMS is introduced.

| Concept | Purpose | Required information | Optional information | Relationships | Constraints | Shared or page-specific |
| ------- | ------- | -------------------- | -------------------- | ------------- | ----------- | ----------------------- |
| Service | One service page | Slug, name, role (specific or overview), H1, summary, introduction, key points, process, review status | Image and alt text, insurance link | Has FAQ items, has relationships, belongs to the Services Overview | Unique slug, H1, and metadata. No prices, warranties, time promises, certifications, compatibility or safety guarantees. | Page-specific |
| Location | One location page | Slug, name, H1, local introduction, services section statement, review status, release status | Local context items, external map link | Has FAQ items, belongs to the Service Areas Overview | Each local context item has a source. No business presence claim. | Page-specific |
| Service relationship | One directional related link | Source, target, reason, priority, confidence, status | Review note | Connects two services | Not to itself. Only Approved is published. Not reciprocal by default. | Per relationship |
| Overview routing link | One overview-to-specific link | Overview page, target page, reason | None | Connects an overview service to a specific one | Targets are specific services only. Not repeated in Related services. | Per link |
| Location-service selection | Services a location page lists | Location, list of services, reason, evidence | None | Connects a location to services | May be empty. Currently empty for all 8 (D-03). A selection is never proof of availability. | Per location |
| FAQ item | One question and answer | Question, answer, the page it belongs to | Source, review note | Belongs to one service or one location | At least one per page. Not reused across pages. No invented facts. | Page-specific |
| Reusable block | A text unit used on many pages | Name, text, where used | Notes | Used by services and locations | One source of truth. No page-specific claims inside. | Shared |
| Local context item | One verified fact about a place | Statement, public source, date checked | Reviewer | Belongs to one location | Must be verifiable. No response time, coverage promise, or business claim. | Location-specific |
| SEO metadata | Title, description, and related page data | Title, description, canonical, indexing directive | Open Graph details | One per page | Unique per page. Canonical rules of FR-GLOBAL-043. `noindex` on every page (FR-GLOBAL-051). | Page-specific |
| CTA context | What the Quote CTA passes to the form | Context type (service or location) and the page's slug | None | Used by service and location pages | Never carries personal data. Canonical URL stays `/contact`. | Shared behavior, page-specific value |
| Review record | Editorial status | Status, reviewer, date | Notes, source list | Attached to a page, a relationship, or a context item | Follows Section 11. | Per item |

---

## 10. Reusable Content Blocks

| Block | Used on | Purpose | Rules |
| ----- | ------- | ------- | ----- |
| Availability qualification | All service pages, all location pages, Services Overview, Service Areas Overview | States that availability depends on the vehicle and the request and is not guaranteed | One approved wording. No availability promise. Matches IA Section 11.3. |
| Demo notice | Wherever FR-GLOBAL-046 requires it | States that this is a portfolio demonstration | One shared sentence. Wording decided in OQ-19. |
| General process note | Service pages that need one | A short, general statement that a technician looks at the vehicle and the damage | Short. Contains no time, price, or procedure claim. |
| Trademark and non-affiliation note | #10 Tesla, and #11 RV where a brand name appears | Says a brand name only describes the vehicle and that there is no affiliation | Used only where a brand name appears. |
| Quote CTA | All service and location pages | Calls the visitor to request a quote | Behavior in Section 12. |
| Unavailable-form message | Contact page before Phase 10 | Says the quote form is not available yet | Defined by FR-CONTACT-012. Not owned by this document. |

Blocks never carry page-specific claims. Page introductions, key points, and FAQ items are not blocks.

---

## 11. Content Quality, Uniqueness, and Review

### 11.1 Uniqueness rules

**Service pages**

- Any two service pages have different introductions, key points, and FAQ items. Only the blocks in Section 10 may be shared.
- Overview pages explain which page fits which need and do not repeat the content of the specific pages.
- Each H1, title, and meta description is unique and names the service.

**Location pages**

- Any two location pages differ in their introduction and FAQ beyond the city name. A page that only swaps the city is not accepted.
- Each introduction rests on at least one sourced local context item (Section 6.4).
- Each H1, title, and meta description is unique and names the location.
- If a location has no sourced context, the page stays Not Ready. It is not filled with generic text.

**Links**

- Anchor text describes the target page. The same phrase is not used as the anchor everywhere.
- A link is added for the visitor, not to raise a link count.
- No link implies availability.

### 11.2 Factual accuracy

Content must not contain invented statistics, local market research, customer outcomes, prices, credentials, warranties, insurance partnerships, technical capabilities, certifications, compatibility guarantees, or safety claims. Statements about repair and replacement are qualified, for example "depends on the damage and the vehicle". Use process and educational content, not social proof.

### 11.3 Review statuses

| Status | Meaning |
| ------ | ------- |
| Not Started | No draft exists. |
| Draft | Written, not reviewed. |
| In Review | Being checked against the rules in this section. |
| Approved | Passed review. For a location page this also needs every source Verified. |

| Source status (location context items) | Meaning |
| -------------------------------------- | ------- |
| Missing | No public source found or recorded. |
| Verified | A public source is recorded and checked. |

| Page release status | Meaning |
| ------------------- | ------- |
| Not Ready | Cannot go to production. |
| Ready | May go to production. |

### 11.4 Workflow

1. Draft the page from the structure in Section 5 or 6.
2. Record every local context item with its source (locations).
3. Review against Sections 11.1 and 11.2, the Brand voice (Brand Guidelines Section 15), and Section 13.
4. A service page is Ready when it is Approved and has no claim listed in FR-SERVICE-019.
5. A location page is Ready only when it is Approved, has at least one Verified local context item behind its introduction, and has an FAQ item specific to the location.
6. Relationships follow the same flow: Proposed → Needs Review → Approved. Only Approved relationships are published.

### 11.5 Location readiness gate

All 8 location pages are Not Ready (Section 6.5). A page may be drafted and shown in a development build, but it must not be treated as complete or published until it is Ready. This gate does not block the creation of this document or the implementation of the template. It limits what may be released.

---

## 12. SEO Metadata and CTA Context

### 12.1 SEO metadata requirements (content side)

- Each of the 19 pages has a unique title, a unique meta description, a self-referencing canonical, Open Graph metadata, and exactly one H1 (FR-GLOBAL-043).
- Titles and descriptions name the service or the location. They contain no price, offer, guarantee, availability claim, superlative, or "near me" promise.
- Descriptions are written for the visitor and are not stuffed with keywords.
- Every page carries `noindex` (FR-GLOBAL-051, IA-13). Metadata is still written to portfolio quality.
- Structured data, if any, must be accurate. It must not imply a real business, address, rating, or review. Decisions about it belong to the SEO phase (Roadmap Phase 12).
- Breadcrumb trails: Home > Services > {Service}, and Home > Service Areas > {Location} (FR-GLOBAL-035).

### 12.2 CTA context and Contact integration

- A service page's Quote CTA passes that service. A location page's Quote CTA passes that location (FR-SERVICE-015, FR-LOCATION-018).
- The passed value is the page's slug or name only. It never carries personal data. The canonical URL of the Contact page stays `/contact`, without query parameters (FR-GLOBAL-031).
- **Before Phase 10:** the CTA opens `/contact`, which shows the demo contact details, the demo notice, and the "form not available yet" message. No form and no pre-selection exist (FR-CONTACT-012, FR-GLOBAL-050).
- **From Phase 10:** the CTA opens the quote form with the service or location pre-selected (FR-FORM-003).
- Selecting a location in the form, including `Other / Not Listed`, never confirms availability (FR-FORM-053).
- Overview pages' Quote CTAs pass their own service. A page that does not pre-select a specific repair is still valid.

---

## 13. Content Integrity and Demo Restrictions

AutoGlass Pro is a fictional portfolio demonstration. All content follows these rules.

**Not allowed anywhere in service or location content:**

- Testimonials, customer names or identities, reviews, star ratings, review counts, or any Google review representation.
- A local office, storefront, address, staff profile, or "our team in {city}".
- Insurance partnerships, billing, or claim handling (FR-INSURANCE-004).
- Prices, discounts, warranties, guarantees, response times, service-time promises, or certifications.
- Vehicle compatibility claims, safety claims, or technical specifications that are not verified.
- Statistics, market research, or "most common" claims.
- Statements that the business serves, operates in, or is available in any location.
- Any suggestion of affiliation with or endorsement by Tesla or any other brand.

**Allowed:**

- General, educational, and process-oriented content, written with qualification.
- Clear statements that this is a demonstration and that availability depends on the vehicle and the request.
- Verified public facts about a place, with a recorded source.

---

## 14. Deferred Decisions, Assumptions, and Implementation Notes

### 14.1 Deferred or open

| Item | Status | Where it is decided |
| ---- | ------ | ------------------- |
| Related relationships P-01 to P-08 | Proposed / Needs Review. Not published. | Content review (Section 11.4) |
| Local context sources for the 8 locations | Missing | Content production, before release of each page |
| Per-location service selection with evidence | Not decided. Option B applies. | A later decision (Section 8.5) |
| Individual location links from service pages | None approved | A later content decision (Section 8.4) |
| Nearby-location links | Not built | After geographic verification (OQ-09, IA-15) |
| Service dropdown options in the quote form | Open | FRD OQ-04, before Phase 10 |
| Demo notice wording | Open | FRD OQ-19 |
| Imagery for service and location pages | Open | FRD OQ-20 |
| Final copy, FAQ answers, titles, and descriptions for the 19 pages | Not part of this phase | Content production in Roadmap Phases 7 and 8 |
| Structured data details | Deferred | Roadmap Phase 12 |

### 14.2 Assumptions

- The 11 services and 8 locations, their slugs, and their routes do not change.
- Content is static data in the Next.js App Router. No database or CMS.
- A page that is Not Ready may exist in a development build but is not released.

### 14.3 Differences from other documents (not corrected here)

This document changes no other document. The following differences should be recorded in a separate synchronization task, if the user authorizes one.

- IA Section 1 and Section 16 still say the FRD is a draft and that the IA-20 gate is not met. The FRD is now approved.
- PRD, Technical Spec, and Roadmap still show "awaiting user review".
- FRD Section 7.3 lists draft related links and IA Section 10.4 gives illustrations. Section 7 of this document replaces both once this document is approved.
- IA-10 and IA-18 are deferred in the IA and decided here (Sections 7 and 5.6). OQ-07 is decided here (Section 8).
- FR-SERVICE-011 requires "benefits or key points" and "process" on all 11 pages. Section 5.4 gives the overview interpretation without changing the FRD.

### 14.4 Implementation notes

- Phase 7 builds the service template and pages from this structure. Phase 8 builds the location template and pages.
- Build the Related services section so that it hides itself when empty (FR-GLOBAL-048). Pages #3, #4, and #5 start with none.
- Build the location services section so that an empty selection links to `/services` (FR-LOCATION-015).
- A location page's release status is content metadata, not a feature. How it is enforced in the build is decided in implementation.

---

## 15. Acceptance Criteria

| ID | Criterion |
| -- | --------- |
| AC-01 | The 11 services and 8 locations in Sections 3 and 4 match the IA inventory, names, slugs, and routes exactly. No service, location, or route is added. |
| AC-02 | Every service page has the six required sections and no empty section. The Related services section appears only when an Approved relationship exists. |
| AC-03 | Overview pages (#3, #4, #5) follow Section 5.4 and link to their routing targets in Section 7.1. |
| AC-04 | Only relationships in Section 7.2 are published. Proposed relationships are not shown. No page links to itself. |
| AC-05 | Services Overview grouping, if used, follows Section 5.6 with each service in one group. The navigation dropdown has no group labels. |
| AC-06 | Every location page links to `/services` and to no individual service page. No availability heading, checkmark, badge, or "Available in" wording appears. |
| AC-07 | No location page has a nearby-location link. No location page has a fake office, address, staff, review, or availability claim. |
| AC-08 | Every location page shows the availability qualification. Every service page shows it with the link to `/service-areas`. |
| AC-09 | Any two service pages differ in introduction, key points, and FAQ. Any two location pages differ in introduction and FAQ beyond the city name. |
| AC-10 | Every local context item on a location page has a recorded public source. A location page without one is Not Ready and is not released. |
| AC-11 | Every page has a unique title, description, and H1, a canonical URL, and a `noindex` directive. |
| AC-12 | Quote CTAs follow Section 12.2 before and from Phase 10. |
| AC-13 | No content contains the items forbidden in Section 13. |
| AC-14 | The FRD, IA, PRD, Technical Spec, Roadmap, and Brand Guidelines are unchanged by this phase, apart from the FRD status line recorded when the FRD was approved. |
