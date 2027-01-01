/* ==========================================================================
   Bali Sisters — Cookie-Free GoatCounter Analytics & Conversion Tracking
   Dashboard: https://balisisters.goatcounter.com
   ========================================================================== */
(function () {
  'use strict';

  var GOATCOUNTER_ENDPOINT = 'https://balisisters.goatcounter.com/count';
  var GOATCOUNTER_SCRIPT_SRC = 'https://gc.zgo.at/count.js';

  var host = (window.location.hostname || '').toLowerCase();
  var isLocalTest =
    host === 'localhost' ||
    host === '127.0.0.1' ||
    host === '::1' ||
    host === '[::1]' ||
    host === '';

  var hasEndpoint = GOATCOUNTER_ENDPOINT.indexOf('goatcounter.com/count') !== -1;

  // Allow sending a live test ping from localhost ONLY when ?gc_debug=1 is added to the URL
  var forceLiveDebug =
    isLocalTest &&
    hasEndpoint &&
    window.location.search.indexOf('gc_debug=1') !== -1;

  var shouldSendToGoatCounter = hasEndpoint && (!isLocalTest || forceLiveDebug);

  if (shouldSendToGoatCounter) {
    if (forceLiveDebug) {
      window.goatcounter = window.goatcounter || {};
      window.goatcounter.allow_local = true;
    }

    var gcScript = document.createElement('script');
    gcScript.async = true;
    gcScript.setAttribute('data-goatcounter', GOATCOUNTER_ENDPOINT);
    gcScript.src = GOATCOUNTER_SCRIPT_SRC;
    document.head.appendChild(gcScript);
  }

  /* ------------------------------------------------------------------------
     Localhost-Only Visual Test Inspector (Never shown on balisisters.com.au)
     ------------------------------------------------------------------------ */
  var inspectorLogList = null;
  var inspectorCountEl = null;
  var eventCount = 0;

  function mountLocalTestInspector() {
    if (!isLocalTest || !document.body) return;

    var style = document.createElement('style');
    style.textContent =
      '.gc-inspector{position:fixed;bottom:14px;left:14px;z-index:2400;font-family:"Source Sans 3",system-ui,sans-serif;font-size:13px;color:#f4f7f2;max-width:348px;width:calc(100vw - 28px);}' +
      '.gc-inspector-toggle{display:inline-flex;align-items:center;gap:8px;background:#20241e;color:#ffffff;border:1.5px solid #62b146;border-radius:999px;padding:7px 14px;font-family:inherit;font-size:12.5px;font-weight:700;cursor:pointer;box-shadow:0 10px 26px rgba(0,0,0,0.25);}' +
      '.gc-inspector-dot{width:8px;height:8px;border-radius:50%;background:#7ef056;box-shadow:0 0 0 3px rgba(126,240,86,0.22);flex-shrink:0;}' +
      '.gc-inspector-panel{margin-top:8px;background:#1e221c;border:1px solid rgba(155,226,130,0.38);border-radius:14px;padding:12px 13px;box-shadow:0 18px 42px rgba(0,0,0,0.34);display:none;}' +
      '.gc-inspector.is-open .gc-inspector-panel{display:block;}' +
      '.gc-inspector-head{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px;}' +
      '.gc-inspector-title{font-weight:700;font-size:13px;color:#a9e894;}' +
      '.gc-inspector-close{background:transparent;border:0;color:rgba(255,255,255,0.7);cursor:pointer;font-size:16px;line-height:1;padding:2px 4px;}' +
      '.gc-inspector-meta{font-size:11.5px;color:rgba(255,255,255,0.78);line-height:1.4;padding-bottom:8px;border-bottom:1px solid rgba(255,255,255,0.12);margin-bottom:8px;}' +
      '.gc-inspector-id{display:inline-block;background:rgba(255,255,255,0.1);padding:1px 6px;border-radius:5px;font-family:monospace;font-size:11px;color:#fff;}' +
      '.gc-inspector-list{list-style:none;margin:0;padding:0;max-height:175px;overflow-y:auto;display:grid;gap:6px;}' +
      '.gc-inspector-item{background:rgba(255,255,255,0.06);border-left:3px solid #62b146;border-radius:6px;padding:5px 8px;font-size:11.5px;line-height:1.35;}' +
      '.gc-inspector-ev{font-weight:700;color:#ffffff;}' +
      '.gc-inspector-params{color:rgba(255,255,255,0.72);word-break:break-word;}' +
      '@media (max-width:767px){.gc-inspector{bottom:78px;left:10px;max-width:300px;}}';
    document.head.appendChild(style);

    var wrap = document.createElement('aside');
    wrap.id = 'gc-test-inspector';
    wrap.className = 'gc-inspector' + (window.innerWidth >= 768 ? ' is-open' : '');
    wrap.setAttribute('aria-label', 'GoatCounter Test Mode Inspector');

    var modeLabel = forceLiveDebug
      ? 'balisisters.goatcounter.com (Sending LIVE test hits)'
      : 'balisisters.goatcounter.com (Cookie-Free • Ready)';

    wrap.innerHTML =
      '<button type="button" class="gc-inspector-toggle" aria-expanded="' +
      (window.innerWidth >= 768 ? 'true' : 'false') +
      '">' +
      '<span class="gc-inspector-dot" aria-hidden="true"></span>' +
      '<span>GoatCounter Test (<span id="gc-inspector-count">0</span>)</span>' +
      '</button>' +
      '<div class="gc-inspector-panel">' +
      '<div class="gc-inspector-head">' +
      '<span class="gc-inspector-title">GoatCounter Inspector (Test Only)</span>' +
      '<button type="button" class="gc-inspector-close" aria-label="Minimize inspector">&ndash;</button>' +
      '</div>' +
      '<div class="gc-inspector-meta">' +
      '<div>Site: <span class="gc-inspector-id">' +
      modeLabel +
      '</span></div>' +
      '<div>Hidden automatically on live <strong>balisisters.com.au</strong>. Click Book Now, Vouchers, Filters, or Phone links to preview tracked events:</div>' +
      '</div>' +
      '<ul id="gc-inspector-list" class="gc-inspector-list"></ul>' +
      '</div>';

    document.body.appendChild(wrap);

    inspectorLogList = document.getElementById('gc-inspector-list');
    inspectorCountEl = document.getElementById('gc-inspector-count');

    var toggleBtn = wrap.querySelector('.gc-inspector-toggle');
    var closeBtn = wrap.querySelector('.gc-inspector-close');

    function setOpen(open) {
      wrap.classList.toggle('is-open', open);
      if (toggleBtn) toggleBtn.setAttribute('aria-expanded', String(open));
    }

    if (toggleBtn) {
      toggleBtn.addEventListener('click', function () {
        setOpen(!wrap.classList.contains('is-open'));
      });
    }
    if (closeBtn) {
      closeBtn.addEventListener('click', function () {
        setOpen(false);
      });
    }
  }

  function logToLocalInspector(code, titleText) {
    if (!isLocalTest) return;
    eventCount += 1;
    if (inspectorCountEl) {
      inspectorCountEl.textContent = String(eventCount);
    }
    if (inspectorLogList) {
      var li = document.createElement('li');
      li.className = 'gc-inspector-item';
      li.innerHTML =
        '<div class="gc-inspector-ev">' +
        code +
        '</div>' +
        '<div class="gc-inspector-params">' +
        titleText +
        '</div>';
      inspectorLogList.insertBefore(li, inspectorLogList.firstChild);
    }
  }

  function trackCustomEvent(eventCode, eventTitle) {
    // Event codes in GoatCounter must not start with '/'
    var cleanCode = String(eventCode || 'custom_event').replace(/^\/+/, '');
    var cleanTitle = eventTitle || cleanCode;

    if (
      shouldSendToGoatCounter &&
      window.goatcounter &&
      typeof window.goatcounter.count === 'function'
    ) {
      window.goatcounter.count({
        path: cleanCode,
        title: cleanTitle,
        event: true
      });
    }

    logToLocalInspector(cleanCode + ' [Event]', cleanTitle);
  }

  /* ------------------------------------------------------------------------
     Helper: Describe Where a Conversion Button Was Clicked
     ------------------------------------------------------------------------ */
  function describeButtonContext(el) {
    if (!el || !el.closest) return { isCouples: false, detail: 'Website page' };

    var therapyCard = el.closest('.therapy-card-2027, .therapy-card, .duo-package-card');
    if (therapyCard) {
      var titleEl = therapyCard.querySelector('.therapy-title');
      var cardName = titleEl ? titleEl.textContent.trim() : 'Treatment card';
      return { isCouples: !!el.closest('.duo-package-card'), detail: cardName };
    }
    if (el.closest('#how-to-book-couples, .couples-fresha-guide')) {
      return { isCouples: true, detail: 'Couples Room 3-Step Fresha Guide' };
    }
    if (el.closest('.couples-spotlight')) {
      return { isCouples: true, detail: 'Home Couples Room Spotlight' };
    }
    if (el.closest('.mobile-sticky-bar')) {
      return { isCouples: false, detail: 'Mobile Quick-Book Bar' };
    }
    if (el.closest('.site-header')) {
      return { isCouples: false, detail: 'Top Navigation Header' };
    }
    if (el.closest('.hero-2027, .page-hero')) {
      return { isCouples: false, detail: 'Hero Banner' };
    }
    if (el.closest('.cta-banner')) {
      return { isCouples: false, detail: 'Bottom Booking Banner' };
    }
    if (el.closest('.site-footer')) {
      return { isCouples: false, detail: 'Footer' };
    }
    return { isCouples: false, detail: window.location.pathname || '/' };
  }

  function initTracking() {
    mountLocalTestInspector();

    var pagePath = window.location.pathname || '/';
    if (isLocalTest) {
      logToLocalInspector(
        pagePath + (forceLiveDebug ? ' (Sent LIVE to GoatCounter)' : ' [Pageview]'),
        document.title
      );
    }

    document.addEventListener('click', function (e) {
      var link = e.target && e.target.closest ? e.target.closest('a[href]') : null;
      if (link) {
        var href = link.getAttribute('href') || '';
        var ctx = describeButtonContext(link);

        // 1. Fresha Gift Voucher Purchase Clicks
        if (href.indexOf('fresha.com') !== -1 && href.indexOf('/gift-cards') !== -1) {
          trackCustomEvent(
            'gift_voucher_click',
            'Fresha Gift Voucher clicked (' + ctx.detail + ')'
          );
          return;
        }

        // 2. Fresha Online Booking Clicks (Couples vs Standard)
        if (href.indexOf('fresha.com') !== -1) {
          if (ctx.isCouples || pagePath.indexOf('couples-massage') !== -1) {
            trackCustomEvent(
              'book_now_couples',
              'Fresha Couples Book Now clicked (' + ctx.detail + ')'
            );
          } else {
            trackCustomEvent(
              'book_now_click',
              'Fresha Book Now clicked (' + ctx.detail + ')'
            );
          }
          return;
        }

        // 3. Phone Call Clicks (0423 760 730)
        if (href.indexOf('tel:') === 0) {
          trackCustomEvent(
            'phone_call_click',
            'Phone 0423 760 730 tapped (' + ctx.detail + ')'
          );
          return;
        }
      }

      // 4. Home Wellness Matcher Goal Filter Clicks
      var filterBtn =
        e.target && e.target.closest ? e.target.closest('.filter-pill[data-filter]') : null;
      if (filterBtn) {
        var filterKey = filterBtn.getAttribute('data-filter') || '';
        if (filterKey && filterKey !== 'all') {
          trackCustomEvent(
            'wellness_goal_' + filterKey,
            'Wellness filter tapped: ' + (filterBtn.textContent || '').trim()
          );
        }
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initTracking);
  } else {
    initTracking();
  }
})();
