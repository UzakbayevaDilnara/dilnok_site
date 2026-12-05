// Static tests on content and generated HTML. Run: node src/build.mjs && node --test tests/*.test.mjs
import { test, before } from 'node:test';
import { execFileSync } from 'node:child_process';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { checkParity } from '../src/build.mjs';
import { esc, CSP, CSP_HEADER } from '../src/templates.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const DIST = join(ROOT, 'dist');
const site = JSON.parse(readFileSync(join(ROOT, 'content/site.json'), 'utf8'));
const all = Object.fromEntries(site.languages.map((l) => [l, JSON.parse(readFileSync(join(ROOT, `content/${l}.json`), 'utf8'))]));
// Always test a fresh build (R-15); a test address enables the contact form.
before(() => {
  execFileSync('node', [join(ROOT, 'src/build.mjs')], { env: { ...process.env, CONTACT_EMAIL: 'test.contact@example.com' }, stdio: 'ignore' });
});
const html = (p) => readFileSync(join(DIST, p), 'utf8');
const pages = site.languages.flatMap((l) => site.pages.map((p) => `${l}/${p}.html`));

test('T01 translations have identical keys and list lengths, no empty strings (NFR-08)', () => {
  assert.deepEqual(checkParity(all, site.languages), []);
});

test('T02 parity check detects a missing translation', () => {
  const broken = structuredClone(all);
  delete broken.ru.form.errEmail;
  assert.ok(checkParity(broken, site.languages).some((x) => x.includes('ru: missing .form.errEmail')));
});

test('T03 esc() neutralises HTML injection (NFR-05)', () => {
  assert.equal(esc('<img src=x onerror=alert(1)>"\''), '&lt;img src=x onerror=alert(1)&gt;&quot;&#39;');
});

test('T04 all 18 language pages + root + 404 are generated', () => {
  for (const p of [...pages, 'index.html', '404.html', '.htaccess']) assert.ok(existsSync(join(DIST, p)), p);
});

test('T05 each page: correct lang, UTF-8, one h1, unique title, description (AC-13, NFR-08)', () => {
  const titles = new Set();
  for (const p of pages) {
    // titles must be unique within one language (kk and ru may legitimately share "Портфолио")
    const h = html(p);
    const lang = p.split('/')[0];
    assert.match(h, new RegExp(`<html lang="${lang}">`), p);
    assert.match(h, /<meta charset="utf-8">/, p);
    assert.equal((h.match(/<h1[\s>]/g) || []).length, 1, `${p} h1 count`);
    const title = h.match(/<title>(.*?)<\/title>/)[1];
    const key = `${lang}:${title}`;
    assert.ok(!titles.has(key), `duplicate title ${key}`);
    titles.add(key);
    assert.match(h, /<meta name="description" content="[^"]{30,}">/, p);
  }
});

test('T06 language switcher links to the same page in every language (AC-02)', () => {
  for (const p of pages) {
    const [lang, file] = p.split('/');
    for (const other of site.languages) {
      assert.ok(html(p).includes(`href="../${other}/${file}" hreflang="${other}"`), `${p} -> ${other}`);
    }
    assert.match(html(p), new RegExp(`data-lang="${lang}" aria-current="true"`));
  }
});

test('T07 every internal link and asset resolves (no broken links)', () => {
  for (const p of [...pages, 'index.html']) {
    const h = html(p);
    for (const [, href] of h.matchAll(/(?:href|src)="([^"#]+)(?:#[^"]*)?"/g)) {
      if (/^(https?:|mailto:)/.test(href)) continue;
      const target = resolve(join(DIST, dirname(p)), href);
      assert.ok(existsSync(target), `${p}: broken ${href}`);
    }
  }
});

test('T08 navigation has every page and marks the current one (FR-11)', () => {
  for (const p of pages) {
    const file = p.split('/')[1];
    const nav = html(p).match(/<nav id="main-nav"[\s\S]*?<\/nav>/)[0];
    for (const page of site.pages) assert.ok(nav.includes(`href="${page}.html"`), `${p} nav ${page}`);
    assert.ok(nav.includes(`href="${file}" aria-current="page"`), `${p} current`);
  }
});

test('T09 security: CSP present, no inline scripts/handlers/styles, no external resources (NFR-04, NFR-05)', () => {
  for (const p of [...pages, 'index.html', '404.html']) {
    const h = html(p);
    assert.match(h, /http-equiv="Content-Security-Policy" content="default-src 'self'/, p);
    assert.doesNotMatch(h, /<script(?![^>]*\ssrc=)[^>]*>/, `${p} inline script`);
    assert.doesNotMatch(h, /\son[a-z]+="/, `${p} inline handler`);
    assert.doesNotMatch(h, /\sstyle="/, `${p} inline style`);
    // external *resources* (scripts, styles, images) are forbidden; ordinary <a> links are allowed
    assert.doesNotMatch(h, /src="(https?:)?\/\//, `${p} external src`);
    // canonical / hreflang links point to the site's own public URL and load nothing
    assert.doesNotMatch(h, /<link(?![^>]*rel="(canonical|alternate)")[^>]+href="(https?:)?\/\//, `${p} external stylesheet/icon`);
  }
  const ht = readFileSync(join(DIST, '.htaccess'), 'utf8');
  assert.match(ht, /X-Forwarded-Proto/);
  assert.match(ht, /ErrorDocument 404 \/404\.html/);
});

test('T10 privacy: no phone numbers, IIN, grades or TikTok handle in content (NFR-04)', () => {
  const text = site.languages.map((l) => JSON.stringify(all[l])).join('\n');
  const forbidden = {
    phone: /\+?7[\s-]?\(?7\d{2}\)?[\s-]?\d{3}[\s-]?\d{2}[\s-]?\d{2}/,
    iin: /\b\d{12}\b/,
    grades: /\bGPA\b|баға(сы|м)\s*[:\d]|оценк[аи]\s*\d/i,
    tiktokHandle: /tiktok\.com|(^|[\s"(])@[a-z0-9_.]{3,}/i
  };
  for (const [name, re] of Object.entries(forbidden)) assert.ok(!re.test(text), `found ${name}`);
});

test('T11 Kazakh-specific letters are present and encoded as UTF-8 in output', () => {
  const h = html('kk/index.html');
  for (const ch of ['ә', 'ғ', 'қ', 'ң', 'ө', 'ұ', 'ү', 'і']) assert.ok(h.includes(ch), ch);
});

test('T12 contact form: labels, validation messages per language, aria wiring (FR-09)', () => {
  for (const lang of site.languages) {
    const h = html(`${lang}/contact.html`);
    for (const id of ['name', 'email', 'message']) {
      assert.match(h, new RegExp(`<label for="${id}">`));
      assert.match(h, new RegExp(`id="${id}"[^>]*aria-describedby="${id}-err"`));
    }
    assert.ok(h.includes(`data-err-email="${esc(all[lang].form.errEmail)}"`), lang);
    assert.match(h, /id="privacy"/);
  }
});

test('T13 no placeholder or lorem text left in output', () => {
  for (const p of pages) assert.doesNotMatch(html(p), /lorem|ipsum|TODO|placeholder text|example\.org/i, p);
});

test('T14 404 page uses absolute links to all three home pages (AC-14)', () => {
  const h = html('404.html');
  for (const l of site.languages) assert.ok(h.includes(`href="/${l}/index.html"`), l);
});

test('T15 contact form is enabled when an e-mail is configured (R-01)', () => {
  for (const lang of site.languages) {
    const h = html(`${lang}/contact.html`);
    assert.match(h, /action="mailto:test\.contact@example\.com"/, lang);
    assert.doesNotMatch(h, /type="submit" disabled/, lang);
  }
});

test('T16 .htaccess CSP header equals the <meta> CSP + frame-ancestors (R-06)', () => {
  const ht = readFileSync(join(DIST, '.htaccess'), 'utf8');
  assert.ok(ht.includes(`Content-Security-Policy "${CSP_HEADER}"`));
  assert.ok(html('kk/index.html').includes(`content="${CSP}"`));
  assert.doesNotMatch(ht, /__CSP__/);
});

test('T17 release build refuses to run without a contact e-mail (R-01)', () => {
  if (site.contactEmail) return; // only meaningful while the address is not yet set
  let failed = false;
  try { execFileSync('node', [join(ROOT, 'src/build.mjs'), '--release'], { env: { ...process.env, CONTACT_EMAIL: '' }, stdio: 'ignore' }); }
  catch { failed = true; }
  execFileSync('node', [join(ROOT, 'src/build.mjs')], { env: { ...process.env, CONTACT_EMAIL: 'test.contact@example.com' }, stdio: 'ignore' });
  assert.ok(failed);
});

test('T18 gratitude corner to the teacher on every home page (FR-12, AC-15)', () => {
  for (const lang of site.languages) {
    const h = html(`${lang}/index.html`);
    assert.match(h, /<section class="block wrap reveal thanks-corner" aria-labelledby="thanks-title">/, lang);
    assert.ok(h.includes(esc(all[lang].pages.index.thanks.to)), lang);
  }
});
