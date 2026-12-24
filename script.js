// Ezsites agency site — interactions
(function () {
  // Mobile menu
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

  // Scroll reveal
  var els = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    els.forEach(function (el) { io.observe(el); });
  } else {
    els.forEach(function (el) { el.classList.add('in'); });
  }

  // Typing demo in hero search card
  var typed = document.getElementById('typed');
  var queries = [
    'best gym near me',
    'salon with online booking',
    'wedding hall in Patna',
    'startup landing page designer',
    'cab booking for airport'
  ];
  if (typed && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var qi = 0, ci = queries[0].length, deleting = false;
    function tick() {
      var q = queries[qi];
      if (!deleting) {
        ci++;
        typed.textContent = q.slice(0, ci);
        if (ci >= q.length) { deleting = true; setTimeout(tick, 2100); return; }
        setTimeout(tick, 55);
      } else {
        ci--;
        typed.textContent = q.slice(0, ci);
        if (ci <= 0) { deleting = false; qi = (qi + 1) % queries.length; setTimeout(tick, 350); return; }
        setTimeout(tick, 28);
      }
    }
    setTimeout(function () { deleting = true; tick(); }, 2400);
  }

  // Contact form -> composes an email (no fake backend)
  var form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var d = new FormData(form);
      var subject = 'New project enquiry — ' + (d.get('need') || 'Website');
      var body = [
        'Hi Ezsites,',
        '',
        'Name: ' + (d.get('name') || ''),
        'Business / startup: ' + (d.get('business') || ''),
        'I need: ' + (d.get('need') || ''),
        '',
        (d.get('message') || ''),
        '',
        '— Sent from the Ezsites website'
      ].join('\n');
      window.location.href = 'mailto:pushkarmishra244@gmail.com?subject=' +
        encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    });
  }
})();
