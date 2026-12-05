// Contact form: validation messages come from data-* attributes in the page language (FR-09).
// Nothing is sent to a server; a valid form opens the visitor's mail program via mailto:.
(function () {
  'use strict';
  var form = document.getElementById('contact-form');
  if (!form) return;

  form.noValidate = true; // JS validation replaces the browser's; without JS native validation still works (R-14)
  var d = form.dataset;
  var status = form.querySelector('.form-status');
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function check(field) {
    var value = field.value.trim();
    if (!value) return d.errRequired;
    if (field.type === 'email' && !EMAIL_RE.test(value)) return d.errEmail;
    var min = parseInt(field.getAttribute('minlength') || '0', 10);
    var max = parseInt(field.getAttribute('maxlength') || '100000', 10);
    if (value.length < min) return d.errShort;
    if (value.length > max) return d.errLong;
    return null;
  }

  function show(field, message) {
    var box = document.getElementById(field.id + '-err');
    // textContent (never innerHTML): user input and messages are treated as plain text.
    box.textContent = message || '';
    if (message) field.setAttribute('aria-invalid', 'true');
    else field.removeAttribute('aria-invalid');
  }

  var fields = Array.prototype.slice.call(form.querySelectorAll('input, textarea'));
  // Errors appear only after the first submit attempt. Showing them on blur moved the
  // Send button down while it was being clicked, so the click was lost (defect D-03).
  var attempted = false;

  fields.forEach(function (field) {
    field.addEventListener('input', function () {
      if (field.getAttribute('aria-invalid') === 'true') show(field, check(field));
    });
    field.addEventListener('blur', function () {
      if (attempted) show(field, check(field));
    });
  });

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    attempted = true;
    var firstInvalid = null;
    fields.forEach(function (field) {
      var err = check(field);
      show(field, err);
      if (err && !firstInvalid) firstInvalid = field;
    });
    if (firstInvalid) {
      status.textContent = d.summary;
      status.className = 'form-status is-error';
      firstInvalid.focus();
      return;
    }
    if (!d.to) return;
    var name = form.elements.name.value.trim();
    var email = form.elements.email.value.trim();
    var message = form.elements.message.value.trim();
    var url = 'mailto:' + encodeURIComponent(d.to).replace('%40', '@') +
      '?subject=' + encodeURIComponent(d.subject + ' — ' + name) +
      '&body=' + encodeURIComponent(message + '\n\n— ' + name + ' <' + email + '>');
    // Long (especially Cyrillic) messages make mailto: URLs that some mail programs cut off (R-03).
    if (url.length > 1800) {
      status.textContent = d.tooLong;
      status.className = 'form-status is-error';
      return;
    }
    form.setAttribute('data-last-mailto', url); // read by the automated end-to-end test
    status.textContent = d.success;
    status.className = 'form-status is-success';
    window.location.href = url;
  });
})();
