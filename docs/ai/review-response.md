Review of /home/claude/dilnara-site. The build works (26.3 KB largest page plus assets) and all 14 tests in `node --test` pass. I checked layout in Playwright: no horizontal scroll at 320 or 360 px in kk, ru or en. I did not modify any files.

1. **R-01 (high): the contact feature is turned off in the shipped build.** content/site.json:5, src/templates.mjs:187-215, src/build.mjs:48
   - Problem: `contactEmail` is `""`. The build prints only a warning, the submit button is rendered `disabled`, and `action=""`. So FR-06, FR-09, AC-08 and AC-09 cannot be met or tested on the deployed site, yet T12 still passes.
   - Fix: set the study e-mail. Make the build fail when `contactEmail` or `baseUrl` is empty (or add a `--release` flag that does this). Add a test that `<button ... type="submit">` has no `disabled` and that `action="mailto:` is present.

2. **R-02 (high): the privacy statement and NFR-04/NFR-09 are likely untrue once hosted on InfinityFree.** content/*.json:159 (privacy[0]), :162; docs/01 NFR-04 and NFR-09
   - Problem: InfinityFree's free-plan anti-bot check normally serves a JavaScript challenge (aes.js) and sets a `__test` cookie before the site loads. Visitors without JavaScript get blocked, and the host keeps access logs with IP addresses. That contradicts "does not use cookies", NFR-04 ("no cookies") and NFR-09 ("readable without JS").
   - Fix: check the live site with DevTools (Application → Cookies) and `curl -I` with no JS. Then reword privacy[0] in all three languages, for example: "The site itself sets no cookies; the hosting provider InfinityFree sets a technical security cookie (`__test`) and keeps standard server logs." Record the NFR-09 deviation in the testing doc.

3. **R-03 (medium): the mailto link can get too long for mail programs.** assets/js/form.js:64-70, src/templates.mjs:213 (`maxlength="2000"`)
   - Problem: each Cyrillic letter becomes about 6 characters once URL-encoded. A 2000-character kk/ru message gives a mailto URL of about 12,000 characters. Outlook/Windows (about 2 K) and some webmail handlers cut it off or fail silently, and the success message is shown regardless.
   - Fix: lower `maxlength` to about 500. Alternatively, if `url.length > 1800`, show a fallback that offers copy-to-clipboard plus the plain address instead of navigating.

4. **R-04 (medium): form fields fail WCAG 1.4.11 contrast, and the input focus indicator is weak.** assets/css/style.css:256-262, :9
   - Problem: the input border `#e6e0d6` measures 1.31:1 against `#fff` and 1.24:1 against `#fbf8f3`. In dark mode, `#2d353b` against `#14181b` is 1.43:1; the minimum for component boundaries is 3:1. `:focus` sets `outline:none` and uses a 3px `#e2f0ef` halo, which is 1.17:1, so only the border colour change shows focus.
   - Fix: use a `--field-border` of at least 3:1 (for example `var(--muted)`, about 6:1). Drop `outline:none` and let the global `:focus-visible` outline apply.

5. **R-05 (medium): with the mobile menu open, the sticky header can be taller than the screen and hide links.** style.css:86-92, :141-147
   - Evidence (Playwright, 640×360 landscape): the header with the menu open is 399 px tall. The last link, "Байланыс", ends at y=384 at every scroll position, so it is never fully visible, and keyboard focus lands on it while it is hidden (WCAG 1.4.10 and 2.4.7).
   - Same root cause: the sticky header covers the targets of `#main` (skip link) and `contact.html#privacy`.
   - Fix: inside `@media (max-width:1023px)`, give `.site-header` `position:static`, or give `.main-nav.is-open` a `max-height:calc(100dvh - 70px)` with `overflow:auto`. Add `html{scroll-padding-top:5rem}`.

6. **R-06 (medium): there are two CSPs that already differ, and the header-based protections are never checked on the live site.** src/templates.mjs:13-15 vs public/.htaccess:21; .htaccess:16-22
   - Problem: the `<meta>` CSP includes `font-src` but not `frame-ancestors`, which is ignored in meta anyway. The header CSP has the reverse. Both are enforced as an intersection and will drift further.
   - `<IfModule mod_headers.c>` silently does nothing if the module is missing, and T09 only searches the file text.
   - Fix: generate the `.htaccess` CSP in build.mjs from the same constant and add a test that they match. Add `curl -I https://…` header checks to the launch checklist. Once HTTPS is confirmed, consider adding `Strict-Transport-Security "max-age=31536000"`.

7. **R-07 (medium): the Kazakh motivation sentence is ambiguous and mixes tenses.** content/kk.json:137
   - Problem: "Ағам мен жұмыс істейтін білім беру орталығына…" reads naturally as "the centre where my brother and I work". In "Қазір ол … жеңілдетті", "now" is paired with a past-tense verb.
   - Fix: "Мен жұмыс істейтін білім беру орталығына ағам сайт жасап берді. Қазір бұл сайт барлық қызметкердің жұмысын жеңілдетеді."
   - Also: docs/02 line 47 says the brother's consent is still "to be confirmed before launch". Close that item.

8. **R-08 (medium): the tutoring role is described inconsistently across languages, and a few labels are mistranslated.**
   - EN says "informatics tutor", but KK uses "информатика пәнінің оқытушысы" (оқытушы usually means a university lecturer) and RU "преподаватель информатики" (kk.json:105,121; ru.json:105,121). The kk/ru wording overstates the role. Suggested: KK "информатикадан репетитор", RU "репетитор по информатике".
   - kk.json:58 "Оқу жылы: 3-курс" means "academic year", not year of study. Use "Курс: 3".
   - ru.json:5 "Студентка Информационных систем" is awkward. Use "Студентка специальности «Информационные системы» · КБТУ".

9. **R-09 (medium): some achievements look padded or overstated (risk R-1).** en/ru/kk.json:120-124; portfolio items :80-83
   - Achievement 2 repeats the Portfolio page.
   - Achievement 3, "Designing, building and publishing this website" (RU "Спроектировала, разработала"), claims sole authorship. README says the site was coded with Claude, and it was not yet published when this was written.
   - The subject descriptions were "written from course topics" (docs/02:15) by the AI, not checked against KBTU syllabi, but AC-06 requires them to be accurate.
   - Fix: say "Built … with the help of an AI coding assistant". Have the student confirm or replace the achievements, or rename the section "What I'm proud of". Have the student check each subject description against the syllabus and note this in docs/02.

10. **R-10 (low, a11y): screen-reader output is noisier than needed.** templates.mjs:144,175 (`aria-labelledby` on every section), :196 (`aria-live` on each field error), :160 (whole card is a link)
    - Every content section becomes a named region landmark (3–4 per page).
    - On submit, three field-error live regions plus `role=status` all announce while focus also moves.
    - Each card link's accessible name is heading + paragraph + "Read more".
    - Fix: remove `aria-labelledby` from generic sections. Remove `aria-live` from `.field-error`, since `aria-describedby` plus focus already announce the error. Optionally make only the `h3` a link and use CSS to make the whole card clickable.

11. **R-11 (low): language memory overwrites the visitor's choice; the redirect itself is safe.** assets/js/lang.js:31, :5, :18-19
    - Problem: every page view calls `save(htmlLang)`. A visitor who follows a shared `/en/` link silently replaces their saved `kk` choice, although FR-08 says "chosen language".
    - Open redirect: none. The redirect target is checked against a whitelist (`SUPPORTED`).
    - Smaller issues: nothing links to `/?choose`; `indexOf('choose')` matches any query string; the redirect only runs after the deferred script, so the chooser flashes first; `SUPPORTED` duplicates site.json.
    - Fix: delete line 31 and rely on the click handler. Use `new URLSearchParams(location.search).has('choose')`. Emit the language list as a `data-langs` attribute from the build.

12. **R-12 (low, maintainability): text and values are hard-coded or unescaped, against AGENTS.md rules.**
    - Hard-coded: templates.mjs:245 (`· Dilnara Uzakbayeva` in the root `<title>`), :282 ("404 —"), "DU" monogram (:33,:57,:256), `theme-color` (:105).
    - Not passed through `esc()`: `c.page` in href (:160) and `site.year` (:76).
    - `cards[].page` is a routing slug duplicated in each language file, and the parity check never compares those values.
    - Fix: move these to site.json, wrap everything in `esc()`, and assert that `cards[i].page` is identical across languages.

13. **R-13 (low, SEO/docs): page metadata is incomplete and docs reference missing files.** templates.mjs:87-89; docs/02:24
    - Because `baseUrl` is empty: no canonical link, and the hreflang alternates are relative (`../kk/…`), but search engines expect absolute URLs.
    - Content pages have no `x-default`, `og:url` or `og:image`.
    - docs/02 lists `assets/img/og.svg`, which does not exist. README links `docs/06-agentic-review.md`, `docs/07-launch.md` and `04_Demo.txt`, which do not exist yet.
    - Fix: set `baseUrl` before deploying (see R-01). Remove `og.svg` from the inventory or create it. Create the missing docs or remove the links.

14. **R-14 (low): the no-JS form fallback is weak, and the form collects more than it needs.** templates.mjs:199-201
    - `novalidate` is in the markup, so without JS there is no validation at all.
    - The fallback POSTs raw `name=…&email=…` through a text/plain mailto.
    - `action=""` (when there is no e-mail) is invalid HTML.
    - The visitor's e-mail field is redundant, since their own mail program sends from their address (data minimisation).
    - Fix: drop `novalidate` from the markup and set `form.noValidate = true` in form.js. Omit `action` when there is no e-mail. Consider making the e-mail field optional or removing it.

15. **R-15 (low, tests/process): the documented test command can run against a stale build.** AGENTS.md "Test", tests/content.test.mjs:1-14
    - `node --test tests/*.test.mjs` reads `dist/` without building first; only `npm test` builds.
    - No test catches the disabled contact form (R-01) or the CSP mismatch (R-06).
    - Fix: call `build()` in a `before()` hook, with `process.env.CONTACT_EMAIL` set to a test address. Add tests for "contact enabled in release" and "meta CSP equals header CSP".
