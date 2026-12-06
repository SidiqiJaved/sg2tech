# SG2 Technologies website

Corporate website for SG2 Technologies, LLC. React + TypeScript + Vite + Tailwind CSS 4, statically prerendered for SEO, deployable to Netlify.

> **Status: local review build.** Nothing here has been deployed. See [LAUNCH-CHECKLIST.md](./LAUNCH-CHECKLIST.md) before going live and [DESIGN.md](./DESIGN.md) for the design system.

## Local development

Requires Node 20+.

```bash
npm install
npm run dev -- --host 127.0.0.1 --port 5200 --strictPort   # http://127.0.0.1:5200/
```

| Script                     | Purpose                                                        |
| -------------------------- | -------------------------------------------------------------- |
| `npm run dev`              | Dev server (client-rendered, hot reload)                       |
| `npm run typecheck`        | Strict TypeScript check                                        |
| `npm run lint`             | ESLint                                                         |
| `npm run format`           | Prettier (whole repository)                                    |
| `npm run build`            | Typecheck, client build, server build, prerender to `dist/`    |
| `npm run preview`          | Preview `dist/` (see note)                                     |
| `npm run validate:site`    | Routes, links, anchors, headings, contact schema (build first) |
| `npm run validate:clover`  | EULA and privacy requirements                                  |
| `npm run validate:sms`     | SMS consent and validation rules                               |
| `npm run validate:fi-demo` | Financial Intelligence demo arithmetic                         |

> **Note on `preview`:** `vite preview` serves the homepage HTML for every route, which causes hydration warnings on inner pages. Netlify serves the correct per-route HTML. To test the real output locally, use a static server that maps `/about` to `/about/index.html` (e.g. `npx serve dist`).

## Project structure

```
src/
  content/       All editable copy and data (see below)
  components/    layout/ · ui/ · sections/ · diagrams/ · product/
  pages/         one file per route
  styles/        index.css (tokens, type) · site.css · diagrams.css · narrative.css
  assets/        SG2 logos and platform logos
scripts/         prerender.mjs and the validate-*.mjs checks
public/          icons, social share images, robots.txt, _headers
netlify.toml
```

### Common edits

| Change                                 | File                                                |
| -------------------------------------- | --------------------------------------------------- |
| Team members and photos                | `src/content/team.ts` (photos in `public/team/`)    |
| Vision, mission, principles, values    | `src/content/identity.ts`                           |
| Expertise and capabilities             | `src/content/expertise.ts`                          |
| Industries                             | `src/content/industries.ts`                         |
| Solutions                              | `src/content/solutions.ts`                          |
| Platform logo strip                    | `src/content/platforms.ts`, `src/assets/platforms/` |
| Navigation, footer, company facts      | `src/content/site.ts`                               |
| Page titles, descriptions, share image | `src/content/routes.ts`                             |

- **Team:** the list is empty by design. Add approved people only; profiles then appear on `/about` and `/about/team`, and the team page becomes indexable. No layout work is needed.
- **Add a page:** create it in `src/pages`, add a `<Route>` in `src/App.tsx` and an entry in `src/content/routes.ts`. It is prerendered and added to the sitemap automatically.
- **Replace an illustrative visual with a real screenshot:** pass `screenshot={{ src, alt, width, height }}` to that `ProductFrame`.
- **Copy rules:** see "Content rules" in `DESIGN.md`.

## Contact form

The form posts to **Netlify Forms** (it is detected from the prerendered HTML). Spam protection is a honeypot field plus Netlify's built-in filtering. Client-side validation runs in the browser. Netlify Forms performs no custom server-side validation, so treat submissions as untrusted input in whatever reads them. Add a Netlify Function if you need schema validation or delivery to a CRM.

**Safety behavior:** the form only reports success when `VITE_FORMS_ENABLED=true`. Without it (local, previews) a valid submission shows _"Message not sent. Online submission is switched off in this environment"_, so the site can never pretend a message was delivered.

### Turning delivery on (required once per site)

The form never reports success unless `VITE_FORMS_ENABLED=true` was set **at build time**. `netlify.toml` sets it for **every** Netlify build, including previews.

1. In Netlify → **Forms**, confirm a form named `contact` is detected (enable form detection if it is not).
2. Netlify → **Forms → Form notifications → Add notification → Email**, destination `hello@sg2tech.com`. This is a dashboard setting; it cannot be configured from the repository.
3. Submit one real test message on the deployed site. Confirm it appears under Forms → Submissions **and** that the email arrives. Only then treat contact delivery as working.

A 200 response to the POST is not proof of delivery on its own: some static hosts answer 200 to any POST. The Submissions list and the received email are the proof.

Run `npm run validate:fi-demo` after editing `src/content/fiDemoData.ts` to re-check the Financial Intelligence demo arithmetic.

## Environment variables

Set in Netlify → Site configuration → Environment variables. Copy `.env.example` for local use. Never commit `.env`.

| Variable             | Purpose                                                                                              |
| -------------------- | ---------------------------------------------------------------------------------------------------- |
| `VITE_SITE_URL`      | Canonical origin for canonical tags, Open Graph and sitemap. Set to the production origin at launch. |
| `VITE_FORMS_ENABLED` | Set to `true` after deploy once the `contact` form shows up under Netlify → Forms.                   |

Both are public build-time values. Do not put secrets in `VITE_*` variables.

## Deploying to Netlify

1. Push the project to a Git repository and import it in Netlify. `netlify.toml` sets the build command (`npm run build`), publish directory (`dist`) and Node 20.
2. Set the environment variables above.
3. Deploy to a **preview URL first**. Review every page, submit a test form, and check Netlify → Forms.
4. Only after sign-off, follow the domain steps in the launch checklist.

Security headers (CSP, frame denial, referrer policy, HSTS) and asset caching are defined in `public/_headers`. There is no analytics, tracking script, cookie or third-party request. If analytics is added later, update the CSP and add a privacy notice.

## Domain migration notes

- The current live site uses different URLs (`/services/`, `/small-business`). Decide on redirects before cutover so existing links and search rankings are not lost. Add them to `netlify.toml` as `[[redirects]]`.
- Lower DNS TTL ahead of cutover. Keep the old deployment available for rollback.
- After launch, submit `sitemap.xml` in Google Search Console and verify the canonical URLs resolve.

## Inquiry links

Anchors `#home`, `#products`, `#expertise`, `#technology`, `#industries`, `#why` and `#contact`
exist on the homepage. Links may preselect an inquiry with `inquiry=demo|custom` and
`product=financial-intelligence|franchise-management`. Preview without `VITE_FORMS_ENABLED=true`
to exercise validation without transmitting anything.

### SMS consent and policy pages

Privacy Policy: `/privacy-policy`. Terms of Service: `/terms-and-conditions` (SMS section: `#sms`).
Both are linked from every footer. Contact also contains the verbatim mobile-information notice.
The contact form uses a separate, optional and unchecked SMS consent checkbox; supplying a phone
number alone does not grant consent. This program covers inquiry follow-ups, demos, project
coordination and customer support. Marketing texts require a separately reviewed program.

The Netlify `contact` schema includes `phone`, `sms-consent` (`yes` or `no`),
`sms-consent-at` (client submission time for opted-in requests), `sms-consent-version`, and the
exact `sms-consent-disclosure`. Keep these records with the inquiry. Verify the added fields are
captured in Netlify after deploying. Configure Zoom's campaign, STOP/HELP behavior and consent
handling separately before sending texts; the website form does not send SMS or synchronize
consent to Zoom automatically. Run `npm run validate:sms` for consent/validation regressions.

After building, run `npm run validate:site` to check prerendered routes, internal links, anchors,
page headings and contact field detection. Run `npm run validate:fi-demo` for financial arithmetic.
