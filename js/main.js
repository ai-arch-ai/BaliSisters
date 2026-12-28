/* ==========================================================================
   Bali Sisters - Shared Vanilla JavaScript (Mobile Menu, Header, Emblem)
   ========================================================================== */
(function () {
  'use strict';

  var header = document.querySelector('.site-header');
  var menuBtn = document.querySelector('.menu-toggle');
  var mobileNav = document.getElementById('mobile-nav');

  // Subtle header shadow when scrolling
  function updateHeaderScroll() {
    if (!header) return;
    if (window.scrollY > 12) {
      header.classList.add('is-scrolled');
    } else {
      header.classList.remove('is-scrolled');
    }
  }

  window.addEventListener('scroll', updateHeaderScroll, { passive: true });
  updateHeaderScroll();

  // Accessible mobile hamburger toggle
  if (menuBtn && mobileNav) {
    function closeMenu() {
      menuBtn.setAttribute('aria-expanded', 'false');
      mobileNav.classList.remove('is-open');
    }

    menuBtn.addEventListener('click', function () {
      var expanded = menuBtn.getAttribute('aria-expanded') === 'true';
      menuBtn.setAttribute('aria-expanded', String(!expanded));
      mobileNav.classList.toggle('is-open', !expanded);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menuBtn.getAttribute('aria-expanded') === 'true') {
        closeMenu();
        menuBtn.focus();
      }
    });

    mobileNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeMenu);
    });
  }

  // Top-Right Year of the Goat Blessing Popover Toggle
  var zodiacBtn = document.getElementById('zodiac-emblem-btn');
  var zodiacWrap = zodiacBtn ? zodiacBtn.closest('.zodiac-emblem-wrap') : null;
  if (zodiacBtn && zodiacWrap) {
    zodiacBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = zodiacWrap.classList.toggle('is-open');
      zodiacBtn.setAttribute('aria-expanded', String(open));
    });

    document.addEventListener('click', function (e) {
      if (!zodiacWrap.contains(e.target) && zodiacWrap.classList.contains('is-open')) {
        zodiacWrap.classList.remove('is-open');
        zodiacBtn.setAttribute('aria-expanded', 'false');
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && zodiacWrap.classList.contains('is-open')) {
        zodiacWrap.classList.remove('is-open');
        zodiacBtn.setAttribute('aria-expanded', 'false');
        zodiacBtn.focus();
      }
    });
  }
})();
