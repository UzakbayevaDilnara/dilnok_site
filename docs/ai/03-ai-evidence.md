# 03_AI_Evidence — Uzakbayeva Dilnara

**Course:** Software Engineering — TSIS #01 · **Date:** 6 December 2026 (Asia/Qyzylorda)
**Vibe coding platform / AI tool:** Claude (Anthropic), claude.ai app — model **Claude Opus 5.5**
**Independent reviewer:** separate Claude agent (general-purpose sub-agent, same model), with no access to the conversation
**Repository:** GitHub — https://github.com/UzakbayevaDilnara/dilnok_site · **Public URL:** https://dilnara-uzakbayeva.free.nf · **Subscription bought:** none

This file preserves the exact prompts and the complete responses of the meaningful AI exchanges of
the project, in chronological order, with my evaluation of each. Prompts were written in Kazakh /
Russian (my own words, unedited, including typos). Where the AI's "response" was code or files
rather than chat text, the complete output is identified by its Git commit, and the visible chat
response is quoted in full.

| # | Phase | Covered requirement of T7 |
|---|-------|--------------------------|
| X1 | Understanding the brief | planning |
| X2 | Collecting my facts, choosing the stack | planning |
| X3 | First implementation from requirements and design | implementation |
| X4 | Running automated tests, first failures | testing |
| X5 | Investigating two failures | debugging |
| X6 | Applying fixes without breaking behaviour | refactoring |
| X7 | Independent agentic code review | review |
| X8 | Redesign after prototype review | implementation / refactoring |
| X9 | Stronger sakura animation | implementation |
| X10 | Gratitude corner with my own text | implementation |
| X11 | Seeing the working site before deployment | testing / review |
| X12 | Deployment to InfinityFree | deployment / debugging |

---

## X1 — Understanding the brief (planning)

**Prompt (exact):** *[attached: Lesson_14_-_Software_Engineering_-_TSIS_01.pdf]* `тапсырмамен толык таныс`

**Response (complete):**

> Тапсырманы толық оқып шықтым. **Дедлайн бүгін, 6 желтоқсан 23:59:59.** Қазір 02:45, яғни шамамен 21 сағат қалды.
>
> **Мақсаты:** өз жеке сайтыңызды vibe-coding арқылы жасап, InfinityFree-ге жариялау. Талаптардан бастап іске қосуға дейінгі әр қадамның инженерлік дәлелі болуы керек.
>
> **Сайтқа қойылатын негізгі талаптар:** Қазақ, орыс және ағылшын тілдері толық болуы керек; тілді кез келген беттен ауыстыруға болуы керек, сайт UTF-8 болуы және `lang` атрибуты дұрыс қойылуы керек. Сайт десктопта да, мобильдіде де жұмыс істеуі және HTTPS арқылы ашылуы керек. Хостинг тек InfinityFree, тегін субдомен арқылы; хостинг пен доменді сатып алмаңыз. Мазмұны: басты бет мен тіл таңдағыш, білім (KBTU, мамандық, мектеп), өткен пәндер, хоббилер, жетістіктер, сабақтан тыс іс-шаралар, жобалар, болашақ жоспарлар, байланыс және құпиялылық туралы мәлімдеме. Телефон, үй мекенжайы, бағалар және жеке құжаттар жарияланбайды. Авторизация міндетті емес; қоссаңыз, шынымен қорғайтын болуы керек. Жеке жұмыс: бір-біріне ұқсас сайттар болса, екі автор да курстан құлайды.
>
> **8 тапсырма:** 1) Талаптар: кемінде 8 FR, 6 NFR, Given/When/Then форматындағы 6 user story, ID-лер, backlog, 2 итерация. 2) Мазмұн және этика. 3) Дизайн: sitemap, wireframe, 2 диаграмма (PlantUML/Mermaid), 2 дизайн шешімі. 4) Код: алғашқы промпт пен нәтижені сақтау, репозиторий, README.md, AGENTS.md. 5) Үш тіл. 6) Тестілеу: traceability, кемінде 12 тест, басқа адаммен тестілеу, қауіпсіздік. 7) AI workflow: кемінде 6 диалог, агенттік шолу (3 қабылданған, 1 түзетілген, 1 қабылданбаған). 8) Іске қосу: тег, URL, commit ID, скриншоттар, 400–600 сөздік рефлексия.
>
> **Тапсырылатын 4 файл:** `01_Report.pdf`, `02_Source` (репозиторий сілтемесі), `03_AI_Evidence.pdf`, `04_Demo.txt`. **Жіберу жолы:** kibo.kz.contact.01@gmail.com, тақырыбы `Software Engineering - TSIS #01 - Тегі Аты`; z.aldamuratov@kbtu.kz-ке жібермеңіз. Формат дұрыс болмаса, жұмыс қабылданбайды.
>
> Уақыт аз болғандықтан, кез келген бөлігіне қазір көмектесе аламын. Айтыңызшы, неден бастаймыз және қазір не дайын?

*(Formatting condensed from bullet lists; wording unchanged.)*

**My evaluation:** Accurate — I checked it against slides 17–54 of the PDF. The most useful part was
seeing that the deadline was the same day, which made me choose a simple static architecture.

---

## X2 — Collecting my facts and choosing the stack (planning)

**Prompt (exact):** `нөлден бастайық`

**Response (complete):** "Жоба нөлден басталады. Сайттағы мәліметтер шын болуы керек, сондықтан алдымен
өзіңіз туралы деректерді сұраймын…" followed by four questions in a form:
(1) full name in Latin and Cyrillic, KBTU major, year, previous school;
(2) completed subjects, hobbies, achievements, extracurricular activities;
(3) projects or skills, future plans, public contact;
(4) technology: *HTML/CSS/JS (Recommended)* or *PHP + HTML/CSS*.

**My answers (exact):**
1. `Узакбаева Дилнара Uzakbayeva Dilnara 3 course IS #3 Ақтөбе қаласы`
2. `Algorithms and Data Structures Computer Architecture Databases Statistics, Хобби аниме қарау, тикток аккаунтқа арналған видеолар түсіру оларға идея табу, сабақтан тыс жұмыс жасаймын информатика пәні бойынша оқушыларды ҰБТ дайындайтын орталықта, қосымша сабақтар өтемін информатика бойынша`
3. `Болашақта датааналитик болғым келеді, себебі ағам мен жұмыс жасайтын орталықтың сайтын жасаған болатын ал ол қазір барлық қызметкердің жұмысын жеңілдетті, ол кісі маған мотивация алдағы уақытта скиллдарды дамытып мен білікті білім дата аналитигы болғым келеді`
4. `HTML/CSS/JS (Recommended)`

**My evaluation:** Good practice: the AI asked for facts instead of inventing a biography, which
directly prevents fabricated claims (risk R-1). Later I added my KBTU e-mail and the repository
link, and confirmed that my brother may be mentioned without his name.

---

## X3 — First implementation (implementation)

**Prompt (exact):** the full text is in the repository: `docs/ai/01-initial-prompt.md` (it lists my
facts, the "do not invent" rules, the technical constraints, the file structure and acceptance
criteria AC-01…AC-14). Before it, the AI produced the requirements, privacy review and design
documents (commits `42c737c`, `a18bd50`).

**Response (complete output):** Git commit `2bc5d66`, tag **`v0.1`** — static generator
(`src/build.mjs`, `src/templates.mjs`), content files for kk/ru/en, CSS, three small scripts,
`.htaccess`. Build output: `Built 20 pages. Largest page + assets: 25.8 KB`, plus a warning that the
contact e-mail was still empty.

**My evaluation:** The first version already worked in three languages. Problems: README.md and
AGENTS.md were missing although the prompt asked for them (added in `dffe692`); the other defects
were found by tests (X4).

---

## X4 — Automated testing (testing)

**Prompt (task given to the AI):** write and run static tests and Playwright browser tests that
cover the acceptance criteria (navigation, language switching, responsive layout, links, forms,
accessibility, error handling).

**Response (complete test output of the first browser run):**

```
PASS E01 First visit shows three labelled language options
PASS E02 Header switcher opens the same page in the other language, html lang changes
PASS E03 Returning visitor is redirected from root to saved language (ru)
PASS E03b Root with ?choose still lets visitor pick a language
PASS E04 Name, study programme and goal visible above the fold (1280x800)
FAIL E05 Desktop navigation fits in a single row (900, 1024, 1280 px) — kk@900px: 2 rows; ru@900px: 2 rows; kk@1280px: 2 rows; ru@1280px: 2 rows
PASS E06 No horizontal scrolling at 320/360/768/1280/1920 px on all 19 pages
PASS E07 Mobile menu: hidden by default, opens with button (aria-expanded), Escape closes
PASS E07b Mobile visitor reaches Plans via menu (≤ 2 clicks)
FAIL E08 First Tab focuses visible "skip to content" link with focus outline; Enter moves to main
FAIL E09 Invalid form shows translated errors next to fields and focuses first invalid field (kk/ru/en)
PASS E10 Valid form opens mailto: with encoded subject/body; no HTTP request is sent
PASS E11 Contact page shows privacy statement (4 points)
PASS E12 Unknown URL returns 404 status and trilingual page with links home — status 404
PASS E13 All 18 pages: one h1, images have alt, decorative SVG hidden, inputs labelled, lang set
FAIL E14 Text colour contrast ≥ 4.5:1 on all pages (light and dark theme) — lowest 1.31:1
PASS E15 No console errors/CSP violations and no third-party requests on 19 pages
PASS E16 Without JavaScript: content and navigation visible, language links work
PASS E17 Kazakh letters ә ғ қ ң ө ұ ү һ і render with a font glyph
15/19 passed
```

The static tests first had two failures (T05 duplicate title, T10 privacy regex), both test defects.

**My evaluation:** Very useful: the menu wrapping in Kazakh and Russian (D-01) is a real problem that
I did not see in English. But not every red result is a site bug: some failures were mistakes in the
tests themselves (D-02, D-05, D-06, D-07), so each one had to be investigated.

---

## X5 — Debugging two failures (debugging)

**Prompt (task):** find out why E08 (skip link) and E09 (form errors) fail.

**Response (complete diagnostic output):**

```
skip-link {'x': 12, 'y': -6.609375, 'width': 249.4375, 'height': 48.046875} solid
http://127.0.0.1:8098/ru/portfolio.html#main
```

Diagnosis given: (1) E08 — the skip link slides in with a 0.15 s transition, and the test measured
it too early: a **test timing defect**, not a site bug. (2) E09 — after typing an invalid e-mail
and clicking *Send*, the error message shown on `blur` pushed the button down during the click, so
the click missed it: a **real site bug** (D-03). (3) E14 — 1.31:1 came from the test misreading
`color(srgb …)` values; after fixing the parser, one real problem remained: the "Сәлем, мен —"
label at 4.22:1 (D-04).

**My evaluation:** Correct. I confirmed D-03 by reproducing it myself; it would have confused real
visitors.

---

## X6 — Fixes without breaking behaviour (refactoring)

**Prompt (task):** fix D-01, D-03, D-04 so that the text size does not shrink and all tests stay green.

**Response (complete output):** commit `6d0e4e4`:
- desktop menu from 1024 px, `white-space: nowrap`, subtitle hidden below 1200 px (D-01);
- form errors appear only after the first submit attempt, then update live (D-03);
- `--warm` colour `#b8502f` → darker, contrast 5.56:1 (D-04).

Re-run: `19/19 passed`, static tests `14/14`.

**My evaluation:** Accepted. Each fix is small and linked to a failing test that now passes.

---

## X7 — Independent agentic code review (review)

**Prompt (exact):**

```
You are an independent code reviewer. Review the repository at /home/claude/dilnara-site (a trilingual kk/ru/en static personal website for a KBTU student, built by a Node script src/build.mjs from content/*.json and src/templates.mjs, with assets/js/{lang,menu,form}.js, assets/css/style.css, public/.htaccess for InfinityFree hosting). Read docs/01-requirements.md (FR/NFR/AC IDs), AGENTS.md and the code. You may run `node src/build.mjs`, `node --test tests/*.test.mjs` and inspect dist/. Do NOT modify any files.

Review against: (1) requirements FR-01..FR-11, NFR-01..NFR-09, AC-01..AC-14; (2) security (XSS, CSP, .htaccess correctness on Apache/InfinityFree, mailto handling, open redirects in lang.js); (3) accessibility (WCAG 2.1 AA: landmarks, headings, focus, aria usage, language markup); (4) maintainability; (5) content quality: fabricated/overstated claims, translation consistency between kk/ru/en (you can read Kazakh and Russian), privacy leaks.

Return a numbered list of 8–15 concrete findings. For each: ID (R-01...), severity (high/medium/low), file:line, the problem, evidence (what you saw), and a specific suggested fix. Include both real problems and any suggestions you think are improvements, even debatable ones. Be concise; no preamble.
```

**Response (complete):**

<div class="resp">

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


</div>

**My evaluation:** The most valuable exchange. It found real problems the tests missed: the contact
form disabled in the build (R-01), an overstated role ("оқытушы" instead of "репетитор", R-08),
the website claimed as fully my own work without mentioning AI (R-09), and the hosting cookie (R-02).
I verified every finding myself and recorded the decisions in `docs/06-agentic-review.md`:
**accepted** e.g. R-01, R-04, R-05, R-06, R-07, R-08, R-11; **corrected** R-03 (URL-length check
instead of 500-character limit) and R-09 (kept the *Achievements* heading required by the brief);
**rejected** R-10 card-link restructuring (whole card is a better touch target) and R-14 removing the
e-mail field (needed when the visitor uses web mail).

---

## X8 — Redesign after prototype review (implementation)

**Prompt (exact):** `тура тур дизайн унаймайды маган`

**Response (complete):** "Жарайды, тоқтаттым, ештеңе жүктелген жоқ. Дизайнды қалауыңызша қайта
жасаймын. Мазмұн, тесттер мен құжаттар өзгермейді, тек сыртқы көрінісі өзгереді." + a form asking
for style, colours and what I disliked.

**My answer (exact):** `сделай сайт с анимацией сакуры в тематике япония милое нежными цветами а иконки тоже ерекше жаса`

**Response (complete output):** commit `aabcf54` — sakura theme: falling petals (CSS only), home
illustration with moon, Mt Fuji, blooming sakura branch and a hanko seal "DU", six hand-drawn icons
(torii, graduation cap, open book, uchiwa fan, paper lantern, envelope), seigaiha wave pattern,
"night sakura" dark theme. The redesign broke three checks, which the AI fixed before showing it to
me: decorative SVG without `aria-hidden` (E13), gradient heading text that the contrast test could
not verify (E14), white "DU" on light red in dark mode at 2.51:1 (E14). Final: `22/22 passed`.

**My evaluation:** This is my design choice — the first version was correct but too plain for me.
Tests caught accessibility regressions caused by the redesign. Recorded as design decision DD-5.

---

## X9 — Stronger sakura animation (implementation)

**Prompt (exact):** `фонга анимация коса аласын ба лепестки сакуры`

**Response (complete, chat text):** "Жапырақтар қазір де бар, бірақ олар кішкентай әрі бозғылт
болғандықтан скриншотта байқалмайды. Оларды көбейтіп, үлкейтіп, жарқынырақ етемін. Желде
шайқалатындай «бұралу» эффектісін қосамын, бірнеше жапырақты мәтін үстінен де ұшатын етемін.
Нәтижесін анимациялық GIF ретінде көрсетемін." → commit `2570967`: 40 petals behind the content
(20 on phones), 6 in front, 3D flutter, two GIF previews; tests `22/22`, page weight 54 KB.

**My evaluation:** Accepted after watching the GIFs. Petals in front have `pointer-events: none`
so they never block clicks, and they disappear for users with "reduce motion".

---

## X10 — Gratitude corner (implementation)

**Prompt (exact):** `можешь еще добавить какой то уголок я хочу там оставить свою благодарность своему преподавателю Жомарт агай`

**Response:** a "Gratitude corner" on the home page styled as a Japanese *ema* wooden plaque, with a
draft text in three languages and the advice: "Өз сөзіңізбен жазғыңыз келсе, кез келген тілде
жіберіңіз, ауыстырып қоямын. Шын жүректен жазылған алғыс әлдеқайда жылы оқылады." (commit `5fac262`,
new requirement FR-12, US-09, AC-15, test T18).

**My follow-up (exact):** I sent my own Kazakh text, starting with
`Жомарт ағай, сізге ерекше алғыс айтқым келеді! 🥹❤️` (full text on the home page).

**Response:** commit `70130b1` — my Kazakh text published verbatim, Russian and English
translations made by the AI. A test then found horizontal scrolling on 320–360 px phones caused by
the swinging plaque (E06) — fixed with `overflow-x: clip`.

**My evaluation:** I replaced the AI draft with my own words — the note is personal and should be
mine. I read the Russian and English translations myself before submission.

---

## X11 — Seeing the working site (testing / review)

**Prompt (exact):** `рақмет енді сайтты реализация турынде коргым келеді калай жасап турганын вмзуально`

**Response:** the built site (25 files) published as a private interactive preview page, with a list
of what to try (language memory, switching, mobile menu, form errors, gratitude corner).

**My answer (exact):** `маған ұнады енді не істеу керек`

**My evaluation:** Seeing the real pages helped me approve the design before deploying to InfinityFree.

---

## X12 — Deployment to InfinityFree (deployment / debugging)

**Prompt (exact):** `кате деп кешеден беры салынбай тур сен салып бершы`

**Response (summary of the complete actions, with my consent at each sign-in):** I signed in to
InfinityFree myself in the Claude browser. The AI opened the File Manager and read its network
response: `{"success":false,"error":"FTP login failed"}`. Following an InfinityFree forum
recommendation, it opened the hosting Control Panel once, after which the File Manager listed
`htdocs/`. It uploaded `release/site-release-v1.0.zip` from the GitHub repository with
**Upload → Zip & Extract**, deleted the placeholder `index2.html`, and ran 11 checks on
https://dilnara-uzakbayeva.free.nf (HTTPS, http→https redirect, 18 pages, language switch and
memory, 404 status, contact address, cookies) — all PASS (`docs/evidence/deployed-checks.json`).

**My evaluation:** This solved the error I had been stuck on. The root page first still showed the
placeholder — it was only my browser's cache, confirmed by a fresh request.

---

## Summary of AI use

- **What AI did well:** turning the brief into a plan; requirements and diagrams; writing the
  generator, CSS and tests; finding bugs through tests; an independent review that found issues
  the tests missed.
- **What I had to verify or change:** every personal fact (I supplied them); the overstated tutoring
  role and authorship claim; my own gratitude text; the subject descriptions (checked against my
  courses); the final look of the site (my redesign request).
- **Verification sources:** the assignment PDF, automated test results (`docs/evidence/`),
  screenshots, the InfinityFree forum (hosting cookie), and my own reading of all Kazakh and Russian pages.
