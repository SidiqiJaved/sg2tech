# SG2 Technologies: design system and rationale

Brand direction: **Balanced Precision** (SG2 Brand Identity v1.0).

## Positioning

SG2 Technologies is a software, data and intelligence engineering company.
**Engineering clarity from complexity.** The problem comes first; technology follows.

The information architecture keeps four ideas distinct:

| Area                  | Question it answers             | Where                                 |
| --------------------- | ------------------------------- | ------------------------------------- |
| Expertise             | What can SG2 engineer?          | `/expertise`, three disciplines       |
| Industries            | Whose problems does it apply to | `/industries`                         |
| Solutions             | What are they combined into?    | `/solutions` and its detail pages     |
| Technology experience | Which platforms does it touch?  | Homepage logo strip, expertise detail |

Restaurants and franchises are a featured solution, not the identity of the company.

## Homepage narrative

Hero (complexity resolving into a connected system) → platform experience → our approach →
expertise (Software, Data, Intelligence) → connected by design → solutions → industries →
why SG2 → vision, mission and people → "What challenge are you trying to solve?"

Detail lives on dedicated pages. The homepage does not get one section per capability.

## Typography

| Role             | Face                            |
| ---------------- | ------------------------------- |
| Headings         | Sora (variable, self-hosted)    |
| Body, UI, labels | Manrope (variable, self-hosted) |

Type roles are classes in `src/styles/index.css`: `.t-display`, `.t-h1`, `.t-h2`, `.t-h3`,
`.t-lead`, `.t-body`, `.t-label`, `.t-caption`. Sizes use `clamp()`.
Fonts come from `@fontsource-variable` packages, so CSP stays `font-src 'self'`.

## Color

| Token         | Hex       | Use                                        |
| ------------- | --------- | ------------------------------------------ |
| `copper`      | `#FF5900` | SG2 Orange: fills and large accents        |
| `ink`         | `#171717` | Charcoal: text and dark sections           |
| `paper`       | `#FFFFFF` | Primary background                         |
| `ivory`       | `#F5F5F5` | Soft gray secondary surfaces               |
| `line`        | `#E5E7EB` | Decorative borders only                    |
| `ink-mute`    | `#5F6573` | Captions (brand gray, darkened to stay AA) |
| `copper-deep` | `#B33E00` | Orange **text** on light surfaces          |
| `copper-lift` | `#FF7A33` | Orange text on charcoal                    |

Rules: no small orange (`#FF5900`) text on white; primary buttons use charcoal text on orange;
no new brand colors; the logo is never redrawn or recolored.

## Composition

- Hairline rules with a short orange tick instead of boxed cards.
- Asymmetric splits and typographic rows instead of repeating card grids.
- No stock photography, generated portraits, gradients as decoration, testimonials or statistics.
- Container `78rem`; section rhythm `--section-y`; control radius `0.375rem`.

Styles are split by purpose: `index.css` (tokens, type, base), `site.css` (layout, header,
page components), `diagrams.css` (diagram language and motion), `narrative.css` (homepage and
About compositions). These rules are unlayered, so they win over Tailwind utilities. Check that
before adding `hidden` or similar to an element that also has one of these classes.

## Diagrams and motion

Every visual is hand-authored SVG in `src/components/diagrams`, sharing one vocabulary
(modules, planes, links, travelling signals). Diagram motion is driven by `useDiagramMotion`,
which sets `data-state`: `waiting` (not yet seen) → `live` → `paused`, or `static`.

- Content is complete without JavaScript, in prerendered HTML and under reduced motion.
- Continuous motion starts only after the page has loaded and only while in view.
- One site-wide pause control (WCAG 2.2.2), remembered in `localStorage` (`sg2-motion`).
- **Narrow screens (below 64rem)** keep the entrances and the platform marquee, but not the
  travelling signals or shimmer: those repaint every frame and cost phones too much.
- `DeferOffscreen` lets the browser skip distant homepage sections, only after a first full
  layout so `#fragment` links stay accurate.
- Smooth scrolling is limited to `html:focus-within`. Applied during page load it made
  `/#section` links overshoot.

## Platform logos

`src/content/platforms.ts` lists the logos; files are in `src/assets/platforms`. Keep original
artwork and colors, size optically through `height`, and never describe the companies as
partners, customers or certifying bodies. See the launch checklist for permission status.

## Accessibility

One `h1` per page, no skipped levels, skip link, visible focus ring, focus-trapped mobile menu,
ARIA tabs with arrow, Home and End keys on the industry explorer, text alternatives for
diagrams, labelled form fields with an error summary, reduced-motion support throughout.

## Content rules

- Plain, confident, business-first language. **No em dashes.**
- Describe what SG2 engineers. Do not publish "planned", "coming soon" or roadmap language.
- Do not state or imply unverified clients, results, partnerships, certifications, compliance,
  government work or product availability.
- Keep SG2 company experience separate from an individual's professional background.
- Illustrative figures are always labelled illustrative.

## Rendering

Vite, React, TypeScript and Tailwind 4 with build-time prerendering (`scripts/prerender.mjs`),
which writes per-route HTML, metadata, structured data, `sitemap.xml` and `404.html`.
