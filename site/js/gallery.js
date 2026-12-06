/* Gallery: category filter and keyboard-accessible lightbox */
(function () {
  'use strict';
  var grid = document.getElementById('gallery-grid');
  var lb = document.getElementById('lightbox');
  if (!grid || !lb) return;

  var items = Array.prototype.slice.call(grid.querySelectorAll('li'));
  var filterBtns = document.querySelectorAll('.filters button');
  var img = lb.querySelector('img');
  var cap = lb.querySelector('figcaption');
  var count = lb.querySelector('.lb-count');
  var closeBtn = lb.querySelector('.lb-close');
  var opener = null;
  var index = 0;

  function visible() { return items.filter(function (li) { return !li.hidden; }); }

  /* ---- Filter ---- */
  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var cat = btn.getAttribute('data-filter');
      filterBtns.forEach(function (b) { b.setAttribute('aria-pressed', String(b === btn)); });
      items.forEach(function (li) { li.hidden = !(cat === 'all' || li.getAttribute('data-cat') === cat); });
    });
  });

  /* ---- Lightbox ---- */
  function show(i) {
    var list = visible();
    index = (i + list.length) % list.length;
    var b = list[index].querySelector('button');
    img.src = b.getAttribute('data-full');
    img.alt = b.getAttribute('data-alt');
    cap.textContent = b.getAttribute('data-caption');
    count.textContent = (index + 1) + ' / ' + list.length;
  }
  function open(btn) {
    opener = btn;
    var list = visible();
    var i = list.indexOf(btn.closest('li'));
    show(i < 0 ? 0 : i);
    lb.classList.add('open');
    lb.removeAttribute('aria-hidden');
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  }
  function close() {
    lb.classList.remove('open');
    lb.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (opener) opener.focus();
  }
  grid.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-full]');
    if (b) open(b);
  });
  lb.addEventListener('click', function (e) {
    if (e.target === lb || e.target.classList.contains('lb-stage')) close();
  });
  lb.querySelector('.lb-close').addEventListener('click', close);
  lb.querySelector('.lb-prev').addEventListener('click', function () { show(index - 1); });
  lb.querySelector('.lb-next').addEventListener('click', function () { show(index + 1); });
  document.addEventListener('keydown', function (e) {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowLeft') show(index - 1);
    else if (e.key === 'ArrowRight') show(index + 1);
    else if (e.key === 'Tab') {
      var f = lb.querySelectorAll('button');
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
})();
