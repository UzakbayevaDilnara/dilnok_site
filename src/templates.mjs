// Templates: pure functions that turn a content object into HTML strings.
// Every piece of text passes through esc() — content is never inserted as raw HTML.

export function esc(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// Single source of the Content-Security-Policy: used in the <meta> tag and written into
// dist/.htaccess by the build (R-06). frame-ancestors only works as an HTTP header.
export const CSP =
  "default-src 'self'; img-src 'self' data:; style-src 'self'; script-src 'self'; " +
  "font-src 'self'; connect-src 'none'; object-src 'none'; base-uri 'self'; form-action 'self' mailto:";
export const CSP_HEADER = CSP + "; frame-ancestors 'none'";

const icon = {
  menu: '<svg aria-hidden="true" focusable="false" width="20" height="20" viewBox="0 0 24 24"><path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  arrow: '<svg aria-hidden="true" focusable="false" width="16" height="16" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  mail: '<svg aria-hidden="true" focusable="false" width="18" height="18" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M3 7l9 6 9-6" fill="none" stroke="currentColor" stroke-width="2"/></svg>'
};

// Decorative illustration for the home page: monogram + small bar chart (data analytics goal).
const heroArt = `
<svg class="hero-art" aria-hidden="true" focusable="false" viewBox="0 0 240 240" width="240" height="240">
  <circle cx="120" cy="120" r="112" class="art-ring"/>
  <rect x="62" y="132" width="22" height="46" rx="4" class="art-bar b1"/>
  <rect x="94" y="108" width="22" height="70" rx="4" class="art-bar b2"/>
  <rect x="126" y="86" width="22" height="92" rx="4" class="art-bar b3"/>
  <rect x="158" y="60" width="22" height="118" rx="4" class="art-bar b4"/>
  <polyline points="73,120 105,96 137,74 169,48" class="art-line"/>
  <circle cx="169" cy="48" r="6" class="art-dot"/>
  <text x="120" y="212" text-anchor="middle" class="art-text">DU</text>
</svg>`;

function langSwitcher(ctx) {
  const items = ctx.site.languages
    .map((code) => {
      const c = ctx.all[code];
      const current = code === ctx.lang;
      return `<li><a href="../${code}/${ctx.page}.html" hreflang="${code}" lang="${code}" data-lang="${code}"${
        current ? ' aria-current="true" class="is-current"' : ''
      } title="${esc(c.meta.langName)}"><span aria-hidden="true">${esc(c.meta.short)}</span><span class="sr-only">${esc(c.meta.langName)}</span></a></li>`;
    })
    .join('');
  return `<nav class="lang" aria-label="${esc(ctx.t.ui.languageNav)}"><ul>${items}</ul></nav>`;
}

function header(ctx) {
  const { t } = ctx;
  const links = ctx.site.pages
    .map((p) => `<li><a href="${p}.html"${p === ctx.page ? ' aria-current="page"' : ''}>${esc(t.nav[p])}</a></li>`)
    .join('');
  return `
<header class="site-header">
  <div class="wrap header-row">
    <a class="brand" href="index.html"><span class="brand-mark" aria-hidden="true">DU</span><span class="brand-text"><span class="brand-name">${esc(t.site.name)}</span><span class="brand-role">${esc(t.site.role)}</span></span></a>
    ${langSwitcher(ctx)}
    <button class="menu-btn" type="button" aria-expanded="false" aria-controls="main-nav" hidden>${icon.menu}<span>${esc(t.ui.menu)}</span></button>
    <nav id="main-nav" class="main-nav" aria-label="${esc(t.ui.mainNav)}"><ul>${links}</ul></nav>
  </div>
</header>`;
}

function footer(ctx) {
  const { t, site } = ctx;
  const source = site.repositoryUrl
    ? ` · <a href="${esc(site.repositoryUrl)}" rel="noopener">${esc(t.ui.sourceLink)}</a>`
    : '';
  const langs = site.languages
    .map((code) => `<a href="../${code}/${ctx.page}.html" hreflang="${code}" lang="${code}" data-lang="${code}">${esc(ctx.all[code].meta.langName)}</a>`)
    .join(' · ');
  return `
<footer class="site-footer">
  <div class="wrap footer-row">
    <p>${esc(t.ui.rights)}, ${esc(site.year)} · <a href="contact.html#privacy">${esc(t.ui.privacyLink)}</a>${source}</p>
    <p class="footer-langs">${langs}</p>
    <p class="muted">${esc(t.ui.footerNote)}</p>
  </div>
</footer>`;
}

export function layout(ctx, body, { scripts = [] } = {}) {
  const { t, site, lang, page } = ctx;
  const p = t.pages[page];
  const alternates = site.languages
    .map((code) => `<link rel="alternate" hreflang="${code}" href="${site.baseUrl ? esc(site.baseUrl) + '/' : '../'}${code}/${page}.html">`)
    .join('\n  ');
  const canonical = site.baseUrl ? `\n  <link rel="canonical" href="${esc(site.baseUrl)}/${lang}/${page}.html">` : '';
  const js = ['lang.js', 'menu.js', ...scripts]
    .map((s) => `<script src="../assets/js/${s}" defer></script>`)
    .join('\n  ');
  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta http-equiv="Content-Security-Policy" content="${CSP}">
  <meta name="referrer" content="strict-origin-when-cross-origin">
  <title>${esc(p.title)}</title>
  <meta name="description" content="${esc(p.description)}">
  <meta property="og:title" content="${esc(p.title)}">
  <meta property="og:description" content="${esc(p.description)}">
  <meta property="og:locale" content="${esc(t.meta.ogLocale)}">
  <meta name="theme-color" content="#0f6e6e">${canonical}
  ${alternates}
  <link rel="icon" href="../assets/img/favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="../assets/css/style.css">
  ${js}
</head>
<body class="page-${page}">
  <a class="skip-link" href="#main">${esc(t.ui.skip)}</a>
  ${header(ctx)}
  <main id="main" tabindex="-1">
${body}
  </main>
  ${footer(ctx)}
</body>
</html>
`;
}

function pageHead(p, extra = '') {
  return `
    <section class="page-head wrap reveal">
      <h1>${esc(p.h1)}</h1>
      ${p.lead ? `<p class="lead">${esc(p.lead)}</p>` : ''}
      ${extra}
    </section>`;
}

function section(s, i) {
  const id = `s${i + 1}`;
  const meta = s.meta ? `<p class="section-meta">${esc(s.meta)}</p>` : '';
  const paras = (s.paragraphs || []).map((x) => `<p>${esc(x)}</p>`).join('');
  const list = s.list ? `<ul class="check-list">${s.list.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : '';
  const tags = s.tags ? `<ul class="tags">${s.tags.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : '';
  const items = s.items
    ? `<div class="grid">${s.items
        .map((it) => `<article class="card"><h3>${esc(it.title)}</h3><p>${esc(it.text)}</p></article>`)
        .join('')}</div>`
    : '';
  return `
    <section class="block wrap reveal">
      <h2 id="${id}">${esc(s.heading)}</h2>
      ${meta}${paras}${list}${tags}${items}
    </section>`;
}

export function renderGeneric(ctx) {
  const p = ctx.t.pages[ctx.page];
  return pageHead(p) + p.sections.map(section).join('');
}

export function renderHome(ctx) {
  const { t } = ctx;
  const p = t.pages.index;
  const cards = p.cards
    .map(
      (c) => `<a class="card card-link" href="${esc(c.page)}.html"><h3>${esc(c.title)}</h3><p>${esc(c.text)}</p><span class="card-more">${esc(t.ui.readMore)} ${icon.arrow}</span></a>`
    )
    .join('');
  return `
    <section class="hero wrap">
      <div class="hero-text reveal">
        <p class="eyebrow">${esc(p.eyebrow)}</p>
        <h1>${esc(p.h1)}</h1>
        <p class="lead">${esc(p.lead)}</p>
        <p class="goal">${esc(p.goal)}</p>
        <p class="actions">
          <a class="btn btn-primary" href="portfolio.html">${esc(p.ctaPrimary)} ${icon.arrow}</a>
          <a class="btn btn-ghost" href="contact.html">${esc(p.ctaSecondary)}</a>
        </p>
      </div>
      <div class="hero-visual reveal">${heroArt}</div>
    </section>
    <section class="block wrap reveal">
      <h2 id="overview">${esc(p.cardsHeading)}</h2>
      <div class="grid grid-4">${cards}</div>
    </section>`;
}

export function renderContact(ctx) {
  const { t, site } = ctx;
  const p = t.pages.contact;
  const f = t.form;
  const email = site.contactEmail;
  const emailLine = email
    ? `<p class="email-line">${icon.mail} <span>${esc(p.emailLabel)}</span> <a href="mailto:${esc(email)}">${esc(email)}</a></p>`
    : `<p class="email-line muted">${esc(f.noEmail)}</p>`;
  const field = (id, type, label, attrs) => {
    const input =
      type === 'textarea'
        ? `<textarea id="${id}" name="${id}" rows="6" ${attrs} aria-describedby="${id}-err"></textarea>`
        : `<input id="${id}" name="${id}" type="${type}" ${attrs} aria-describedby="${id}-err">`;
    return `<div class="field"><label for="${id}">${esc(label)}</label>${input}<p class="field-error" id="${id}-err"></p></div>`;
  };
  const form = `
      <form class="contact-form card" id="contact-form"${email ? ` action="mailto:${esc(email)}"` : ''} method="post" enctype="text/plain"
        data-to="${esc(email)}"
        data-subject="${esc(f.subject)}"
        data-err-required="${esc(f.errRequired)}"
        data-err-email="${esc(f.errEmail)}"
        data-err-short="${esc(f.errShort)}"
        data-err-long="${esc(f.errLong)}"
        data-summary="${esc(f.summary)}"
        data-success="${esc(f.success)}"
        data-too-long="${esc(f.tooLongForMail)}">
        <h2 id="form-title">${esc(f.heading)}</h2>
        <p class="form-status" role="status" aria-live="polite"></p>
        ${field('name', 'text', f.name, 'autocomplete="name" required maxlength="80"')}
        ${field('email', 'email', f.email, 'autocomplete="email" required maxlength="120" inputmode="email"')}
        ${field('message', 'textarea', f.message, 'required minlength="10" maxlength="1000"')}
        <p class="hint">${esc(f.hint)}</p>
        <button class="btn btn-primary" type="submit"${email ? '' : ' disabled'}>${icon.mail} ${esc(f.submit)}</button>
      </form>`;
  const privacy = `
      <section class="card privacy" id="privacy" aria-labelledby="privacy-title">
        <h2 id="privacy-title">${esc(p.privacyHeading)}</h2>
        <ul class="check-list">${p.privacy.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
      </section>`;
  return `${pageHead(p, emailLine)}
    <div class="wrap contact-grid reveal">${form}${privacy}
    </div>`;
}

// Root language-choice page (multilingual, lives at /index.html).
export function renderRoot(all, site) {
  const def = all[site.defaultLanguage];
  const buttons = site.languages
    .map((code) => {
      const t = all[code];
      return `<li><a class="lang-choice" href="${code}/index.html" hreflang="${code}" lang="${code}" data-lang="${code}"><span class="lc-short" aria-hidden="true">${esc(t.meta.short)}</span><span class="lc-name">${esc(t.meta.langName)}</span><span class="lc-role">${esc(t.site.role)}</span></a></li>`;
    })
    .join('');
  const alternates = site.languages
    .map((code) => `<link rel="alternate" hreflang="${code}" href="${code}/index.html">`)
    .join('\n  ');
  return `<!DOCTYPE html>
<html lang="${site.defaultLanguage}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta http-equiv="Content-Security-Policy" content="${CSP}">
  <title>${esc(def.site.name)} · ${esc(all.en.site.name)}</title>
  <meta name="description" content="${esc(def.pages.index.description)} / ${esc(all.en.pages.index.description)}">
  ${alternates}
  <link rel="alternate" hreflang="x-default" href="index.html">
  <link rel="icon" href="assets/img/favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="assets/css/style.css">
  <script src="assets/js/lang.js" defer></script>
</head>
<body class="page-root" data-root="true">
  <main id="main" class="root-main">
    <div class="root-card reveal">
      <span class="brand-mark big" aria-hidden="true">DU</span>
      <h1>${esc(def.site.name)} <span class="muted" lang="en">/ ${esc(all.en.site.name)}</span></h1>
      <p class="root-prompt"><span lang="kk">${esc(all.kk.ui.languageNav)}</span> · <span lang="ru">${esc(all.ru.ui.languageNav)}</span> · <span lang="en">${esc(all.en.ui.languageNav)}</span></p>
      <nav aria-label="${esc(def.ui.languageNav)} / ${esc(all.en.ui.languageNav)}"><ul class="root-langs">${buttons}</ul></nav>
    </div>
  </main>
</body>
</html>
`;
}

// 404 page: served by .htaccess from any path, so all URLs are absolute.
export function render404(all, site) {
  const blocks = site.languages
    .map((code) => {
      const t = all[code];
      return `<section lang="${code}" class="nf-block"><h2>${esc(t.notFound.title)}</h2><p>${esc(t.notFound.text)}</p><p><a class="btn btn-ghost" href="/${code}/index.html" hreflang="${code}">${esc(t.notFound.back)} ${icon.arrow}</a></p></section>`;
    })
    .join('');
  return `<!DOCTYPE html>
<html lang="${site.defaultLanguage}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta http-equiv="Content-Security-Policy" content="${CSP}">
  <meta name="robots" content="noindex">
  <title>404 — ${esc(all.kk.notFound.title)} / ${esc(all.ru.notFound.title)} / ${esc(all.en.notFound.title)}</title>
  <link rel="icon" href="/assets/img/favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="/assets/css/style.css">
</head>
<body class="page-404">
  <main id="main" class="root-main">
    <div class="root-card">
      <p class="nf-code" aria-hidden="true">404</p>
      <h1><span lang="kk">${esc(all.kk.notFound.title)}</span> · <span lang="ru">${esc(all.ru.notFound.title)}</span> · <span lang="en">${esc(all.en.notFound.title)}</span></h1>
      ${blocks}
    </div>
  </main>
</body>
</html>
`;
}
