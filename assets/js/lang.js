// Remembers the visitor's language choice and redirects from the root page (FR-08, AC-03).
(function () {
  'use strict';
  var KEY = 'lang';
  var SUPPORTED = ['kk', 'ru', 'en'];

  function read() {
    try { return window.localStorage.getItem(KEY); } catch (e) { return null; }
  }
  function save(lang) {
    if (SUPPORTED.indexOf(lang) === -1) return;
    try { window.localStorage.setItem(KEY, lang); } catch (e) { /* storage disabled: ignore */ }
  }

  // Root page: send returning visitors to their language (unless ?choose is present).
  if (document.body && document.body.getAttribute('data-root') === 'true') {
    var saved = read();
    if (SUPPORTED.indexOf(saved) !== -1 && window.location.search.indexOf('choose') === -1) {
      window.location.replace(saved + '/index.html');
      return;
    }
  }

  document.addEventListener('click', function (event) {
    var link = event.target.closest ? event.target.closest('a[data-lang]') : null;
    if (link) save(link.getAttribute('data-lang'));
  });

  // Visiting a language page also counts as a choice.
  var htmlLang = document.documentElement.getAttribute('lang');
  if (!document.body.hasAttribute('data-root') && !document.body.classList.contains('page-404')) save(htmlLang);
})();
