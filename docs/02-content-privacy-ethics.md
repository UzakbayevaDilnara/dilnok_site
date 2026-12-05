# T2. Content, Privacy and Ethical Review

## 1. Content inventory (all three languages)

Every text item exists in `content/kk.json`, `content/ru.json` and `content/en.json` under the
same key. The build stops if a key is missing in any language (see `tests/content.test.mjs`).

| Page | Content item | KK | RU | EN | Source / owner |
|------|-------------|----|----|----|----------------|
| Home | Name, one-line intro, career goal, quick links, gratitude note to the teacher | ✔ | ✔ | ✔ | Text by the student (D. Uzakbayeva); Kazakh thank-you text written by the student herself (verbatim); Russian/English translated with AI |
| Education | KBTU, Information Systems, 3rd year, school No. 3 (Aktobe) | ✔ | ✔ | ✔ | Student |
| Portfolio | 4 completed subjects + descriptions; skills; this website as a project | ✔ | ✔ | ✔ | Subject list: student. Descriptions: drafted with AI from typical course topics, **to be checked by the student against the KBTU syllabi** (review R-09) |
| Activities | Hobbies (anime, short-video creation), tutoring informatics for UNT, achievements | ✔ | ✔ | ✔ | Student |
| Plans | Data-analyst goal, motivation (brother's website for the centre), learning steps | ✔ | ✔ | ✔ | Student |
| Contact | Contact form, e-mail, privacy statement | ✔ | ✔ | ✔ | Student |
| All | Navigation, buttons, validation messages, `<title>`, meta description, footer | ✔ | ✔ | ✔ | Student |
| 404 | Error message, links home | ✔ | ✔ | ✔ | Student |

### Non-text assets

| Asset | Type | Source / owner | Licence |
|-------|------|---------------|---------|
| `assets/img/favicon.svg` (initials "DU") | Icon | Created for this project | MIT (project licence) |
| Home page bar-chart / monogram illustration (inline SVG) | Illustration | Created for this project | MIT |
| Inline SVG icons (menu, arrow, mail, torii, cap, book, fan, lantern, envelope, sakura blossom), Fuji/sakura illustration, hanko seal, seigaiha pattern, CSS petals | Icons / illustration | Hand-written for this project | MIT |
| Fonts | — | System fonts only; nothing downloaded | — |
| Photographs, certificates | — | **None published** | — |

No external images, icon packs, fonts, CSS frameworks or JavaScript libraries are used.

## 2. Classification of personal details

| Detail | Classification | Reason |
|--------|---------------|--------|
| First and last name | Public | Needed to identify the site owner |
| University (KBTU), major, year of study | Public | Required content |
| Previous school (school No. 3, Aktobe) | Public | Required content; city level only |
| Completed subjects | Public | Required content (no grades) |
| Hobbies (anime, short videos) | Public | Required content |
| Name of TikTok account | **Omitted** | Not needed; avoids linking a personal social account |
| Tutoring at a UNT preparation centre | Public (generic) | Name and address of the centre **omitted** |
| Brother's role as motivation | Public (generic) | Name **omitted**; no permission sought to name him → he is not identified |
| Contact e-mail (`d_uzakbayeva@kbtu.kz`) | Public | University e-mail, not a personal one; form opens the visitor's own mail program |
| Teacher's first name in the gratitude note ("Жомарт ағай") | Public | Positive note; first name + honorific only, no photo, surname or contacts; the name is already public in course materials |
| Photographs of the student | **Omitted** | Not required; reduces risk |
| Photographs of other people (students, colleagues) | **Omitted** | No permission obtained |
| Grades, GPA, transcripts, certificates | **Omitted** | Forbidden by brief |
| Phone number, home address, IIN, student ID | **Omitted / private** | Forbidden by brief |
| Date of birth, age | **Omitted** | Not needed |

Permission: no information or photograph about another identifiable person is published.
The brother is mentioned only as "my older brother" (no name); the student confirmed on
2026-12-06 that this mention is fine to publish.

## 3. Privacy and ethical risk assessment

| Risk | Description | Control |
|------|------------|---------|
| Oversharing | A personal site invites adding phone, address, workplace, photos. | Classification table above; checklist before each release; nothing in *Omitted* appears in `content/*.json` (checked in review). |
| Copyright | Copying text, photos or templates from the sample sites or the web. | All text written for this site; no third-party assets; design only *inspired* by the reference sites' simplicity. MIT licence for own code. |
| False claims | AI assistants tend to add impressive but untrue achievements ("winner of…", "expert in…"). | Only facts supplied by the student; skills are phrased as "studied" or "learning", not "expert"; review step T7 explicitly checks for fabricated claims. |
| Bias in generated text | Generated text can be generic, overly promotional, or use stereotypes (e.g. about gender in IT). | Text kept factual and in the student's own voice; reviewed in all three languages. |
| Translation errors | Machine-assisted Kazakh can be unnatural or wrong. | Student reviews Kazakh and Russian; key-parity test catches missing strings. |
| Account security | Hosting, GitHub and e-mail accounts could be taken over. | Unique passwords + 2FA on GitHub and e-mail; no passwords or FTP credentials in the repository or submission; `.gitignore` excludes `.env` and FTP configs. |
| Visitor privacy | Tracking scripts or third-party fonts leak visitor data. | No analytics, cookies or third-party requests from the site's code; CSP `default-src 'self'`. The host's mandatory `__test` anti-bot cookie is disclosed in the privacy statement. |

## 4. Contact method

A contact form on the Contact page validates the input and opens the visitor's own e-mail
program with a pre-filled message to a dedicated public study e-mail. No server stores the message,
no phone number or address is shown, and the e-mail address can be changed in one place
(`content/site.json`).
