# SG2 Franchise Management Solutions: Phase 1 findings (for approval)

Prepared December 6, 2026 on branch `feature/franchise-product`. **Read-only audit and plan. No site code has changed.** Nothing is pushed or deployed. The product folder `sg2 Franchise Solution` was only read (its git status is clean).

How to read the status column:

- **Verified**: the code exists and a document or screen records it working on synthetic data. I did not run the product's tests; their results are as reported in its own documents.
- **Partly verified**: some of the line is built, the rest is not.
- **Unverified**: no evidence in code or documents, or the product documents say it is not built.

## 0. Facts that change the wording of the whole product

1. **There is no live product.** The PRD says the product is a "proposed platform", the local installation is a synthetic-data demonstration, and customer readiness (security, isolation, support, hosting, legal) has not passed its gate. The deployment runbook is a draft and "nothing was created in AWS". So "SaaS" is not a verified claim. "Software platform" is.
2. **Modules cannot be chosen per customer today.** There is no entitlement table or server check. The navigation is the only thing that hides a workspace, and the code comments say hiding an item "is a convenience only". Purchases, Inspections and Team & Hours can be built as standalone apps with a build-time flag (`VITE_STANDALONE_WORKSPACE`). Financial Analytics alone is the default demo build. Packages and pricing are undecided (PRD decision 8). "Customers can start with individual capabilities and expand" is therefore a design intention, not a shipped fact.
3. **The product's own module names differ from yours.** In the product and its screenshots they are Financial Analytics, Purchases & Expenses, Inspections, Team & Hours. The PRD calls the product "SG2 Restaurant Management Solutions". If the site says "Financial Intelligence" and "Workforce Management" while every screenshot says "Financial Analytics" and "Team & Hours", a reviewer will see a mismatch.
4. **Franchisor and franchisee are not separate yet.** One organization owns many locations and can issue royalty invoices per location. Separate linked franchisee organizations and franchisee sign-in are not built.

## 1a. Claim table

Evidence paths are relative to `sg2 Franchise Solution\`.

### Financial Intelligence (product name: Financial Analytics)

| Capability line                   | Evidence                                                                                                                                                                                                                                                     | Status                                                                                  |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------- |
| Revenue analytics                 | Dashboard: recorded sales, orders, sales per order, year-on-year comparison, platform and location breakdown. `docs/screenshots/dashboard-defaults/dash-01..05`, `HMClone API BE/src/modules/dashboard`, `docs/financial-regression-baseline.md`, spec FI-01 | Verified                                                                                |
| Consolidated reporting            | Location grouping under one code, statement import, consolidated by location. PRD 12.1 ("Partial": food-provider feeds not built)                                                                                                                            | Verified for imported provider statements                                               |
| Orders                            | `/orders` page, `modules/orders`                                                                                                                                                                                                                             | Verified                                                                                |
| Franchise invoicing               | Royalty invoices and PDF exist. Email sending is switched off in the local build and the invoice status lifecycle is not yet approved (spec FI-08)                                                                                                           | Partly verified: invoices and PDF only. Do not claim email delivery or payment tracking |
| Royalties                         | Per-location rate (percentage or fixed), balance sheet, manual entries. `modules/royalties`, `docs/superpowers/plans/2026-10-08-royalties-balance-sheet.md`                                                                                                  | Verified                                                                                |
| Multi-location performance        | Location ranking, ranking per month, monthly table (dash-02 to dash-04). Like-for-like comparison rules (OV-07) are a proposal                                                                                                                               | Verified for ranking and tables, unverified for "comparison" beyond that                |
| Payment and payout reconciliation | The dashboard text says sales are "not net profit or a reconciliation". Payout rows exist in the data, but FINANCIAL-RULES lists the policies as unresolved and the PRD forbids a reconciliation claim                                                       | **Unverified. Cut it**                                                                  |

Related and unsupported by the product documents: provider connections for Uber Eats, DoorDash, Grubhub and Clover exist in code but "were not exercised against live accounts" and are locked when more than one organization exists (PRD 12.1). The homepage logo band says "Integrations delivered by SG2". The product folder does not support that sentence. This is already your decision from earlier, and I raise it again because a platform reviewer would check it.

### Purchases & Expenses

| Capability line     | Evidence                                                                                                                                                       | Status                                                                          |
| ------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| Purchases           | Create, edit, list, filter, history, per-organization categories, CSV export. `modules/purchases`, `docs/purchases-approval-workflow.md`, screenshots 01 to 12 | Verified                                                                        |
| Expenses            | Same records. "Purchase vs expense" separation is a listed gap                                                                                                 | Partly verified: use only as the module name                                    |
| Vendors             | A supplier name per organization. No contact, terms or vendor directory fields (`purchase-supplier.entity.ts`)                                                 | Partly verified: "suppliers"                                                    |
| Receipts            | Private storage, type and size limits, replace and remove with history, missing-receipt counts                                                                 | Verified                                                                        |
| Invoices            | No supplier invoice number or invoice record on a purchase                                                                                                     | **Unverified. Cut it** (franchise invoicing belongs to Financial Intelligence)  |
| Approvals           | Policy per organization, thresholds, locations, self-approval block, reject with reason, concurrency. 91 live checks and 51 backend suites reported            | Verified                                                                        |
| Spending visibility | Purchases overview: awaiting approval, ready to pay, payments recorded, missing receipts; overview card of recorded purchases                                  | Verified. Payments are a record only, no money moves: never write "pay vendors" |

### Inspections & Compliance

| Capability line                   | Evidence                                                                                                                                                                                                        | Status                                                                                                |
| --------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| Internal inspections              | Versioned checklists, Pass / Needs attention / Not applicable, notes, photos, draft and complete. `modules/inspections`, branding and jurisdiction screenshots                                                  | Verified                                                                                              |
| Corrective actions                | Called **follow-ups**, with due dates and overdue status. Reminders and escalation are not built                                                                                                                | Verified as "follow-ups with due dates"                                                               |
| Inspection history                | Append-only history, completed inspections keep their checklist version                                                                                                                                         | Verified                                                                                              |
| Regulatory, state or city wording | Two reference jurisdictions (New York City, Alexandria VA) can be assigned to a location. No regulation text, template, rule or score exists. The product shows "generic only" and "not an official inspection" | **Unverified. No compliance wording.** The module name "Compliance" is itself a claim; see decision 1 |

### Workforce Management (product name: Team & Hours)

| Capability line      | Evidence                                                                                                                | Status                 |
| -------------------- | ----------------------------------------------------------------------------------------------------------------------- | ---------------------- |
| Employees            | Team members by location, positions. Hire date, training and milestones not built                                       | Partly verified        |
| Scheduling           | Gap list item 7, not built                                                                                              | **Unverified. Cut it** |
| Attendance           | Live clock-in and clock-out is gap item 8, not built. Hours are entered and reviewed                                    | **Unverified. Cut it** |
| Hours                | Time entries with submit, approve, return, void, own-hours approval blocked. Overview shows recorded and approved hours | Verified               |
| Timesheets           | A date-range hours list with "this week" and "last week" filters. No weekly timesheet workflow                          | Partly verified        |
| Labor cost analytics | Not built. The overview card itself says "Not payroll or labor cost"                                                    | **Unverified. Cut it** |

### Can a module run on its own?

| Module                 | Runs alone?                      | Depends on                                                                                                         |
| ---------------------- | -------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| Financial Intelligence | Yes, as the default build        | Organization, locations, users, imported provider statements. Royalties and invoices depend on its own orders data |
| Purchases & Expenses   | Yes, as a separate build setting | Organization, locations, users, receipt storage                                                                    |
| Inspections            | Yes, as a separate build setting | Organization, locations, users, photo storage                                                                      |
| Team & Hours           | Yes, as a separate build setting | Organization, locations, users                                                                                     |
| Business overview      | Needs the platform build         | Reads all four                                                                                                     |

Nothing stops a user of a standalone build at the API level, because per-customer module enablement is not built (PRD 12.3, spec PL-06). A true "choose your modules" claim needs that built and tested first.

### Supplied screenshot

`franchise management.png` (Business overview) is 1890 x 963, a 1x capture. Its text is 10 to 12 px. Shown at about 1100 px wide it is scaled to roughly 58 percent, so labels fall near 6 px and are unreadable. It also holds a lot of empty space. Its content is sound: synthetic, labelled "Sample data", with honest captions ("Not profit", "Not payroll or labor cost", "Not a compliance score"). **Recapture needed**, see section 3.

All 35 screenshots in the product folder's `docs/screenshots` are 1x (1440 x 900, 820 x 1180, 390 x 844) and fail the 2x rule. There is no Team & Hours screenshot at all.

## 1b. Where the site says "Financial Intelligence" or describes the product

| File                                                             | Route                                     | What it says                                                                                                                                                      |
| ---------------------------------------------------------------- | ----------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/pages/HomePage.tsx` lines 74 to 96                          | `/`                                       | Section "Our software product", title "SG2 Financial Intelligence", lead, demo button with `product=financial-intelligence`, explore link, screenshot placeholder |
| `src/pages/ProductPage.tsx`                                      | `/products/financial-intelligence/`       | Whole page: title, lead, seven capabilities (with the unconfirmed ones noted in its TODO), placeholder                                                            |
| `src/content/routes.ts` lines 41, 53 to 57                       | Meta for `/` and the product page         | Descriptions, title, share image `/social/financial-intelligence.png`                                                                                             |
| `src/content/site.ts` lines 35 to 40                             | Header "Products", footer "Product" group | Product label and path                                                                                                                                            |
| `src/pages/ContactPage.tsx` lines 12, 78, 236, 264 to 276, 503   | `/contact/`                               | `Product` type, `product` select with one option, demo inquiry choice, side copy "Product demonstration"                                                          |
| `src/pages/WorkPage.tsx` lines 48 to 58                          | `/work/#demonstrations`                   | "SG2 product demonstrations", product name, description, link                                                                                                     |
| `src/pages/AboutPage.tsx` line 46                                | `/about/#who`                             | "We also make our own software, including SG2 Financial Intelligence."                                                                                            |
| `scripts/prerender.mjs` line 51                                  | Organization structured data on `/`       | "Makers of SG2 Financial Intelligence for multi-location businesses."                                                                                             |
| `src/content/routes.ts` line 25, `PrivacyPolicyPage.tsx` line 21 | `/privacy-policy/`                        | "financial intelligence application" (legal text)                                                                                                                 |
| `src/content/cloverLegal.ts`, `CloverLegalPages.tsx`             | `/eula`                                   | "SG2 Clover integration and financial-dashboard services" (legal text)                                                                                            |
| `scripts/validate-clover.mjs` line 49                            | Validator                                 | Requires the phrase "financial intelligence application" in the privacy policy                                                                                    |
| `src/pages/LegalPages.tsx` line 26                               | `/terms-and-conditions/`                  | "describes our products and engineering services"                                                                                                                 |
| `src/content/offerings.ts` line 153                              | `/solutions/...`                          | "Finance, CRM, operations and multi-location tools..." (a solution example, not the product)                                                                      |
| `DESIGN.md` line 13, `README.md` line 123, `docs/site-plan.md`   | Docs                                      | Product row, inquiry link example, plan                                                                                                                           |
| `public/social/financial-intelligence.png`                       | Share image                               | File name and artwork                                                                                                                                             |

**Legal text.** The site plan requires that the legal files do not change without review. The privacy policy and EULA name the "financial intelligence application" and a "Clover integration", and a validator enforces the phrase. Renaming the product leaves those pages describing a product that no longer has that name. This needs your legal decision before Phase 2, not a silent edit.

## 1c. Information architecture and experience (proposal)

### Positioning

- The product is **SG2 Franchise Management Solutions**: a software platform for franchise organizations, restaurant groups and multi-location businesses. It is a product of SG2, not the company identity. The homepage keeps its order (solutions first, product as one section).
- Message: "One platform. The capabilities your business needs."
- No "SaaS", no pricing, no "customers" and no result claims. Every screen is labelled sample data.

### Which module leads

**I agree that Financial Intelligence leads, for evidence reasons, with two conditions.**

- It is the deepest and most documented module (import, orders, royalties, invoices, regression baseline) and the one that matches a franchisor's revenue questions.
- Purchases & Expenses has the strongest _workflow_ evidence (approvals, policy, payment ledger, 91 checks) and could lead for a single-owner buyer. I would still put it second.
- Condition 1: the lead copy must be about seeing every location in one place, not about reconciliation or payouts (unverified).
- Condition 2: the platform's unifying proof is the **Business overview**, which is the screenshot you supplied. It should be the page's lead image, ahead of any single module.
- Order in the explorer: Financial Intelligence, Purchases & Expenses, Inspections, Team & Hours.

### Module relationships

A short diagram shows a shared foundation (organization, locations, people, one sign-in) with four modules on it and the Business overview reading across them. It is a hand-authored diagram in the existing vocabulary, not an interface.

### Module explorer

- Four modules in a list. Each row has two separate controls: the module name (opens its detail) and a checkbox "Include in my demo request". Opening and selecting are never the same action.
- The detail panel holds one outcome sentence, three to five verified capabilities as typeset lines, and a real screenshot with its sample-data label. No card grid.
- A bar below shows "2 modules selected" and a button "Request a personalized demo".
- "Works on its own" appears on a module only after you confirm it, and only as "can be used on its own", with no entitlement wording.

### Module selection feeding the demo request

- Link form: `/contact/?inquiry=demo&modules=financial-intelligence,purchases-expenses`. The legacy `product=financial-intelligence` link keeps working and maps to that module.
- The contact form's demo area gets a "Modules you are interested in" checkbox group (replacing the single-option `product` select), preselected from the link. None selected reads "Help me choose".
- New field `modules` (repeated values). Client validation: only the four known values, no duplicates, nothing else accepted. The Netlify form schema gains the field, and `validate:site` and `validate:sms` are updated for it.
- Success is shown only after a successful delivery response, exactly as today. The preview "not sent" behaviour is unchanged.

### Without JavaScript

- The prerendered HTML has all four modules as stacked sections with headings, outcome, capability lists and screenshots, all visible.
- The selection bar is a real `<form method="get" action="/contact/">` with the checkboxes, so choosing modules and pressing "Request a personalized demo" works with no script.
- With JavaScript the list turns into the tabbed explorer and the count updates live.

### Keyboard and screen reader

- Explorer follows the site's tab pattern (arrow keys, Home and End), as on the industries page.
- The checkboxes sit in a fieldset with a legend. A polite live region announces "2 modules selected". Selected state is shown by a check icon and text, not by colour alone.
- Focus is not moved when a panel opens. Visible focus ring in both themes.
- Motion: the panel change is user-triggered and under 0.3 s. The diagram assembles once (under 2 s) or is static. No pause button, and reduced motion is respected.

### Diagrams and real screenshots

- **Diagram:** the foundation-and-modules picture only.
- **Real screenshots:** Business overview (lead), and one per module. Existing candidates: Financial overview, Purchases overview and approval, Inspections, jurisdictions. **Missing:** Team & Hours, Royalties and Invoices, and the inspection follow-ups view. Until supplied, a plain dashed placeholder, which fails a production build as it does today.
- No mock interfaces anywhere.

### Image pipeline (your image-quality brief)

- A build step turns each supplied original into AVIF and WebP with a PNG fallback at several widths (for example 480, 800, 1200, 1600, 2000), **never wider than the original**. `<picture>` with width, height and `sizes`; lazy loading below the fold.
- Click-to-zoom opens a native `<dialog>` that loads the full-resolution original, with Escape to close and focus return.
- This needs an image library (`sharp`), a new development dependency. I will not install it without your approval.
- **Recapture sizes.** Capture in a browser window of 1440 x 900 CSS pixels at device pixel ratio 2, giving 2880 x 1800 PNG. For a phone view, 390 x 844 at ratio 3 (1170 x 2532) or at least ratio 2 (780 x 1688). Zoom the browser so body text is at least 14 CSS px. Crop to the content area in the page rather than shrinking a full-screen grab. Keep the sample-data label visible.

## 1d. URL, redirect, sitemap and validator changes

**New URL (proposal): `/products/franchise-management/`.** Module detail stays on this page as anchors: `#financial-intelligence`, `#purchases-expenses`, `#inspections`, `#team-and-hours`. No separate module pages.

| Redirect                                              | To                                | Status                            |
| ----------------------------------------------------- | --------------------------------- | --------------------------------- |
| `/products/financial-intelligence` (and with a slash) | `/products/franchise-management/` | 301, new                          |
| `/solutions/franchise-management`                     | `/products/franchise-management/` | 301, repoint so there is no chain |
| `/solutions/financial-intelligence`                   | `/products/franchise-management/` | 301, repoint                      |
| `/products`                                           | `/products/franchise-management/` | 302, repoint                      |

Redirect to the page root rather than `#financial-intelligence`, because hash destinations need preview verification and the old URL was the whole product. Say if you prefer the hash.

Files:

- `netlify.toml` and `scripts/redirects.json`: the rows above. `validate:redirects` checks coverage, chains and ordering, so it needs the new target.
- `src/App.tsx`, `src/content/routes.ts`: route, title, description, share image. The sitemap is generated from routes, so it updates itself. A new 1200 x 630 share image (`/social/franchise-management.png`) is needed for your approval.
- `src/content/site.ts`: nav label stays "Products" (one product) and its destination moves. Footer "Product" group label becomes the new name.
- `scripts/validate-site.mjs`: route list, anchors, contact field list (`modules` replaces `product`), form schema.
- `scripts/validate-sms.mjs`: the `inquiry: 'demo'` fixture and the new field.
- `scripts/prerender.mjs`: Organization description.
- `src/pages/HomePage.tsx`, `ProductPage.tsx`, `ContactPage.tsx`, `WorkPage.tsx`, `AboutPage.tsx`: product names, links, demo options only.
- `README.md`, `DESIGN.md`, `LAUNCH-CHECKLIST.md`: inquiry link example, product row, claim status.
- Legal files and `validate-clover.mjs`: **not touched** until you decide.

## Decisions needed before Phase 2

1. **"Inspections & Compliance".** The product says "not an official inspection" and has no compliance rules. I recommend **"Inspections"** (with follow-ups). Keep "Compliance" only if you can show it.
2. **"Workforce Management".** Only hours and team members are built. I recommend **"Team & Hours"** to match the product, or "Workforce" with copy limited to employees and hours.
3. **Module names to match the product.** Use "Financial Analytics" (the product's name) or rename the product screens to "Financial Intelligence". Mismatched names against screenshots read as inconsistent.
4. **"SaaS".** Drop it until something is hosted. Use "software platform".
5. **"Start with one module and expand".** Approve softer wording such as "Use one module on its own or several together", since each module has a standalone build, or hold the line until per-customer enablement exists.
6. **Cuts:** payment and payout reconciliation, supplier invoices, scheduling, attendance, labor cost analytics, any regulatory or compliance wording.
7. **Legal text** naming the "financial intelligence application" and the Clover integration.
8. **Logo band** sentence "Integrations delivered by SG2", given the product's own notes (see section 1a).
9. **Screenshots:** recapture at 2x as above, including Team & Hours, Royalties and Invoices, and follow-ups.
10. **Image tooling:** approve adding `sharp` as a development dependency.
11. **URL:** `/products/franchise-management/` and redirect to the root.
