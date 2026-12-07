(function () {
  var doc = document.documentElement;
  var header = document.querySelector('.site-header');
  var bar = document.querySelector('.progress span');
  var toTop = document.querySelector('.to-top');

  // Header solid, progress bar, tombol ke atas
  function onScroll() {
    var y = window.scrollY, h = doc.scrollHeight - window.innerHeight;
    if (header) header.classList.toggle('is-solid', y > 40);
    if (bar) bar.style.transform = 'scaleX(' + (h > 0 ? y / h : 0) + ')';
    if (toTop) toTop.classList.toggle('is-on', y > 700);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Menu seluler
  var toggle = document.querySelector('.nav-toggle');
  var list = document.getElementById('nav-list');
  if (toggle && list) {
    toggle.addEventListener('click', function () {
      var open = list.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open);
    });
    list.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') { list.classList.remove('is-open'); toggle.setAttribute('aria-expanded', 'false'); }
    });
  }

  // Navigasi aktif sesuai bagian yang sedang dibaca
  var links = document.querySelectorAll('.nav-list a');
  if ('IntersectionObserver' in window && links.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          links.forEach(function (a) { a.classList.toggle('is-active', a.getAttribute('href') === '#' + en.target.id); });
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    links.forEach(function (a) { var s = document.querySelector(a.getAttribute('href')); if (s) spy.observe(s); });
  }

  // Filter proyek
  var buttons = document.querySelectorAll('.filter');
  var projects = document.querySelectorAll('.project');
  buttons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var f = btn.getAttribute('data-filter');
      buttons.forEach(function (b) { var on = b === btn; b.classList.toggle('is-active', on); b.setAttribute('aria-pressed', on); });
      projects.forEach(function (p) { p.hidden = !(f === 'all' || (p.getAttribute('data-cat') || '').split(' ').indexOf(f) !== -1); });
    });
  });

  // Animasi muncul & angka berjalan
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function countUp(el) {
    var to = parseFloat(el.dataset.to), dec = +el.dataset.dec || 0, sep = el.dataset.sep || '.', t0 = null;
    function fmt(v) { return v.toFixed(dec).replace('.', sep); }
    if (reduce) { el.textContent = fmt(to); return; }
    function step(ts) { if (!t0) t0 = ts; var p = Math.min((ts - t0) / 1400, 1); el.textContent = fmt(to * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); }
    requestAnimationFrame(step);
  }
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        if (en.target.classList.contains('count')) countUp(en.target); else en.target.classList.add('is-visible');
        io.unobserve(en.target);
      });
    }, { rootMargin: '0px 0px -40px 0px' });
    document.querySelectorAll('.reveal, .count').forEach(function (el) { io.observe(el); });
  } else {
    document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('is-visible'); });
  }

  // Masa kerja dihitung ulang sesuai tanggal hari ini
  function months(s, e) { var a = s.split('-').map(Number), now = new Date(), b = e ? e.split('-').map(Number) : [now.getFullYear(), now.getMonth() + 1]; return (b[0] - a[0]) * 12 + (b[1] - a[1]) + 1; }
  function dur(m, y, mo) { var yy = Math.floor(m / 12), r = m % 12; return [yy ? yy + ' ' + y : '', r ? r + ' ' + mo : ''].filter(Boolean).join(' '); }
  document.querySelectorAll('.dur[data-start]').forEach(function (el) { el.textContent = dur(months(el.dataset.start), el.dataset.y, el.dataset.m); });
  var tot = document.querySelector('[data-total-mining]');
  if (tot) {
    try {
      var n = JSON.parse(tot.getAttribute('data-total-mining')).reduce(function (s, p) { return s + months(p[0], p[1]); }, 0);
      var txt = dur(n, tot.dataset.y, tot.dataset.m);
      tot.textContent = txt;
      var cap = document.querySelector('.about-photo figcaption strong'); if (cap) cap.textContent = txt;
    } catch (e) {}
  }

  // Formulir kerja sama: menyusun pesan WhatsApp / email tanpa server
  var form = document.getElementById('contact-form');
  if (form) {
    var waBtn = document.getElementById('send-wa'), mailBtn = document.getElementById('send-mail');
    function build() {
      var f = form.elements;
      var lines = [form.dataset.greeting, '', f.message.value.trim(), '', '— ' + (f.name.value.trim() || '-') + (f.company.value.trim() ? ', ' + f.company.value.trim() : ''), '(' + f.purpose.value + ')'];
      var body = lines.join('\n');
      waBtn.href = 'https://wa.me/' + form.dataset.wa + '?text=' + encodeURIComponent(body);
      mailBtn.href = 'mailto:' + form.dataset.mail + '?subject=' + encodeURIComponent(form.dataset.subject + ' – ' + f.purpose.value) + '&body=' + encodeURIComponent(body);
    }
    form.addEventListener('input', build);
    form.addEventListener('change', build);
    form.addEventListener('submit', function (e) { e.preventDefault(); });
    build();
  }

  var y = document.querySelector('[data-year]');
  if (y) y.textContent = new Date().getFullYear();
})();
