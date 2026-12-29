/* ==========================================================================
   Bali Sisters — 2027 Home Page Interactive Experiences (Vanilla JS)
   ========================================================================== */
(function () {
  'use strict';

  document.documentElement.classList.add('js-ready');

  /* 1. Top Scroll Progress Bar & Mobile Floating Quick-Book Bar */
  var progressBar = document.getElementById('scroll-progress');
  var mobileBar = document.getElementById('mobile-sticky-bar');

  function onScroll() {
    var scrollTop = window.scrollY || document.documentElement.scrollTop;
    var docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (progressBar && docHeight > 0) {
      var pct = Math.min(100, Math.max(0, (scrollTop / docHeight) * 100));
      progressBar.style.width = pct.toFixed(1) + '%';
    }
    if (mobileBar) {
      if (scrollTop > 420 && (docHeight - scrollTop) > 260) {
        mobileBar.classList.add('is-visible');
      } else {
        mobileBar.classList.remove('is-visible');
      }
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* 2. Live Sydney (Bondi) Studio Open Status Pill */
  var statusText = document.getElementById('studio-status-text');
  var statusDot = document.getElementById('studio-status-dot');
  if (statusText && statusDot) {
    try {
      var sydneyHour = parseInt(
        new Intl.DateTimeFormat('en-AU', {
          timeZone: 'Australia/Sydney',
          hour: 'numeric',
          hour12: false
        }).format(new Date()),
        10
      );
      if (sydneyHour >= 10 && sydneyHour < 19) {
        statusText.textContent = 'Open Now in Bondi \u2022 Today 10am \u2013 7pm';
        statusDot.classList.remove('is-closed');
      } else if (sydneyHour < 10) {
        statusText.textContent = 'Opens Today at 10am in Bondi \u2022 Online Booking Open 24/7';
        statusDot.classList.add('is-closed');
      } else {
        statusText.textContent = 'Open 7 Days in Bondi (10am \u2013 7pm) \u2022 Book Online 24/7';
        statusDot.classList.add('is-closed');
      }
    } catch (e) {
      statusText.textContent = 'Open 7 Days in Bondi \u2022 10am \u2013 7pm';
    }
  }

  /* 3. Scroll-Reveal Choreography */
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    revealEls.forEach(function (el) {
      io.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add('is-visible');
    });
  }

  /* 4. Interactive "Find Your Ideal Massage" Wellness Matcher */
  var filterRecommendations = {
    all: '<strong>Not sure which to pick?</strong> Tap how you want to feel above, or choose any duration below to preview live pricing.',
    relax: '<strong>Therapist Tip for Melting Stress:</strong> Our <em>Balinese Traditional Massage</em>, warm <em>Hot Stone</em>, and custom-blended <em>Aromatherapy</em> soothe your nervous system with gentle-to-medium flowing strokes.',
    pain: '<strong>Therapist Tip for Neck, Back &amp; Knots:</strong> Choose <em>Remedial Massage</em> for targeted relief of stubborn muscular and posture tension, or <em>Deep Tissue</em> for firm pressure-point release.',
    recovery: '<strong>Therapist Tip for Muscle &amp; Gym Recovery:</strong> Our signature <em>Deep Tissue</em> and <em>Remedial Massage</em> flush lymphatic tension, improve joint mobility, and restore tight muscles.',
    feet: '<strong>Therapist Tip for Tired Feet &amp; Energy Flow:</strong> Ancient <em>Reflexology</em> stimulates foot pressure points connected to your organs and energy centres—a Bondi local favourite!',
    sleep: '<strong>Therapist Tip for Deep Sleep &amp; Calm Mind:</strong> Organic <em>Aromatherapy</em> essential oils, warm basalt <em>Hot Stones</em>, or grounding <em>Reflexology</em> quiet a busy mind and support restorative rest.'
  };

  var filterBtns = document.querySelectorAll('.filter-pill');
  var therapyCards = document.querySelectorAll('.therapy-card-2027');
  var matcherBanner = document.getElementById('matcher-banner');

  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var filter = btn.getAttribute('data-filter') || 'all';

      filterBtns.forEach(function (b) {
        var active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });

      if (matcherBanner && filterRecommendations[filter]) {
        matcherBanner.innerHTML = filterRecommendations[filter];
      }

      therapyCards.forEach(function (card) {
        var tags = (card.getAttribute('data-tags') || '').split(',');
        if (filter === 'all') {
          card.classList.remove('is-hidden', 'is-recommended');
        } else if (tags.indexOf(filter) !== -1) {
          card.classList.remove('is-hidden');
          card.classList.add('is-recommended');
        } else {
          card.classList.remove('is-recommended');
          card.classList.add('is-hidden');
        }
      });
    });
  });

  /* 5. Interactive Duration & Live Price Switcher Inside Each Card */
  therapyCards.forEach(function (card) {
    var durBtns = card.querySelectorAll('.duration-btn');
    var priceAmount = card.querySelector('.live-price-amount');
    var priceUnit = card.querySelector('.live-price-unit');

    durBtns.forEach(function (dBtn) {
      dBtn.addEventListener('click', function () {
        durBtns.forEach(function (b) {
          b.classList.toggle('is-selected', b === dBtn);
        });
        if (priceAmount) {
          priceAmount.textContent = dBtn.getAttribute('data-price') || '';
          priceAmount.classList.add('is-popping');
          setTimeout(function () {
            priceAmount.classList.remove('is-popping');
          }, 190);
        }
        if (priceUnit) {
          priceUnit.textContent = '/ ' + (dBtn.getAttribute('data-label') || '');
        }
      });
    });
  });

  /* 6. Interactive Photo Gallery Lightbox */
  var galleryItems = document.querySelectorAll('.gallery-item');
  var lightbox = document.getElementById('gallery-lightbox');
  var lbImg = document.getElementById('lightbox-img');
  var lbCaption = document.getElementById('lightbox-caption');
  var lbCounter = document.getElementById('lightbox-counter');
  var lbClose = document.getElementById('lightbox-close');
  var lbPrev = document.getElementById('lightbox-prev');
  var lbNext = document.getElementById('lightbox-next');
  var currentPhotoIdx = 0;

  function showPhoto(index) {
    if (!galleryItems.length || !lbImg) return;
    currentPhotoIdx = (index + galleryItems.length) % galleryItems.length;
    var item = galleryItems[currentPhotoIdx];
    var src = item.getAttribute('data-full') || '';
    var caption = item.getAttribute('data-caption') || '';
    lbImg.src = src;
    lbImg.alt = caption;
    if (lbCaption) lbCaption.textContent = caption;
    if (lbCounter) lbCounter.textContent = (currentPhotoIdx + 1) + ' / ' + galleryItems.length;
  }

  function openLightbox(index) {
    if (!lightbox) return;
    showPhoto(index);
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    if (lbClose) lbClose.focus();
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
  }

  galleryItems.forEach(function (item, idx) {
    item.addEventListener('click', function () {
      openLightbox(idx);
    });
  });

  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  if (lbPrev) lbPrev.addEventListener('click', function () { showPhoto(currentPhotoIdx - 1); });
  if (lbNext) lbNext.addEventListener('click', function () { showPhoto(currentPhotoIdx + 1); });
  if (lightbox) {
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener('keydown', function (e) {
    if (!lightbox || !lightbox.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') showPhoto(currentPhotoIdx - 1);
    if (e.key === 'ArrowRight') showPhoto(currentPhotoIdx + 1);
  });

  /* 7. Interactive Swipeable Google Reviews Carousel */
  var track = document.getElementById('reviews-track');
  var prevReviewBtn = document.getElementById('reviews-prev');
  var nextReviewBtn = document.getElementById('reviews-next');
  var dotsWrap = document.getElementById('reviews-dots');

  if (track) {
    var slides = track.querySelectorAll('.review-slide');
    var dots = [];

    if (dotsWrap && slides.length) {
      slides.forEach(function (_, idx) {
        var dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'carousel-dot' + (idx === 0 ? ' is-active' : '');
        dot.setAttribute('aria-label', 'Go to review ' + (idx + 1));
        dot.addEventListener('click', function () {
          var slideWidth = slides[0].offsetWidth + 20;
          track.scrollTo({ left: idx * slideWidth, behavior: 'smooth' });
        });
        dotsWrap.appendChild(dot);
        dots.push(dot);
      });
    }

    function updateActiveDot() {
      if (!slides.length || !dots.length) return;
      var slideWidth = slides[0].offsetWidth + 20;
      var idx = Math.round(track.scrollLeft / slideWidth);
      idx = Math.max(0, Math.min(dots.length - 1, idx));
      dots.forEach(function (d, i) {
        d.classList.toggle('is-active', i === idx);
      });
    }

    track.addEventListener('scroll', updateActiveDot, { passive: true });

    if (prevReviewBtn) {
      prevReviewBtn.addEventListener('click', function () {
        var step = slides.length ? slides[0].offsetWidth + 20 : 340;
        track.scrollBy({ left: -step, behavior: 'smooth' });
      });
    }
    if (nextReviewBtn) {
      nextReviewBtn.addEventListener('click', function () {
        var step = slides.length ? slides[0].offsetWidth + 20 : 340;
        if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 10) {
          track.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          track.scrollBy({ left: step, behavior: 'smooth' });
        }
      });
    }
  }

  /* 8. Outcome Bento Cards -> Smooth Scroll & Spotlight Matching Treatment Card */
  var bentoCards = document.querySelectorAll('.bento-card[data-target-card]');
  bentoCards.forEach(function (bCard) {
    bCard.addEventListener('click', function (e) {
      var targetId = bCard.getAttribute('data-target-card');
      var targetEl = targetId ? document.getElementById(targetId) : null;
      if (!targetEl) return;
      e.preventDefault();

      // Ensure "All Treatments" filter is active so target card is visible
      var allFilterBtn = document.querySelector('.filter-pill[data-filter="all"]');
      if (allFilterBtn && !allFilterBtn.classList.contains('is-active')) {
        allFilterBtn.click();
      }

      targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      therapyCards.forEach(function (c) {
        c.classList.remove('is-spotlighted');
      });
      setTimeout(function () {
        targetEl.classList.add('is-spotlighted');
      }, 320);
    });
  });
})();
