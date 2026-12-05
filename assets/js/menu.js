// Accessible mobile menu. Without JavaScript the navigation is simply always visible.
(function () {
  'use strict';
  var button = document.querySelector('.menu-btn');
  var nav = document.getElementById('main-nav');
  if (!button || !nav) return;

  document.documentElement.classList.add('has-js-menu');
  button.hidden = false;

  function setOpen(open) {
    button.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
  }

  button.addEventListener('click', function () {
    setOpen(button.getAttribute('aria-expanded') !== 'true');
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && button.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      button.focus();
    }
  });
})();
