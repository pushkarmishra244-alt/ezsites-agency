// Ezsites — LAIN-class smart scroll: Lenis + GSAP ScrollTrigger, vanilla fallback
(function () {
  'use strict';
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia('(hover:hover) and (pointer:fine)').matches;
  var hasGsap = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';
  if (reduced || !hasGsap) document.documentElement.classList.add('no-motion');

  /* ---------- menu + clock ---------- */
  var burger = document.getElementById('burger'), menu = document.getElementById('mobileMenu');
  if (burger && menu) {
    burger.addEventListener('click', function () {
      var open = menu.classList.toggle('open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    menu.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { menu.classList.remove('open'); }); });
  }
  var clock = document.getElementById('clock');
  if (clock) {
    var tick = function () { try { clock.textContent = new Intl.DateTimeFormat('en-IN', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'Asia/Kolkata' }).format(new Date()); } catch (e) {} };
    tick(); setInterval(tick, 30000);
  }

  /* ---------- dark mode toggle ---------- */
  var themeBtn = document.getElementById('themeToggle');
  var syncThemeBtn = function () {
    var dark = document.documentElement.getAttribute('data-theme') === 'dark';
    if (themeBtn) { themeBtn.textContent = dark ? '[ Light ]' : '[ Dark ]'; themeBtn.setAttribute('aria-pressed', dark ? 'true' : 'false'); themeBtn.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode'); }
  };
  syncThemeBtn();
  if (themeBtn) themeBtn.addEventListener('click', function () {
    var next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try { localStorage.setItem('ezsites-theme', next); } catch (e) {}
    syncThemeBtn();
  });

  /* ---------- contact form ---------- */
  var form = document.getElementById('contactForm');
  if (form) form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    var d = new FormData(form);
    var body = ['Hi Ezsites,', '', 'Name: ' + (d.get('name') || ''), 'Business / startup: ' + (d.get('business') || ''), 'I need: ' + (d.get('need') || ''), '', (d.get('message') || ''), '', '— Sent from the Ezsites website'].join('\n');
    window.location.href = 'mailto:pushkarmishra@ezsites.tech?subject=' + encodeURIComponent('New project enquiry — ' + (d.get('need') || 'Website')) + '&body=' + encodeURIComponent(body);
  });

  /* ---------- counters (services / phases) ---------- */
  var svcCounter = document.getElementById('svcCounter'), phaseCounter = document.getElementById('phaseCounter');
  var pad = function (n) { return ('0' + n).slice(-2); };

  /* ---------- services floating preview ---------- */
  var preview = document.getElementById('svcPreview'), previewImg = document.getElementById('svcPreviewImg');
  var svcImgs = ['work/akhada.webp', 'work/cafe.webp', 'work/cab.webp', 'work/salon.webp', 'work/banquet.webp', 'work/bakery.webp', 'work/cafe.webp', 'work/akhada.webp', 'work/salon.webp'];
  var px = 0, py = 0, tx = 0, ty = 0;
  if (fine && preview) {
    window.addEventListener('mousemove', function (e) { tx = e.clientX; ty = e.clientY; }, { passive: true });
    (function loop() { px += (tx - px) * 0.1; py += (ty - py) * 0.1; preview.style.left = px + 'px'; preview.style.top = py + 'px'; requestAnimationFrame(loop); })();
  }
  document.querySelectorAll('.svc').forEach(function (svc, i) {
    svc.addEventListener('mouseenter', function () {
      if (svcCounter) svcCounter.textContent = pad(i + 1);
      if (fine && preview && previewImg) { previewImg.src = svcImgs[i % svcImgs.length]; preview.classList.add('on'); }
    });
    svc.addEventListener('mouseleave', function () { if (preview) preview.classList.remove('on'); });
    svc.addEventListener('toggle', function () { if (svc.open && svcCounter) svcCounter.textContent = pad(i + 1); });
  });
  document.querySelectorAll('.phase').forEach(function (phase, i) {
    phase.addEventListener('mouseenter', function () { if (phaseCounter) phaseCounter.textContent = pad(i + 1); });
  });

  /* ---------- recent works marquee (velocity-reactive) ---------- */
  var track = document.getElementById('marqueeTrack'), recentLabel = document.getElementById('recentLabel');
  var mqX = 0, mqVel = 0.6, mqHalf = 0, dragging = false, dragX = 0;
  if (track) {
    track.innerHTML += track.innerHTML; // duplicate for loop
    var measure = function () { mqHalf = track.scrollWidth / 2; };
    measure(); window.addEventListener('resize', measure);
    var mq = document.getElementById('recentMarquee');
    if (mq) {
      mq.addEventListener('pointerdown', function (e) { dragging = true; dragX = e.clientX; });
      window.addEventListener('pointerup', function () { dragging = false; });
      window.addEventListener('pointermove', function (e) { if (dragging) { mqX += e.clientX - dragX; dragX = e.clientX; } }, { passive: true });
      mq.querySelectorAll('.mq-item').forEach(function (item) {
        item.addEventListener('mouseenter', function () { if (recentLabel) recentLabel.textContent = item.getAttribute('data-label'); });
      });
    }
  }

  /* ---------- nav hide/show + progress ---------- */
  var nav = document.getElementById('nav'), progressBar = document.getElementById('progressBar'), lastY = 0;
  function onScrollY(y, velocity) {
    if (nav) {
      nav.classList.toggle('scrolled', y > 40);
      if (y > 160 && y > lastY + 4 && !(menu && menu.classList.contains('open'))) nav.classList.add('hidden');
      else if (y < lastY - 4 || y < 160) nav.classList.remove('hidden');
    }
    lastY = y;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    if (progressBar && max > 0) progressBar.style.width = (y / max * 100) + '%';
    if (typeof velocity === 'number') mqVel = 0.6 + Math.min(Math.abs(velocity) * 0.55, 14) * (velocity < 0 ? -1 : 1);
  }

  /* ---------- custom cursor + magnetic ---------- */
  var cursor = document.getElementById('cursor'), cursorLabel = document.getElementById('cursorLabel');
  if (fine && cursor && !reduced) {
    var cx = -100, cy = -100, gx = -100, gy = -100;
    window.addEventListener('mousemove', function (e) { gx = e.clientX; gy = e.clientY; cursor.style.opacity = '1'; }, { passive: true });
    (function cloop() { cx += (gx - cx) * 0.2; cy += (gy - cy) * 0.2; cursor.style.transform = 'translate(' + (cx) + 'px,' + (cy) + 'px) translate(-50%,-50%)'; requestAnimationFrame(cloop); })();
    document.querySelectorAll('[data-cursor]').forEach(function (el) {
      el.addEventListener('mouseenter', function () { cursorLabel.textContent = el.getAttribute('data-cursor'); cursor.classList.add('big'); });
      el.addEventListener('mouseleave', function () { cursor.classList.remove('big'); });
    });
    document.querySelectorAll('.magnetic').forEach(function (el) {
      el.addEventListener('mousemove', function (e) { var r = el.getBoundingClientRect(); el.style.transform = 'translate(' + (e.clientX - r.left - r.width / 2) * 0.18 + 'px,' + (e.clientY - r.top - r.height / 2) * 0.28 + 'px)'; });
      el.addEventListener('mouseleave', function () { el.style.transform = ''; });
    });
  }

  /* ---------- preloader ---------- */
  var pre = document.getElementById('preloader'), preCount = document.getElementById('preCount'), preBar = document.getElementById('preBar');
  function heroIntro() {
    if (hasGsap && !reduced) {
      gsap.to('.hero-title .line-in', { y: 0, duration: 1.15, ease: 'power4.out', stagger: 0.11 });
      gsap.fromTo('.hero-meta,.recent-head,.scroll-row', { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.08, delay: 0.35 });
      gsap.fromTo('.marquee', { opacity: 0, y: 44 }, { opacity: 1, y: 0, duration: 1.1, ease: 'power3.out', delay: 0.45 });
    }
  }
  if (pre && !reduced) {
    var p = 0;
    var iv = setInterval(function () {
      p = Math.min(100, p + Math.random() * 16 + 6);
      if (preCount) preCount.textContent = pad(Math.floor(p));
      if (preBar) preBar.style.width = p + '%';
      if (p >= 100) { clearInterval(iv); setTimeout(function () { pre.classList.add('done'); heroIntro(); setTimeout(function () { pre.remove(); }, 1000); }, 180); }
    }, 70);
  } else { if (pre) pre.remove(); heroIntro(); }

  /* ---------- fallback reveals ---------- */
  if (reduced || !hasGsap) {
    document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('in'); });
    window.addEventListener('scroll', function () { onScrollY(window.scrollY); }, { passive: true });
    if (track && !reduced) (function mloop() { if (!dragging) mqX -= 0.6; if (mqHalf && mqX <= -mqHalf) mqX += mqHalf; if (mqHalf && mqX > 0) mqX -= mqHalf; track.style.transform = 'translateX(' + mqX + 'px)'; requestAnimationFrame(mloop); })();
    return;
  }

  /* ---------- Lenis smooth scroll ---------- */
  gsap.registerPlugin(ScrollTrigger);
  var lenis = null;
  if (typeof window.Lenis !== 'undefined') {
    lenis = new Lenis({ duration: 1.25, easing: function (t) { return Math.min(1, 1.001 - Math.pow(2, -10 * t)); }, smoothWheel: true });
    lenis.on('scroll', function (e) { ScrollTrigger.update(); onScrollY(e.scroll, e.velocity); });
    gsap.ticker.add(function (time) { lenis.raf(time * 1000); });
    gsap.ticker.lagSmoothing(0);
    document.querySelectorAll('a[href^="#"]').forEach(function (a) {
      a.addEventListener('click', function (ev) { var t = document.querySelector(a.getAttribute('href')); if (t) { ev.preventDefault(); lenis.scrollTo(t, { offset: -70, duration: 1.4 }); } });
    });
  } else {
    window.addEventListener('scroll', function () { onScrollY(window.scrollY); }, { passive: true });
  }

  /* marquee driven by scroll velocity */
  if (track) (function mloop() {
    if (!dragging) mqX -= mqVel;
    mqVel += (0.6 - mqVel) * 0.04;
    if (mqHalf && mqX <= -mqHalf) mqX += mqHalf;
    if (mqHalf && mqX > 0) mqX -= mqHalf;
    track.style.transform = 'translateX(' + mqX + 'px)';
    requestAnimationFrame(mloop);
  })();

  /* ---------- split big titles into masked words ---------- */
  document.querySelectorAll('.big-title,.cta-title').forEach(function (title) {
    title.classList.remove('reveal');
    var walk = function (node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (child) {
        if (child.nodeType === 3) {
          var frag = document.createDocumentFragment();
          child.textContent.split(/(\s+)/).forEach(function (part) {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
            var w = document.createElement('span'); w.className = 'w';
            var inner = document.createElement('span'); inner.textContent = part;
            w.appendChild(inner); frag.appendChild(w);
          });
          node.replaceChild(frag, child);
        } else if (child.nodeType === 1) walk(child);
      });
    };
    walk(title);
    gsap.to(title.querySelectorAll('.w > span'), {
      y: 0, duration: 1, ease: 'power4.out', stagger: 0.045,
      scrollTrigger: { trigger: title, start: 'top 86%' }
    });
  });

  /* ---------- generic reveals ---------- */
  gsap.utils.toArray('.reveal').forEach(function (el) {
    gsap.to(el, { opacity: 1, y: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%' } });
  });

  /* ---------- statement word-fill scrub ---------- */
  document.querySelectorAll('.scrub-words').forEach(function (el) {
    var walk2 = function (node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (child) {
        if (child.nodeType === 3) {
          var frag = document.createDocumentFragment();
          child.textContent.split(/(\s+)/).forEach(function (part) {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
            var w = document.createElement('span'); w.className = 'sw'; w.textContent = part; frag.appendChild(w);
          });
          node.replaceChild(frag, child);
        } else if (child.nodeType === 1) walk2(child);
      });
    };
    walk2(el);
    gsap.to(el.querySelectorAll('.sw'), { opacity: 1, stagger: 0.06, ease: 'none', scrollTrigger: { trigger: el, start: 'top 82%', end: 'bottom 45%', scrub: 0.6 } });
  });

  /* ---------- stats count-up ---------- */
  document.querySelectorAll('[data-count]').forEach(function (el) {
    var target = parseInt(el.getAttribute('data-count'), 10), suffix = el.getAttribute('data-suffix') || '', padN = parseInt(el.getAttribute('data-pad') || '0', 10);
    var obj = { v: 0 };
    gsap.to(obj, { v: target, duration: 1.6, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%' }, onUpdate: function () { var s = String(Math.round(obj.v)); while (s.length < padN) s = '0' + s; el.textContent = s + suffix; } });
  });

  /* ---------- services activation + counter on scroll ---------- */
  document.querySelectorAll('.svc').forEach(function (svc, i) {
    ScrollTrigger.create({
      trigger: svc, start: 'top 62%', end: 'bottom 38%',
      onToggle: function (self) { if (self.isActive) { document.querySelectorAll('.svc.active').forEach(function (s) { s.classList.remove('active'); }); svc.classList.add('active'); if (svcCounter) svcCounter.textContent = pad(i + 1); } }
    });
  });

  /* ---------- process: pinned horizontal scroll (desktop) ---------- */
  var mm = gsap.matchMedia();
  mm.add('(min-width: 861px)', function () {
    var trackEl = document.getElementById('phasesTrack'), wrap = document.getElementById('phasesWrap');
    if (!trackEl || !wrap) return;
    var dist = function () { return Math.max(0, trackEl.scrollWidth - wrap.clientWidth); };
    var tween = gsap.to(trackEl, {
      x: function () { return -dist(); }, ease: 'none',
      scrollTrigger: {
        trigger: '#process', start: 'top top', end: function () { return '+=' + dist(); },
        pin: true, scrub: 0.7, anticipatePin: 1, invalidateOnRefresh: true,
        onUpdate: function (self) { if (phaseCounter) phaseCounter.textContent = pad(Math.min(5, Math.floor(self.progress * 5) + 1)); }
      }
    });
    return function () { tween.scrollTrigger && tween.scrollTrigger.kill(); tween.kill(); gsap.set(trackEl, { x: 0 }); };
  });

  /* ---------- works: clip reveal + inner parallax ---------- */
  document.querySelectorAll('.work').forEach(function (work) {
    var imgWrap = work.querySelector('.work-img'), img = work.querySelector('img');
    if (imgWrap) gsap.fromTo(imgWrap, { clipPath: 'inset(12% 6% 12% 6%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.2, ease: 'power3.out', scrollTrigger: { trigger: work, start: 'top 88%' } });
  });

  /* ---------- hero parallax out ---------- */
  gsap.to('.hero-title', { yPercent: 14, opacity: 0.25, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 0.6 } });

  /* ---------- footer giant letters ---------- */
  gsap.fromTo('.giant span', { yPercent: 42, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1.1, ease: 'power4.out', stagger: 0.05, scrollTrigger: { trigger: '.giant', start: 'top 96%' } });

  window.addEventListener('load', function () { ScrollTrigger.refresh(); });
})();
