# T7. Agentic Code Review

## 1. How the review was run

- **Reviewer:** a separate Claude agent (general-purpose sub-agent, Claude Opus 5.5) started with
  no access to the implementation conversation — only the repository.
- **Prompt (exact):** see `03_AI_Evidence.pdf`, exchange X9. It asked for a review against
  FR/NFR/AC, security, accessibility (WCAG 2.1 AA), maintainability and content quality
  (fabricated claims, translation consistency, privacy), read-only, 8–15 findings with
  severity, location, evidence and fix.
- **Output:** 15 findings (R-01 … R-15): 2 high, 7 medium, 6 low.
- **Verification rule:** no finding was accepted on the agent's word. Each one was reproduced by
  reading the cited code, by a calculation, or by a new automated test that failed on the old code
  and passes after the fix.

## 2. Findings and decisions

| ID | Sev. | Finding (short) | Own verification | Decision |
|----|------|-----------------|------------------|----------|
| R-01 | high | `contactEmail` empty → contact form disabled in the build; tests still pass | Confirmed in `site.json` and generated HTML (`disabled`) | **Accepted.** `--release` build fails without e-mail; tests T15, T17 |
| R-02 | high | InfinityFree sets `__test` cookie, needs JS → "no cookies" claim false on the host | Confirmed in InfinityFree forum (I had found this independently just before) | **Accepted.** Privacy text in 3 languages, NFR-09 limitation documented |
| R-03 | med | Long Cyrillic message → mailto URL ≈ 12 000 chars, mail apps truncate | Calculated: 1 Cyrillic letter ≈ 6 encoded chars | **Corrected** (see §3) |
| R-04 | med | Input borders 1.3:1 (< 3:1, WCAG 1.4.11); focus halo 1.17:1 with `outline:none` | Recomputed contrast: 1.31:1 | **Accepted.** `--field-border` 3.6:1, global focus outline; test E20 |
| R-05 | med | Open mobile menu + sticky header taller than a landscape screen; last link never visible | Reproduced at 640×360 (test E18 failed on old code) | **Accepted.** Header not sticky below 1024 px, `scroll-padding-top`; E18 passes |
| R-06 | med | Two CSPs (meta and .htaccess) already differ | Confirmed: `font-src` / `frame-ancestors` mismatch | **Accepted.** One constant in `templates.mjs`, written into `.htaccess` at build; HSTS added; test T16 |
| R-07 | med | Kazakh sentence about the brother ambiguous ("my brother and I work"), tense mixed | Read it again — agreed | **Accepted.** Sentence rewritten |
| R-08 | med | kk "оқытушы" / ru "преподаватель" overstate the tutoring role; "Оқу жылы" wrong term; awkward ru subtitle | Agreed — it is tutoring at a UNT centre | **Accepted.** "репетитор", "Курс: 3", new ru subtitle |
| R-09 | med | Achievements padded; "designed and built this website" hides AI help; subject descriptions not checked against syllabi | Agreed on authorship; descriptions are generic | **Corrected** (see §3) |
| R-10 | low | Too many region landmarks; per-field live regions; whole-card links have long names | Confirmed in markup | **Partly accepted:** landmarks and per-field `aria-live` removed. **Rejected:** card-link restructuring (see §4) |
| R-11 | low | Visiting a shared `/en/` link overwrote saved language; `indexOf('choose')` too loose | Confirmed in `lang.js` line 31 | **Accepted.** Save only on click; `URLSearchParams`; test E03 extended |
| R-12 | low | Some values not escaped; hard-coded name in root title; card slugs not parity-checked | Confirmed | **Accepted.** `esc()` everywhere, slug check in build |
| R-13 | low | `og.svg` listed but missing; relative hreflang without `baseUrl` | Confirmed | **Accepted** for the inventory fix; `baseUrl` set at deployment |
| R-14 | low | No-JS form has no validation (`novalidate` in markup), empty `action`, visitor e-mail field redundant | Confirmed | **Accepted:** `noValidate` set by JS, `action` omitted when empty. **Rejected:** removing the e-mail field (see §4) |
| R-15 | low | Test command could run on a stale build | Confirmed | **Accepted.** Tests build first in a `before()` hook |

## 3. Corrected suggestions (accepted with a different solution)

**R-03 — mailto length.** The agent suggested lowering `maxlength` to about 500 characters.
That would make English and Kazakh messages unnecessarily short, and the real limit depends on
the encoded URL length, not the character count. **My correction:** `maxlength` 1000, plus a check
of the final URL length (> 1800 characters) that shows a translated message asking the visitor to
shorten the text or write directly to the shown address. Evidence: test E19 (900 Cyrillic letters
→ notice shown, no broken mailto).

**R-09 — achievements.** The agent suggested renaming the section to "What I'm proud of". I kept
the required heading *Achievements* (the brief asks for achievements explicitly) but changed the
claim to "…with the help of an AI coding assistant" in all three languages, and marked the subject
descriptions for a syllabus check by me before submission (`docs/02`).

## 4. Rejected suggestions

**R-10 (part) — make only the card title a link.** Rejected. On phones the whole card is a large,
easy touch target, which supports NFR-01/NFR-02; each card has only one link, so there is no
duplicate-link problem; and the accessible name (title + one sentence + "Read more") is still
short and meaningful. Evidence: mobile screenshots and E07b (target reached in ≤ 2 taps).

**R-14 (part) — remove the visitor's e-mail field.** Rejected. Many visitors use web mail
(e.g. Gmail in the browser) for which `mailto:` is not configured; then they copy the message
manually, and the reply address inside the message body is the only guaranteed way to answer.
The field is validated and never stored, so the privacy cost is minimal.

## 5. Result

All findings were addressed or answered with reasons. After the fixes: 17/17 static tests and
22/22 browser tests pass (`docs/evidence/e2e-results.json`).
