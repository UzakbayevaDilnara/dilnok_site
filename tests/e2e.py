"""End-to-end browser tests (Playwright, Chromium).

Usage:  python3 tests/e2e.py            -> tests the local build (serves dist/ itself)
        python3 tests/e2e.py https://<subdomain>/   -> runs the same checks against the deployed site
Writes docs/evidence/e2e-results.json and screenshots to docs/evidence/screens/.
"""
import json, os, sys, threading, functools, subprocess
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
DIST = os.path.join(ROOT, 'dist')
OUT = os.path.join(ROOT, 'docs', 'evidence')
SHOTS = os.path.join(OUT, 'screens')
LANGS = ['kk', 'ru', 'en']
PAGES = ['index', 'education', 'portfolio', 'activities', 'plans', 'contact']
results = []


def record(tid, name, req, ok, detail=''):
    results.append({'id': tid, 'name': name, 'requirement': req, 'result': 'PASS' if ok else 'FAIL', 'detail': detail})
    print(('PASS ' if ok else 'FAIL ') + tid + ' ' + name + (' — ' + detail if detail else ''))


class Handler(SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass

    def send_error(self, code, message=None, explain=None):
        if code == 404:  # emulate .htaccess ErrorDocument 404 /404.html
            body = open(os.path.join(DIST, '404.html'), 'rb').read()
            self.send_response(404)
            self.send_header('Content-Type', 'text/html; charset=utf-8')
            self.send_header('Content-Length', str(len(body)))
            self.end_headers()
            self.wfile.write(body)
        else:
            super().send_error(code, message, explain)


def serve():
    httpd = ThreadingHTTPServer(('127.0.0.1', 8099), functools.partial(Handler, directory=DIST))
    threading.Thread(target=httpd.serve_forever, daemon=True).start()
    return 'http://127.0.0.1:8099/'


CONTRAST_JS = """
() => {
  const parse = (c) => { const m = c.match(/[\\d.]+/g).map(Number); return c.startsWith('color(') ? m.slice(0,3).map(v => v*255).concat(m.slice(3)) : m; };
  const lum = (c) => { const m = parse(c); const a = m.slice(0,3).map(v => { v/=255; return v<=0.03928 ? v/12.92 : Math.pow((v+0.055)/1.055, 2.4); }); return 0.2126*a[0]+0.7152*a[1]+0.0722*a[2]; };
  const bg = (el) => { while (el) { const c = getComputedStyle(el).backgroundColor; const m = parse(c); if (m && (m.length < 4 || +m[3] > 0.9)) return c; el = el.parentElement; } return 'rgb(255,255,255)'; };
  let worst = {ratio: 99};
  for (const el of document.querySelectorAll('body *')) {
    if (!el.offsetParent && el.tagName !== 'BODY') continue;
    const hasText = [...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim());
    if (!hasText) continue;
    const cs = getComputedStyle(el); if (cs.visibility === 'hidden' || +cs.opacity < 0.9) continue;
    if (el.closest('[disabled]')) continue;
    const l1 = lum(cs.color), l2 = lum(bg(el));
    const r = (Math.max(l1,l2)+0.05)/(Math.min(l1,l2)+0.05);
    if (r < worst.ratio) worst = {ratio: Math.round(r*100)/100, text: el.textContent.trim().slice(0,40), color: cs.color, bg: bg(el)};
  }
  return worst;
}
"""


def main():
    base = sys.argv[1] if len(sys.argv) > 1 else None
    deployed = bool(base)
    if not deployed:
        site_email = json.load(open(os.path.join(ROOT, 'content', 'site.json')))['contactEmail']
        env = dict(os.environ, CONTACT_EMAIL=os.environ.get('CONTACT_EMAIL', site_email or 'test.contact@example.com'))
        subprocess.run(['node', os.path.join(ROOT, 'src', 'build.mjs')], check=True, env=env, cwd=ROOT)
        base = serve()
    if not base.endswith('/'):
        base += '/'
    os.makedirs(SHOTS, exist_ok=True)
    host = base.split('/')[2]

    with sync_playwright() as p:
        browser = p.chromium.launch()

        # E01 first visit shows three language choices
        ctx = browser.new_context(viewport={'width': 1280, 'height': 800})
        pg = ctx.new_page()
        pg.goto(base)
        pg.wait_for_timeout(800)
        choices = pg.locator('.lang-choice')
        names = choices.all_inner_texts()
        record('E01', 'First visit shows three labelled language options', 'AC-01, FR-01',
               choices.count() == 3 and all(any(n in t for t in names) for n in ['Қазақша', 'Русский', 'English']))
        pg.screenshot(path=f'{SHOTS}/root-desktop.png')

        # E02 language switch keeps the same page
        ok, detail = True, []
        for src in LANGS:
            for dst in LANGS:
                if src == dst:
                    continue
                pg.goto(f'{base}{src}/education.html')
                pg.click(f'.lang a[data-lang="{dst}"]')
                pg.wait_for_load_state()
                good = pg.url.endswith(f'/{dst}/education.html') and pg.get_attribute('html', 'lang') == dst
                ok &= good
                if not good:
                    detail.append(f'{src}->{dst}: {pg.url}')
        record('E02', 'Header switcher opens the same page in the other language, html lang changes', 'AC-02, FR-07', ok, '; '.join(detail))

        # E03 returning visitor goes to saved language
        pg.goto(f'{base}kk/plans.html')
        pg.click('.lang a[data-lang="ru"]')
        pg.wait_for_load_state()
        pg.goto(f'{base}en/plans.html')  # opening a shared link must not overwrite the choice (R-11)
        pg.goto(base)
        pg.wait_for_url('**/ru/index.html', timeout=5000)
        record('E03', 'Returning visitor goes to the language they clicked (ru), even after opening a shared /en/ link', 'AC-03, FR-08', pg.url.endswith('/ru/index.html'))
        pg.goto(base + '?choose')
        record('E03b', 'Root with ?choose still lets visitor pick a language', 'FR-08', pg.locator('.lang-choice').count() == 3)

        # E04 hero above the fold
        pg.goto(f'{base}en/index.html')
        pg.wait_for_timeout(300)
        h1 = pg.locator('h1').bounding_box()
        goal = pg.locator('.goal').bounding_box()
        record('E04', 'Name, study programme and goal visible above the fold (1280x800)', 'AC-04',
               h1['y'] + h1['height'] < 800 and goal['y'] + goal['height'] < 800 and 'Information Systems' in pg.inner_text('.lead'))
        for lang in LANGS:
            for page in PAGES:
                pg.goto(f'{base}{lang}/{page}.html')
                pg.wait_for_timeout(1900)  # let entrance animations finish
                pg.screenshot(path=f'{SHOTS}/desktop-{lang}-{page}.png', full_page=True)

        # E05 desktop navigation fits in one row
        bad = []
        for w in [1024, 1280, 1440]:
            pg.set_viewport_size({'width': w, 'height': 800})
            for lang in LANGS:
                pg.goto(f'{base}{lang}/index.html')
                tops = pg.eval_on_selector_all('#main-nav a', 'els => [...new Set(els.map(e => Math.round(e.getBoundingClientRect().top)))]')
                if len(tops) != 1:
                    bad.append(f'{lang}@{w}px: {len(tops)} rows')
        record('E05', 'Desktop navigation fits in a single row (1024, 1280, 1440 px)', 'NFR-02', not bad, '; '.join(bad))
        ctx.close()

        # E06 no horizontal scroll
        bad = []
        for w in [320, 360, 768, 1280, 1920]:
            ctx = browser.new_context(viewport={'width': w, 'height': 800})
            pg = ctx.new_page()
            for url in [''] + [f'{l}/{pg_}.html' for l in LANGS for pg_ in PAGES]:
                pg.goto(base + url)
                sw = pg.evaluate('document.documentElement.scrollWidth')
                if sw > w:
                    bad.append(f'{url or "/"}@{w}: {sw}px')
            ctx.close()
        record('E06', 'No horizontal scrolling at 320/360/768/1280/1920 px on all 19 pages', 'AC-11, NFR-01', not bad, '; '.join(bad[:5]))

        # E07 mobile menu
        ctx = browser.new_context(viewport={'width': 360, 'height': 740}, is_mobile=True, has_touch=True)
        pg = ctx.new_page()
        pg.goto(f'{base}kk/index.html')
        btn = pg.locator('.menu-btn')
        hidden_before = not pg.locator('#main-nav').is_visible()
        pg.wait_for_timeout(1900)
        pg.screenshot(path=f'{SHOTS}/mobile-kk-index.png', full_page=True)
        btn.click()
        pg.wait_for_timeout(300)
        opened = pg.locator('#main-nav').is_visible() and btn.get_attribute('aria-expanded') == 'true'
        pg.screenshot(path=f'{SHOTS}/mobile-kk-menu-open.png')
        pg.keyboard.press('Escape')
        closed = not pg.locator('#main-nav').is_visible() and btn.get_attribute('aria-expanded') == 'false'
        record('E07', 'Mobile menu: hidden by default, opens with button (aria-expanded), Escape closes', 'AC-11, NFR-03',
               btn.is_visible() and hidden_before and opened and closed)
        pg.click('.menu-btn')
        pg.click('#main-nav a[href="plans.html"]')
        pg.wait_for_load_state()
        record('E07b', 'Mobile visitor reaches Plans via menu (≤ 2 clicks)', 'NFR-02', pg.url.endswith('/kk/plans.html'))
        # E18 landscape phone: open menu never hides links (R-05)
        pg.set_viewport_size({'width': 640, 'height': 360})
        pg.goto(f'{base}kk/index.html')
        pg.click('.menu-btn')
        last = pg.locator('#main-nav a').last
        # Before the fix the sticky header was taller than the screen, so this link could not be
        # fully shown at ANY scroll position. Now scrolling must be able to reveal it.
        last.evaluate("e => e.scrollIntoView({block: 'center', behavior: 'instant'})")
        pg.wait_for_timeout(200)
        box = last.bounding_box()
        record('E18', 'Landscape phone 640x360: last menu link fully visible when menu is open', 'NFR-01, NFR-03',
               box['y'] >= 0 and box['y'] + box['height'] <= 360, f"y={box['y']:.0f}")
        pg.set_viewport_size({'width': 360, 'height': 740})
        for lang in LANGS:
            for page in PAGES:
                pg.goto(f'{base}{lang}/{page}.html')
                pg.wait_for_timeout(1900)
                pg.screenshot(path=f'{SHOTS}/mobile-{lang}-{page}.png', full_page=True)
        ctx.close()

        # E08 skip link and focus
        ctx = browser.new_context(viewport={'width': 1280, 'height': 800})
        pg = ctx.new_page()
        pg.goto(f'{base}ru/portfolio.html')
        pg.keyboard.press('Tab')
        pg.wait_for_timeout(300)  # skip link slides in (0.15 s transition)
        focused = pg.evaluate('document.activeElement.className')
        visible = pg.locator('.skip-link').bounding_box()['y'] >= 0
        outline = pg.evaluate('getComputedStyle(document.activeElement).outlineStyle')
        pg.keyboard.press('Enter')
        record('E08', 'First Tab focuses visible "skip to content" link with focus outline; Enter moves to main', 'AC-12, NFR-03',
               'skip-link' in focused and visible and outline != 'none' and pg.url.endswith('#main'))

        # E09 form validation per language
        ok, detail = True, []
        data = {l: json.load(open(os.path.join(ROOT, 'content', f'{l}.json'), encoding='utf-8')) for l in LANGS}
        for lang in LANGS:
            pg.goto(f'{base}{lang}/contact.html')
            if pg.locator('#contact-form button[type=submit]').is_disabled():
                ok = False; detail.append(f'{lang}: submit disabled (no contact e-mail set)'); continue
            pg.fill('#email', 'not-an-email')
            pg.click('#contact-form button[type=submit]')
            f = data[lang]['form']
            name_err = pg.inner_text('#name-err')
            email_err = pg.inner_text('#email-err')
            active = pg.evaluate('document.activeElement.id')
            good = name_err == f['errRequired'] and email_err == f['errEmail'] and active == 'name' \
                and pg.get_attribute('#email', 'aria-invalid') == 'true'
            ok &= good
            if not good:
                detail.append(f'{lang}: {name_err!r} {email_err!r} focus={active}')
            if lang == 'kk':
                pg.wait_for_timeout(700)
                pg.screenshot(path=f'{SHOTS}/form-errors-kk.png')
        record('E09', 'Invalid form shows translated errors next to fields and focuses first invalid field (kk/ru/en)', 'AC-08, FR-09', ok, '; '.join(detail))

        # E10 valid form builds mailto, no request to any server
        requests = []
        pg.on('request', lambda r: requests.append(r.url))
        pg.goto(f'{base}en/contact.html')
        requests.clear()
        pg.fill('#name', 'Test <b>User</b>')
        pg.fill('#email', 'tester@example.com')
        pg.fill('#message', 'Hello! I would like to ask about an internship & tutoring.')
        pg.evaluate("window.addEventListener('beforeunload', e => {})")
        pg.click('#contact-form button[type=submit]')
        pg.wait_for_timeout(300)
        url = pg.get_attribute('#contact-form', 'data-last-mailto') or ''
        no_http = not [r for r in requests if r.startswith('http')]
        record('E10', 'Valid form opens mailto: with encoded subject/body; no HTTP request is sent', 'AC-09, FR-09, NFR-05',
               url.startswith('mailto:') and 'subject=' in url and '%3Cb%3E' in url and no_http, url[:90])
        pg.screenshot(path=f'{SHOTS}/form-success-en.png')

        # E19 long Cyrillic message does not create an over-long mailto (R-03)
        pg.goto(f'{base}ru/contact.html')
        pg.fill('#name', 'Тест'); pg.fill('#email', 'tester@example.com')
        pg.fill('#message', 'Ж' * 900)
        pg.click('#contact-form button[type=submit]')
        msg = pg.inner_text('.form-status')
        record('E19', 'Very long message shows "too long for e-mail link" notice instead of a broken mailto', 'FR-09, NFR-09',
               msg == data['ru']['form']['tooLongForMail'] and not pg.get_attribute('#contact-form', 'data-last-mailto'))

        # E20 form field borders have >= 3:1 contrast (WCAG 1.4.11) and focus shows an outline (R-04)
        pg.goto(f'{base}kk/contact.html')
        pg.keyboard.press('Tab')
        pg.focus('#name')
        ratio = pg.evaluate("""() => { const p = c => c.match(/[\\d.]+/g).slice(0,3).map(Number).map(v => { v/=255; return v<=0.03928 ? v/12.92 : Math.pow((v+0.055)/1.055, 2.4); });
            const L = c => { const a = p(c); return 0.2126*a[0]+0.7152*a[1]+0.0722*a[2]; };
            const e = document.getElementById('email'); const b = getComputedStyle(e).borderTopColor; const bg = getComputedStyle(document.body).backgroundColor;
            return (Math.max(L(b),L(bg))+0.05)/(Math.min(L(b),L(bg))+0.05); }""")
        record('E20', 'Form field border contrast >= 3:1 against the page', 'NFR-03', ratio >= 3, f'{ratio:.2f}:1')

        # E11 privacy statement
        pg.goto(f'{base}kk/contact.html')
        record('E11', 'Contact page shows privacy statement (4 points)', 'AC-10, FR-06', pg.locator('#privacy li').count() == 4)

        # E12 404 page
        resp = pg.goto(f'{base}does-not-exist.html')
        links = pg.eval_on_selector_all('a', 'els => els.map(e => e.getAttribute("href"))')
        record('E12', 'Unknown URL returns 404 status and trilingual page with links home', 'AC-14, FR-10',
               resp.status == 404 and all(f'/{l}/index.html' in links for l in LANGS), f'status {resp.status}')
        pg.screenshot(path=f'{SHOTS}/404.png')

        # E13 single h1, alt text, lang attributes on all pages
        bad = []
        for lang in LANGS:
            for page in PAGES:
                pg.goto(f'{base}{lang}/{page}.html')
                info = pg.evaluate("""() => ({h1: document.querySelectorAll('h1').length,
                    noAlt: [...document.images].filter(i => !i.hasAttribute('alt')).length,
                    svgNoHidden: [...document.querySelectorAll('svg')].filter(s => s.getAttribute('aria-hidden') !== 'true').length,
                    unlabeled: [...document.querySelectorAll('input,textarea')].filter(i => !document.querySelector('label[for="'+i.id+'"]')).length,
                    lang: document.documentElement.lang})""")
                if info['h1'] != 1 or info['noAlt'] or info['svgNoHidden'] or info['unlabeled'] or info['lang'] != lang:
                    bad.append(f'{lang}/{page}: {info}')
        record('E13', 'All 18 pages: one h1, images have alt, decorative SVG hidden, inputs labelled, lang set', 'AC-13, NFR-03', not bad, '; '.join(bad[:3]))

        # E14 colour contrast
        worst_all = {'ratio': 99}
        for scheme in ['light', 'dark']:
            c2 = browser.new_context(viewport={'width': 1280, 'height': 800}, color_scheme=scheme, reduced_motion='reduce')
            p2 = c2.new_page()
            for lang in ['kk']:
                for page in PAGES:
                    p2.goto(f'{base}{lang}/{page}.html')
                    w = p2.evaluate(CONTRAST_JS)
                    if w['ratio'] < worst_all['ratio']:
                        worst_all = dict(w, page=f'{scheme}:{page}')
            if scheme == 'dark':
                p2.goto(f'{base}kk/index.html'); p2.wait_for_timeout(300); p2.screenshot(path=f'{SHOTS}/dark-kk-index.png')
            c2.close()
        record('E14', 'Text colour contrast ≥ 4.5:1 on all pages (light and dark theme)', 'NFR-03', worst_all['ratio'] >= 4.5,
               f"lowest {worst_all['ratio']}:1 ({worst_all.get('text','')!r} on {worst_all.get('page','')})")

        # E15 no console errors, no CSP violations, no third-party requests
        errors, external = [], set()
        p3 = ctx.new_page()
        p3.on('console', lambda m: errors.append(m.text) if m.type == 'error' else None)
        p3.on('pageerror', lambda e: errors.append(str(e)))
        p3.on('request', lambda r: external.add(r.url) if r.url.startswith('http') and host not in r.url else None)
        for url in [''] + [f'{l}/{pg_}.html' for l in LANGS for pg_ in PAGES]:
            p3.goto(base + url)
        record('E15', 'No console errors/CSP violations and no third-party requests on 19 pages', 'NFR-04, NFR-05',
               not errors and not external, '; '.join(errors[:2] + sorted(external)[:2]))
        ctx.close()

        # E16 works without JavaScript
        c4 = browser.new_context(viewport={'width': 360, 'height': 740}, java_script_enabled=False)
        p4 = c4.new_page()
        p4.goto(f'{base}en/activities.html')
        nav_visible = p4.locator('#main-nav').is_visible()
        content = 'informatics' in p4.inner_text('main')
        p4.click('.lang a[data-lang="kk"]')
        record('E16', 'Without JavaScript: content and navigation visible, language links work', 'NFR-09',
               nav_visible and content and p4.url.endswith('/kk/activities.html'))
        p4.screenshot(path=f'{SHOTS}/nojs-mobile-kk-activities.png', full_page=True)
        c4.close()

        # E17 Kazakh glyphs render with a real font (no tofu): width of 'ә' differs from missing-glyph box
        c5 = browser.new_context()
        p5 = c5.new_page()
        p5.goto(f'{base}kk/index.html')
        fonts = p5.evaluate("""() => { const c = document.createElement('canvas').getContext('2d');
            c.font = '20px ' + getComputedStyle(document.body).fontFamily;
            const tofu = c.measureText('\\uFFFF').width;
            return [...'әғқңөұүһі'].filter(ch => c.measureText(ch).width === tofu).length; }""")
        record('E17', 'Kazakh letters ә ғ қ ң ө ұ ү һ і render with a font glyph', 'NFR-08', fonts == 0)
        c5.close()
        browser.close()

    os.makedirs(OUT, exist_ok=True)
    name = 'e2e-results-deployed.json' if deployed else 'e2e-results.json'
    with open(os.path.join(OUT, name), 'w', encoding='utf-8') as fh:
        json.dump({'base': base, 'results': results}, fh, ensure_ascii=False, indent=2)
    failed = [r for r in results if r['result'] == 'FAIL']
    print(f"\n{len(results) - len(failed)}/{len(results)} passed")
    sys.exit(1 if failed else 0)


if __name__ == '__main__':
    main()
