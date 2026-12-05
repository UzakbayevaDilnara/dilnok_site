# T3. Software Design and UML

## 1. Sitemap

![Sitemap](diagrams/sitemap.png)

Source: `docs/diagrams/sitemap.mmd`. URL scheme: `/<lang>/<page>.html`, where
`lang ∈ {kk, ru, en}` and `page ∈ {index, education, portfolio, activities, plans, contact}`.
The same file name in every language makes "same page, other language" a simple link swap.

## 2. Low-fidelity wireframes

![Wireframes](diagrams/wireframes.png)

Source: `docs/diagrams/wireframes.html`. Desktop shows a horizontal menu; at < 900 px the
menu collapses behind a *Menu* button while the language switcher stays visible.

## 3. Architecture

**Style:** build-time static site generation (no framework, no runtime dependencies).

- `content/{kk,ru,en}.json` — *all* visible text, per language (content separated from presentation).
- `content/site.json` — language list, page list, public e-mail, base URL.
- `src/templates.mjs` — pure functions that render the shared layout (header, navigation,
  language switcher, footer) and each page body from a content object.
- `src/build.mjs` — loads content, **fails if translation keys differ between languages**,
  escapes all text, writes `dist/<lang>/<page>.html`, the root language-choice page and `404.html`,
  and copies `assets/`, `.htaccess`, `robots.txt`.
- `assets/js/lang.js` — remembers the chosen language (`localStorage`), redirects from the root.
- `assets/js/menu.js` — mobile menu toggle (accessible `aria-expanded`, Escape closes).
- `assets/js/form.js` — contact form validation and `mailto:` composition.
- `assets/css/style.css` — single stylesheet with CSS custom properties, mobile-first.
- Hosting: `dist/` is uploaded into InfinityFree `htdocs/`; `.htaccess` forces HTTPS,
  sets UTF-8, the 404 page and security headers.

### Component diagram
![Component diagram](diagrams/component.png)

### Class diagram (modules)
![Class diagram](diagrams/class.png)

## 4. Behaviour

### Use cases
![Use-case view](diagrams/usecase.png)

### Sequence: switching language
![Language sequence](diagrams/sequence-language-switch.png)

### Sequence: contact form
![Contact sequence](diagrams/sequence-contact.png)

## 5. Navigation and language switching

- Header on every page: monogram + name (link to Home of current language), 6 navigation
  links with `aria-current="page"` on the active one, and a language switcher with three links.
- Each switcher link points to **the same page** in the other language
  (`../en/education.html` from `kk/education.html`), carries `hreflang` and `lang` attributes,
  and the current language is marked `aria-current="true"`.
- Clicking a language link stores it via `lang.js`; the root page sends returning visitors
  to their saved language, and first-time visitors see three large language buttons.
- `<html lang="kk|ru|en">`, `<meta charset="utf-8">`, translated `<title>` and
  `<meta name="description">`, and `<link rel="alternate" hreflang>` on each page.

## 6. Storage approach

No database and no server-side storage. The only client-side storage is the key `lang` in
`localStorage` (value `kk`, `ru` or `en`), wrapped in `try/catch` so that private browsing
modes do not break the site. The contact form does not store or transmit data; it hands the
message to the visitor's mail program through a `mailto:` URL.

## 7. Design decisions and trade-offs

**DD-1: Static pages generated per language at build time (instead of runtime JS translation).**
- *Chosen because:* each page has the right `lang`, title and description in the HTML itself;
  pages work with JavaScript disabled (NFR-09); search engines and screen readers get correct
  language; InfinityFree serves plain files fast.
- *Trade-off:* a build step (`node src/build.mjs`) is required after every content change, and
  18 HTML files are uploaded instead of 6. Accepted because the build is one command and the
  generator checks translation completeness automatically.

**DD-2: `mailto:` contact form instead of a PHP mail script.**
- *Chosen because:* InfinityFree free hosting does not reliably deliver PHP `mail()`;
  no server-side input handling means no spam relay, no stored personal data, and nothing to secure on the server.
- *Trade-off:* the visitor needs a configured mail program; the address becomes visible
  to the visitor. Mitigated by also showing the e-mail address as plain text and using a
  dedicated study address.

**DD-3: No CSS framework, system fonts only.**
- *Chosen because:* < 100 KB per page (NFR-06), no third-party requests (NFR-04), full
  control over Kazakh glyph rendering, and a strict CSP is possible.
- *Trade-off:* more hand-written CSS; mitigated with CSS custom properties and a small set of
  reusable components (card, button, section, tag list).

**DD-4: No authentication / private area.**
- *Chosen because:* optional in the brief; there is no private content to protect, and a
  cosmetic login would earn no credit and add risk.
- *Trade-off:* no place for private photos — by design they are not published at all.

**DD-5: "Sakura" visual theme with CSS-only animation (after prototype review).**
- *Why:* the student found the first design too plain and asked for a cute Japanese style:
  falling sakura petals, soft pink colours, unique icons.
- *How:* 18 petals are empty `<span>`s animated purely with CSS (`transform`, GPU-friendly);
  the home illustration (moon, Mt Fuji, sakura branch, hanko seal "DU") and six section icons
  (torii, graduation cap, open book, uchiwa fan, paper lantern, sealed envelope) are hand-written
  inline SVG; seigaiha wave pattern and blossom bullets are CSS `data:` SVGs. Night-sakura dark theme.
- *Trade-off:* page weight grew from 26 KB to ≈ 48 KB (still < 100 KB budget, NFR-06) and continuous
  animation costs some battery. Mitigations: petals are `pointer-events: none`, `aria-hidden`,
  reduced to 10 on phones, and completely removed with `prefers-reduced-motion`. Contrast re-tested
  (E14, E20) in light and dark themes.

## 8. Reuse and licences

| Reused item | Where | Licence |
|-------------|-------|---------|
| Node.js built-in modules (`fs`, `path`) | `src/build.mjs` | MIT (Node.js) |
| Mermaid CLI (development only, diagrams) | `docs/diagrams` | MIT |
| Playwright (development only, tests/screenshots) | `tests/` | Apache-2.0 |
| Own code and content | whole repository | MIT (code), content © 2026 D. Uzakbayeva |

No third-party code is shipped to visitors.
