# AGENTS.md — instructions for AI coding agents

## Scope
Trilingual (kk, ru, en) static personal website for Dilnara Uzakbayeva (KBTU, Information Systems,
3rd year). Six pages per language: index, education, portfolio, activities, plans, contact.
Requirements and acceptance criteria: `docs/01-requirements.md` (FR-01…FR-11, NFR-01…NFR-09, AC-01…AC-14).

## Commands
- Build: `node src/build.mjs` → `dist/`
- Test: `node --test tests/*.test.mjs` (must pass before every commit)
- Browser tests: `python3 tests/e2e.py` (serves `dist/` itself)
- Preview: `npx serve dist -l 8080`

## Conventions
- All visible text lives in `content/<lang>.json`. Never hard-code text in templates or JS.
  Any new key must be added to **all three** languages; the build fails otherwise.
- Escape every value with `esc()` in `src/templates.mjs`. Never use `innerHTML` with user input;
  use `textContent`.
- No external CDNs, fonts, analytics or frameworks. No inline `<script>` or `style=""`
  (the Content-Security-Policy forbids them).
- Semantic HTML: one `<h1>` per page, `aria-current` on active navigation, labelled form fields,
  visible focus, respect `prefers-reduced-motion`.
- Mobile-first CSS in `assets/css/style.css`; use the CSS custom properties in `:root`.
- Commit messages: Conventional Commits (`feat:`, `fix:`, `docs:`, `test:`, `refactor:`).

## Hard rules (content)
- Do **not** invent achievements, skills, certificates, numbers, grades or experience.
  Only use facts already in `content/*.json` or given by the owner.
- Do **not** add phone numbers, home address, student ID, grades, photos of people, or the
  TikTok account name (see `docs/02-content-privacy-ethics.md`).
- Do not commit secrets: FTP / hosting / e-mail passwords or `.env` files.

## Acceptance criteria to check after changes
Language switch keeps the same page (AC-02); no horizontal scroll at 360 px (AC-11);
one h1 and unique title per page (AC-13); contact form shows translated errors and focuses the
first invalid field (AC-08).
