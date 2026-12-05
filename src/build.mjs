// Static site generator: content/*.json + templates -> dist/
// Usage: node src/build.mjs            (no npm dependencies)
import { readFileSync, writeFileSync, mkdirSync, rmSync, cpSync, statSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { layout, renderGeneric, renderHome, renderContact, renderRoot, render404, CSP_HEADER } from './templates.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const DIST = join(ROOT, 'dist');
const readJson = (p) => JSON.parse(readFileSync(join(ROOT, p), 'utf8'));

// Returns a list of "shape" paths: object keys and array lengths, used to compare translations.
export function shape(value, path = '') {
  if (Array.isArray(value)) {
    return [`${path}[${value.length}]`, ...value.flatMap((v, i) => shape(v, `${path}[${i}]`))];
  }
  if (value && typeof value === 'object') {
    return Object.keys(value).sort().flatMap((k) => [`${path}.${k}`, ...shape(value[k], `${path}.${k}`)]);
  }
  if (typeof value === 'string' && value.trim() === '') return [`${path}=EMPTY`];
  return [];
}

export function checkParity(all, languages) {
  const base = new Set(shape(all[languages[0]]));
  const problems = [];
  for (const lang of languages.slice(1)) {
    const other = new Set(shape(all[lang]));
    for (const k of base) if (!other.has(k)) problems.push(`${lang}: missing ${k}`);
    for (const k of other) if (!base.has(k)) problems.push(`${lang}: extra ${k}`);
  }
  for (const lang of languages) {
    for (const k of shape(all[lang])) if (k.endsWith('=EMPTY')) problems.push(`${lang}: empty ${k}`);
  }
  return problems;
}

export function build() {
  const site = readJson('content/site.json');
  if (process.env.CONTACT_EMAIL !== undefined) site.contactEmail = process.env.CONTACT_EMAIL; // used by tests
  const all = Object.fromEntries(site.languages.map((l) => [l, readJson(`content/${l}.json`)]));

  const problems = checkParity(all, site.languages);
  if (problems.length) {
    console.error('Translation check failed:\n  ' + problems.join('\n  '));
    process.exit(1);
  }
  // Routing slugs in cards must be identical in every language (R-12)
  for (const lang of site.languages) {
    const slugs = all[lang].pages.index.cards.map((c) => c.page).join(',');
    const base = all[site.languages[0]].pages.index.cards.map((c) => c.page).join(',');
    if (slugs !== base || !all[lang].pages.index.cards.every((c) => site.pages.includes(c.page))) {
      console.error(`Card links differ or are unknown in ${lang}: ${slugs}`);
      process.exit(1);
    }
  }
  const release = process.argv.includes('--release');
  if (!site.contactEmail) {
    if (release) { console.error('RELEASE build needs contactEmail in content/site.json (R-01).'); process.exit(1); }
    console.warn('WARNING: content/site.json contactEmail is empty — contact form is disabled.');
  }

  rmSync(DIST, { recursive: true, force: true });
  mkdirSync(DIST, { recursive: true });

  const renderers = { index: renderHome, contact: renderContact };
  for (const lang of site.languages) {
    mkdirSync(join(DIST, lang), { recursive: true });
    for (const page of site.pages) {
      const ctx = { site, all, lang, page, t: all[lang] };
      const body = (renderers[page] || renderGeneric)(ctx);
      const scripts = page === 'contact' ? ['form.js'] : [];
      writeFileSync(join(DIST, lang, `${page}.html`), layout(ctx, body, { scripts }), 'utf8');
    }
  }
  writeFileSync(join(DIST, 'index.html'), renderRoot(all, site), 'utf8');
  writeFileSync(join(DIST, '404.html'), render404(all, site), 'utf8');

  cpSync(join(ROOT, 'assets'), join(DIST, 'assets'), { recursive: true });
  cpSync(join(ROOT, 'public', 'robots.txt'), join(DIST, 'robots.txt'));
  const htaccess = readFileSync(join(ROOT, 'public', '.htaccess'), 'utf8').replace('__CSP__', CSP_HEADER);
  writeFileSync(join(DIST, '.htaccess'), htaccess, 'utf8');

  // Size budget (NFR-06): HTML + CSS + JS of a page must stay under 100 KB.
  const assetsSize = ['assets/css/style.css', 'assets/js/lang.js', 'assets/js/menu.js', 'assets/js/form.js']
    .map((f) => statSync(join(DIST, f)).size)
    .reduce((a, b) => a + b, 0);
  let max = 0;
  for (const lang of site.languages) {
    for (const f of readdirSync(join(DIST, lang))) max = Math.max(max, statSync(join(DIST, lang, f)).size);
  }
  const total = max + assetsSize;
  console.log(`Built ${site.languages.length * site.pages.length + 2} pages. Largest page + assets: ${(total / 1024).toFixed(1)} KB`);
  if (total > 100 * 1024) {
    console.error('Size budget exceeded (100 KB).');
    process.exit(1);
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) build();
