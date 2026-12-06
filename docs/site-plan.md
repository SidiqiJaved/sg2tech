# SG2 Technologies website restructure: plan for approval

Prepared December 5, 2026. **Planning only. No website code has changed.** Nothing has been pushed or deployed, and no Netlify or production setting has been touched.

## Decisions recorded (December 5, 2026)

**Approved with edits and built, except the product page.** Edits after approval: product sentence now reads "built for multi-location restaurant groups"; five industries; hidden proof slot; new meta description; "Connected by design" as cards on mobile. Sections 5 and 6.4 below are the pre-edit record; the code is authoritative.

| # | Decision | Status |
| --- | --- | --- |
| D1 | Retire Franchise Management; 301 to the product page; move only demonstrated modules | Approved |
| D2 | Capability lists (production, demo-only, not built) | **Open: the lists arrived as a blank placeholder** |
| D3 | Case study | Placeholder until written client permission is confirmed. Named or anonymized still open |
| D4 | Founder experience on About only, linked from Work | Approved |
| D5 | How We Deliver in full on Work, summary on About | Approved |
| D6 | Static two-column ecosystem section, typeset names, no logos | Changed as requested |
| D7, D8 | Hero line (a); navigation as proposed | Not answered. Included in the copy below for approval |
| D9 | No real form submissions outside production | Approved |
| Integrations | Uber Eats, DoorDash, Clover only. Grubhub only if confirmed | Approved |
| AI & Agentic Workflows | Kept. Capabilities only, no implied delivered engagements, all examples labeled illustrative | Approved |
| Typography worktree | Merge before or leave until after | **Open: placeholder left blank.** Default: leave until after (see below) |
| Commits | Local commits on `site-restructure`, one per page or section. No push or deploy | Approved |

**Typography worktree:** compared without changing it. It differs from the earlier staged snapshot (`c04e3c6`) in only five files, mostly the `/technology` and expertise layouts that this plan removes, and it predates the current redesign. I recommend not merging it.

## Repository state

| Item | State |
| --- | --- |
| Your uncommitted work | Committed to **`wip/redesign-before-restructure`** as two commits: `c04e3c6` (what was already staged) and `2a3e12c` (unstaged and untracked work on top) |
| Working branch | **`site-restructure`**, created from `2a3e12c` |
| `development` | Unchanged at `bf28d45` |
| `stash@{0}` (package-lock backup) | Untouched |
| Second worktree (`typography-system-review`, under Documents/Codex) | Untouched. It has its own uncommitted changes that are **not** in this branch |
| This file | Committed on `site-restructure` |
| Baseline | Build, lint and the four `validate:*` scripts pass |

To get the original staged and unstaged split back: `git switch development`, then `git restore --source=c04e3c6 --staged --worktree .`, then `git restore --source=2a3e12c --worktree .`.

---

## 1. Where I disagree with the brief, or where it differs from what I found

### 1.1 Franchise Management is missing

`/solutions/franchise-management` is live, in the sitemap, in the footer and in the contact form's product list. The brief names four solutions and one product and does not mention it.

**Recommendation:** retire the page and 301 it to the product page. Most of its content (inventory, workforce, inspections, forecasting) is restaurant-specific and your launch checklist still lists it as unconfirmed. Royalties and invoicing move to the product page only if demonstrated (2.1). Multi-location operations software becomes one line under Custom Software.

**Alternative:** keep it as a second product page. That needs confirmed capabilities and screenshots, and it puts restaurants back at the center of the site.

### 1.2 Production is not set to noindex

Checked on the public site today:

- `https://sg2tech.com/` has no robots meta tag and no `X-Robots-Tag` header, and `robots.txt` allows crawling.
- The code adds `noindex,nofollow` only when `VITE_NOINDEX=true` or in `vite dev`.

You probably saw the dev server or the temporary share link, which was built with `VITE_NOINDEX=true`. The environment-based rule is still worth doing, because today a Netlify preview is indexable unless someone remembers the variable (11.2).

### 1.3 The faint text has a slightly different cause

The prerendered HTML contains **no** hidden content: zero `reveal` classes in the built homepage. After hydration, `useReveal` *adds* a class that sets below-the-fold blocks to `opacity: 0`, then fades them in over 0.8s plus up to 270ms delay once scrolled to. I reproduced it: right after a jump down the homepage, the whole Solutions block rendered half-transparent.

Measured on a fresh build:

| Homepage | Desktop 1440px | Mobile 390px |
| --- | --- | --- |
| Scroll-reveal elements armed | 19 | 19 (CSS keeps them visible) |
| CSS animation objects / running at page top | 109 / 5 | 27 / 0 |
| SVG (SMIL) animation elements | 55 | 55 |

**Recommendation:** remove scroll reveals on text altogether, instead of tuning them. A second likely contributor is `content-visibility: auto` on homepage sections (`DeferOffscreen`). Remove it too and confirm performance afterwards. No change to the build architecture.

### 1.4 Founder experience on the Work page is a risk

A "founder and team professional experience" block beside client engagements invites visitors to read it as SG2 client work, even with a label. **Recommendation:** put it only in About, under the founder, and give Work a one-line link.

If you want it on Work as the brief says, it goes last, visually distinct, with no logos and the sentence "Individual professional experience, not SG2 client engagements."

### 1.5 How We Deliver should live in one place

The brief puts it in About and keeps it on Work. Two full copies would recreate the repetition you want removed. **Recommendation:** full content at `/work/#how-we-deliver`; About gets four short stages and a link.

### 1.6 Smaller points

- **Modernization list:** BI modernization, Tableau to Power BI migration and dashboard migration overlap. I present them as one outcome, "reporting you can trust, on a current platform", with Tableau to Power BI as the named example.
- **Power BI sits in two solutions.** Boundary: Modernization covers moving and rebuilding enterprise reporting; Marketing Intelligence covers campaign and channel measurement.
- **"Request a demo" only in product section and page:** also keep the existing "demo" choice inside the contact form, or demo requests have nowhere to land. All other demo buttons (Work, About) are removed.
- **"Integrations delivered by SG2" is a stronger claim** than the current "Experience across leading platforms". It needs per-platform confirmation (2.3). Any name you cannot confirm is left out of that row.
- **"Expertise" section:** agreed, remove it. No justification for keeping it.
- **Four Work categories:** a category with no approved content is not rendered. No empty headings or "coming soon".

---

## 2. Open questions and claims to verify

### 2.1 Product capabilities (TODO: confirm each; only confirmed items are published)

Candidates are taken from your repository's earlier records, not from a demonstration I have seen.

| Capability | What the record says | Confirm? |
| --- | --- | --- |
| Revenue reporting across locations | Recorded as existing | ☐ |
| Delivery platform fees and payouts | Uber Eats and DoorDash financial reporting confirmed by owner | ☐ |
| Reported sales compared with platform payouts | Recorded as existing; split between software and manual investigation was pending | ☐ |
| Discrepancy identification | Recorded as existing | ☐ |
| Multi-location comparison | Recorded as existing | ☐ |
| Clover data | EULA covers a Clover integration; an earlier note says file-based ingestion | ☐ |
| Royalties and invoicing | Never confirmed | ☐ |
| Natural-language questions, anomaly detection | Recorded as "next rollout phase" | **Excluded** unless demonstrable today |

Also: is the name exactly **SG2 Financial Intelligence**? I recommend dropping the "AI-Enabled" descriptor unless an AI capability can be demonstrated today.

### 2.2 Work and people

- [ ] **Case study.** Written permission from the client named in your brief? Named or anonymized? "A multi-location New York restaurant franchise" may still identify them, so I recommend permission either way. Supply: problem, what SG2 delivered, current status. No metrics unless approved and sourced.
- [ ] **Founder:** name, title, bio, photo.
- [ ] **Founder experience wording:** the sector phrasing or organization names. Naming organizations may be restricted by employment or contract terms; please check before approving names.
- [ ] **Team:** approved name, title, bio and photo for each person, with their consent.

### 2.3 Platforms and services

- [ ] For **Uber Eats, DoorDash, Grubhub, Clover**: has SG2 (the company) delivered an integration, and by what method? Earlier records list **Grubhub as unverified**.
- [ ] **Toast:** excluded unless you confirm.
- [ ] **Salesforce, Power BI, Tableau, Salesforce Marketing Cloud Intelligence:** company work, individuals' experience, or both? "Our team works in" is accurate for either; solution page copy must not turn it into company delivery.
- [ ] **AI & Agentic Workflows:** your records say no operational AI workflow is confirmed. The page is written as what we engineer, with examples labeled illustrative. Confirm that SG2 will deliver each listed item.
- [ ] **Tableau to Power BI migration:** confirm SG2 offers and can staff it.
- [ ] **Logos:** the four logo files are Wikimedia Commons copies. The plan uses typeset names and removes the files.

### 2.4 Other claims and settings

- [ ] "Because SG2 also builds its own software products" (custom software page).
- [ ] "Ownership terms are agreed in writing" matches your contracts.
- [ ] Healthcare and government wording on Industries is acceptable.
- [ ] Contact delivery to the shared mailbox has not been recorded as tested. Please confirm or plan one real test.
- [ ] Netlify: is there a separate staging site, and which site serves `sg2tech.com`? This affects the indexing rule.

---

## 3. Positioning

> **SG2 Technologies is a technology solutions and software product company. Software. Data. Intelligence.**

| Layer | Role on the site |
| --- | --- |
| Headline: "Engineering clarity from complexity." | The promise |
| Software. Data. Intelligence. | How we work, shown inside every solution |
| Four solutions | What you hire us for. Leads the homepage |
| SG2 Financial Intelligence | Proof that we build and run product-grade software |
| Industries | Where it applies. Supporting, easy to find |

**Why:** visitors buy an outcome, so solutions come first and the three pillars explain how. A single product shown after the solutions adds credibility without making SG2 look like a restaurant software company.

**AI difference, stated once:** "Specific outcomes, built into the systems you already run, with people approving the steps that matter."

---

## 4. Navigation and sitemap

**Header:** Solutions · Products · Work · About · [Start a conversation]

- **Solutions** opens a menu: the four solutions, then Industries. The label itself links to `/solutions/`.
- **Products** links directly to the product page. No one-item menu or empty index. Add a menu when there is a second product.
- **Contact** becomes the header button, labeled "Start a conversation".

**Footer:** Solutions (four) · Product (SG2 Financial Intelligence) · Company (Industries, Work, About, Our people, Contact) · legal links unchanged.

**Industries stays findable:** Solutions menu, homepage strip, a line on every solution page, footer.

```
/
├── solutions/
│   ├── enterprise-modernization/          new
│   ├── marketing-intelligence/            kept, revised
│   ├── custom-software-integration/       moved from /services/...
│   └── ai-workflows/                      new
├── products/financial-intelligence/       moved from /solutions/...
├── industries/                            kept, condensed
├── work/                                  restructured
├── about/                                 expanded
├── contact/                               kept
├── privacy-policy/                        unchanged
├── terms-and-conditions   (#sms)          unchanged
└── eula                                   unchanged
```

---

## 5. Homepage: final copy for approval

Word count is well under the 670-word ceiling (today: 1,113); it will be measured after build. Anchors kept: `#home`, `#products`, `#industries`, `#contact`. No em dashes.

### Page title and description

- Title: **SG2 Technologies | Engineering Clarity from Complexity**
- Description: **SG2 Technologies is a technology solutions and software product company: modernization, marketing intelligence, custom software, integration and AI workflows.**

### Header

Solutions · Products · Work · About · **[Start a conversation]**

Solutions menu: Enterprise Modernization · Marketing Intelligence · Custom Software & Integration · AI & Agentic Workflows · Industries

### 5.1 Hero

> Software. Data. Intelligence.
> # Engineering clarity from complexity.
> We modernize outdated systems and reporting, connect the tools your teams depend on, and build AI into the way work gets done.
> **[Start a conversation]**   See our solutions ↓ *(text link)*

Illustration: Orders · Payments · CRM · Invoices · Spreadsheets · Schedules → Integration · Data · Software · Intelligence → One view of the business · Connected operations · Informed decisions. Caption: Complexity → Clarity.

Alt text: "Scattered orders, payments, customer records, invoices, spreadsheets and schedules converge into a connected system of integration, data, software and intelligence, which produces one view of the business, connected operations and informed decisions."

### 5.2 Solutions

> ## What we solve.
> We start with what is slow, unclear or unreliable. The technology follows.
>
> **Enterprise Modernization**
> Replace aging applications, reports and manual routines without losing what the business depends on.
>
> **Marketing Intelligence**
> Measure campaigns and channels the same way, and see which ones produce results.
>
> **Custom Software & Integration**
> Software for the work off-the-shelf tools cannot handle, connected to the systems you already run.
>
> **AI & Agentic Workflows**
> AI agents and workflows designed around your processes, with people approving the key steps.

### 5.3 Connected by design

> ## Connected by design.
> A system is only as useful as the connections inside it. We design software, data and intelligence to work as one.

| Layer | What it does | Without it | Illustrative example: follow one request |
| --- | --- | --- | --- |
| Integration | Reaches the systems you already run and moves information between them. | People copy figures from one tool into another. | A customer request arrives by web form and reaches the systems that need it. |
| Data | Gives that information one structure, shared definitions and a traceable source. | Every report tells a slightly different story. | It is matched to the right account and its history. |
| Software | Puts it to work inside the processes and applications your teams use. | Insight stays in a report nobody has time to act on. | It is routed to the team that owns it, inside the workflow they use. |
| Intelligence | Helps people spot patterns, weigh options and decide what happens next. | Decisions wait until someone notices the problem. | An unusual case is flagged for a person to review. |

The visible example carries the label **Illustrative example**.

### 5.4 Technology ecosystem (static, two columns; stacked on mobile)

> ## The systems we work with.
>
> | Integrations delivered by SG2 | Platforms our team works in |
> | --- | --- |
> | Uber Eats | Salesforce |
> | DoorDash | Microsoft Power BI |
> | Clover | Tableau |
>
> Names are trademarks of their owners. Listing them does not imply partnership or endorsement.

### 5.5 Product

> Our software product
> ## SG2 Financial Intelligence
> A software platform from SG2 for multi-location businesses, serving restaurant groups today.
> **[Request a demo]**   Explore the product → *(text link)*
>
> [Screenshot to be supplied]

This version names **no capability**, because the D2 list is blank. Once you send it, I will propose one added sentence drawn only from production capabilities, for your approval. "Serving restaurant groups today" assumes at least one restaurant group uses it; if not, I will write "built for restaurant groups".

### 5.6 Industries

> ## Different industries. Familiar complexity.
> Healthcare & Life Sciences · Government & Public Services · Financial Services · Retail & Commerce · Media & Advertising · Supply Chain & Logistics · Restaurants & Hospitality · Enterprise & Professional Services
> See how we approach each industry →

### 5.7 Work and people

> ## How we work.
> We understand the business, define the solution, engineer it in steps you can see and test it against real needs, with documentation you can maintain from.
> See our work →   About SG2 →

### 5.8 Closing

> ## What challenge are you trying to solve?
> Describe it in your own words. You do not need a finished brief.
> **[Start a conversation]**

### Footer

- Engineering clarity from complexity. · email · phone
- **Solutions:** the four solutions
- **Product:** SG2 Financial Intelligence
- **Company:** Industries · Work · About · Our people · Contact
- Legal row unchanged: Privacy Policy · Terms of Service · SMS Terms · Clover App EULA

### Links

| Element | Destination |
| --- | --- |
| Start a conversation (all) | `/contact/` |
| See our solutions | `#solutions` |
| Four solution rows | their solution pages |
| Request a demo | `/contact/?inquiry=demo&product=financial-intelligence` |
| Explore the product | `/products/financial-intelligence/` |
| Industries | `/industries/` |
| See our work / About SG2 | `/work/`, `/about/` |

---

## 6. Solution and product architecture

### 6.1 One template for all four solution pages

1. Hero: outcome headline, its diagram, **Start a conversation**
2. The problem, in business terms
3. What we deliver (3 to 5 outcomes)
4. How Software, Data and Intelligence apply (three short columns)
5. Example, labeled **Illustrative example**
6. Across industries, with a link to Industries
7. How we build it: custom engineering (links to Custom Software; omitted there)
8. CTA, preselecting a project inquiry

### 6.2 Content outline

| | Enterprise Modernization | Marketing Intelligence | Custom Software & Integration | AI & Agentic Workflows |
| --- | --- | --- | --- | --- |
| Headline | Modernize without losing what works. | Know what your marketing achieves. | Software built around the way you work. | AI built into the work, with people in control. |
| Problem | Old applications, reports and manual steps slow every change | Each channel reports its own version of success | Teams re-enter data and work around tools that do not fit | AI experiments sit outside real processes and nobody trusts them to act |
| Deliver | Application modernization; reporting on a current platform, including Tableau to Power BI; data platform modernization; workflow redesign and automation | Unified campaign and channel measurement; Salesforce Marketing Cloud Intelligence; Power BI; marketing analytics | Custom and enterprise product engineering; connected business systems; integrations | AI agents and agentic workflows; process automation; AI-enabled applications; knowledge retrieval; decision support; human approval steps |
| Software | Rebuilt applications and workflows | Connectors and reporting tools | The application and its interfaces | AI inside systems you already run |
| Data | Migrated, reconciled and traceable | One model and shared definitions | Entered once, trusted everywhere | Grounded in your approved information |
| Intelligence | Reporting that informs decisions | What changed and what to look at | Alerts and decision support where useful | Suggests and drafts; people approve |
| Illustrative example | A services firm moves monthly reporting from a legacy tool to Power BI, with each figure checked against the old report | A membership organization compares email, search and event campaigns on one definition of a lead | A distributor connects order entry to finance so orders are typed once | An agent prepares answers to supplier questions from approved documents; a person reviews before sending |
| Diagram | Data pillar diagram, reframed as old to new | Existing marketing flow | Software pillar diagram | Intelligence pillar diagram, adding an approval step |

Examples use different industries on purpose. None is restaurant work. All need your approval (TODO).

Custom engineering is referenced on the other three pages through block 7. The custom page keeps `#integrations` and the "What to expect" list.

### 6.3 Solutions index

Four rows with one-line outcomes, a short statement that custom engineering underpins all four, and the Industries link. "Operational Intelligence" and "Financial Intelligence" are no longer listed as solutions.

### 6.4 Product page: SG2 Financial Intelligence

The naming overlap is resolved by moving it to `/products/financial-intelligence/` and always using the full name for the product. "Financial intelligence" is no longer used as a solution or expertise label.

1. Value proposition and **Request a demo**. Draft: "See what was sold, what was deducted and what was paid, across every location."
2. Who it is for: finance and operations teams at multi-location businesses; built today around restaurant groups
3. Capabilities: confirmed items from 2.1 only, in present tense
4. Screenshots: marked placeholders until you supply real ones
5. Questions (data intake, profitability, supported platforms), confirmed answers only
6. **Request a demo**, plus a quiet link to Custom Software

**Removed from the page:** all mock interfaces, the interactive walkthrough, the "Insights and Alerts" section and any wording about what could be built. No pricing, subscription, customer or performance claims.

**Placeholder rule:** a plain dashed box reading "Screenshot to be supplied", with no browser chrome, chart shapes or numbers. A production build fails while any required placeholder remains, so one cannot ship by accident.

---

## 7. Page-by-page changes

| Page | Action | Changes |
| --- | --- | --- |
| `/` | Change | Section 5 |
| `/solutions/` | Change | 6.3 |
| `/solutions/enterprise-modernization/` | Create | 6.1, 6.2 |
| `/solutions/ai-workflows/` | Create | 6.1, 6.2 |
| `/solutions/marketing-intelligence/` | Change | Apply template; cut the eight-item capability grid to four outcomes |
| `/solutions/custom-software-integration/` | Create (move) | From the current custom software page, shortened |
| `/products/financial-intelligence/` | Create (move) | 6.4 |
| `/solutions/franchise-management` | Delete | Approved. Only demonstrated modules move to the product page (needs D2) |
| `/technology` | Merge, delete | Problem-first content and unwinding-path graphic into Work |
| `/expertise` and three detail pages | Merge, delete | Pillar content and diagrams into solution pages |
| `/industries/` | Change | One concise block per industry: challenge, two or three applications, link to a solution. Restaurants no longer carries franchise wording |
| `/work/` | Change | Below |
| `/about/` | Change | Below |
| `/about/team` | Merge, delete | Into `/about/#people` |
| `/contact/` | Change | Heading and side copy only; product list becomes SG2 Financial Intelligence. **Field names, honeypot and SMS consent block unchanged** |
| `/privacy-policy/`, `/terms-and-conditions`, `/eula` | No content change | They pick up the new header and footer only |
| 404 | Change | Add links to Solutions and Contact |

### Work

1. **Client engagements delivered by SG2:** the approved case study (not rendered until approved)
2. **SG2 product demonstrations:** SG2 Financial Intelligence, linking to the product page
3. **Illustrative use cases:** the existing five custom-software examples, each labeled
4. **How we deliver** (`#how-we-deliver`): the four stages, documentation list (`#documentation` kept) and maintainability text, all kept
5. One line linking to founder and team experience on About

"Restaurant Financial Intelligence" leaves its current position as applied engineering and moves to item 2.

### About

| Order | Section | Source |
| --- | --- | --- |
| 1 | Who we are (updated to "technology solutions and software product company") | Existing, de-centered from restaurants |
| 2 | Vision, with horizon graphic | Existing + homepage |
| 3 | Mission | Existing + homepage |
| 4 | Why SG2: five principles with the rearranging diagram | Moved from homepage; belief and practice merged so each principle appears once |
| 5 | Founder and leadership, with "Professional experience" | New, TODO |
| 6 | Our people (`#people`) | Existing component |
| 7 | How we deliver: four short stages, link to Work | New summary |
| 8 | CTA | Existing, demo link removed |

**Values and the four-questions block:** cut, since the principles cover them. Say if you want values kept.

**Team component:** `PeopleDirectory` and `src/content/team.ts` already provide name, title, bio and photo. TODO entries are marked as drafts, shown only in non-production builds, and never given invented names or faces.

---

## 8. Redirect map: for approval

All go in `netlify.toml`, above the 404 rule, with `force = true`. Destinations use the final trailing-slash form to avoid chains.

| # | From | To | Status | Live today? |
| --- | --- | --- | --- | --- |
| 1 | `/solutions/franchise-management` | `/products/financial-intelligence/` | 301 | Yes |
| 2 | `/solutions/financial-intelligence` | `/products/financial-intelligence/` | 301 | Yes |
| 3 | `/services/custom-software-development` | `/solutions/custom-software-integration/` | 301 | Yes |
| 4 | `/services` | `/solutions/` | 301 | Old URL, 404 today |
| 5 | `/small-business` | `/solutions/` | 301 | Old URL, 404 today |
| 6 | `/technology` | `/work/#how-we-deliver` | 301 | Never published |
| 7 | `/expertise` | `/solutions/` | 301 | Never published |
| 8 | `/expertise/software` | `/solutions/custom-software-integration/` | 301 | Never published |
| 9 | `/expertise/data` | `/solutions/enterprise-modernization/` | 301 | Never published |
| 10 | `/expertise/intelligence` | `/solutions/ai-workflows/` | 301 | Never published |
| 11 | `/about/team` | `/about/#people` | 301 | Never published |
| 12 | `/products` | `/products/financial-intelligence/` | 302 | New; temporary until a second product |
| Existing | `/clover-privacy-policy` and `/clover-privacy-policy/` | `/privacy-policy/` | 301 | Unchanged |

**Unchanged URLs:** `/`, `/solutions/`, `/solutions/marketing-intelligence/`, `/industries/`, `/work/`, `/about/`, `/contact/`, `/privacy-policy/`, `/terms-and-conditions` (including `#sms`), `/eula`.

Every URL in the live sitemap is either unchanged or covered above. Trailing-slash matching, query strings (`?inquiry=demo`) and `#` destinations must be verified on a deploy preview, which will wait for your approval. The live host's existing trailing-slash redirects on the legal URLs are not altered.

---

## 9. Visual design and animation

### 9.1 Keep

Charcoal and orange identity, Sora and Manrope, hairline rules with the orange tick, hand-drawn SVG architecture, travelling signals, skip link, alt text, pause control.

### 9.2 Rules

- Text, headings and buttons are never animated in on scroll. Remove `Reveal` and `useReveal`.
- Diagrams may assemble, but their labels stay readable in the starting state.
- One continuously moving element per screen.
- Homepage moving pieces: hero panorama and connected layers. Everything else rests.
- Reduced motion: still versions, no travelling signals, complete content.
- Below 1024px: no continuous motion.
- Pause control stays and covers all continuous motion.

### 9.3 Ecosystem section

Static two-column layout (stacked on mobile) with the two labels, typeset names in Sora, hairline rules and the orange tick. No marquee, no logos, no motion. The marquee component, its styles and the four logo files are removed.

### 9.4 Diagram inventory

| Diagram | Plan |
| --- | --- |
| Hero panorama | Keep on homepage; relabel for cross-industry |
| Connected layers | Keep on homepage; new example |
| Converge | Keep with homepage CTA |
| Pillar diagrams (three) | Move to solution pages |
| Marketing flow | Keep on Marketing Intelligence |
| Approach path (unwinding line) | Move to Work, How we deliver |
| Principle diagrams, Horizon | Move to or keep on About |
| Franchise ecosystem, hero system, thinking diagram, platform logos, product mocks | Remove if nothing else uses them |

---

## 10. Content and asset dependencies

| Item | Needed from you | Blocks launch? | Until supplied |
| --- | --- | --- | --- |
| Capability list (2.1) | Confirmation | **Yes** | Product page cannot be finalized |
| Product screenshots, demo data, no real merchant information | Images | **Yes** | Marked placeholder |
| Platform confirmations (2.3) | Confirmation | **Yes** for that row | Unconfirmed names omitted |
| Illustrative examples (6.2, Work) | Approval | **Yes** | |
| Founder bio, photo, experience wording | Content | Recommended | Section hidden in production |
| Team profiles and consent | Content | No | Narrative only |
| Case study and written permission | Content | No | Category hidden |
| Share images for modernization, AI and product pages (1200×630) | I can produce them in the current style for your approval | **Yes** | Existing images reused |

Every unresolved item is marked `TODO(sg2)` in content files. The word "TODO" never renders on a production page.

---

## 11. Technical implementation and testing

### 11.1 Order of work (local commits on `site-restructure`, one per page or section; starts after approval)

1. Visibility fix: remove reveals and section deferral
2. Environment-based indexing and its validator
3. Routes, redirects, navigation, footer, internal links, sitemap
4. Solution pages and index
5. Product page; remove mocks, `fiDemoData` and `validate:fi-demo` if unused
6. Homepage and ecosystem section
7. About, Work, Industries, Contact copy
8. Metadata, JSON-LD, share images; update README, DESIGN.md, launch checklist, `.env.example`
9. Full test pass and review notes

### 11.2 Indexing, canonicals and sharing

- **Indexable only when** Netlify's `CONTEXT` is `production`, the site's `URL` host is `sg2tech.com`, and `VITE_NOINDEX` is not `true`. Anything else, including local builds, gets `noindex,nofollow`. The same computed value feeds prerender and the client.
- Risk: if the production site's primary URL is configured differently, production would be excluded. The build will log its decision, and the post-deploy check below catches it.
- Previews use the meta tag and keep `robots.txt` open, so crawlers can see the `noindex`. `.env.example` currently says otherwise and will be corrected.
- **Canonical origin** is `https://sg2tech.com` (live: `www` redirects to it). The launch checklist says the reverse and will be corrected.
- **Canonical mismatch today:** pages are served at `/about/` while the canonical and sitemap say `/about`, which redirects. I will use the trailing slash for non-legal pages. Legal canonical tags stay as they are unless you ask.
- **Share images:** `https://sg2tech.com/social/home.png` returns 404 today. The file exists in this branch but has not been deployed. A check will assert every `og:image` target exists in the build, and again by URL after deploy.
- **JSON-LD:** keep Organization, update its description, add breadcrumbs on inner pages. No offers, prices or ratings.

### 11.3 Safeguards

- Policy, terms, EULA and SMS consent wording: the diff of `PrivacyPolicyPage.tsx`, `LegalPages.tsx`, `CloverLegalPages.tsx`, `cloverLegal.ts` and `legal.ts` must be empty.
- Netlify form: name, field names and honeypot unchanged.
- **Preview submissions (approved):** real submission is enabled only when the build is production (same rule as indexing). Other builds show the "not sent" message and omit the Netlify form attributes, so a submission without JavaScript cannot reach notifications either. The blanket `VITE_FORMS_ENABLED` in `netlify.toml` is replaced by this rule.
- No dashboard, DNS or production setting changes. No push, no deploy.

### 11.4 Tests

| Check | Method | Pass condition |
| --- | --- | --- |
| Build, types, lint | Existing scripts | Clean |
| Routes, links, anchors, one h1, footer legal links | `validate:site`, updated | All pass |
| Legal and SMS | `validate:clover`, `validate:sms` | Pass; legal diff empty |
| Redirects | New check on `netlify.toml` | Every removed URL covered; no chains, loops or missing targets; precedes 404 rule |
| Indexing matrix | Build as production, deploy preview, branch deploy, local | Only production is indexable |
| Sitemap and share images | New check | Only real indexable routes; every image file exists |
| No JavaScript | Headless browser, scripts off | All copy, navigation links and form fields visible. Check that the menu is usable on mobile and fix if not |
| Fast scrolling | Jump to several positions and screenshot at once | No text below full opacity |
| Reduced motion | Emulated | No running animations; content complete |
| Mobile and layout | 360, 390, 768, 1024, 1440px | No horizontal scroll; targets at least 44px; menu focus trap works |
| Keyboard and screen reader | Manual | Skip link, new Solutions menu, pause control |
| Content claims | Search built HTML | No "coming soon", "planned", "roadmap", "in development", "TODO", unapproved names or removed logos |
| Homepage length | Measured | At most 670 words and about 60% of today's height |
| Performance | Lighthouse, repeated and interleaved with a control page (this laptop is noisy) | No regression in medians |

### 11.5 Only possible after you approve a deploy preview

Redirect behavior, form detection and one real submission, CSP console check, Safari and Firefox, a real phone, response headers on the preview, and after any production release: robots tags, canonicals, sitemap and share image URLs.

---

## Waiting for approval

1. Homepage copy (section 5), including hero line and navigation.
2. Redirect map (section 8).

Still needed later, without blocking other pages: the D2 capability lists (blocks the product page), screenshots, case study permission, founder and team content, and the Grubhub confirmation if you want it listed.
