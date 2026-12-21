// iYiYi design layer: header tightening on scroll and gentle scroll-in reveals.
// Language-neutral; runs on all 11 language pages.
(function () {
  var doc = document.documentElement;
  doc.classList.add('lg-js');

  var onScroll = function () { doc.classList.toggle('lg-scrolled', window.scrollY > 24); };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !('IntersectionObserver' in window)) return;
  var targets = document.querySelectorAll('main section:not(.hero) .glass, main section:not(.hero) h2, main section:not(.hero) .sub');
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add('lg-in'); io.unobserve(en.target); }
    });
  }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });
  targets.forEach(function (el, i) {
    if (el.getBoundingClientRect().top < innerHeight) return;
    el.classList.add('lg-reveal');
    el.style.transitionDelay = (i % 3) * 60 + 'ms';
    io.observe(el);
  });
})();
