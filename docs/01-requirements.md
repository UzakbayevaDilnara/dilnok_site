# T1. Requirements Baseline and Agile Plan

Project: **Vibe-Coded Personal Website — Dilnara Uzakbayeva**
Course: Software Engineering, TSIS #01 (KBTU)
Version: 1.0 · Status: baseline approved for implementation

## 1. Vision

A small, truthful, trilingual (Kazakh, Russian, English) personal website that presents
Dilnara Uzakbayeva as a 3rd-year Information Systems student at KBTU who is preparing for a
career in data analytics, and that is built through a documented, traceable engineering process.

## 2. Target audience and user goals

| ID | Audience | Goal |
|----|----------|------|
| A-1 | Course teacher / teaching assistants | Verify required content, languages, quality and engineering evidence |
| A-2 | Potential internship employers (data / analytics) | Understand education, skills, motivation and how to make contact |
| A-3 | Students and parents of the UNT preparation centre | Learn who the informatics tutor is |
| A-4 | Classmates, friends, family | Read about studies, interests and plans in their preferred language |

## 3. Scope

**In scope:** 6 content pages × 3 languages (Home, Education, Portfolio, Activities, Plans,
Contact & Privacy), a language-selection entry page, a custom 404 page, a client-side validated
contact form that opens the visitor's own mail program, static hosting on InfinityFree with HTTPS.

**Exclusions (explicitly out of scope):** authentication / private area (optional in the brief;
not implemented, so no cosmetic login exists), database, server-side form processing,
analytics/tracking, comments, CMS, paid hosting or domain, publication of photos of the student
or any other person, grades, documents, phone number, home address, student ID.

## 4. Constraints

- C-1: Free InfinityFree hosting and free subdomain only; no purchases (hosting, domain, AI subscription).
- C-2: InfinityFree free plan: static files + PHP, no outgoing `mail()` delivery guaranteed, file-count and hit limits.
- C-3: Individual work; deadline 06 Dec 2026 23:59.
- C-4: Content must be truthful and provided/approved by the student.
- C-5: Every page and message must exist in Kazakh, Russian and English.

## 5. Risks

| ID | Risk | Likelihood | Impact | Mitigation |
|----|------|-----------|--------|-----------|
| R-1 | AI invents achievements or skills (fabricated claims) | High | High | All facts come from the student's own answers; content review checklist (T2) |
| R-2 | Poor-quality machine translation in Kazakh | Medium | High | One reviewed source file per language; student reviews Kazakh text |
| R-3 | Oversharing personal data | Medium | High | Public/private/omitted classification (T2) |
| R-4 | Missing HTTPS / mixed content on free host | Medium | Medium | `.htaccess` redirect, only relative/HTTPS URLs, deployed-site test |
| R-5 | Tight deadline | High | High | Static architecture, MVP first, two short iterations |
| R-6 | Translations drift out of sync | Medium | Medium | Build fails if a key is missing in any language (automated test) |

## 6. Functional requirements

| ID | Requirement | Priority |
|----|------------|----------|
| FR-01 | The site shall provide a Home page with a short introduction and a clearly visible language selector. | Must |
| FR-02 | The site shall provide an Education page describing KBTU, the major (Information Systems, 3rd year) and the previous school. | Must |
| FR-03 | The site shall provide a Portfolio page listing completed subjects with accurate descriptions and the skills / projects evidence. | Must |
| FR-04 | The site shall provide an Activities page with hobbies, achievements and extracurricular activities (tutoring). | Must |
| FR-05 | The site shall provide a Plans page describing future study and career plans (data analytics) and the motivation. | Must |
| FR-06 | The site shall provide a Contact page with a contact method and a short privacy statement. | Must |
| FR-07 | Every page shall be available in Kazakh, Russian and English, and the visitor shall be able to switch language from every page while staying on the same page. | Must |
| FR-08 | The site shall remember the visitor's chosen language and use it on the entry page on later visits; without a saved choice it shall offer the three languages. | Should |
| FR-09 | The contact form shall validate name, e-mail and message in the visitor's language and, when valid, open the visitor's mail program with a pre-filled message. | Must |
| FR-10 | The site shall show a custom, trilingual 404 page with links back to the home pages. | Should |
| FR-11 | The primary navigation shall be present on every page and indicate the current page. | Must |
| FR-12 | The Home page shall contain a "gratitude corner" with a thank-you note to the course teacher in all three languages (added at the student's request after prototype review). | Could |

## 7. Non-functional requirements

| ID | Category | Requirement | Measure |
|----|----------|------------|---------|
| NFR-01 | Responsiveness | Layout works without horizontal scrolling from 320 px to 1920 px wide. | Automated check at 360, 768, 1280 px |
| NFR-02 | Usability | Any page is reachable from any other page in ≤ 2 clicks; the language switcher is visible without scrolling. | Manual test + link crawl |
| NFR-03 | Accessibility | WCAG 2.1 AA essentials: correct `lang`, one `h1`, skip link, keyboard focus visible, alt text, labelled form fields, contrast ≥ 4.5:1. | Automated checks + manual keyboard test |
| NFR-04 | Privacy | No cookies, analytics or third-party requests; only the language choice is stored in `localStorage`; no grades, phone, address or IDs. | Network request audit |
| NFR-05 | Security | HTTPS enforced; Content-Security-Policy restricts scripts to same origin; no secrets in the repository; user input is never inserted as HTML. | Header/CSP test, repository scan |
| NFR-06 | Performance | Each page < 100 KB total transfer, no external fonts/frameworks; loads in < 2 s on a 4G connection. | Size check in build |
| NFR-07 | Maintainability | All text lives in one content file per language; pages are generated from shared templates; README and AGENTS.md document commands and conventions. | Code review |
| NFR-08 | Internationalisation | UTF-8 everywhere; Kazakh-specific letters (ә, ғ, қ, ң, ө, ұ, ү, һ, і) render correctly; translation key sets are identical across languages. | Automated key-parity test, visual check |
| NFR-09 | Dependability | Pages remain readable if JavaScript is disabled; source is backed up in a remote Git repository and a release archive. | Manual test with JS disabled |

## 8. User stories and acceptance criteria

**US-01 — Choose my language.** As a visitor, I want to read the site in Kazakh, Russian or English so that I fully understand it.
- AC-01: *Given* I open the site root for the first time, *when* the page loads, *then* I see three clearly labelled language options.
- AC-02: *Given* I am on any page in one language, *when* I select another language in the header, *then* the same page opens in the selected language and `<html lang>` changes accordingly.
- AC-03: *Given* I chose a language earlier, *when* I open the site root again, *then* I am taken to the home page in that language.

**US-02 — Understand who she is.** As an employer, I want a short introduction on the home page so that I understand the person in under 30 seconds.
- AC-04: *Given* I open the home page, *when* it loads, *then* I see the name, "3rd-year Information Systems student at KBTU" and the career goal above the fold on desktop.

**US-03 — See education and subjects.** As a teacher, I want to see the university, major, school and completed subjects so that I can check the required content.
- AC-05: *Given* I open Education, *then* KBTU, the major, the year and the previous school are shown.
- AC-06: *Given* I open Portfolio, *then* at least four completed subjects are listed, each with a one-sentence accurate description.

**US-04 — Learn about interests and activities.** As a visitor, I want to read about hobbies and extracurricular work so that I know her beyond grades.
- AC-07: *Given* I open Activities, *then* hobbies, the tutoring work and achievements are shown in separate sections.

**US-05 — Contact safely.** As an employer, I want to send a message without the site exposing personal data.
- AC-08: *Given* I submit the contact form with an empty or invalid field, *when* I press Send, *then* an error message in the current language appears next to that field and focus moves to the first invalid field.
- AC-09: *Given* all fields are valid, *when* I press Send, *then* my mail program opens with the subject and message pre-filled and no data is sent to any server.
- AC-10: *Given* I open Contact, *then* a privacy statement explains what is and is not collected.

**US-06 — Use it on my phone.** As a mobile user, I want the site to fit my screen so that I can read it without zooming.
- AC-11: *Given* a 360 px wide screen, *when* any page loads, *then* there is no horizontal scroll and the menu is reachable through a menu button.

**US-07 — Navigate with keyboard / screen reader.** As a keyboard or screen-reader user, I want accessible navigation.
- AC-12: *Given* I press Tab on page load, *then* the first focusable element is a visible "Skip to content" link, and all interactive elements show a focus outline.
- AC-13: *Given* any image, *then* it has an appropriate `alt` attribute; *given* any page, *then* it has exactly one `h1` and a unique `<title>`.

**US-08 — Wrong address.** As a visitor who mistyped a URL, I want a helpful page.
- AC-14: *Given* a non-existent URL, *then* a trilingual 404 page with links to the three home pages is shown.

**US-09 — Say thank you.** As the site owner, I want a small corner on the home page to thank my teacher.
- AC-15: *Given* I open the Home page in any language, *then* a gratitude note to Zhomart agai is shown in that language, styled as a Japanese *ema* plaque, with a heading.

## 9. Prioritised backlog and iterations

| Rank | Item | Linked | Iteration | Estimate |
|------|------|--------|-----------|----------|
| 1 | Content collection + privacy classification | T2, FR-02…06 | 1 | 1 h |
| 2 | Static generator, shared layout, navigation, language switcher | FR-07, FR-11, NFR-07 | 1 | 2 h |
| 3 | All six pages in three languages | FR-01…06, US-02…04 | 1 | 2 h |
| 4 | Responsive CSS + mobile menu | NFR-01, US-06 | 1 | 1 h |
| 5 | Contact form with trilingual validation | FR-09, US-05 | 1 | 1 h |
| 6 | Language memory on entry page, 404 page | FR-08, FR-10 | 2 | 0.5 h |
| 7 | Accessibility pass (skip link, focus, contrast, reduced motion) | NFR-03, US-07 | 2 | 1 h |
| 8 | Security headers, HTTPS redirect, CSP | NFR-05 | 2 | 0.5 h |
| 9 | Automated tests + manual user test | T6 | 2 | 1.5 h |
| 10 | Agentic review and corrections | T7 | 2 | 1 h |
| 11 | Deployment to InfinityFree + launch checks | T8 | 2 | 1 h |

**Iteration 1 (MVP):** items 1–5 — tag `v0.1` (first usable AI output) → `v0.2`.
**Iteration 2 (Quality & launch):** items 6–11 — tag `v1.0`.

## 10. Supervision checkpoint log

| Checkpoint | Planned content | What changed afterwards (own review at the checkpoint) |
|-----------|-----------------|-------------------------|
| #01 Requirements | Scope, public/private content, stories, backlog | Authentication moved to exclusions (optional; a cosmetic login would earn no credit). Phone and student ID classified as *omitted*. |
| #02 Design | Sitemap, wireframes, UML, multilingual plan | Changed from runtime JS translation to build-time static pages per language (works without JS, correct `lang` and metadata). |
| #03 Prototype | First local version | Added separate Activities page; contact switched from PHP `mail()` (unreliable on free host) to `mailto:`. **After seeing the prototype I rejected the first visual design (too plain) and asked for a cute Japanese theme with sakura animation, soft colours and unique icons → iteration 2 redesign (DD-5).** |
| #04 Quality | Tests, defects, agentic review | See `docs/05-testing.md` and `docs/06-agentic-review.md`. After the prototype review I also asked for a gratitude corner for my teacher (FR-12, US-09). |
| #05 Launch | Public URL, evidence, demo | Site published at https://dilnara-uzakbayeva.free.nf; File Manager FTP error solved (see `docs/07-launch.md`); manual test with another person: no defects. |

> Teacher comments received at each checkpoint should be added to this table by the student.
