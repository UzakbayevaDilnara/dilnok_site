# T4. Vibe-Coded Implementation and T5. Three-Language Experience

## T4.1 Initial prompt and first usable output

- Exact initial prompt: `docs/ai/01-initial-prompt.md` (it gave the AI the requirements,
  design, the verified personal facts, constraints and acceptance criteria — context engineering
  instead of a vague "make me a portfolio").
- First usable output: Git tag **`v0.1`** (commit "feat: first AI-generated version…").
  It built 20 pages without errors and already had the three languages and the contact form.
- What was wrong with the first output (found by review and tests, fixed in iteration 2):
  README/AGENTS.md missing although the prompt asked for them; navigation wrapped on desktop
  in Kazakh/Russian (D-01); submit click lost after blur validation (D-03); low contrast label (D-04).

## T4.2 Implementation summary

| Part | File(s) | Notes |
|------|---------|-------|
| Semantic HTML | `src/templates.mjs` | `header`, `nav` (labelled), `main#main`, `section` + `aria-labelledby`, `article.card`, `footer`; one `h1` |
| Content (separate from presentation) | `content/kk.json`, `ru.json`, `en.json`, `site.json` | No text in templates or JS |
| CSS | `assets/css/style.css` (≈ 12 KB) | Mobile-first, custom properties, dark theme, reduced-motion support, print styles |
| JavaScript | `lang.js`, `menu.js`, `form.js` (≈ 5 KB total) | Progressive enhancement: every page works without JS |
| Build | `src/build.mjs` | Translation parity check, escaping, size budget, asset copy |
| Hosting config | `public/.htaccess`, `public/robots.txt` | HTTPS, UTF-8, 404, security headers, deny repo files |
| Animations | CSS only | Fade-up of sections, growing bar chart and line on home; disabled with `prefers-reduced-motion` |

## T4.3 Inspection of generated files and dependencies

| Check | Result |
|-------|--------|
| Runtime dependencies | **None** — no npm packages, no CDN, no framework |
| Development tools | Node.js built-ins; Playwright and Mermaid CLI only for tests/diagrams (not shipped) |
| Unused code | Script check: every top-level CSS class selector in `style.css` is used in `src/` or `assets/js/` (0 unused); every icon in `templates.mjs` is used |
| Placeholder text | None (test T13); contact e-mail is configured in `content/site.json` — the form is disabled with a translated notice until it is set |
| Fabricated claims | Checked every sentence against the student's answers; the independent review found two overstated items (role "оқытушы/преподаватель" and sole authorship of the website) — both corrected (R-08, R-09) |
| Exposed secrets | None — `git grep -i -E "password\|secret\|token\|api[_-]?key"` over code (excluding docs) returns no matches |

## T5. Three-language experience

| Requirement | How it is met |
|-------------|--------------|
| Complete kk/ru/en content | Every key exists in all three files; build fails otherwise (T01/T02) |
| Navigation labels, buttons | `nav.*`, `ui.*`, `pages.index.cta*` per language |
| Validation messages | `form.err*` per language, passed to JS through `data-*` attributes (E09) |
| Page metadata | Per-language `<title>`, `<meta name="description">`, `og:locale`, `hreflang` alternates |
| Switch from every page without getting lost | Header switcher (ҚАЗ / РУС / EN) and footer links point to the **same page** in the other language (T06, E02) |
| Consistent structure & terminology | Same sections in the same order; fixed terms: Ақпараттық жүйелер / Информационные системы / Information Systems; ҰБТ / ЕНТ / UNT; ҚБТУ / КБТУ / KBTU; дата-аналитик / аналитик данных / data analyst |
| Page language declared, UTF-8 | `<html lang="kk|ru|en">`, `<meta charset="utf-8">`, `AddDefaultCharset UTF-8` in `.htaccess` (T05) |
| Kazakh characters | ә ғ қ ң ө ұ ү һ і checked in output and rendered with a real font (T11, E17); checked again on the deployed site |
| Translation review | Kazakh and Russian texts were drafted with AI assistance from the student's own Kazakh answers, then checked for terminology consistency by the agentic review (R-items in `docs/06-agentic-review.md`). The student reads every Kazakh and Russian page on the deployed site before submission (launch checklist L-07). |
