/* Linto Coffe: site-wide behaviour (vanilla JS, no dependencies) */
(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- Header: transparent over the hero, solid after scrolling ---- */
  var header = document.querySelector('.site-header');
  function onScroll() {
    if (!header) return;
    header.classList.toggle('is-solid', window.scrollY > 60);
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---- Mobile navigation ---- */
  var toggle = document.querySelector('.menu-toggle');
  var mobileNav = document.getElementById('mobile-nav');
  function setMenu(open) {
    if (!toggle || !mobileNav) return;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    mobileNav.classList.toggle('open', open);
    header.classList.toggle('menu-open', open);
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) { mobileNav.removeAttribute('inert'); } else { mobileNav.setAttribute('inert', ''); }
  }
  if (toggle && mobileNav) {
    mobileNav.setAttribute('inert', '');
    toggle.addEventListener('click', function () { setMenu(toggle.getAttribute('aria-expanded') !== 'true'); });
    mobileNav.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') { setMenu(false); toggle.focus(); }
    });
    window.addEventListener('resize', function () { if (window.innerWidth >= 1024) setMenu(false); });
  }

  /* ---- Section reveals ---- */
  var revealEls = document.querySelectorAll('.reveal, .reveal-img');
  if (!('IntersectionObserver' in window) || reduce) {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  }

  /* ---- Gentle parallax on full-bleed bands ---- */
  var bands = document.querySelectorAll('.band');
  if (bands.length && !reduce) {
    var ticking = false;
    var update = function () {
      bands.forEach(function (b) {
        var img = b.querySelector('img');
        var r = b.getBoundingClientRect();
        if (!img || r.bottom < 0 || r.top > window.innerHeight) return;
        var progress = (r.top + r.height / 2 - window.innerHeight / 2) / window.innerHeight;
        img.style.transform = 'translate3d(0,' + (progress * -60).toFixed(1) + 'px,0)';
      });
      ticking = false;
    };
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    update();
  }

  /* ---- Menu page: highlight the category in view ---- */
  var menuLinks = document.querySelectorAll('.menu-nav a');
  if (menuLinks.length && 'IntersectionObserver' in window) {
    var sections = [];
    menuLinks.forEach(function (a) {
      var s = document.querySelector(a.getAttribute('href'));
      if (s) sections.push({ a: a, s: s });
    });
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        menuLinks.forEach(function (l) { l.classList.remove('active'); l.removeAttribute('aria-current'); });
        var hit = sections.filter(function (x) { return x.s === en.target; })[0];
        if (hit) {
          hit.a.classList.add('active'); hit.a.setAttribute('aria-current', 'true');
          var bar = hit.a.closest('ul');
          if (bar && bar.scrollWidth > bar.clientWidth) bar.scrollTo({ left: hit.a.offsetLeft - 24, behavior: reduce ? 'auto' : 'smooth' });
        }
      });
    }, { rootMargin: '-35% 0px -60% 0px' });
    sections.forEach(function (x) { spy.observe(x.s); });
  }

  /* ---- Footer year ---- */
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();
