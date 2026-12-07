# SG2 Technologies website

Corporate website for SG2 Technologies, LLC. React + TypeScript + Vite + Tailwind CSS 4, statically prerendered for SEO, deployable to Netlify.

> **Status: local review build.** Nothing here has been deployed. See [LAUNCH-CHECKLIST.md](./LAUNCH-CHECKLIST.md) before going live and [DESIGN.md](./DESIGN.md) for the design system.

## Local development

Requires Node 20+.

```bash
npm install
npm run dev -- --host 127.0.0.1 --port 5200 --strictPort   # http://127.0.0.1:5200/
```

| Script                       | Purpose                                                        |
| ---------------------------- | -------------------------------------------------------------- |
| `npm run dev`                | Dev server (client-rendered, hot reload)                       |
| `npm run typecheck`          | Strict TypeScript check                                        |
| `npm run lint`               | ESLint                                                         |
| `npm run format`             | Prettier (whole repository)                                    |
| `npm run build`              | Typecheck, client build, server build, prerender to `dist/`    |
| `npm run preview`            | Preview `dist/` (see note)                                     |
| `npm run validate:site`      | Routes, links, anchors, headings, contact schema (build first) |
| `npm run validate:clover`    | EULA and privacy requirements                                  |
| `npm run validate:sms`       | SMS consent and validation rules                               |
| `npm run validate:redirects` | Approved redirect map, sitemap and share images (build first)  |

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

| Change                                 | File                                          |
| -------------------------------------- | --------------------------------------------- |
| Solution areas                         | `src/content/offerings.ts`                    |
| Industries                             | `src/content/sectors.ts`                      |
| Platform names                         | `src/content/platforms.ts`                    |
| Case study and illustrative use cases  | `src/content/work.ts`                         |
| Founder                                | `src/content/founder.ts`                      |
| Team members and photos                | `src/content/team.ts` (photos `public/team/`) |
| Homepage proof slot                    | `src/content/proof.ts`                        |
| Vision, mission, principles            | `src/content/identity.ts`                     |
| Navigation, footer, company facts      | `src/content/site.ts`                         |
| Page titles, descriptions, share image | `src/content/routes.ts`                       |

- **Unapproved content:** founder, case study, team and proof slots show a dashed box on previews
  and render nothing in production.
- **Required content:** a `<Placeholder>` (product screenshot, product page details) **fails the
  production build** until replaced.
- **Add a page:** create it in `src/pages`, add a `<Route>` in `src/App.tsx` and an entry in
  `src/content/routes.ts`.
- **Remove or rename a URL:** add a rule to `netlify.toml` and `scripts/redirects.json`.

## Contact form

The form posts to **Netlify Forms** (it is detected from the prerendered HTML). Spam protection is a honeypot field plus Netlify's built-in filtering. Client-side validation runs in the browser. Netlify Forms performs no custom server-side validation, so treat submissions as untrusted input in whatever reads them. Add a Netlify Function if you need schema validation or delivery to a CRM.

**Safety behavior:** outside production the form shows _"Message not sent. Online submission is switched off in this environment"_, so the site can never pretend a message was delivered.

### Turning delivery on (required once per site)

Form submission is on only in the production deploy of sg2tech.com (`scripts/deploy-env.mjs`). Previews omit the Netlify attributes and never submit.

1. In Netlify → **Forms**, confirm a form named `contact` is detected (enable form detection if it is not).
2. Netlify → **Forms → Form notifications → Add notification → Email**, destination `hello@sg2tech.com`. This is a dashboard setting; it cannot be configured from the repository.
3. Submit one real test message on the deployed site. Confirm it appears under Forms → Submissions **and** that the email arrives. Only then treat contact delivery as working.

A 200 response to the POST is not proof of delivery on its own: some static hosts answer 200 to any POST. The Submissions list and the received email are the proof.

## Environment variables

Set in Netlify → Site configuration → Environment variables. Copy `.env.example` for local use. Never commit `.env`.

| Variable             | Purpose                                                                                              |
| -------------------- | ---------------------------------------------------------------------------------------------------- |
| `VITE_SITE_URL`      | Canonical origin for canonical tags, Open Graph and sitemap. Set to the production origin at launch. |
| `VITE_FORMS_ENABLED` | Optional kill switch: `false` keeps submission off in production.                                    |
| `VITE_NOINDEX`       | Optional: `true` forces noindex.                                                                     |

Both are public build-time values. Do not put secrets in `VITE_*` variables.

## Deploying to Netlify

1. Push the project to a Git repository and import it in Netlify. `netlify.toml` sets the build command (`npm run build`), publish directory (`dist`) and Node 20.
2. Set the environment variables above.
3. Deploy to a **preview URL first**. Review every page, submit a test form, and check Netlify → Forms.
4. Only after sign-off, follow the domain steps in the launch checklist.

Security headers (CSP, frame denial, referrer policy, HSTS) and asset caching are defined in `public/_headers`. There is no analytics, tracking script, cookie or third-party request. If analytics is added later, update the CSP and add a privacy notice.

## Colour themes

Navy is the default for every first-time visitor, whatever their system settings. A sun/moon icon
button at the right of the header (and a labelled one in the mobile menu) switches to Light and
back. The choice is kept in `localStorage` (`sg2-theme`, wrapped in try/catch) and applied before
first paint by an inline script in `index.html`. `scripts/prerender.mjs` adds that script's hash to
the CSP in `dist/_headers`, so change the script only in `index.html`. Navy values are the tokens in
`src/styles/tokens.css`; the light theme is `src/styles/theme-light.css`.

## Indexing

Only the Netlify production deploy of `https://sg2tech.com` is indexable. Every other build gets
`noindex,nofollow`. After a production release, check the robots tags, canonicals, sitemap and
share image URLs on the live site.

## Inquiry links

Homepage anchors: `#home`, `#solutions`, `#products`, `#industries`, `#contact`. Links may
preselect an inquiry with `inquiry=demo|custom` and `modules=financial-analytics,purchases` (module slugs from `src/content/product.ts`; the old `product=financial-intelligence` maps to Financial Analytics).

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
page headings and contact field detection.
