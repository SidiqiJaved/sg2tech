# Launch checklist: real assets and business details needed

## Restructure (December 2026): current

This section replaces everything below it where they conflict. Plan: `docs/site-plan.md`.

### Blocks a production build

- [ ] Product capabilities: confirm each listed item is live.
- [x] ~~Product screenshots with demo data (homepage and product page).~~ Superseded: the product pages show no screenshots.

### Needs content or confirmation

- [ ] Case study: written client permission, then named or anonymized.
- [ ] Founder name, title, bio, photo and experience wording. Team profiles with consent.
- [ ] Homepage proof slot content.
- [x] Logo band shows Uber Eats, DoorDash, Grubhub and Clover (owner decision).
- [ ] Logo files are Wikimedia Commons copies: check each company’s brand guidelines.
- [x] "Platforms our team works in" (Salesforce, Power BI, Tableau) approved.
- [x] Illustrative examples approved. Code ownership statement removed from the site.
- [ ] Favicon cut and side lockup (`docs/brand/`). The lockup is for proposals and slides only.

### Before release

- [ ] Deploy preview: verify every redirect (status codes, trailing slashes, query strings, hash destinations).
- [ ] Confirm Netlify's primary site URL is `https://sg2tech.com`, or production will be built as noindex.
- [ ] One real form submission on production and receipt of the notification.
- [ ] After release: robots tags, canonicals, sitemap, share image URLs.

## Redesign review (December 2026): resolve before production

This section is current. The sections below it are the history of earlier reviews; where they
conflict with this one (for example capability status badges), this section applies.

### Needs your confirmation

- [ ] **Platform experience claim.** The homepage shows Uber Eats, DoorDash, Grubhub and Clover under "Experience Across Leading Platforms". Confirm the nature of SG2's experience with each. Earlier notes below recorded Grubhub as unverified and Clover ingestion as SFTP/CSV with the direct API planned.
- [ ] **Logo permission.** The files in `src/assets/platforms` are Wikimedia Commons copies. Review each company's brand guidelines, obtain permission where required and replace them with official brand-portal files.
- [ ] **Capabilities now stated without "planned".** Per the new brief, AI insights, inventory, workforce, inspections, forecasting and similar are presented as things SG2 engineers. This replaces the earlier decision to mark AI items **Planned**. Confirm each is deliverable, and that nothing reads as a shipped product feature that is not.
- [ ] **Salesforce, Salesforce Marketing Cloud Intelligence and Power BI.** Confirm whether this is SG2 company experience, the professional experience of individuals, or both.
- [ ] **"Because SG2 also builds its own software products"** on the Custom Software page.
- [ ] **Industry pages.** Confirm the healthcare and government wording is acceptable. No contracts, clearances, certifications or compliance claims are made.

### Assets and content to supply

- [ ] Approved team names, titles, biographies, expertise and photographs (`src/content/team.ts`).
- [x] ~~Approved product screenshots (current product visuals are illustrative).~~ Superseded: the product pages show no screenshots.
- [ ] Complete brand package. The supplied folder's `START-HERE.html` points to subfolders that were not included (among them the simplified light SVG and `favicon.ico`).
- [ ] Verified security practices, if you want specifics published.

### Technical

- [ ] **Canonical origin.** The build default is `https://sg2tech.com`; the live site is `https://www.sg2tech.com`. Decide, set `VITE_SITE_URL`, and update the validators that expect the non-www form.
- [ ] **Contact delivery is untested** against Netlify. The form submits only in the production deploy of sg2tech.com (`scripts/deploy-env.mjs`); previews show "Message not sent". Inbound mail to hello@sg2tech.com is confirmed working (owner, December 2026). Remaining: Netlify email notification and one real production submission.
- [ ] Redirects for legacy URLs.
- [ ] On a deploy preview: Lighthouse (mobile and desktop), screen-reader pass, CSP check in the console, Safari and Firefox, and a real phone.
- [ ] Legal review of the policy pages if the new capability and industry statements affect them. Their content was not changed.
- [ ] **Explicit approval before publishing.**

## STATUS SUMMARY (final review)

Content direction is approved. The site is **not yet cleared for production**. Remaining blockers:

### Blockers (must be resolved before pointing sg2tech.com at this site)

- [ ] **Security details from Adil.** Copy states a security-focused approach only. Add verified safeguards (no certifications, encryption standards or compliance claims until confirmed).
- [ ] **Final AI demonstration review.** Adil to check the example question, answer and anomaly insights in `AskYourDataMock` / `AnomalyInsightsMock` against real behavior, and confirm which AI features are included in implementations.
- [ ] **Contact form delivery to hello@sg2tech.com.** The form is wired for Netlify Forms and shows an honest "not connected" message unless `VITE_FORMS_ENABLED=true`. Delivery has **not been tested**. The mailbox is live. Form submission turns on by itself in the production deploy (`VITE_FORMS_ENABLED` is only an optional off switch): deploy, submit a test, confirm it appears in Netlify Forms, add an email notification to hello@sg2tech.com, and confirm receipt.
- [ ] **Privacy policy.** The form promises details are used only to respond to the inquiry, and no privacy page exists yet. Publish one and link it from the form and footer.
- [ ] **Business-fact confirmations** listed in sections 1 and 7 (Franchise Management scope, engineering-lead confirmation of the reconciliation workflow split, etc.).
- [ ] **Vector logo (SVG).** The raster logo is faithful but should be replaced by a vector master (and a reversed version for dark backgrounds).

### Production domain migration

- [ ] Set `VITE_SITE_URL=https://www.sg2tech.com` for the production build. Leave `VITE_NOINDEX` **unset** in production and set it to `true` on staging.
- [ ] Add redirects for legacy URLs (`/services/`, `/small-business`, `/contact/`) in `netlify.toml`.
- [ ] Add the custom domain in Netlify, then update DNS **only after explicit approval**. Keep the old site reachable until verified.
- [ ] Submit `sitemap.xml` to Google Search Console after cutover.
- [ ] Add an Open Graph image (1200x630) and wire it into `scripts/prerender.mjs`.

### Quality gates still to run

- [ ] Lighthouse on the deployed preview (not run).
- [ ] Screen-reader smoke test (not run).
- [ ] Verify CSP in the browser console on the deployed site.

### Completed in the final review

- Typecheck, lint and production build pass.
- Browser regression at 1440, 820 and 390 widths: no console errors, broken images or horizontal overflow on all seven routes.
- Active navigation, dropdown keyboard handling and mobile menu verified.
- Contact form validation verified; success is never claimed without configuration.
- No client names or confidential assets in `src`, `public` or `dist`.
- Narrow-screen wrapping of the AI demo and the hero statement table fixed; contact form field alignment fixed; mobile and tablet card alignment fixed.

---

The build contains **no invented company facts**. Everything below needs your input before production launch.

## 1. Facts to verify (blocking)

- [ ] **Capability status for every product claim.** Pages describe Financial Intelligence and Franchise Management capabilities in plain terms, but I could not verify what is shipped. For each, decide: available now / in development / planned, then add `StatusBadge`s (or edit copy) in `FinancialIntelligencePage.tsx` and `FranchiseManagementPage.tsx`. Currently only "future insights" is marked _Planned_, and the franchise workflow and royalty views are marked _Illustrative_.
- [ ] **Integrations.** The Financial Intelligence page lists Clover, Toast, Uber Eats and DoorDash "for context", with availability "confirmed per customer". Confirm which are actually supported, or remove the names.
- [ ] **FAQ answers** that make positioning statements: "not a POS replacement", "not an accounting system", "works alongside existing systems", "figures come from platform reports".
- [ ] **Franchise page:** royalty/invoicing support, and the "designed to sit alongside Financial Intelligence" claim.
- [ ] **Custom Software page:** the "you own the outcome / ownership agreed in writing" line must match your standard contracts.
- [ ] **Contact page:** "We will use the details you submit only to respond to your inquiry" must match your actual practice.

## 2. Company details to supply

- [x] Contact details added: hello@sg2tech.com and +1 (202) 468-1590 (footer, contact page, homepage CTA). **Mailbox delivery is not yet tested**: the Microsoft 365 mailbox is still being configured. Send a test message before launch. Postal address: not supplied, not shown.
- [x] Official logo applied from the supplied JPEG (`public/logo.png`, background removed, no redrawing). **A vector (SVG) master is still needed** for perfectly crisp rendering at all sizes and for a white/reversed variant on dark backgrounds (the footer uses an ivory chip as a stopgap).
- [ ] Open Graph share image (1200×630 PNG). Not included. Add `og:image` in `scripts/prerender.mjs` once available.
- [ ] Privacy policy (and terms, if wanted). The form should link to one before launch.
- [ ] Legal entity name confirmation ("SG2 Technologies, LLC" is used in the footer and structured data).
- [ ] Social profiles, if you want them linked (LinkedIn etc.).

## 3. Product assets

- [x] ~~Approved screenshots of Financial Intelligence (revenue overview, gross vs. net, payouts, location comparison).~~ Superseded: the product pages show no screenshots.
- [x] ~~Approved screenshots of Franchise Management (location overview, inspection checklist, compliance, royalty, invoices).~~ Superseded: the product pages show no screenshots.
- [x] ~~Replace illustrative `ProductFrame`s via the `screenshot` prop; alt text should describe what the screen shows.~~ Superseded: the product pages show no screenshots.

## 4. Customer references

- [ ] The site has no case-study pages and names no customers. Do not add customer names, logos, screenshots or outcomes without written authorization.
- [ ] The supplied dashboard screenshots are confidential references: keep them out of the repository, `public/` and the build.

## 5. Technical launch tasks

- [ ] Create the Netlify site and deploy to a preview URL.
- [ ] Set `VITE_SITE_URL` (production origin). Leave `VITE_FORMS_ENABLED` unset; `false` is only a kill switch.
- [ ] Submit a test form; confirm it appears in Netlify → Forms; configure email notifications.
- [ ] Decide on redirects from legacy URLs (`/services/`, `/small-business`, `/contact/`).
- [ ] Run Lighthouse and a screen-reader pass on the deployed preview.
- [ ] Verify CSP in the browser console on the deployed site.
- [ ] Submit sitemap to Google Search Console after cutover.
- [ ] **Get explicit approval before pointing the production domain at the new site.**

## 6. Content decisions for later

- Dedicated "Integrations & Automation" page (currently a section on the Custom Software page, linked from the nav as `#integrations`).
- Healthcare / clinic products: intentionally not mentioned anywhere. When they exist, add a product page and a nav entry.

## 7. Added in the executive review (needs human verification)

- [x] **Uber Eats / DoorDash:** owner confirmed financial reporting is available today, so the diagram's "Available now" badge stands. Still worth listing which report types are ingested.
- [ ] **Clover:** confirm the SFTP/CSV ingestion description and that the direct API is planned, not in development.
- [ ] **Toast and Grubhub** were removed from the site (availability unverified). Re-add only when confirmed.
- [ ] **Payout language:** copy now says "payout visibility" and compares reported sales with platform payout figures. No bank connectivity or bank reconciliation is claimed. Confirm that matches the product, or say if bank deposit comparison exists.
- [ ] **Security & data protection** copy is philosophy only. No controls, certifications, encryption, backup or monitoring claims are made. Supply verified specifics from engineering if you want them published.
- [ ] **Technology section** describes ingest → structure → check for gaps/mismatches → report. Confirm the "check for gaps and mismatches" step exists.
- [ ] **Franchise Management** capability list (inspections, checklists, training, follow-ups, invoicing, royalty workflows) is shown with illustrative visuals. Confirm each is shipped, and mark any that are not.
- [ ] **Staging:** set `VITE_NOINDEX=true` on the staging site so it is not indexed, and leave it unset on production. Confirm the `contact` form appears in Netlify Forms after a production deploy, then route notifications to the shared mailbox.
- [ ] Open Graph image, privacy policy, Lighthouse run and screen-reader pass are still outstanding.

## 8. AI positioning update (needs human verification)

- [ ] Copy now states, without hedging, that reporting, reconciliation (reported sales vs. platform payouts) and discrepancy identification are part of the existing platform. Confirm those are shipped and how they work.
- [ ] No page says AI performs current reconciliation. If any current workflow _is_ AI-based, tell me and I will say so.
- [ ] AI capabilities (natural-language questions, generated summaries, anomaly detection, forecasting) are described as "being introduced" and carry a **Planned** badge. If some are further along, switch the badge to **In development**.
- [ ] "Reconciliation" is used for sales vs. platform payouts only. No bank connectivity or bank-deposit reconciliation is claimed.

### Owner decisions recorded

- Reconciliation and discrepancy identification are existing capabilities in customer reporting (compare reported figures, investigate differences, establish reconciled results). **The split between software-driven processing and manual investigation is pending confirmation by the engineering lead**, so no copy claims fully automated reconciliation.
- No operational AI workflow is confirmed. Copy never implies AI performs today's reconciliation.
- AI items stay **Planned** until engineering confirms which are in development.
- Reconciliation messaging covers reported sales, platform fees and platform payouts only. No bank-deposit matching or bank connectivity.
- Corporate positioning stays "Software Products & Engineering".

### Positioning decision: corporate site, not a release log

- The site presents SG2's solution capabilities and what SG2 can build, not a changelog. Per-capability "Planned" / "Illustrative" badges were removed from Franchise Management. The "Illustrative data" label stays on fictional visuals only. The one remaining "Planned" badge marks the AI capabilities, as agreed.
- Franchise Management copy now covers oversight, inspections and checklists, training, employee management workflows, invoicing, royalties and reporting, with a "Configure / Build" section so nothing promises every feature as standard software.
- Security copy states a security-focused approach to architecture and data protection. **Add verified safeguards when the engineering lead supplies them.** No certifications, encryption standards or compliance claims appear anywhere.

### AI-Enabled Financial Intelligence (owner decision)

- Product descriptor is now "AI-Enabled Financial Intelligence" on the homepage and Financial Intelligence page (title, meta, hero, product section, FAQ). Company identity stays "Software Products & Engineering".
- Natural-language financial analysis and AI anomaly detection are shown as capabilities introduced through the next rollout phase and included in customer implementations by agreed requirements and scope. They are **not** claimed as enabled for every customer or generally available today.
- The broad "Planned" badges on AI were removed. Copy never claims autonomous AI reconciliation or guaranteed anomaly-detection accuracy.
- The AI visuals (`AskYourDataMock`, `AnomalyInsightsMock`) use invented questions and figures and carry the "Illustrative data" label plus a caption saying they are not live product screenshots.
- Earlier "AI-generated summaries" and "revenue forecasting" were removed because only natural-language analysis and anomaly detection have been confirmed. Re-add if Adil confirms them.
- [ ] Ask Adil to review the example question, answer and anomaly wording so the illustrative experience reflects how the feature really behaves.

## 9. Final content, navigation and brand refinement

- Header now shows the official logo with a quiet "TECHNOLOGIES" wordmark (hidden below 400px width). Active navigation: Solutions (Financial Intelligence, Franchise Management), Engineering (Custom Software, Integrations & Automation), Company (About, Our Work) and Contact each show a persistent orange underline, with `aria-current="page"` on the active link in dropdowns and the mobile menu. Verified on all eight routes at desktop and mobile widths. The hash link (`#integrations`) only applies after hydration, which is intended.
- Homepage problem section reduced from six items to four concrete restaurant and multi-location problems, each linking to the relevant SG2 solution.
- Financial Intelligence: capability strip under the hero (revenue reporting, financial reconciliation, discrepancy identification, delivery platform fees and payouts, multi-location comparison, natural-language analytics, AI anomaly detection). FAQ now calls AI-Enabled Financial Intelligence SG2's product (not a "direction"). Home and Financial Intelligence metadata, navigation description and structured data carry the AI-enabled positioning.
- Franchise Management: value messaging tightened around keeping the brand standard intact as the network grows.
- Custom Software: new "Problems we solve" section with five illustrative examples (integration, analytics, automation, custom application, AI-enabled application). Examples are labelled illustrative and are not claims about past customers.
- Staging check: the staging site was fetched and matched the repository's AI-enabled structure, but it predates this refinement (no TECHNOLOGIES wordmark yet). Redeploy staging to review these changes.
- No forecasting, AI-generated summaries, bank connectivity, certifications or customer metrics were added. Claim scan of the build found none.

### Items needing owner decision before launch

- [ ] Approve the illustrative Custom Software examples (they are generic, not client stories).
- [ ] Confirm the four homepage problem statements describe your customers' real pain points.
- [ ] Decide whether to keep the "Technologies" wordmark hidden on very narrow phones (<400px) or show it everywhere.

## SG2 Franchise Management Solutions (feature/franchise-product, local only)

Supersedes the older Financial Intelligence notes above. Content: `src/content/product.ts`. Basis: `docs/franchise-product-phase1.md`.

- [ ] **Product page is a data-flow story, not a recreated interface.** `src/components/diagrams/DataFlow.tsx`, content in `src/content/product.ts`. Sources: imported delivery platform statements; royalty rates and manual entries set by the team; purchases and receipts, inspection results with photos, and team members and hours entered by the team. Outputs: one business overview, franchise invoices and royalties (PDF only, no email delivery claim), reports. **Confirm the "Reports" output:** it links Financial Analytics (ranking, monthly tables), Purchases (spending views, CSV export) and Inspections (history), not Team & Hours. **POS systems are deliberately not shown as a source:** the product documents verify only imported statements, and provider and Clover connection code was never run against live accounts. Add POS only when a working path can be shown.
- [x] **No screenshots, product UI or sample figures** on the homepage product section or the product page (owner decision). The screenshot pipeline, `sharp`, originals, slots and the placeholder build guard were removed. Anything that shows the product again needs a new decision.
- [ ] **Legal text: counsel review.** Only the product name changed in the Privacy Policy and its meta description ("SG2 Franchise Management Solutions platform" replaces "financial intelligence application"). Substance is not rewritten. `scripts/validate-clover.mjs` checked that the old phrase stayed in the policy (it ties the policy to the product the Clover app review describes), so it now checks the new phrase at the same strictness.
- [ ] **Held wording.** "Use one module on its own or several together" is not on the site until it is confirmed that a customer can run a single module today. The demo form only asks which modules interest the visitor.
- [ ] **Cut claims** (no working screen or route confirmed): payout reconciliation, compliance wording, supplier invoices, scheduling, attendance, labor cost analytics, "SaaS". `validate-site.mjs` fails a product page that mentions them. Team & Hours copy covers employees and hours only.
- [ ] **Share image.** The product page uses `/social/home.png`. Approve a dedicated 1200 x 630 image. The old `financial-intelligence.png` was removed.
- [ ] **Logo band** left untouched in this branch, by decision.

## Mamiz brand (feature/mamiz, local only)

- [ ] **Counsel review:** the Privacy Policy and its meta description now say "Mamiz™ by SG2 Technologies platform". Only the name changed.
- [ ] **Logo file:** it reads "Franchise Management Solutions" and has no ™, unlike the site descriptor.
- [x] ~~**Sample screen:** coded picture replaced by Mamiz screenshots of each module (demo mode, invented data).~~
- [x] ~~**mamiz.app:** after deploy, add the domain aliases and DNS, then check all four redirect forms live.~~ Superseded (Dec 24, 2026): Mamiz runs its own website. The four mamiz.app redirects were removed from `netlify.toml`; `validate:redirects` now fails if this site captures a mamiz.app host. Do not add mamiz.app as a domain alias here.
- [ ] **Screenshots refreshed (Dec 24, 2026):** captures of the public demo (demo.mamiz.app) in both themes; the product page hero now shows the business overview. After deploy, check a fresh load serves the new images.
