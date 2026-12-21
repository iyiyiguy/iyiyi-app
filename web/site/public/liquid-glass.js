// iYiYi liquid glass layer: floating orbs, hero phones and radar, a pointer-following
// highlight on glass, header tightening on scroll and scroll-in reveals. Language-neutral.
(function () {
  var doc = document.documentElement;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  doc.classList.add('lg-js');

  // Orbs behind everything
  var orbs = document.createElement('div');
  orbs.className = 'lg-orbs'; orbs.setAttribute('aria-hidden', 'true');
  [[8, 62, 120, 0], [86, 30, 90, -4], [70, 82, 150, -9], [22, 18, 70, -13], [48, 55, 60, -6]].forEach(function (o) {
    var s = document.createElement('span');
    s.className = 'lg-orb';
    s.style.cssText = 'left:' + o[0] + 'vw;top:' + o[1] + 'vh;width:' + o[2] + 'px;height:' + o[2] + 'px;animation-delay:' + o[3] + 's';
    orbs.appendChild(s);
  });
  document.body.insertBefore(orbs, document.body.firstChild);

  // Hero: radar rings and floating phones
  var hero = document.querySelector('.hero');
  if (hero) {
    var radar = document.createElement('div');
    radar.className = 'lg-radar'; radar.setAttribute('aria-hidden', 'true');
    radar.innerHTML = '<i></i><i></i><i></i>';
    hero.appendChild(radar);
    var phones = document.createElement('div');
    phones.className = 'lg-phones'; phones.setAttribute('aria-hidden', 'true');
    [['l1', 'shot-discover'], ['l2', 'shot-follow'], ['r1', 'shot-laser'], ['r2', 'shot-map']].forEach(function (p) {
      var d = document.createElement('div');
      d.className = 'lg-phone ' + p[0];
      d.innerHTML = '<img src="/img/' + p[1] + '.webp" alt="" loading="eager" decoding="async" width="720" height="1560">';
      phones.appendChild(d);
    });
    hero.appendChild(phones);
  }

  // Highlight that follows the pointer across glass
  if (window.matchMedia && matchMedia('(pointer: fine)').matches) {
    var last = null;
    document.addEventListener('pointermove', function (e) {
      var g = e.target.closest && e.target.closest('.glass');
      if (last && last !== g) { last.style.removeProperty('--mx'); last.style.removeProperty('--my'); }
      last = g;
      if (!g) return;
      var r = g.getBoundingClientRect();
      g.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      g.style.setProperty('--my', (e.clientY - r.top) + 'px');
    }, { passive: true });
  }

  // Header tightens once you scroll
  var onScroll = function () { doc.classList.toggle('lg-scrolled', window.scrollY > 24); };
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // Scroll-in reveals
  if (reduce || !('IntersectionObserver' in window)) return;
  var targets = document.querySelectorAll('main section:not(.hero) .glass, main section:not(.hero) h2, main section:not(.hero) .sub');
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add('lg-in'); io.unobserve(en.target); }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  targets.forEach(function (el, i) {
    if (el.getBoundingClientRect().top < innerHeight) return;
    el.classList.add('lg-reveal');
    el.style.transitionDelay = (i % 4) * 70 + 'ms';
    io.observe(el);
  });
})();
