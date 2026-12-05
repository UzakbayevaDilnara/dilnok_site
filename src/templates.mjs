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
  mail: '<svg aria-hidden="true" focusable="false" width="18" height="18" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M3 8l9 6 9-6" fill="none" stroke="currentColor" stroke-width="2"/></svg>'
};

// Five-petal sakura blossom (each petal has the characteristic notch at its tip).
function blossom(cx, cy, r, cls = 'i-petal') {
  const petal = `M0 0 C ${-0.55 * r} ${-0.35 * r} ${-0.6 * r} ${-0.95 * r} ${-0.18 * r} ${-r} L 0 ${-0.82 * r} L ${0.18 * r} ${-r} C ${0.6 * r} ${-0.95 * r} ${0.55 * r} ${-0.35 * r} 0 0Z`;
  const petals = [0, 72, 144, 216, 288].map((a) => `<path d="${petal}" transform="rotate(${a})"/>`).join('');
  // Outer <g> positions the flower; inner <g> can be animated with CSS transforms
  // without overriding the position.
  return `<g transform="translate(${cx} ${cy})"><g class="${cls}">${petals}<circle r="${0.17 * r}" class="i-core"/></g></g>`;
}

// Hand-made section icons in a Japanese motif (decorative: aria-hidden).
const svgIcon = (body, extra = '') =>
  `<svg class="ico${extra}" aria-hidden="true" focusable="false" viewBox="0 0 48 48" width="48" height="48">${body}</svg>`;
const pageIcons = {
  // Torii gate
  index: svgIcon(`<circle cx="24" cy="26" r="20" class="i-soft"/>
    <path d="M5 11 Q24 5 43 11 L42 15 Q24 10 6 15Z" class="i-seal"/>
    <rect x="9" y="19" width="30" height="3.4" rx="1.2" class="i-seal"/>
    <rect x="13" y="14" width="4" height="29" rx="1.6" class="i-seal"/><rect x="31" y="14" width="4" height="29" rx="1.6" class="i-seal"/>
    <rect x="22" y="14" width="4" height="6" class="i-seal"/>${blossom(40, 38, 6)}`),
  // Graduation cap with a blossom tassel
  education: svgIcon(`<circle cx="24" cy="26" r="20" class="i-soft"/>
    <path d="M12 23 v8 q12 7 24 0 v-8 l-12 5z" class="i-ink"/>
    <path d="M3 18 L24 9 L45 18 L24 27Z" class="i-ink2"/>
    <path d="M39 20 v11" class="i-line"/>${blossom(39, 35, 5)}`),
  // Open book with a sakura bookmark
  portfolio: svgIcon(`<circle cx="24" cy="26" r="20" class="i-soft"/>
    <path d="M5 13 q10-4 19 2 v25 q-9-5-19-2z" class="i-paper"/><path d="M43 13 q-10-4 -19 2 v25 q9-5 19-2z" class="i-paper2"/>
    <path d="M24 15 v25" class="i-line"/><path d="M10 20 q6-1.5 10 1 M10 25 q6-1.5 10 1 M28 21 q4-2.5 10-1 M28 26 q4-2.5 10-1" class="i-line thin"/>
    <path d="M33 11 v12 l2.5-2 l2.5 2 v-12z" class="i-seal"/>${blossom(14, 33, 4)}`),
  // Uchiwa fan with a blossom
  activities: svgIcon(`<circle cx="24" cy="26" r="20" class="i-soft"/>
    <rect x="22.4" y="30" width="3.2" height="15" rx="1.6" class="i-ink"/>
    <circle cx="24" cy="19" r="14" class="i-paper"/><path d="M24 33 V6 M24 33 L14 9 M24 33 L34 9 M24 33 L10.5 15 M24 33 L37.5 15" class="i-line thin"/>
    ${blossom(24, 19, 7)}`),
  // Paper lantern (chōchin)
  plans: svgIcon(`<circle cx="24" cy="26" r="20" class="i-soft"/>
    <path d="M24 2 v4" class="i-line"/><rect x="18" y="6" width="12" height="4" rx="1.5" class="i-ink"/>
    <ellipse cx="24" cy="24" rx="13" ry="14.5" class="i-seal"/>
    <path d="M11.6 19 h24.8 M11 24 h26 M11.6 29 h24.8" class="i-line light"/>
    <rect x="18" y="38" width="12" height="4" rx="1.5" class="i-ink"/><path d="M24 42 v5" class="i-line"/>`),
  // Envelope sealed with a blossom
  contact: svgIcon(`<circle cx="24" cy="26" r="20" class="i-soft"/>
    <rect x="5" y="13" width="38" height="26" rx="5" class="i-paper"/>
    <path d="M6 16 l18 13 l18-13" class="i-line"/>${blossom(24, 29, 7)}`)
};

// Home illustration: moon, Mt Fuji, a sakura branch and a hanko seal with initials.
const heroArt = `
<svg class="hero-art" aria-hidden="true" focusable="false" viewBox="0 0 320 300" width="320" height="300">
  <circle cx="170" cy="150" r="120" class="art-moon"/>
  <path d="M40 262 L128 150 Q136 140 146 140 L194 140 Q204 140 212 150 L300 262Z" class="art-fuji"/>
  <path d="M128 150 Q136 140 146 140 L194 140 Q204 140 212 150 L198 168 L186 158 L172 172 L158 158 L144 170Z" class="art-snow"/>
  <path d="M0 272 Q80 246 160 258 Q240 270 320 244 L320 300 L0 300Z" class="art-hill"/><path d="M0 286 Q110 268 200 280 Q270 288 320 274 L320 300 L0 300Z" class="art-hill2"/>
  <path d="M0 36 Q70 40 120 74 Q150 94 196 92 M84 52 Q92 26 116 16 M126 78 Q134 112 164 128" class="art-branch"/>
  ${blossom(58, 40, 15, 'art-bl b1')}${blossom(112, 18, 12, 'art-bl b2')}${blossom(118, 70, 17, 'art-bl b3')}
  ${blossom(164, 128, 13, 'art-bl b4')}${blossom(196, 92, 11, 'art-bl b5')}${blossom(30, 66, 10, 'art-bl b6')}
  <circle cx="150" cy="96" r="5" class="art-bud"/><circle cx="90" cy="70" r="4" class="art-bud"/>
  <g transform="translate(246 196)"><g class="hanko"><rect x="-30" y="-30" width="60" height="60" rx="10" class="hanko-bg"/><rect x="-24" y="-24" width="48" height="48" rx="6" class="hanko-line"/><text x="0" y="9" text-anchor="middle" class="hanko-text">DU</text></g></g>
</svg>`;

// Falling sakura petals (pure CSS animation, hidden from assistive tech, off with reduced motion).
// Two layers: many petals behind the content, a few light ones drifting in front of it.
const petals =
  `<div class="sakura" aria-hidden="true">${'<span class="petal"></span>'.repeat(40)}</div>` +
  `<div class="sakura sakura-front" aria-hidden="true">${'<span class="petal"></span>'.repeat(6)}</div>`;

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
    <a class="brand" href="index.html"><span class="brand-mark" aria-hidden="true"><svg aria-hidden="true" viewBox="-10 -10 20 20" width="18" height="18" focusable="false">${blossom(0, 0, 9, 'bm-bl')}</svg><span>DU</span></span><span class="brand-text"><span class="brand-name">${esc(t.site.name)}</span><span class="brand-role">${esc(t.site.role)}</span></span></a>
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
  ${petals}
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

function pageHead(p, extra = '', page = '') {
  return `
    <section class="page-head wrap reveal">
      ${pageIcons[page] ? `<div class="page-icon">${pageIcons[page]}</div>` : ''}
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
  return pageHead(p, '', ctx.page) + p.sections.map(section).join('');
}

export function renderHome(ctx) {
  const { t } = ctx;
  const p = t.pages.index;
  const cards = p.cards
    .map(
      (c) => `<a class="card card-link" href="${esc(c.page)}.html"><span class="card-icon">${pageIcons[c.page] || ''}</span><h3>${esc(c.title)}</h3><p>${esc(c.text)}</p><span class="card-more">${esc(t.ui.readMore)} ${icon.arrow}</span></a>`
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
    </section>
    <section class="block wrap reveal thanks-corner" aria-labelledby="thanks-title">
      <h2 id="thanks-title">${esc(p.thanks.heading)}</h2>
      <figure class="ema">
        <span class="ema-cord" aria-hidden="true"></span>
        <svg class="ema-flower" aria-hidden="true" focusable="false" viewBox="-12 -12 24 24" width="44" height="44">${blossom(0, 0, 11, 'i-petal')}</svg>
        <blockquote>
          <p class="ema-to">${esc(p.thanks.to)}</p>
          ${p.thanks.paragraphs.map((x) => `<p>${esc(x)}</p>`).join('')}
        </blockquote>
        <figcaption>— ${esc(p.thanks.signature)}</figcaption>
      </figure>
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
  return `${pageHead(p, emailLine, 'contact')}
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
  ${petals}
  <main id="main" class="root-main">
    <div class="root-card reveal">
      <div class="root-art">${heroArt}</div>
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
  ${petals}
  <main id="main" class="root-main">
    <div class="root-card">
      <div class="page-icon center">${pageIcons.plans}</div><p class="nf-code" aria-hidden="true">404</p>
      <h1><span lang="kk">${esc(all.kk.notFound.title)}</span> · <span lang="ru">${esc(all.ru.notFound.title)}</span> · <span lang="en">${esc(all.en.notFound.title)}</span></h1>
      ${blocks}
    </div>
  </main>
</body>
</html>
`;
}
