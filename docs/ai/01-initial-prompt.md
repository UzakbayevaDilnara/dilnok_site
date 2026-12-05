# Initial implementation prompt (exact text)

Tool: Claude (Anthropic) in the Claude app, model Claude Opus 5.5 · Date: 2026-12-06

```text
Build the first version of my personal website from the requirements and design in
docs/01-requirements.md, docs/02-content-privacy-ethics.md and docs/03-design.md.

Context
- Me: Dilnara Uzakbayeva (Дилнара Узакбаева), 3rd-year Information Systems student at KBTU.
- Previous school: school No. 3, Aktobe.
- Completed subjects: Algorithms and Data Structures, Computer Architecture, Databases, Statistics.
- Hobbies: watching anime; filming short videos for my TikTok account and coming up with ideas for them.
- Extracurricular: I work at a centre that prepares school students for the UNT (ҰБТ/ЕНТ) in
  informatics, and I give additional informatics lessons.
- Plans: I want to become a data analyst. My older brother built a website for the centre where
  I work, and it made the work of every employee easier; this motivates me to develop my skills
  and become a qualified data analyst.
- Do NOT invent achievements, skills, certificates, grades or numbers. Do not publish my phone,
  address, student ID, photos or the TikTok account name.

Technical constraints
- Plain HTML/CSS/JS, no frameworks, no CDNs, system fonts; hosting on free InfinityFree (static + .htaccess).
- Build-time generation with Node (no npm dependencies): content/{kk,ru,en}.json + content/site.json
  -> src/templates.mjs + src/build.mjs -> dist/<lang>/<page>.html, root language-choice page, 404.html.
- Pages: index, education, portfolio, activities, plans, contact.
- Kazakh, Russian, English for ALL text: navigation, buttons, validation messages, <title>, meta description.
- Language switcher on every page links to the same page in the other language; remember choice in localStorage.
- Semantic HTML, one h1 per page, skip link, visible focus, aria-current, labelled form fields,
  mobile menu button with aria-expanded, prefers-reduced-motion respected, subtle animations.
- Contact form: validate name, e-mail, message with messages in the page language; when valid,
  open a mailto: link; nothing is sent to a server. Short privacy statement on the contact page.
- Security: CSP meta (default-src 'self'), escape all text in templates, no inline scripts,
  .htaccess with HTTPS redirect, UTF-8, 404 and security headers.
- Also produce README.md, AGENTS.md and an MIT LICENSE.

Acceptance criteria: AC-01 … AC-14 in docs/01-requirements.md.
```
