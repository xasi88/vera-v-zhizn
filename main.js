(function () {
  var root = document.documentElement;
  var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Первый экран: одно появление после загрузки
  requestAnimationFrame(function () {
    requestAnimationFrame(function () { root.classList.add('loaded'); });
  });

  // Линия под шапкой после прокрутки
  var top = document.getElementById('top');
  var onScroll = function () { top.classList.toggle('scrolled', window.scrollY > 8); };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Счёт цифр: от нуля до числа, один раз
  function count(el) {
    var end = parseInt(el.getAttribute('data-count'), 10);
    if (still || !end) return;
    var start = end > 1000 ? end - 40 : 0;
    var t0 = null;
    function step(t) {
      if (!t0) t0 = t;
      var p = Math.min((t - t0) / 1400, 1);
      var e = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(start + (end - start) * e);
      if (p < 1) requestAnimationFrame(step);
    }
    el.textContent = start;
    requestAnimationFrame(step);
  }

  var items = document.querySelectorAll('.rv, .steps');
  function show(el) {
    el.classList.add(el.classList.contains('steps') ? 'go' : 'in');
    var n = el.querySelector('[data-count]');
    if (n) count(n);
  }
  if (!('IntersectionObserver' in window)) {
    items.forEach(show);
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { show(e.target); io.unobserve(e.target); }
    });
  }, { rootMargin: '0px 0px -10% 0px' });
  items.forEach(function (el) { io.observe(el); });
})();
