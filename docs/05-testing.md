# T6. Testing, Security and Quality

## 1. Test approach

| Level | Tool | Command | Count |
|-------|------|---------|-------|
| Static / unit tests (content, generated HTML, security rules) | Node.js `node:test` | `node --test tests/*.test.mjs` | 18 (T01–T18) |
| End-to-end browser tests (Chromium, desktop + mobile emulation) | Playwright (Python) | `python3 tests/e2e.py` | 22 (E01–E20, E03b, E07b) |
| Deployed-site tests (same browser suite against the public HTTPS URL) | Playwright | `python3 tests/e2e.py https://<subdomain>/` | 22 + HTTPS checks |
| Manual user test with another person | Checklist in §5 | — | 1 session |

Raw results: `docs/evidence/e2e-results.json` (local) and `docs/evidence/deployed-checks.json` (11 checks on https://dilnara-uzakbayeva.free.nf, run in a real browser because the host's anti-bot check blocks command-line tools).
Screenshots: `docs/evidence/screens/` (36 page screenshots desktop + mobile, menu, form errors, 404, dark theme, no-JS).

## 2. Requirements traceability (acceptance criterion → test → result)

| AC | Requirement(s) | Test(s) | Result (local) |
|----|---------------|---------|----------------|
| AC-01 three language options on first visit | FR-01, FR-07 | E01 | PASS |
| AC-02 same page in other language, `lang` changes | FR-07 | T06, E02 (6 language pairs) | PASS |
| AC-03 saved language used on next visit | FR-08 | E03, E03b | PASS |
| AC-04 intro above the fold | FR-01 | E04 | PASS |
| AC-05 KBTU, major, year, school | FR-02 | T01 (content in 3 languages), screenshots `desktop-*-education.png` | PASS |
| AC-06 ≥ 4 subjects with descriptions | FR-03 | T01, screenshots `desktop-*-portfolio.png` | PASS |
| AC-07 hobbies, tutoring, achievements | FR-04 | T01, screenshots `desktop-*-activities.png` | PASS |
| AC-08 translated errors, focus first invalid | FR-09 | T12, E09 (kk, ru, en) | PASS (after fix D-03) |
| AC-09 mailto, nothing sent to server | FR-09, NFR-05 | E10, E19, T15 | PASS (after R-01, R-03) |
| AC-10 privacy statement | FR-06, NFR-04 | E11, T10 | PASS |
| AC-11 no horizontal scroll at 360 px, menu button | NFR-01 | E06 (5 widths × 19 pages), E07, E07b, E18 | PASS (after R-05) |
| AC-12 skip link + visible focus | NFR-03 | E08 | PASS |
| AC-13 one h1, unique title, alt text | NFR-03 | T05, E13 | PASS |
| AC-14 trilingual 404 | FR-10 | T14, E12 | PASS |
| AC-15 gratitude corner | FR-12 | T18, screenshots `desktop-*-index.png` | PASS |
| — navigation on every page, current page marked | FR-11 | T08 | PASS |
| — navigation fits one row on desktop | NFR-02 | E05 | PASS (after fix D-01) |
| — colour contrast ≥ 4.5:1 text, ≥ 3:1 fields | NFR-03 | E14 (light + dark), E20 | PASS (after D-04, R-04) |
| — no cookies, trackers, third-party requests | NFR-04 | T09, E15 | PASS |
| — CSP, escaping, no inline scripts | NFR-05 | T03, T09, T16, E15 | PASS |
| — page weight < 100 KB | NFR-06 | build size budget (26 KB) | PASS |
| — content separated, single source per language | NFR-07 | T01, T02, review | PASS |
| — UTF-8, Kazakh letters | NFR-08 | T05, T11, E17 | PASS |
| — works without JavaScript | NFR-09 | E16 | PASS |
| — HTTPS on public URL, http→https | NFR-05 | Deployed checks D1, D2 | PASS (deployed) |

## 3. Test catalogue (executed)

| ID | What is checked | Category |
|----|-----------------|----------|
| T01 | Same keys and list lengths in kk/ru/en; no empty strings | 3-language |
| T02 | Parity check really detects a missing translation (negative test) | 3-language |
| T03 | HTML escaping of `<img onerror>` payload | security |
| T04 | All 20 pages and `.htaccess` generated | deployment |
| T05 | `lang`, UTF-8, one h1, unique title, meta description on 18 pages | accessibility / i18n |
| T06 | Switcher on each page links to the same page in each language | navigation |
| T07 | Every internal link and asset exists (no broken links) | links |
| T08 | Every page has full navigation with `aria-current` | navigation |
| T09 | CSP present; no inline script/handler/style; no external resources | security |
| T10 | No phone, IIN, grades or TikTok handle in content | privacy |
| T11 | Kazakh letters present in UTF-8 output | i18n |
| T12 | Form labels, `aria-describedby`, translated error messages | forms |
| T13 | No lorem/TODO/placeholder text | quality |
| T14 | 404 links to the three home pages | error handling |
| T15 | Contact form enabled when e-mail configured | forms |
| T16 | `.htaccess` CSP equals meta CSP | security |
| T17 | Release build refuses empty contact e-mail | process |
| T18 | Gratitude corner present in kk/ru/en | content |
| E01–E04 | Language entry page, switching, memory, hero | navigation / i18n |
| E05 | Desktop menu on one row at 1024–1440 px | responsive |
| E06 | No horizontal scroll at 320/360/768/1280/1920 px | responsive |
| E07, E07b | Mobile menu button, `aria-expanded`, Escape, reach page in 2 taps | responsive / a11y |
| E08 | Skip link, focus outline, keyboard | accessibility |
| E09–E11 | Form errors in 3 languages, focus, mailto, privacy | forms |
| E12 | Real 404 status + page | error handling |
| E13 | h1 / alt / labels / lang on all pages | accessibility |
| E14 | Computed contrast of every text element, light + dark | accessibility |
| E15 | Console errors, CSP violations, third-party requests | security / browser |
| E16 | Site usable without JavaScript | dependability |
| E17 | Kazakh glyphs rendered by a real font | i18n |
| E18 | Landscape phone: open menu never hides links | responsive |
| E19 | Over-long message → translated notice, no broken mailto | forms / error handling |
| E20 | Form field border contrast ≥ 3:1 | accessibility |

**Browser compatibility:** automated tests run in Chromium (desktop and mobile emulation).
Manual checks in other browsers are recorded in §5 (to be completed by the student on her own devices).

## 4. Defect log

| ID | Found by | Description | Fix | Commit | Re-test |
|----|----------|------------|-----|--------|---------|
| D-01 | E05 | Desktop navigation wrapped to two rows in Kazakh and Russian at 900–1280 px ("Байланыс" on a second line). | Desktop menu from 1024 px, `white-space: nowrap`, role subtitle hidden below 1200 px. | `fix: desktop nav wrapping…` | E05 PASS |
| D-02 | E08 | Skip link not yet visible when measured (0.15 s slide-in) — **test defect**, not a site defect. | Test waits 300 ms. | same | E08 PASS |
| D-03 | E09 | After typing an invalid e-mail and clicking *Send*, the blur-time error message pushed the button down, so the click missed and nothing happened. Real users could hit this too. | Errors are shown only after the first submit attempt, then update live. | same | E09 PASS |
| D-04 | E14 | "Сәлем, мен —" label: contrast 4.22:1 (< 4.5:1). | `--warm` colour darkened from `#b8502f` to `#9e4020` → 5.56:1. | same | E14 PASS |
| D-05 | E14 | Contrast script mis-read `color(srgb …)` values from `color-mix()` → false 1.31:1 — **test defect**. | Parser handles `color()` syntax. | same | E14 PASS |
| D-06 | T05 | Test demanded unique titles across languages, but kk and ru share "Портфолио" legitimately — **test defect**. | Uniqueness checked within each language. | same | T05 PASS |
| D-07 | T10 | Privacy regex matched `@example.com` in the e-mail hint as a "TikTok handle" — **test defect**. | Regex requires a handle to start a word. | same | T10 PASS |
| D-08 | T09 | After adding the GitHub link in the footer, T09 failed: it treated every external `href` (including normal `<a>` links) as an external resource — **test defect**. | Test checks only `src=` and `<link href>`. | `test: …` | T09 PASS |
| D-09 | T09 | After setting the public base URL, T09 flagged `<link rel="canonical">` / `hreflang` links to the site's own domain as external resources — **test defect**. | Test ignores `rel=canonical/alternate` (they load nothing). | `test: …` | T09 PASS |

Defects found during the agentic review (R-01…R-15) and their regression tests (T15–T17, E18–E20) are listed in `docs/06-agentic-review.md`.

## 5. Manual user test (with another person)

Tester: **Olzhas I.** (another person, not involved in the project; full name in `01_Report.pdf`) ·
Date: 2026-12-06 · Environment: the public site https://dilnara-uzakbayeva.free.nf in a web browser
(the browser/device name was not recorded — a limitation of this test record).

Method: the tester was asked to use the site on his own and to try the tasks below; afterwards he
reported his overall result to me.

| # | Task given to the tester | Expected | Result reported |
|---|-------------------------|----------|-----------------|
| M1 | Open the URL and choose a language | Lands on home page in that language | Done, no problems |
| M2 | Find which school Dilnara finished | Education page, ≤ 2 clicks | Done, no problems |
| M3 | Switch to another language on that page | Same page, other language | Done, no problems |
| M4 | Find what she does outside university | Activities page | Done, no problems |
| M5 | Try the contact form with a wrong e-mail, then correct it | Clear error, then mail app opens | Done, no problems |
| M6 | Read the privacy statement | Understandable | Done, no problems |

**Tester's feedback (summary in my words):** everything worked correctly and nothing was difficult.
**Defects found:** none. **Corrections:** none needed.
**Limitation:** the feedback is a short overall statement, not a detailed per-task protocol; the
detailed automated results (`docs/evidence/`) cover the individual checks.

## 6. Security and dependability review

| Area | Control | Evidence |
|------|---------|----------|
| HTTPS | `.htaccess` redirects HTTP → HTTPS (checks `X-Forwarded-Proto` for InfinityFree's proxy); InfinityFree free SSL certificate on the subdomain; only relative or HTTPS links. | `public/.htaccess`, deployed check |
| Input validation | Client-side validation of name (≤ 80), e-mail format, message (10–2000 chars); values only placed in `mailto:` via `encodeURIComponent`; never inserted into the page as HTML (`textContent`). | `assets/js/form.js`, E09, E10 |
| XSS | All content escaped at build time (`esc()`); strict CSP `script-src 'self'`, no inline scripts. | T03, T09, E15 |
| Secrets | No secrets needed (no API keys, no database). `.gitignore` excludes `.env`, FTP configs. FTP / hosting passwords are never committed or submitted. | `.gitignore`, repository scan in review |
| Authentication | Not implemented (optional) — no private content exists, so nothing to protect; no cosmetic login. | Design decision DD-4 |
| Clickjacking / sniffing | `X-Frame-Options: DENY`, `frame-ancestors 'none'`, `nosniff` via `.htaccess` (if `mod_headers` is available on the host). | `public/.htaccess` |
| Graceful failure | Custom 404 page; site readable without JavaScript; `localStorage` access wrapped in `try/catch`; mail program missing → message tells the visitor to use the shown address. | E12, E16, `lang.js` |
| Backup | Source in remote Git repository + release tag + `release-v1.0.zip` archive of `dist/`. | `docs/07-launch.md` |
