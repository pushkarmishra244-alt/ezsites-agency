// Ezsites agency site — interactions
(function () {
  var burger = document.getElementById('burger');
  var menu = document.getElementById('mobileMenu');
  if (burger && menu) {
    burger.addEventListener('click', function () {
      var open = menu.classList.toggle('open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    menu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { menu.classList.remove('open'); });
    });
  }

  // Live Patna clock in nav
  var clock = document.getElementById('clock');
  if (clock) {
    var tickClock = function () {
      try {
        clock.textContent = new Intl.DateTimeFormat('en-IN', {
          hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'Asia/Kolkata'
        }).format(new Date());
      } catch (e) { /* keep placeholder */ }
    };
    tickClock(); setInterval(tickClock, 30000);
  }

  // Scroll reveal (staggered within viewport batch)
  var els = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e, i) {
        if (e.isIntersecting) {
          e.target.style.transitionDelay = Math.min(i * 70, 280) + 'ms';
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.1 });
    els.forEach(function (el) { io.observe(el); });
  } else {
    els.forEach(function (el) { el.classList.add('in'); });
  }

  // Service counter follows hover/open row
  var counter = document.getElementById('svcCounter');
  document.querySelectorAll('.svc').forEach(function (svc, i) {
    var set = function () { if (counter) counter.textContent = ('0' + (i + 1)).slice(-2); };
    svc.addEventListener('mouseenter', set);
    svc.addEventListener('toggle', function () { if (svc.open) set(); });
  });

  // Phase counter follows hovered phase
  var phaseCounter = document.getElementById('phaseCounter');
  document.querySelectorAll('.phase').forEach(function (phase, i) {
    phase.addEventListener('mouseenter', function () {
      if (phaseCounter) phaseCounter.textContent = ('0' + (i + 1)).slice(-2);
    });
  });

  // Contact form -> composes an email (no fake backend)
  var form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var d = new FormData(form);
      var subject = 'New project enquiry — ' + (d.get('need') || 'Website');
      var body = [
        'Hi Ezsites,', '',
        'Name: ' + (d.get('name') || ''),
        'Business / startup: ' + (d.get('business') || ''),
        'I need: ' + (d.get('need') || ''), '',
        (d.get('message') || ''), '',
        '— Sent from the Ezsites website'
      ].join('\n');
      window.location.href = 'mailto:pushkarmishra244@gmail.com?subject=' +
        encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    });
  }
})();
