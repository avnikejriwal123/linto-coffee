/* Reservation request: validates, then opens WhatsApp with a prefilled message.
   This is a request only. Nothing is booked until the café replies. */
(function () {
  'use strict';
  var WHATSAPP = 'https://wa.me/919686643411'; // official number from the café's Linktree
  var form = document.getElementById('reserve-form');
  if (!form) return;

  var f = {
    name: form.elements.name, phone: form.elements.phone, date: form.elements.date,
    time: form.elements.time, guests: form.elements.guests, message: form.elements.message
  };
  var sent = document.getElementById('sent');

  function pad(n) { return String(n).padStart(2, '0'); }
  function todayISO() { var d = new Date(); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  f.date.min = todayISO();

  /* 10-digit Indian mobile, optionally prefixed with +91 / 91 / 0 */
  function normalisePhone(raw) {
    var d = raw.replace(/[\s\-().]/g, '');
    var m = d.match(/^(?:\+?91|0)?([6-9]\d{9})$/);
    return m ? m[1] : null;
  }

  function validate() {
    var e = {};
    if (f.name.value.trim().length < 2) e.name = 'Please enter your name.';
    if (!normalisePhone(f.phone.value)) e.phone = 'Enter a 10-digit Indian mobile number, e.g. 98765 43210.';
    if (!f.date.value) e.date = 'Please choose a date.';
    else if (f.date.value < todayISO()) e.date = 'Please choose today or a future date.';
    if (!f.time.value) e.time = 'Please choose a preferred time.';
    var g = Number(f.guests.value);
    if (!f.guests.value) e.guests = 'Please enter the number of guests.';
    else if (!Number.isInteger(g) || g < 1 || g > 20) e.guests = 'Guests must be between 1 and 20. For larger groups, use the events enquiry.';
    if (f.message.value.length > 400) e.message = 'Please keep the note under 400 characters.';
    return e;
  }

  function showErrors(errs) {
    Object.keys(f).forEach(function (k) {
      var field = f[k];
      var box = document.getElementById(k + '-err');
      if (errs[k]) {
        field.setAttribute('aria-invalid', 'true');
        field.setAttribute('aria-describedby', k + '-err');
        box.textContent = errs[k];
      } else {
        field.removeAttribute('aria-invalid');
        field.removeAttribute('aria-describedby');
        box.textContent = '';
      }
    });
  }

  function fmtDate(iso) {
    var p = iso.split('-').map(Number);
    return new Date(p[0], p[1] - 1, p[2]).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
  }
  function fmtTime(t) {
    var p = t.split(':').map(Number);
    return (p[0] % 12 || 12) + ':' + pad(p[1]) + ' ' + (p[0] >= 12 ? 'pm' : 'am');
  }

  function buildMessage() {
    var lines = [
      'Hello Linto Coffe, I would like to request a table.', '',
      'Name: ' + f.name.value.trim(),
      'Phone: +91 ' + normalisePhone(f.phone.value),
      'Date: ' + fmtDate(f.date.value),
      'Preferred time: ' + fmtTime(f.time.value),
      'Guests: ' + Number(f.guests.value)
    ];
    if (f.message.value.trim()) lines.push('Note: ' + f.message.value.trim());
    lines.push('', 'Sent from the Linto Coffe website. This is a request; please confirm availability. Thank you!');
    return lines.join('\n');
  }

  form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    var errs = validate();
    showErrors(errs);
    var first = Object.keys(f).filter(function (k) { return errs[k]; })[0];
    if (first) { f[first].focus(); sent.hidden = true; return; }
    var link = WHATSAPP + '?text=' + encodeURIComponent(buildMessage());
    sent.hidden = false;
    sent.querySelector('a').href = link;
    window.open(link, '_blank', 'noopener,noreferrer');
  });

  Object.keys(f).forEach(function (k) {
    f[k].addEventListener('input', function () {
      if (f[k].getAttribute('aria-invalid') && !validate()[k]) {
        f[k].removeAttribute('aria-invalid');
        f[k].removeAttribute('aria-describedby');
        document.getElementById(k + '-err').textContent = '';
      }
    });
  });
})();
