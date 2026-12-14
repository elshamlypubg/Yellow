/* ==========================================================================
   animations.js — طبقة الحركة والتلميع (فايل مستقل جنب index.html)
   --------------------------------------------------------------------------
   بيعمل ٥ حاجات، وكلها بتقفل لوحدها لو حاجة ناقصة:
     1) scroll reveal — IntersectionObserver + كنّاس (sweep) بيضمن إن مفيش
        عنصر يفضل مخفي، حتى لو العنصر اتنسخ بـ class yp-reveal من غير ما
        حد يراقبه، أو كان جوه بانل مخفي وقت ما اتعلّم.
     2) عدّاد أرقام متحرك لنتايج الحاسبات (.yp-out .big b …)
     3) توست موحّد بدل alert (YP_MOTION.toast)
     4) التبويب/العنصر النشط بيتزحلق جوه الشريط عشان يفضل ظاهر
     5) حالات خطأ ظاهرة بدل الفشل الصامت

   قواعد أمان:
     • لو animations.css مش موجود → الفايل بيسكت خالص (مفيش .yp-anim على
       <html>، مفيش أي عنصر بيتخبى، مفيش أي تغيير في الشكل).
     • لو الفايل ده مش موجود → الـ CSS لوحده مش بيخبّي أي حاجة.
     • prefers-reduced-motion: reduce → مفيش reveal ولا عدّاد ولا حركة.
     • مفيش أي اعتماد على شبكة أو مكتبات.
   ========================================================================== */
(function () {
  'use strict';

  if (window.YP_MOTION && window.YP_MOTION.version) return;

  var doc = document;
  var root = doc.documentElement;

  var MQ = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  var REDUCED = !!(MQ && MQ.matches);
  var IO_OK = 'IntersectionObserver' in window;

  var REVEAL_SEL = [
    '.yp-tool-card',
    '.yp-lib-card',
    '.yp-proj-card',
    '.yp-st-card',
    '.yp-acc-card',
    '.view-section .card'
  ].join(',');

  var COUNTER_SEL = [
    '.yp-out .big b',
    '.tot-row.big',
    '.yp-kpi b',
    '.yp-res-num'
  ].join(',');

  var TAB_SEL = '.yp-st-tab, .yp-sb-item, .yp-sb-subitem, .yp-sb-cathead, .yp-tools-cats button, .yp-t-tabs button';

  /* واجهة عامة — بتتعرّف فورًا حتى لو الـ CSS لسه مجاش */
  var API = {
    version: '1.1.0',
    available: false,
    get reduced() { return REDUCED; },
    setIntensity: function () { return 0; },
    get intensity() { return 0; },
    toast: function () {},
    refresh: function () { return 0; }
  };
  window.YP_MOTION = API;

  /* ------------------------------------------------------------------ utils */
  function cssReady() {
    var v = window.getComputedStyle(root).getPropertyValue('--yp-intensity');
    return !!v && String(v).trim() !== '';
  }
  function num(v, d) {
    var n = parseFloat(v);
    return isFinite(n) ? n : d;
  }
  function staggerMs() {
    return num(window.getComputedStyle(root).getPropertyValue('--yp-stagger'), 0);
  }
  function debounce(fn, ms) {
    var t = 0;
    return function () {
      clearTimeout(t);
      t = setTimeout(fn, ms);
    };
  }
  var AR_DIGITS = '\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669';
  function toLatinDigits(s) {
    return String(s).replace(/[\u0660-\u0669]/g, function (c) { return String(AR_DIGITS.indexOf(c)); });
  }
  function fromLatinDigits(s, arabic) {
    if (!arabic) return s;
    return String(s).replace(/\d/g, function (d) { return AR_DIGITS.charAt(Number(d)); });
  }
  function fmt(n, decimals, arabic) {
    var s;
    try {
      s = n.toLocaleString('en-US', {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals
      });
    } catch (e) {
      s = (Math.round(n * Math.pow(10, decimals)) / Math.pow(10, decimals)).toFixed(decimals);
    }
    return fromLatinDigits(s, arabic);
  }

  /* ------------------------------------------------------------------ boot */
  var tries = 0;
  (function waitForCss() {
    if (cssReady()) { boot(); return; }
    if (tries++ > 40) return;                 /* ~2s وبعدها نسكت تمامًا */
    setTimeout(waitForCss, 50);
  })();

  function boot() {
    API.available = true;

    /* -------------------------------------------------- الشدة (متغير واحد) */
    API.setIntensity = function (v) {
      var n = num(v, 1);
      n = Math.max(0, Math.min(1.5, n));
      root.style.setProperty('--yp-intensity', String(n));
      return n;
    };
    Object.defineProperty(API, 'intensity', {
      get: function () { return num(window.getComputedStyle(root).getPropertyValue('--yp-intensity'), 1); }
    });

    /* ------------------------------------------------------------- التوست */
    var toastEl = null, toastTimer = 0, toastOut = 0;
    API.toast = function (msg, kind) {
      if (!msg) return;
      clearTimeout(toastOut);
      if (!toastEl || !toastEl.parentNode) {
        toastEl = doc.getElementById('yp-toast');
        if (!toastEl) {
          toastEl = doc.createElement('div');
          toastEl.id = 'yp-toast';
          toastEl.setAttribute('role', 'status');
          toastEl.setAttribute('aria-live', 'polite');
          doc.body.appendChild(toastEl);
        }
      }
      toastEl.className = 'yp-toast' + (kind ? ' ' + kind : '');
      toastEl.textContent = String(msg);
      clearTimeout(toastTimer);
      toastTimer = setTimeout(function () {
        if (!toastEl) return;
        toastEl.className += ' out';
        toastOut = setTimeout(function () {
          if (toastEl && toastEl.parentNode) toastEl.parentNode.removeChild(toastEl);
          toastEl = null;
        }, 240);
      }, 2600);
    };

    /* ==================================================================
       محرّك الظهور (reveal)
       الفكرة: IO بيدي التوقيت الحلو، والكنّاس (sweep) بيدي الضمان.
       ================================================================== */
    function isShown(el) {
      /* عنصر جوه display:none مالهوش أي rect — فمش بنعلّمه من الأصل */
      return !!(el && el.getClientRects && el.getClientRects().length);
    }
    function inView(el) {
      var r = el.getBoundingClientRect();
      var vh = window.innerHeight || 800;
      var vw = window.innerWidth || 400;
      return r.bottom > 0 && r.top < vh && r.right > 0 && r.left < vw;
    }
    function reveal(el) {
      if (!el || el.classList.contains('in') || el.getAttribute('data-yp-pending')) return;
      el.setAttribute('data-yp-pending', '1');
      var done = false;
      function finish() {
        if (done) return;
        done = true;
        el.classList.add('in');
        el.removeAttribute('data-yp-pending');
      }
      /* إطارين: يضمن إن العنصر اتّرسم مرة وهو مخفي فالانتقال بيمشي فعلاً.
         والـ timeout ضمان لو الصفحة مش بتعمل rAF (تاب في الخلفية مثلًا)
         عشان مايفضلش العنصر مخفي للأبد. */
      requestAnimationFrame(function () { requestAnimationFrame(finish); });
      setTimeout(finish, 120);
    }
    var io = IO_OK ? new IntersectionObserver(function (entries) {
      for (var i = 0; i < entries.length; i++) {
        var en = entries[i];
        if (en.isIntersecting) {
          reveal(en.target);
          io.unobserve(en.target);
        }
      }
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0 }) : null;

    function mark(el, i) {
      if (el.classList.contains('yp-reveal')) return false;
      el.classList.add('yp-reveal');
      var st = staggerMs();
      if (st > 0) el.style.setProperty('--yp-delay', (i % 6) * st + 'ms');
      if (io) io.observe(el);
      return true;
    }

    /* الكنّاس: بيعلّم الظاهر بس، وبيظهر أي حاجة معلّمة وباينة في الشاشة */
    var sweeping = false;
    function sweep() {
      if (!API.available || REDUCED) return 0;
      var els, n = 0;
      try { els = doc.querySelectorAll(REVEAL_SEL); } catch (e) { return 0; }
      for (var i = 0; i < els.length; i++) {
        var el = els[i];
        if (!isShown(el)) continue;                 /* display:none → استنى لما يبان */
        if (!el.classList.contains('yp-reveal')) mark(el, i);
        if (!el.classList.contains('in') && inView(el)) { reveal(el); n++; }
      }
      return n;
    }
    API.refresh = sweep;
    API.sweep = sweep;

    if (!REDUCED) root.classList.add('yp-anim');
    sweep();

    /* إعادات بعد التحميل — أول ثانيتين ونص */
    [80, 250, 600, 1100, 1800, 2600].forEach(function (t) { setTimeout(sweep, t); });

    /* سكرول / ريسايز / لفّ الموبايل */
    var ticking = false;
    function onViewportChange() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () { ticking = false; sweep(); });
    }
    window.addEventListener('scroll', onViewportChange, { passive: true });
    /* capture: يلتقط السكرول جوه أي حاوية (بانل بـ overflow) مش بس سكرول الصفحة */
    doc.addEventListener('scroll', onViewportChange, { passive: true, capture: true });
    window.addEventListener('resize', onViewportChange);
    window.addEventListener('orientationchange', onViewportChange);

    /* حرس أخير: أي حاجة معلّمة ولسه مخفية وباينة في الشاشة → تظهر فورًا.
       بيلف كل ٨٠٠ms، فمفيش عنصر يفضل تحت opacity .05 أكتر من ~ثانية. */
    setInterval(function () {
      if (!API.available || REDUCED || doc.hidden) return;
      var els;
      try { els = doc.querySelectorAll('.yp-reveal:not(.in)'); } catch (e) { return; }
      for (var i = 0; i < els.length; i++) {
        if (inView(els[i]) && isShown(els[i])) {
          els[i].classList.add('in');
          els[i].removeAttribute('data-yp-pending');
        }
      }
    }, 800);

    /* -------------------------------------------------------- عدّاد الأرقام */
    var lastByKey = {};
    var RE_NUM = /-?\d[\d,]*(\.[\d]+)?/;

    /* المفتاح = كارت الأداة + ترتيب الرقم جواه، عشان إعادة رسم الأداة
       ما تتعاملش كأنها رقم جديد. */
    function keyFor(el) {
      var card = null, n = el;
      while (n && n !== doc.body) {
        if (n.id && /^tool-/.test(n.id)) { card = n; break; }
        n = n.parentElement;
      }
      var scope = card || doc.body;
      var list = [];
      try { list = scope.querySelectorAll(COUNTER_SEL); } catch (e) { list = []; }
      var idx = Array.prototype.indexOf.call(list, el);
      return (card ? card.id : 'root') + '|' + (idx < 0 ? 'x' : idx);
    }

    function animateCounter(el) {
      if (REDUCED || el.hasAttribute('data-yp-anim')) return;
      var txt = el.textContent || '';
      var m = txt.match(RE_NUM);
      if (!m) return;
      var arabic = /[\u0660-\u0669]/.test(m[0]);
      var to = parseFloat(toLatinDigits(m[0]).replace(/,/g, ''));
      if (!isFinite(to)) return;

      var key = keyFor(el);
      var prev = lastByKey[key];
      lastByKey[key] = to;
      if (prev === undefined || prev === null || prev === to) return;
      if (Math.abs(to - prev) > 1e9) return;

      var pre = txt.slice(0, m.index);
      var suf = txt.slice(m.index + m[0].length);
      var dec = (m[0].split('.')[1] || '').length;
      var dur = 460;

      el.setAttribute('data-yp-anim', '1');
      el.classList.add('yp-counting');
      var t0 = 0;
      function frame(t) {
        if (!t0) t0 = t;
        var p = Math.min(1, (t - t0) / dur);
        var e = 1 - Math.pow(1 - p, 3);
        el.textContent = pre + fmt(prev + (to - prev) * e, dec, arabic) + suf;
        if (p < 1) {
          requestAnimationFrame(frame);
        } else {
          el.textContent = pre + fmt(to, dec, arabic) + suf;
          el.removeAttribute('data-yp-anim');
          setTimeout(function () { el.classList.remove('yp-counting'); }, 260);
        }
      }
      requestAnimationFrame(frame);
    }

    var lastText = {};
    function scanCounters() {
      var els;
      try { els = doc.querySelectorAll(COUNTER_SEL); } catch (e) { return; }
      for (var i = 0; i < els.length; i++) {
        var el = els[i];
        if (el.hasAttribute('data-yp-anim')) continue;
        var key = keyFor(el);
        var txt = el.textContent || '';
        if (lastText[key] === txt) continue;
        var had = lastText[key] !== undefined;
        lastText[key] = txt;
        if (had) {
          animateCounter(el);
        } else {
          var mm = txt.match(RE_NUM);
          if (mm) {
            var v0 = parseFloat(toLatinDigits(mm[0]).replace(/,/g, ''));
            if (isFinite(v0)) lastByKey[key] = v0;
          }
        }
      }
    }

    /* ------------------------------------------ التبويب النشط يفضل في الشاشة */
    function keepActiveVisible() {
      var on = doc.querySelector('.yp-st-tab.on, .yp-tools-cats button.on, .yp-t-tabs button.on');
      if (!on || !on.parentElement) return;
      var box = on.parentElement;
      var r = on.getBoundingClientRect();
      var b = box.getBoundingClientRect();
      if (r.width && (r.left < b.left + 2 || r.right > b.right - 2)) {
        try { on.scrollIntoView({ block: 'nearest', inline: 'nearest' }); } catch (e) {}
      }
    }
    doc.addEventListener('click', function (ev) {
      var t = ev.target;
      if (!t || !t.closest) return;
      var el = t.closest(TAB_SEL);
      if (!el) return;
      setTimeout(function () {
        try { el.scrollIntoView({ block: 'nearest', inline: 'nearest' }); } catch (e) {}
        keepActiveVisible();
      }, 40);
    }, true);

    /* ------------------------------------------------------ مراقبة الصفحة */
    var scan = debounce(function () {
      sweep();
      scanCounters();
      keepActiveVisible();
    }, 70);

    if ('MutationObserver' in window) {
      var mo = new MutationObserver(function (muts) {
        var relevant = false;
        for (var i = 0; i < muts.length; i++) {
          var mu = muts[i];
          var t = mu.target;
          var el = t && t.nodeType === 1 ? t : (t && t.parentElement);
          if (el && el.closest && el.closest('[data-yp-anim]')) continue;  /* حركة العدّاد */
          relevant = true;
          /* تعليم فوري للعناصر الجديدة قبل أول رسم (مفيش وميض) */
          if (mu.type === 'childList' && mu.addedNodes && mu.addedNodes.length) {
            for (var k = 0; k < mu.addedNodes.length; k++) {
              var nd = mu.addedNodes[k];
              if (!nd || nd.nodeType !== 1) continue;
              if (nd.matches && nd.matches(REVEAL_SEL) && isShown(nd)) {
                mark(nd, 0);
                if (inView(nd)) reveal(nd);
              }
              if (nd.querySelectorAll) {
                var inner = nd.querySelectorAll(REVEAL_SEL);
                for (var q = 0; q < inner.length; q++) {
                  if (!isShown(inner[q])) continue;
                  mark(inner[q], q);
                  if (inView(inner[q])) reveal(inner[q]);
                }
              }
            }
          }
        }
        if (relevant) scan();
      });
      mo.observe(doc.body, {
        childList: true,
        subtree: true,
        characterData: true,
        attributes: true,
        attributeFilter: ['class', 'style', 'hidden', 'aria-hidden']
      });
    }

    /* --------------------------------------------- خطأ ظاهر بدل الفشل الصامت */
    var errShown = 0, bootAt = Date.now();
    function reportError(what) {
      if (errShown >= 2) return;
      if (Date.now() - bootAt < 1800) return;   /* أخطاء تحميل ملفاته مش بتزعّج */
      errShown++;
      API.toast('حصل خطأ غير متوقع' + (what ? ' في ' + what : '') + ' — لو حاجة مش شغالة جرّب تحديث الصفحة', 'err');
    }
    window.addEventListener('error', function (ev) {
      reportError(ev && ev.filename ? String(ev.filename).split('/').pop() : '');
    });
    window.addEventListener('unhandledrejection', function () { reportError(''); });

    /* ------------------------------------------- تقليل الحركة لو اتغيّر لايف */
    if (MQ && MQ.addEventListener) {
      MQ.addEventListener('change', function () {
        REDUCED = MQ.matches;
        if (REDUCED) {
          var els = doc.querySelectorAll('.yp-reveal');
          for (var i = 0; i < els.length; i++) els[i].classList.add('in');
          root.classList.remove('yp-anim');
        } else {
          root.classList.add('yp-anim');
          sweep();
        }
      });
    }

    API.animateCounter = animateCounter;
  }
})();
