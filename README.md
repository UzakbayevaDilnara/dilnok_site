# Dilnara Uzakbayeva — personal website (KK / RU / EN)

Trilingual personal website of **Dilnara Uzakbayeva**, 3rd-year Information Systems student at
KBTU. Individual project for **Software Engineering — TSIS #01 (Vibe-Coded Personal Website)**.

- Public URL: see `04_Demo.txt` (InfinityFree subdomain, HTTPS)
- Languages: Қазақша (`/kk/`), Русский (`/ru/`), English (`/en/`)
- Stack: HTML, CSS, vanilla JavaScript, Node.js build script (no npm dependencies, no frameworks)
- AI assistant used: Claude (Anthropic), model Claude Opus 5.5

## Quick start

```bash
node src/build.mjs        # generate dist/ (fails if a translation is missing)
node --test tests/*.test.mjs        # unit + content tests (no browser needed)
python3 tests/e2e.py      # browser tests with Playwright (optional, needs Python + Playwright)
npx serve dist -l 8080    # preview at http://localhost:8080
```

Requires Node.js 18 or newer.

## Project structure

```
content/          all visible text — kk.json, ru.json, en.json (+ site.json settings)
src/templates.mjs HTML templates (layout, header, language switcher, pages)
src/build.mjs     generator: checks translations, writes dist/, enforces size budget
assets/           css/style.css, js/{lang,menu,form}.js, img/favicon.svg
public/           .htaccess (HTTPS, 404, headers), robots.txt
tests/            node:test tests and Playwright end-to-end script
docs/             requirements, privacy/ethics, design + UML (Mermaid), testing, review, launch
dist/             generated site — upload its CONTENTS to InfinityFree htdocs/ (not committed)
```

## Editing content

1. Change the text in **all three** files `content/kk.json`, `content/ru.json`, `content/en.json`
   (same keys, same list lengths).
2. Set the public e-mail, base URL and repository URL in `content/site.json`.
3. Run `node src/build.mjs` and `node --test tests/*.test.mjs`.

## Deployment (InfinityFree)

1. Create a free InfinityFree account and a free subdomain (no purchases).
2. In the control panel, issue the free SSL certificate for the subdomain and wait until it is active.
3. Run `node src/build.mjs`.
4. Open *Online File Manager* (or FTP with FileZilla) → `htdocs/` → delete the default `index2.html`
   → upload **the contents of `dist/`** (including `.htaccess`).
5. Open `https://<subdomain>/` and run the launch checklist in `docs/07-launch.md`.

## Privacy

No cookies, analytics, external fonts or third-party requests. Only the chosen language is stored
in `localStorage`. The contact form opens the visitor's mail program (`mailto:`) and sends nothing
to a server. See `docs/02-content-privacy-ethics.md`.

## Licence

Code: MIT (see `LICENSE`). Personal text content © 2026 Dilnara Uzakbayeva.
Development tools (not shipped): Mermaid CLI (MIT), Playwright (Apache-2.0).
