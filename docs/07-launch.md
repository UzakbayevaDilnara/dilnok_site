# T8. Deployment and Launch

## 1. Deployment steps (InfinityFree, free plan)

1. Sign up at infinityfree.com (free plan, no payment details).
2. *Create Account* → choose a **free subdomain** (e.g. `dilnara-uzakbayeva.free.nf`).
3. Control panel → **Free SSL Certificates** → issue a certificate for the subdomain
   and wait until its status is *Active*.
4. Locally: `node src/build.mjs` (with the e-mail set in `content/site.json`),
   then `node --test tests/*.test.mjs` and `python3 tests/e2e.py`.
5. Control panel → **Online File Manager** → `htdocs/` → delete the default `index2.html`
   → upload the **contents** of `dist/` (`index.html`, `404.html`, `.htaccess`, `robots.txt`, `kk/`, `ru/`, `en/`, `assets/`).
   Alternative: FTP with FileZilla (host, user and password from *FTP Details*; never stored in the repository).
6. Open `https://<subdomain>/` and run the checklist below; run
   `python3 tests/e2e.py https://<subdomain>/` from the project folder.

## 2. Launch checklist (hosted environment)

| ID | Check | Result |
|----|-------|--------|
| L-01 | `https://` URL opens with a valid certificate (padlock) | |
| L-02 | `http://` URL redirects to `https://` | |
| L-03 | Root page shows 3 languages; a choice is remembered | |
| L-04 | Every page in kk / ru / en opens from the menu (18 pages) | |
| L-05 | Language switcher keeps the same page on every page | |
| L-06 | All CSS, JS, favicon load (no 404 in DevTools → Network) | |
| L-07 | Kazakh letters ә ғ қ ң ө ұ ү һ і display correctly; Kazakh and Russian text read through by the student | |
| L-08 | Contact form: errors appear; valid form opens the mail app with the correct address | |
| L-09 | Unknown URL shows the custom 404 page | |
| L-10 | Mobile phone: layout, menu button, no horizontal scrolling | |
| L-11 | Automated deployed-site run: `docs/evidence/e2e-results-deployed.json` | |

## 3. Release record

| Item | Value |
|------|-------|
| Public URL | `https://__________________/` |
| Release tag | `v1.0` |
| Final commit identifier | `________` (`git rev-parse --short v1.0`) |
| Launch date | 2026-12-__ |
| Repository | `https://github.com/__________/__________` |
| Archive | `release-v1.0.zip` (contents of `dist/`) |
| Screenshots | `docs/evidence/screens/` + deployed screenshots |

## 4. Hosting limitations (InfinityFree free plan)

- Daily hit limit and CPU limits on free accounts; heavy traffic can suspend the site temporarily.
- Free subdomain only; a custom domain would need separate registration (not done — no purchases).
- PHP `mail()` delivery is not reliable on free hosting → the site uses `mailto:` instead (DD-2).
- InfinityFree's mandatory *Browser Security System* (`aes.js` check, `?i=1` in the URL) sets one
  technical cookie `__test` and requires JavaScript on the first visit. Therefore on the hosted site
  NFR-09 (works without JavaScript) holds only after that check; the site's own code sets no cookies.
  The privacy statement discloses this cookie. Command-line tools (curl, link checkers) are blocked by
  the check, so deployed-site tests must use a real browser (Playwright).
- `mod_headers` support may vary; HTTP security headers are additionally enforced by the CSP `<meta>` tag.
- Changes require re-uploading `dist/` manually (no CI/CD on the free plan).
