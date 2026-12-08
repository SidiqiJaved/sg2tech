# SG2 Technologies: design system and rationale

Brand direction: **Balanced Precision** (SG2 Brand Identity v1.0).

## Positioning

SG2 Technologies builds software, data platforms and AI for organizations with complex operations, and makes its own software products. **Software. Data.
Intelligence.** Headline: "Engineering clarity from complexity."

| Area       | Question it answers              | Where                               |
| ---------- | -------------------------------- | ----------------------------------- |
| Solutions  | What can SG2 do for you?         | `/solutions/`, four areas           |
| Product    | What does SG2 make?              | `/products/franchise-management/` |
| Industries | Whose problems does it apply to? | `/industries/`, five sectors        |
| Work       | What has been done, and how?     | `/work/`                            |

Restaurants are the current product market, not the company identity.

## Homepage

Hero → what we solve → Why SG2 → connected by design → the systems we work with (integrations, platforms,
clients) → product → industries → how we work → meet the team → closing question.

The "problem first, technology follows" idea is said once.

## Typography

| Role             | Face                            |
| ---------------- | ------------------------------- |
| Headings         | Sora (variable, self-hosted)    |
| Body, UI, labels | Manrope (variable, self-hosted) |

Type roles are classes in `src/styles/index.css`: `.t-display`, `.t-h1`, `.t-h2`, `.t-h3`,
`.t-lead`, `.t-body`, `.t-label`, `.t-caption`. Sizes use `clamp()`.
Fonts come from `@fontsource-variable` packages, so CSP stays `font-src 'self'`.

## Color

The default theme is deep navy bands, light content sections and SG2 Orange. Visitors can choose a
light theme instead (`src/styles/theme-light.css`). Check both when changing colors.
All colors are tokens in `src/styles/tokens.css`. Nothing else may contain a color value
(`npm run validate:site` checks this). Logo and favicon files are artwork and carry their own.

| Token                                      | Use                                         |
| ------------------------------------------ | ------------------------------------------- |
| `page`, `surface`, `surface-deep`          | Light backgrounds                           |
| `dark`, `dark-deep`                        | Dark backgrounds (sections, footer)         |
| `fg`, `fg-soft`, `fg-muted`                | Text on light: primary, secondary, captions |
| `on-dark`, `on-dark-soft`, `on-dark-muted` | Text on dark                                |
| `accent` (#FF5900)                         | SG2 Orange: fills and large shapes          |
| `accent-text` (#B33E00)                    | Orange links and small text on light (AA)   |
| `accent-lift`                              | Orange text on dark                         |
| `on-accent`                                | Text on orange                              |
| `edge`, `edge-dark`                        | Borders                                     |
| `panel`, `art`, `art-mid`, `art-bright`    | Diagram modules and linework                |

Rules: no small `accent` text on light; primary buttons use `on-accent` on `accent`; no new brand
colors; the logo is never redrawn.

## Logo

| File (`src/assets/`)                    | Use                                     |
| --------------------------------------- | --------------------------------------- |
| `sg2-primary-dark` / `-light`           | Full lockup on dark / light backgrounds |
| `sg2-simplified-dark` / `-light`        | Header (no "Technologies" line)         |
| `sg2-symbol-dark` / `-light`            | Symbol alone                            |
| `sg2-mono-orange` / `-white` / `-black` | One-color printing and special surfaces |

`<Logo>` shows the dark or light version to match its background. Clear space of one quarter of the
symbol height is built into every file. In one color, the two halves of the symbol meet at the
center, so prefer the two-color versions at small sizes. Proposals awaiting approval (favicon cut,
side lockup) are in `docs/brand/` and are not used anywhere.

## Composition

- Hairline rules with a short orange tick instead of boxed cards.
- Asymmetric splits and typographic rows instead of repeating card grids.
- No stock photography, generated portraits, gradients as decoration, testimonials or statistics.
- Container: `--container` 90rem of content plus `--gutter` side padding (about 1520 px outer); reading width `--measure` 70ch; body text 16 / 17 / 18 px at phone / 768 px / 1440 px; section rhythm `--section-y`; control radius `0.375rem`.

Styles are split by purpose: `index.css` (tokens, type, base), `site.css` (layout, header,
page components), `diagrams.css` (diagram language and motion), `narrative.css` (homepage and
About compositions). These rules are unlayered, so they win over Tailwind utilities. Check that
before adding `hidden` or similar to an element that also has one of these classes.

## Diagrams and motion

Every visual is hand-authored SVG in `src/components/diagrams`, sharing one vocabulary
(modules, planes, links, travelling signals). Diagram motion is driven by `useDiagramMotion`,
which sets `data-state`: `waiting` (not yet seen) → `live` → `paused`, or `static`.

- **Text is never hidden or animated in on scroll.** Diagrams may assemble; labels stay readable.
- Content is complete without JavaScript, in prerendered HTML and under reduced motion.
- Continuous motion starts only after the page has loaded and only while in view.
- No pause button. Anything that starts by itself stops within 5 seconds (WCAG 2.2.2): each
  diagram has a 4.5 s run budget, counted while it is live, then rests with signals frozen.
  Entrances are one-shot (under 3 s). Everything else moves only on user action.
- Narrow screens (below 64rem) have no travelling signals or shimmer. "Connected by design"
  becomes stacked cards there.
- Smooth scrolling is limited to `html:focus-within`.

## Platforms

`src/content/platforms.ts` holds two groups. "Integrations delivered by SG2" (Uber Eats,
DoorDash, Grubhub, Clover) is a still logo row (it does not move). "Platforms our team works in" is typeset, without logos. Only
confirmed integrations go in the first group. Never describe a company as a partner, customer or
certifying body, and keep the trademark note.

## Accessibility

One `h1` per page, no skipped levels, skip link, visible focus ring, focus-trapped mobile menu,
ARIA tabs with arrow, Home and End keys on the industry explorer, text alternatives for
diagrams, labelled form fields with an error summary, reduced-motion support throughout.

## Content rules

- Plain, confident, business-first language. **No em dashes.**
- Describe what SG2 engineers. Do not publish "planned", "coming soon" or roadmap language.
- AI work is described as capability only, and every example is labelled "A typical scenario".
- No product screenshots, mock product interfaces or sample figures. The product is shown in words and diagrams.
- Do not state or imply unverified clients, results, partnerships, certifications, compliance,
  government work or product availability.
- Keep SG2 company experience separate from an individual's professional background.
- The product screen on the product page is a coded picture built from sample data and is labelled "Sample data".

## Rendering

Vite, React, TypeScript and Tailwind 4 with build-time prerendering (`scripts/prerender.mjs`),
which writes per-route HTML, metadata, structured data, `sitemap.xml` and `404.html`.
