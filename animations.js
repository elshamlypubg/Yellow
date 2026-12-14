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
    '.yp-res-num',
    '.score-num',
    '#streakText',
    '#pctText',
    '#recordedText'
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
  /* --yp-stagger قيمتها calc() في الـCSS، وparseFloat على "calc(..." بيرجّع NaN
     فكانت بترجع صفر والتأخير ماكانش بيشتغل. بنحسبها من الشدة لو الرقم مش صريح. */
  function staggerMs() {
    var raw = window.getComputedStyle(root).getPropertyValue('--yp-stagger');
    var n = parseFloat(raw);
    if (isFinite(n)) return n;
    var i = num(window.getComputedStyle(root).getPropertyValue('--yp-intensity'), 0);
    return 8 + 45 * i;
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

    /* ترتيب العنصر وسط أخواته اللي بتظهر — عشان الـstagger يبدأ من 0 في كل
       قسم/صف لوحده، مش من ترتيب الصفحة كلها */
    function siblingIndex(el) {
      var p = el.parentElement;
      if (!p) return 0;
      var n = 0, c = p.firstElementChild;
      while (c && c !== el) {
        if (c.matches && c.matches(REVEAL_SEL)) n++;
        c = c.nextElementSibling;
      }
      return n;
    }
    function mark(el, i) {
      if (el.classList.contains('yp-reveal')) return false;
      el.classList.add('yp-reveal');
      var st = staggerMs();
      if (st > 0) {
        var idx = Math.min(siblingIndex(el), 8);
        el.style.setProperty('--yp-delay', Math.round(idx * st) + 'ms');
      }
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
    var ticking = false, lastSweep = 0, twTimer = 0;
    function onViewportChange() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () {
        ticking = false;
        progress(); headerGlow(); parallax();
        var now = Date.now();
        if (now - lastSweep > 160) { lastSweep = now; sweep(); particles(); }
        clearTimeout(twTimer);
        twTimer = setTimeout(scanTW, 320);
      });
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
      var dur = 300;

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
            if (isFinite(v0)) {
              lastByKey[key] = v0;
              /* أول مرة الرقم يبان: بيطلع من صفر للرقم الحقيقي (مش بيقفز) */
              if (v0 !== 0 && !REDUCED && isShown(el) && inView(el)) {
                lastByKey[key] = 0;
                animateCounter(el);
              }
            }
          }
        }
      }
    }

    /* ------------------------------------------ التبويب النشط يفضل في الشاشة */
    function keepActiveVisible() {
      var on = doc.querySelector('.yp-st-tab.on, .yp-tools-cats button.on, .yp-t-tabs button.on');
      if (!on || !on.parentElement) return;
      var box = on.parentElement;
      /* سكرول أفقي جوه الشريط بس — مش scrollIntoView (اللي كان بيسحب الصفحة) */
      var r = on.getBoundingClientRect();
      var b = box.getBoundingClientRect();
      if (!r.width || !b.width) return;
      if (r.left < b.left + 4) box.scrollLeft -= (b.left + 4 - r.left);
      else if (r.right > b.right - 4) box.scrollLeft += (r.right - b.right + 4);
    }
    doc.addEventListener('click', function (ev) {
      var t = ev.target;
      if (!t || !t.closest) return;
      var el = t.closest(TAB_SEL);
      if (!el) return;
      setTimeout(keepActiveVisible, 40);
    }, true);

    /* ------------------------------------------------------ مراقبة الصفحة */
    var scan = debounce(function () {
      sweep();
      scanCounters();
      collectPar();
      parallax();
    }, 90);

    if ('MutationObserver' in window) {
      var mo = new MutationObserver(function (muts) {
        var relevant = false;
        for (var i = 0; i < muts.length; i++) {
          var mu = muts[i];
          var t = mu.target;
          var el = t && t.nodeType === 1 ? t : (t && t.parentElement);
          if (el && el.closest && el.closest('[data-yp-anim]')) continue;  /* حركة العدّاد */
          if (mu.type === 'attributes' && mu.attributeName === 'class' && el && el.classList &&
              (el.classList.contains('yp-reveal') || el.classList.contains('yp-tilt'))) continue;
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

    /* ================================================== طبقة العمق 3D
       مفتاح واحد: data-yp-3d على <html>. الشغل كله transform/opacity بس. */
    var TILT_SEL = '.yp-tool-card,.yp-lib-card,.yp-proj-card,.yp-st-sec,.yp-vb';
    var PAR_SEL = '.hero-banner,.yp-st-head,#yp-vb .vb-h,.yp-sb-head';
    var d3 = { on: false, live: false };
    var tiltEl = null, armed = false, parEls = [], parImgs = [], parCleared = false;
    var pt = { x: 0, y: 0, el: null, dirty: false };

    function ensureSpec(el) {
      if (!el || !el.querySelector || el.querySelector('.yp-spec')) return;
      var s = document.createElement('span');
      s.className = 'yp-spec';
      el.appendChild(s);
    }
    function resetTilt(el) {
      if (!el) return;
      el.classList.remove('is-live');
      el.style.setProperty('--yp-rx', '0deg');
      el.style.setProperty('--yp-ry', '0deg');
      el.style.setProperty('--yp-sx', '0px');
      el.style.setProperty('--yp-sy', '0px');
      el.style.setProperty('--yp-shx', '0px');
      el.style.setProperty('--yp-shy', '0px');
    }
    function applyTilt() {
      pt.dirty = false;
      var el = pt.el;
      if (!el) return;
      var r = el.getBoundingClientRect();
      if (!r.width || !r.height) return;
      var nx = Math.max(-1, Math.min(1, ((pt.x - r.left) / r.width) * 2 - 1));
      var ny = Math.max(-1, Math.min(1, ((pt.y - r.top) / r.height) * 2 - 1));
      el.style.setProperty('--yp-ry', (nx * 6).toFixed(2) + 'deg');
      el.style.setProperty('--yp-rx', (-ny * 6).toFixed(2) + 'deg');
      el.style.setProperty('--yp-sx', (nx * 46).toFixed(1) + 'px');
      el.style.setProperty('--yp-sy', (ny * 46).toFixed(1) + 'px');
      el.style.setProperty('--yp-shx', (nx * 10).toFixed(1) + 'px');
      el.style.setProperty('--yp-shy', (ny * 10).toFixed(1) + 'px');
    }
    function cardUnder(x, y, fallback) {
      /* elementsFromPoint: بيتخطى أي طبقة شفافة فوق الكارت */
      var list = null;
      try { list = doc.elementsFromPoint ? doc.elementsFromPoint(x, y) : null; } catch (err) {}
      if (list && list.length) {
        for (var i = 0; i < list.length; i++) {
          var c = list[i].closest ? list[i].closest(TILT_SEL) : null;
          if (c) return c;
        }
        return null;
      }
      return fallback && fallback.closest ? fallback.closest(TILT_SEL) : null;
    }
    function tiltMove(e) {
      API.moves = (API.moves || 0) + 1;
      if (!d3.live) return;
      var t = e.target;
      if (!t) return;
      if (e.pointerType !== 'mouse' && !armed) return;
      var el = cardUnder(e.clientX, e.clientY, t);
      if (el !== tiltEl) {
        if (tiltEl) resetTilt(tiltEl);
        tiltEl = el;
        if (tiltEl) { ensureSpec(tiltEl); tiltEl.classList.add('yp-tilt'); tiltEl.classList.add('is-live'); }
      }
      if (!el) return;
      pt.el = el; pt.x = e.clientX; pt.y = e.clientY;
      if (!pt.dirty) { pt.dirty = true; requestAnimationFrame(applyTilt); }
    }
    function tiltDown(e) { armed = true; tiltMove(e); }
    function tiltUp() {
      armed = false;
      if (tiltEl) { resetTilt(tiltEl); tiltEl = null; }
    }
    var PAR_IMG_SEL = '.hero-banner img,.yp-st-thumb img,.vb-img,.yp-reveal img,.yp-proj-card img,.yp-lib-card img';
    function collectPar() {
      parEls = Array.prototype.slice.call(doc.querySelectorAll(PAR_SEL));
      for (var i = 0; i < parEls.length; i++) parEls[i].classList.add('yp-par');
      parImgs = Array.prototype.slice.call(doc.querySelectorAll(PAR_IMG_SEL));
      for (var j = 0; j < parImgs.length; j++) parImgs[j].classList.add('yp-par-img');
      parCleared = false;
    }
    function parClear() {
      var i;
      for (i = 0; i < parEls.length; i++) parEls[i].style.setProperty('--yp-par-y', '0px');
      for (i = 0; i < parImgs.length; i++) parImgs[i].style.setProperty('--yp-par-y', '0px');
      parCleared = true;
    }
    /* بارالاكس على 3px..11px بس، وبس للعناصر اللي في الشاشة.
       transform بس — مفيش أي تغيير في الارتفاع أو موضع السكرول. */
    function parallax() {
      if (!motionOn()) { if (!parCleared) parClear(); return; }
      parCleared = false;
      var vh = window.innerHeight || 800;
      var i, el, r, k;
      for (i = 0; i < parEls.length; i++) {
        el = parEls[i];
        r = el.getBoundingClientRect();
        if (r.bottom < -120 || r.top > vh + 120) continue;
        k = Math.max(-1, Math.min(1, (r.top + r.height / 2 - vh / 2) / vh));
        el.style.setProperty('--yp-par-y', (k * -7).toFixed(2) + 'px');
      }
      for (i = 0; i < parImgs.length; i++) {
        el = parImgs[i];
        r = el.getBoundingClientRect();
        if (r.bottom < -120 || r.top > vh + 120) continue;
        k = Math.max(-1, Math.min(1, (r.top + r.height / 2 - vh / 2) / vh));
        el.style.setProperty('--yp-par-y', (k * -11).toFixed(2) + 'px');
      }
    }
    function set3D(v) {
      var on = !(v === false || v === 'off' || v === 0);
      d3.on = on;
      d3.live = on && !REDUCED;
      root.setAttribute('data-yp-3d', on ? 'on' : 'off');
      root.setAttribute('data-yp-3d-live', d3.live ? 'on' : 'off');
      if (!on) tiltUp();
      if (d3.live) { collectPar(); parallax(); }
      return on;
    }
    API.set3D = set3D;
    API.is3D = function () { return d3.on; };
    API.dbg = function () { return { on: d3.on, live: d3.live, slow: slowDev, reduced: REDUCED, fps: API.fps, moves: API.moves || 0, tilt: !!tiltEl }; };

    doc.addEventListener('pointermove', tiltMove, { passive: true, capture: true });
    doc.addEventListener('pointerdown', tiltDown, { passive: true, capture: true });
    doc.addEventListener('pointerup', tiltUp, { passive: true, capture: true });
    doc.addEventListener('pointercancel', tiltUp, { passive: true, capture: true });

    set3D(root.getAttribute('data-yp-3d') !== 'off');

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
        if (typeof set3D === 'function') set3D(root.getAttribute('data-yp-3d') !== 'off');
      });
    }


    /* ==================================================================
       طبقة الحركة المتقدمة — كله تحت نفس المفتاح (data-yp-3d / -live)
       ================================================================== */
    var slowDev = false;

    /* ---------------------------------------------- B6 شريط تقدّم القراءة */
    var prog = doc.createElement('div');
    prog.className = 'yp-progress';
    prog.innerHTML = '<i></i>';
    var progBar = prog.querySelector('i');
    doc.body.appendChild(prog);
    function progress() {
      if (!d3.live) return;
      var h = doc.documentElement.scrollHeight - (window.innerHeight || 0);
      var p = h > 0 ? Math.min(1, Math.max(0, (window.scrollY || 0) / h)) : 0;
      progBar.style.transform = 'scaleX(' + p.toFixed(4) + ')';
      prog.classList.toggle('on', p > 0.01);
    }

    /* ------------------------------------- A7 الهيدر بيلمع مع السكرول */
    var topbar = doc.querySelector('.topbar');
    function headerGlow() {
      if (!topbar) return;
      topbar.classList.toggle('is-scrolled', (window.scrollY || 0) > 10);
    }

    /* ------------------------------------------------- C1 رِبِل من نقطة اللمس */
    var RIP_SEL = '.yp-st-btn,.yp-t-btn,.yp-lib-btn,.btn,.nav-tab,.yp-vb-chip,.yp-vb-type,.yp-sb-item,.yp-sb-subitem,.yp-tools-cats button,.yp-t-tabs button';
    doc.addEventListener('pointerdown', function (e) {
      if (!d3.live || slowDev) return;
      var t = e.target;
      if (!t || !t.closest) return;
      var el = t.closest(RIP_SEL);
      if (!el) return;
      var cs = window.getComputedStyle(el);
      if (cs.position === 'static') el.style.position = 'relative';
      el.style.overflow = 'hidden';
      var r = el.getBoundingClientRect();
      var sp = doc.createElement('span');
      sp.className = 'yp-ripple';
      sp.style.left = (e.clientX - r.left) + 'px';
      sp.style.top = (e.clientY - r.top) + 'px';
      el.appendChild(sp);
      setTimeout(function () { if (sp.parentNode) sp.parentNode.removeChild(sp); }, 520);
      el.classList.add('yp-pulse-hit');
      setTimeout(function () { el.classList.remove('yp-pulse-hit'); }, 320);
    }, { passive: true, capture: true });

    /* ------------------------------------------------ C4 سحب صفوف المنشئ */
    var sw = { el: null, x: 0, dx: 0 };
    doc.addEventListener('pointerdown', function (e) {
      if (!d3.live) return;
      var t = e.target;
      if (!t || !t.closest) return;
      if (t.closest('button')) return;
      var row = t.closest('.yp-vb-item');
      if (!row) return;
      sw.el = row; sw.x = e.clientX; sw.dx = 0;
    }, { passive: true, capture: true });
    doc.addEventListener('pointermove', function (e) {
      if (!d3.live || !sw.el) return;
      sw.dx = e.clientX - sw.x;
      if (Math.abs(sw.dx) > 8) sw.el.style.setProperty('--yp-sw', Math.max(-70, Math.min(0, sw.dx)) + 'px');
    }, { passive: true, capture: true });
    doc.addEventListener('pointerup', function () {
      if (!sw.el) return;
      var open = sw.dx < -34;
      sw.el.classList.toggle('yp-sw-open', open);
      sw.el.style.removeProperty('--yp-sw');
      sw.el = null; sw.dx = 0;
    }, { passive: true, capture: true });

    /* ------------------------------------------- C5 سحب لفتح/قفل القائمة */
    var sbSw = { x: 0, on: false };
    doc.addEventListener('pointerdown', function (e) {
      if (!d3.live) return;
      var sb = doc.querySelector('.yp-sb');
      var open = sb && sb.classList.contains('open');
      sbSw = { x: e.clientX, on: open };
    }, { passive: true, capture: true });
    doc.addEventListener('pointerup', function (e) {
      if (!d3.live) return;
      var dx = e.clientX - sbSw.x;
      var sb = doc.querySelector('.yp-sb');
      if (!sb) return;
      if (!sbSw.on && dx > 48 && sbSw.x < 40 && window.YP_LIB && window.YP_LIB.sidebar) window.YP_LIB.sidebar(true);
      else if (sbSw.on && dx < -48) { var x = doc.getElementById('yp-sb-close'); if (x) x.click(); }
      sbSw = { x: 0, on: false };
    }, { passive: true, capture: true });

    /* --------------------------------------- D1/D2/D3 تبديل التبويبات */
    doc.addEventListener('click', function (e) {
      var t = e.target;
      if (!t || !t.closest) return;
      if (!t.closest('.yp-st-tab')) return;
      var bodyEl = doc.getElementById('yp-st-body');
      if (!bodyEl) return;
      /* سكلتون لحظة التبديل: يبان بس لو الرسم اتأخر */
      var host2 = bodyEl.parentNode;
      if (host2 && d3.live && !slowDev) {
        var sk = doc.createElement('div');
        sk.className = 'yp-skel-layer';
        sk.innerHTML = '<div class="yp-skel tall"></div><div class="yp-skel"></div><div class="yp-skel w70"></div>';
        host2.style.position = host2.style.position || 'relative';
        host2.appendChild(sk);
        requestAnimationFrame(function () { requestAnimationFrame(function () { if (sk.parentNode) sk.parentNode.removeChild(sk); }); });
      }
      setTimeout(function () {
        bodyEl.classList.remove('yp-slide-in');
        void bodyEl.offsetWidth;
        bodyEl.classList.add('yp-slide-in');
        setTimeout(function () { bodyEl.classList.remove('yp-slide-in'); }, 300);
      }, 30);
    }, true);

    /* ----------------------------------- D6 سطر المكان بيتزحلق لما يتغيّر */
    var whereEl = doc.querySelector('.yp-sb-where');
    if (whereEl && 'MutationObserver' in window) {
      var lastWhere = whereEl.textContent;
      new MutationObserver(function () {
        if (whereEl.textContent === lastWhere) return;
        lastWhere = whereEl.textContent;
        whereEl.classList.remove('yp-slide-in');
        void whereEl.offsetWidth;
        whereEl.classList.add('yp-slide-in');
      }).observe(whereEl, { childList: true, characterData: true, subtree: true });
    }

    /* ------------------------------------------ B3 عنوان بيتكتب مرة واحدة */
    var TW_SEL = '.yp-st-title,#yp-vb h2,.yp-sb-title,.hero-title,.view-section .card-title,#yp-tools-root > h2';
    var twDone = [];
    var twQueue = [], twBusy = false;
    function typewrite(el) {
      if (!el || twDone.indexOf(el) > -1) return;
      /* نص صافي بس — أي عنصر جواه عناصر تانية بنسيبه زي ما هو */
      if (el.children && el.children.length) { twDone.push(el); return; }
      var full = (el.textContent || '').trim();
      if (!full || full.length > 64) { twDone.push(el); return; }
      twDone.push(el);
      if (!motionOn()) return;
      twQueue.push(el);
      twRun();
    }
    /* واحد ورا التاني — عشان مايبقاش فيه ١٠ مؤقتات بيحصلوا في نفس اللحظة */
    function twRun() {
      if (twBusy || !twQueue.length) return;
      var el = twQueue.shift();
      if (!el || !el.getClientRects().length || !motionOn()) { if (twQueue.length) setTimeout(twRun, 80); return; }
      var chars = Array.from ? Array.from((el.textContent || '').trim()) : (el.textContent || '').trim().split('');
      var full = chars.join('');
      if (!full) return;
      twBusy = true;
      var finished = false;
      el.innerHTML = '<span style="visibility:hidden">' + full.replace(/[&<>]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]); }) + '</span>' +
        '<span style="position:absolute;inset-inline-start:0;top:0">' + '</span>';
      var live = el.lastChild;
      el.style.position = 'relative';
      var i = 0;
      function done() {
        if (finished) return;
        finished = true;
        clearInterval(iv);
        el.textContent = full;
        el.style.position = '';
        twBusy = false;
        setTimeout(twRun, 70);
      }
      var iv = setInterval(function () {
        i++;
        live.textContent = chars.slice(0, i).join('');
        if (i >= chars.length) done();
      }, 14);
      setTimeout(done, 2400);
    }
    function scanTW() {
      if (!API.available || REDUCED) return;
      var els = doc.querySelectorAll(TW_SEL);
      for (var i = 0; i < els.length; i++) {
        var el = els[i];
        if (twDone.indexOf(el) > -1) continue;
        if (el.getClientRects().length && inView(el)) typewrite(el);
      }
    }

    /* ------------------------------------------ E3 شوية جزيئات في الهيرو */
    function particles() {
      if (!d3.live || slowDev) return;
      var hero = doc.querySelector('.hero-banner');
      if (!hero || hero.querySelector('.yp-particle')) return;
      for (var i = 0; i < 5; i++) {
        var p = doc.createElement('span');
        p.className = 'yp-particle';
        p.style.left = (12 + i * 17) + '%';
        p.style.top = (30 + (i % 3) * 18) + '%';
        p.style.animationDelay = (i * 1.7) + 's';
        hero.appendChild(p);
      }
    }

    /* -------------------------------- F4/F5 رد فعل النسخ والحفظ */
    doc.addEventListener('click', function (e) {
      var t = e.target;
      if (!t || !t.closest) return;
      var copy = t.closest('[data-act="copy-code"],[data-copy],.yp-t-copy');
      if (copy) { setTimeout(function () { API.toast('اتنسخ'); }, 40); return; }
      var save = t.closest('[data-act="save"],[data-act="download-html"],#yp-vb-down');
      if (save && d3.live) {
        save.classList.add('yp-flash-ok');
        setTimeout(function () { save.classList.remove('yp-flash-ok'); }, 700);
      }
    }, true);

    /* ------------------------------------------- C6 اهتزاز عند خطأ */
    function shake(el) {
      if (!el || !el.classList || !d3.live) return;
      el.classList.remove('yp-shake');
      void el.offsetWidth;
      el.classList.add('yp-shake');
      setTimeout(function () { el.classList.remove('yp-shake'); }, 360);
    }
    doc.addEventListener('invalid', function (e) { shake(e.target); }, true);

    /* ------------------------------------------ G4 كشف الجهاز البطيء */
    (function fpsProbe() {
      var deltas = [], last = 0;
      function collect(t) {
        if (last) deltas.push(t - last);
        last = t;
        if (deltas.length < 30) { requestAnimationFrame(collect); return; }
        deltas.sort(function (a, b) { return a - b; });
        var med = deltas[Math.floor(deltas.length / 2)] || 16.7;
        API.fps = Math.round(1000 / med);
        if (med > 28) { slowDev = true; root.classList.add('yp-lite'); set3D(false); }
      }
      setTimeout(function () { requestAnimationFrame(collect); }, 1800);
    })();
    try {
      if (navigator.deviceMemory && navigator.deviceMemory <= 1) { slowDev = true; root.classList.add('yp-lite'); set3D(false); }
    } catch (e) {}

    /* ----------------------------------------------- ربط بالسكرول */
    window.addEventListener('scroll', function () {
      if (ticking2) return;
      ticking2 = true;
      requestAnimationFrame(function () { ticking2 = false; progress(); headerGlow(); });
    }, { passive: true });
    var ticking2 = false;
    API.tw = { scan: scanTW, force: function (el) { typewrite(el); }, count: function () { return twDone.length; } };
    setTimeout(function () { progress(); headerGlow(); particles(); scanTW(); }, 400);
    setTimeout(function () { scanTW(); }, 1400);


    /* ==================================================================
       الحزمة الثانية — الثمانية اللي المستخدم وافق عليهم
       ------------------------------------------------------------------
       (1) stagger  (2) parallax  (3) عدّادات  (4) آلة كاتبة
       (5) أزرار مغناطيسية  (6) شريط متحرك  (7) تبديل ناعم  (8) فواصل SVG
       قواعد صارمة: transform/opacity بس • IntersectionObserver
       صفر scrollTo / scrollIntoView / scroll-behavior / تغيير ارتفاع.
       ================================================================== */
    function motionOn() { return API.available && !REDUCED && slowDev !== true; }

    /* ------------------------------------------ (6) الشريط المتحرك */
    function buildMarquee() {
      var head = doc.querySelector('.yp-st-head');
      if (!head || head.querySelector('.yp-marquee')) return false;
      var items = ['80 أداة جاهزة', 'بدون إنترنت', 'تصدير HTML', 'معاينة حية', 'سحب وإفلات', 'RTL كامل', 'حفظ تلقائي', 'قوالب جاهزة'];
      var wrap = doc.createElement('div');
      wrap.className = 'yp-marquee';
      wrap.setAttribute('aria-hidden', 'true');
      var track = doc.createElement('div');
      track.className = 'yp-marquee-track';
      for (var pass = 0; pass < 2; pass++) {
        for (var i = 0; i < items.length; i++) {
          var sp = doc.createElement('span');
          sp.className = 'yp-marquee-item';
          sp.textContent = items[i];
          track.appendChild(sp);
        }
      }
      wrap.appendChild(track);
      head.appendChild(wrap);
      return true;
    }

    /* --------------------------------------- (8) فواصل SVG بتترسم */
    var divIO = IO_OK ? new IntersectionObserver(function (entries) {
      for (var i = 0; i < entries.length; i++) {
        if (entries[i].isIntersecting) {
          entries[i].target.classList.add('in');
          divIO.unobserve(entries[i].target);
        }
      }
    }, { rootMargin: '0px 0px -4% 0px', threshold: 0 }) : null;
    var dividers = [];
    function makeDivider() {
      var d = doc.createElement('div');
      d.className = 'yp-divider';
      d.setAttribute('aria-hidden', 'true');
      d.innerHTML = '<svg viewBox="0 0 300 16" preserveAspectRatio="none" focusable="false">' +
        '<path class="yp-divider-line" d="M0 8 H132" />' +
        '<path class="yp-divider-diamond" d="M150 3 L155 8 L150 13 L145 8 Z" />' +
        '<path class="yp-divider-line" d="M168 8 H300" />' +
        '</svg>';
      dividers.push(d);
      if (divIO) divIO.observe(d);
      return d;
    }
    function buildDividers() {
      var secs = doc.querySelectorAll('.view-section');
      var n = 0;
      for (var s = 0; s < secs.length; s++) {
        var kids = Array.prototype.slice.call(secs[s].children);
        var seen = false;
        for (var i = 0; i < kids.length; i++) {
          var k = kids[i];
          if (!k.classList) continue;
          if (!k.classList.contains('card') && !k.classList.contains('subhub-panel')) continue;
          if (!seen) { seen = true; continue; }
          secs[s].insertBefore(makeDivider(), k);
          n++;
        }
      }
      return n;
    }

    /* ---------------------------------------- (5) أزرار مغناطيسية */
    var MAG_SEL = '.btn,.yp-st-btn,.yp-t-btn,.nav-tab,.yp-st-chip,.yp-tools-cats button,.yp-t-tabs button';
    var magEl = null, magArm = false, magRaf = false, magX = 0, magY = 0;
    function magRelease() {
      if (magEl) {
        magEl.classList.remove('yp-mag');
        magEl.style.removeProperty('--yp-mx');
        magEl.style.removeProperty('--yp-my');
      }
      magEl = null;
    }
    function magApply() {
      magRaf = false;
      if (!magEl) return;
      if (!motionOn()) { magRelease(); return; }
      var r = magEl.getBoundingClientRect();
      if (!r.width) { magRelease(); return; }
      var dx = magX - (r.left + r.width / 2);
      var dy = magY - (r.top + r.height / 2);
      var R = Math.max(r.width, r.height) * 0.6 + 26;
      var dist = Math.sqrt(dx * dx + dy * dy);
      if (dist > R) { magRelease(); return; }
      var k = 1 - dist / R;
      var mx = Math.max(-7, Math.min(7, dx * 0.28)) * k;
      var my = Math.max(-7, Math.min(7, dy * 0.28)) * k;
      magEl.style.setProperty('--yp-mx', mx.toFixed(1) + 'px');
      magEl.style.setProperty('--yp-my', my.toFixed(1) + 'px');
    }
    doc.addEventListener('pointermove', function (e) {
      if (!motionOn()) return;
      if (e.pointerType !== 'mouse' && !magArm) return;
      var t = e.target;
      var el = t && t.closest ? t.closest(MAG_SEL) : null;
      if (!el) { if (magEl) magRelease(); return; }
      if (el !== magEl) { magRelease(); magEl = el; el.classList.add('yp-mag'); }
      magX = e.clientX; magY = e.clientY;
      if (!magRaf) { magRaf = true; requestAnimationFrame(magApply); }
    }, { passive: true, capture: true });
    doc.addEventListener('pointerdown', function () { magArm = true; }, { passive: true, capture: true });
    doc.addEventListener('pointerup', function () { magArm = false; magRelease(); }, { passive: true, capture: true });
    doc.addEventListener('pointercancel', function () { magArm = false; magRelease(); }, { passive: true, capture: true });

    /* ---------------------------------------- (7) تبديل ناعم */
    function swapIn(el) {
      if (!el || !motionOn()) return;
      el.classList.remove('yp-swap');
      void el.offsetWidth;
      el.classList.add('yp-swap');
      setTimeout(function () { if (el) el.classList.remove('yp-swap'); }, 340);
    }
    doc.addEventListener('click', function (e) {
      var t = e.target;
      if (!t || !t.closest) return;
      var hit = t.closest('[data-tcat],[data-tab],.yp-sb-item,.yp-sb-subitem');
      if (!hit) return;
      var isStudioTab = !!t.closest('[data-tab],.yp-st-tab');
      setTimeout(function () {
        swapIn(doc.getElementById('yp-tools-list'));
        if (isStudioTab) swapIn(doc.getElementById('yp-st-body'));
      }, 0);
    }, true);

    /* -------------------------------------------------- تشغيل الحزمة */
    buildMarquee();
    buildDividers();
    collectPar();
    /* ضمان إن الفواصل بتترسم حتى لو الـIO اتأخر أو الصفحة كانت مخفية */
    setInterval(function () {
      if (!motionOn() || doc.hidden) return;
      for (var i = 0; i < dividers.length; i++) {
        var d = dividers[i];
        if (!d.classList.contains('in') && isShown(d) && inView(d)) d.classList.add('in');
      }
    }, 1200);

    API.anim2 = {
      marquee: function () { return !!doc.querySelector('.yp-marquee'); },
      dividers: function () { return dividers.length; },
      magnets: function () { return doc.querySelectorAll('.yp-mag').length; },
      typing: function () { return twBusy; },
      swapped: function () { return doc.querySelectorAll('.yp-swap').length; },
      on: motionOn
    };

    API.animateCounter = animateCounter;
  }
})();
