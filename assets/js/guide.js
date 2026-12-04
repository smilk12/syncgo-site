// User guide: sidebar highlight while scrolling, and the drawer on phones. External file (the CSP allows no inline scripts).
(function () {
  var body = document.body;
  function close() { body.classList.remove('toc-open'); }
  document.querySelectorAll('.toc-btn').forEach(function (b) {
    b.addEventListener('click', function () { body.classList.toggle('toc-open'); });
  });
  document.querySelectorAll('.scrim').forEach(function (s) { s.addEventListener('click', close); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });

  document.querySelectorAll('[lang-block]').forEach(function (block) {
    var links = {};
    block.querySelectorAll('.toc a[href^="#"]').forEach(function (a) {
      links[a.getAttribute('href').slice(1)] = a;
      a.addEventListener('click', close);
    });
    if (!('IntersectionObserver' in window)) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var a = links[e.target.id];
        if (!a) return;
        block.querySelectorAll('.toc a.on').forEach(function (x) { x.classList.remove('on'); });
        a.classList.add('on');
      });
    }, { rootMargin: '-35% 0px -60% 0px' });
    block.querySelectorAll('article section[id]').forEach(function (s) { io.observe(s); });
  });
})();
