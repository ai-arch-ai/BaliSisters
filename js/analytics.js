/* ==========================================================================
   Bali Sisters — Google Analytics 4 (GA4) & Conversion Event Tracking
   ==========================================================================
   HOW TO GO LIVE WITH YOUR OWN GA4 PROPERTY:
   1. Open https://analytics.google.com -> Admin -> Data Streams -> Web
   2. Copy your Measurement ID (looks like: G-ABC1234567)
   3. Replace 'G-XXXXXXXXXX' on the line below with your Measurement ID.
   ========================================================================== */
(function () {
  'use strict';

  // GA4 is currently disabled (standby mode — zero external requests or cookies on live site).
  // Paste a real 'G-XXXXXXXXXX' Measurement ID below whenever you create a new GA4 property.
  var GA_MEASUREMENT_ID = '';

  var host = (window.location.hostname || '').toLowerCase();
  var isLocalTest =
    host === 'localhost' ||
    host === '127.0.0.1' ||
    host === '::1' ||
    host === '[::1]' ||
    host === '';

  var hasRealId =
    /^G-[A-Z0-9]{4,}$/i.test(GA_MEASUREMENT_ID) &&
    !/^G-X+$/i.test(GA_MEASUREMENT_ID);

  var forceLiveDebug =
    isLocalTest &&
    hasRealId &&
    window.location.search.indexOf('ga_debug=1') !== -1;

  var shouldSendToGoogle = hasRealId && (!isLocalTest || forceLiveDebug);

  // Initialize window.dataLayer and gtag() queue
  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments);
  }
  window.gtag = window.gtag || gtag;

  if (shouldSendToGoogle) {
    var script = document.createElement('script');
    script.async = true;
    script.src =
      'https://www.googletagmanager.com/gtag/js?id=' +
      encodeURIComponent(GA_MEASUREMENT_ID);
    document.head.appendChild(script);

    window.gtag('js', new Date());
    window.gtag('config', GA_MEASUREMENT_ID, {
      anonymize_ip: true,
      debug_mode: forceLiveDebug ? true : undefined
    });
  }

  /* ------------------------------------------------------------------------
     Localhost-Only Visual GA4 Test Inspector (Never shown on balisisters.com.au)
     ------------------------------------------------------------------------ */
  var inspectorLogList = null;
  var inspectorCountEl = null;
  var eventCount = 0;

  function mountLocalTestInspector() {
    if (!isLocalTest || !document.body) return;

    var style = document.createElement('style');
    style.textContent =
      '.ga4-inspector{position:fixed;bottom:14px;left:14px;z-index:2400;font-family:"Source Sans 3",system-ui,sans-serif;font-size:13px;color:#f4f7f2;max-width:340px;width:calc(100vw - 28px);}' +
      '.ga4-inspector-toggle{display:inline-flex;align-items:center;gap:8px;background:#20241e;color:#ffffff;border:1.5px solid #62b146;border-radius:999px;padding:7px 14px;font-family:inherit;font-size:12.5px;font-weight:700;cursor:pointer;box-shadow:0 10px 26px rgba(0,0,0,0.25);}' +
      '.ga4-inspector-dot{width:8px;height:8px;border-radius:50%;background:#7ef056;box-shadow:0 0 0 3px rgba(126,240,86,0.22);flex-shrink:0;}' +
      '.ga4-inspector-panel{margin-top:8px;background:#1e221c;border:1px solid rgba(155,226,130,0.38);border-radius:14px;padding:12px 13px;box-shadow:0 18px 42px rgba(0,0,0,0.34);display:none;}' +
      '.ga4-inspector.is-open .ga4-inspector-panel{display:block;}' +
      '.ga4-inspector-head{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px;}' +
      '.ga4-inspector-title{font-weight:700;font-size:13px;color:#a9e894;}' +
      '.ga4-inspector-close{background:transparent;border:0;color:rgba(255,255,255,0.7);cursor:pointer;font-size:16px;line-height:1;padding:2px 4px;}' +
      '.ga4-inspector-meta{font-size:11.5px;color:rgba(255,255,255,0.78);line-height:1.4;padding-bottom:8px;border-bottom:1px solid rgba(255,255,255,0.12);margin-bottom:8px;}' +
      '.ga4-inspector-id{display:inline-block;background:rgba(255,255,255,0.1);padding:1px 6px;border-radius:5px;font-family:monospace;font-size:11px;color:#fff;}' +
      '.ga4-inspector-list{list-style:none;margin:0;padding:0;max-height:175px;overflow-y:auto;display:grid;gap:6px;}' +
      '.ga4-inspector-item{background:rgba(255,255,255,0.06);border-left:3px solid #62b146;border-radius:6px;padding:5px 8px;font-size:11.5px;line-height:1.35;}' +
      '.ga4-inspector-ev{font-weight:700;color:#ffffff;}' +
      '.ga4-inspector-params{color:rgba(255,255,255,0.72);word-break:break-word;}' +
      '@media (max-width:767px){.ga4-inspector{bottom:78px;left:10px;max-width:300px;}}';
    document.head.appendChild(style);

    var wrap = document.createElement('aside');
    wrap.id = 'ga4-test-inspector';
    wrap.className = 'ga4-inspector' + (window.innerWidth >= 768 ? ' is-open' : '');
    wrap.setAttribute('aria-label', 'GA4 Test Mode Event Inspector');

    var idStatus = hasRealId
      ? GA_MEASUREMENT_ID + (forceLiveDebug ? ' (Sending LIVE debug hits to GA4)' : ' (Configured & Ready)')
      : GA_MEASUREMENT_ID + ' (Placeholder — paste your G- ID in js/analytics.js)';

    wrap.innerHTML =
      '<button type="button" class="ga4-inspector-toggle" aria-expanded="' +
      (window.innerWidth >= 768 ? 'true' : 'false') +
      '">' +
      '<span class="ga4-inspector-dot" aria-hidden="true"></span>' +
      '<span>GA4 Test Mode (<span id="ga4-inspector-count">0</span>)</span>' +
      '</button>' +
      '<div class="ga4-inspector-panel">' +
      '<div class="ga4-inspector-head">' +
      '<span class="ga4-inspector-title">GA4 Live Event Inspector (Test Only)</span>' +
      '<button type="button" class="ga4-inspector-close" aria-label="Minimize GA4 inspector">&ndash;</button>' +
      '</div>' +
      '<div class="ga4-inspector-meta">' +
      '<div>ID: <span class="ga4-inspector-id">' +
      idStatus +
      '</span></div>' +
      '<div>Hidden automatically on live <strong>balisisters.com.au</strong>. Click any Book Now, Voucher, Filter, or Phone link to test events:</div>' +
      '</div>' +
      '<ul id="ga4-inspector-list" class="ga4-inspector-list"></ul>' +
      '</div>';

    document.body.appendChild(wrap);

    inspectorLogList = document.getElementById('ga4-inspector-list');
    inspectorCountEl = document.getElementById('ga4-inspector-count');

    var toggleBtn = wrap.querySelector('.ga4-inspector-toggle');
    var closeBtn = wrap.querySelector('.ga4-inspector-close');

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

  function recordEvent(eventName, params) {
    var payload = params || {};

    if (shouldSendToGoogle) {
      window.gtag('event', eventName, payload);
    }

    if (isLocalTest) {
      eventCount += 1;
      if (inspectorCountEl) {
        inspectorCountEl.textContent = String(eventCount);
      }
      if (window.console && typeof window.console.info === 'function') {
        window.console.info('[Bali Sisters GA4 Test]', eventName, payload);
      }
      if (inspectorLogList) {
        var li = document.createElement('li');
        li.className = 'ga4-inspector-item';
        var summaryParts = [];
        Object.keys(payload).forEach(function (k) {
          if (payload[k] !== undefined && payload[k] !== '') {
            summaryParts.push(k + ': ' + payload[k]);
          }
        });
        li.innerHTML =
          '<div class="ga4-inspector-ev">' +
          eventName +
          '</div>' +
          '<div class="ga4-inspector-params">' +
          summaryParts.join(' • ') +
          '</div>';
        inspectorLogList.insertBefore(li, inspectorLogList.firstChild);
      }
    }
  }

  /* ------------------------------------------------------------------------
     Helper: Detect Where on the Page a Conversion Link Was Clicked
     ------------------------------------------------------------------------ */
  function detectLinkContext(el) {
    if (!el || !el.closest) return { location: 'page', treatment: '' };

    var therapyCard = el.closest('.therapy-card-2027, .therapy-card, .duo-package-card');
    if (therapyCard) {
      var titleEl = therapyCard.querySelector('.therapy-title');
      var priceAmt = therapyCard.querySelector('.live-price-amount');
      var priceUnit = therapyCard.querySelector('.live-price-unit');
      var selectedInfo = '';
      if (priceAmt && priceUnit) {
        selectedInfo = (priceAmt.textContent + ' ' + priceUnit.textContent).trim();
      }
      return {
        location: 'treatment_card',
        treatment: titleEl ? titleEl.textContent.trim() : '',
        selection: selectedInfo
      };
    }

    if (el.closest('#how-to-book-couples, .couples-fresha-guide')) {
      return { location: 'couples_3step_guide', treatment: 'Couples Massage (Group)' };
    }
    if (el.closest('.couples-spotlight')) {
      return { location: 'couples_spotlight', treatment: 'Couples Massage (Group)' };
    }
    if (el.closest('.mobile-sticky-bar')) {
      return { location: 'mobile_sticky_bar', treatment: '' };
    }
    if (el.closest('.mobile-nav')) {
      return { location: 'mobile_menu_drawer', treatment: '' };
    }
    if (el.closest('.site-header')) {
      return { location: 'header_nav', treatment: '' };
    }
    if (el.closest('.top-bar')) {
      return { location: 'top_info_bar', treatment: '' };
    }
    if (el.closest('.hero-2027, .page-hero')) {
      return { location: 'hero_banner', treatment: '' };
    }
    if (el.closest('.voucher-card-visual')) {
      return { location: 'gift_voucher_card', treatment: '' };
    }
    if (el.closest('.cta-banner')) {
      return { location: 'bottom_cta_banner', treatment: '' };
    }
    if (el.closest('.site-footer')) {
      return { location: 'footer', treatment: '' };
    }
    return { location: 'page_content', treatment: '' };
  }

  /* ------------------------------------------------------------------------
     Wire Automatic Conversion & Engagement Listeners
     ------------------------------------------------------------------------ */
  function initTracking() {
    mountLocalTestInspector();

    var pagePath = window.location.pathname || '/';

    // Log initial page_view in local test inspector (Google gtag('config') sends page_view automatically when shouldSendToGoogle is true)
    if (isLocalTest) {
      if (!shouldSendToGoogle) {
        recordEvent('page_view', {
          page_path: pagePath,
          page_title: document.title
        });
      } else if (inspectorLogList) {
        eventCount += 1;
        if (inspectorCountEl) inspectorCountEl.textContent = String(eventCount);
        var li = document.createElement('li');
        li.className = 'ga4-inspector-item';
        li.innerHTML =
          '<div class="ga4-inspector-ev">page_view (LIVE to GA4)</div>' +
          '<div class="ga4-inspector-params">page_path: ' +
          pagePath +
          ' • Sent to ' +
          GA_MEASUREMENT_ID +
          '</div>';
        inspectorLogList.insertBefore(li, inspectorLogList.firstChild);
      }
    }

    // 1. Outbound Fresha Booking, Fresha Gift Vouchers, and Phone Call Clicks
    document.addEventListener('click', function (e) {
      var link = e.target && e.target.closest ? e.target.closest('a[href]') : null;
      if (link) {
        var href = link.getAttribute('href') || '';
        var ctx = detectLinkContext(link);
        var btnLabel = (link.textContent || '').replace(/\s+/g, ' ').trim();

        if (href.indexOf('fresha.com') !== -1 && href.indexOf('/gift-cards') !== -1) {
          recordEvent('gift_voucher_click', {
            button_location: ctx.location,
            button_text: btnLabel,
            page_path: pagePath
          });
          return;
        }

        if (href.indexOf('fresha.com') !== -1) {
          recordEvent('book_now_click', {
            button_location: ctx.location,
            treatment_name: ctx.treatment || undefined,
            selected_option: ctx.selection || undefined,
            button_text: btnLabel,
            page_path: pagePath
          });
          return;
        }

        if (href.indexOf('tel:') === 0) {
          recordEvent('phone_call_click', {
            button_location: ctx.location,
            phone_number: href.replace('tel:', ''),
            page_path: pagePath
          });
          return;
        }
      }

      // 2. Home Wellness Matcher Goal Filter Clicks
      var filterBtn =
        e.target && e.target.closest ? e.target.closest('.filter-pill[data-filter]') : null;
      if (filterBtn) {
        var filterKey = filterBtn.getAttribute('data-filter') || '';
        if (filterKey && filterKey !== 'all') {
          recordEvent('wellness_goal_filter', {
            goal_key: filterKey,
            goal_label: (filterBtn.textContent || '').trim(),
            page_path: pagePath
          });
        }
        return;
      }

      // 3. Home Outcome Bento Tile Clicks
      var bentoTile =
        e.target && e.target.closest ? e.target.closest('.bento-card[data-target-card]') : null;
      if (bentoTile) {
        var tagEl = bentoTile.querySelector('.bento-outcome-tag');
        recordEvent('outcome_tile_click', {
          outcome_label: tagEl ? tagEl.textContent.trim() : '',
          target_card: bentoTile.getAttribute('data-target-card') || '',
          page_path: pagePath
        });
        return;
      }

      // 4. Studio Photo Lightbox Views
      var galleryBtn =
        e.target && e.target.closest ? e.target.closest('.gallery-item[data-full]') : null;
      if (galleryBtn) {
        recordEvent('studio_photo_view', {
          photo_file: galleryBtn.getAttribute('data-full') || '',
          page_path: pagePath
        });
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initTracking);
  } else {
    initTracking();
  }
})();
