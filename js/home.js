/* home.js */
(function () {
  var S = window.SOUQ, t = S.t, ui = S.ui;

  function catTiles() {
    var el = document.getElementById('catTiles');
    if (!el) return;
    el.innerHTML = (window.CATS || []).map(function (c) {
      return '<a class="cat-tile" href="shop.html?cat=' + c.id + '">' +
        '<img src="img/cat-' + c.id + '.jpg" alt="" loading="lazy" width="460" height="460">' +
        '<span class="cat-ico">' + S.ic(c.icon, 18) + '</span>' +
        '<span class="cat-name">' + S.esc(S.L(c.name)) + '</span></a>';
    }).join('');
  }

  var swipers = {};

  function arrow(dir) {
    var d = dir < 0 ? 'M14.5 6l-6 6 6 6' : 'M9.5 6l6 6-6 6';
    return '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + d + '"/></svg>';
  }

  /* one auto-playing, draggable carousel per row */
  function renderRow(elId, list, variant) {
    var el = document.getElementById(elId);
    if (!el) return;
    var at = 0;
    if (swipers[elId]) { at = swipers[elId].realIndex || 0; swipers[elId].destroy(true, true); delete swipers[elId]; }
    el.className = 'swiper pcarousel' + (variant ? ' ' + variant : '');
    el.innerHTML =
      '<div class="swiper-wrapper">' + list.map(function (p) {
        return '<div class="swiper-slide">' + ui.card(p) + '</div>';
      }).join('') + '</div>' +
      '<button class="pnav pnav-prev" type="button" aria-label="' + t('prev') + '">' + arrow(-1) + '</button>' +
      '<button class="pnav pnav-next" type="button" aria-label="' + t('next') + '">' + arrow(1) + '</button>' +
      '<div class="swiper-pagination"></div>';
    if (!window.Swiper || !list.length) { el.classList.add('is-ready'); return; }
    var bp = variant === 'pcarousel-sm'
      ? { 0: { slidesPerView: 2, spaceBetween: 10 }, 560: { slidesPerView: 3, spaceBetween: 12 }, 1000: { slidesPerView: 4, spaceBetween: 14 } }
      : { 0: { slidesPerView: 2, spaceBetween: 10 }, 560: { slidesPerView: 3, spaceBetween: 12 }, 900: { slidesPerView: 4, spaceBetween: 14 }, 1200: { slidesPerView: 5, spaceBetween: 14 } };
    swipers[elId] = new window.Swiper(el, {
      slidesPerView: 2,
      spaceBetween: 10,
      speed: 620,
      grabCursor: true,
      loop: true,
      initialSlide: at,
      observer: true,
      observeParents: true,
      autoplay: { delay: 3200, disableOnInteraction: false, waitForTransition: false },
      pagination: { el: el.querySelector('.swiper-pagination'), clickable: true },
      navigation: { prevEl: el.querySelector('.pnav-prev'), nextEl: el.querySelector('.pnav-next') },
      breakpoints: bp,
      on: {
        init: function () { el.classList.add('is-ready'); },
        /* safety net: if a browser drops the wrapper's transitionend (background
           tab, reduced motion, headless), Swiper keeps animating=true and autoplay
           stops after one slide. Clear the stale flag once the speed has elapsed. */
        slideChange: function () {
          var sw = this;
          clearTimeout(sw.__slideGuard);
          sw.__slideGuard = setTimeout(function () { sw.animating = false; }, (sw.params.speed || 300) + 160);
        }
      }
    });
  }

  function render() {
    catTiles();
    var all = window.PRODUCTS || [];
    var deals = all.filter(function (p) { return p.old; })
      .sort(function (a, b) { return ui.offPct(b) - ui.offPct(a); }).slice(0, 9);
    renderRow('dealsGrid', deals);
    var best = all.filter(function (p) { return p.badge === 'bestseller' || p.rating >= 4.6; })
      .sort(function (a, b) { return b.reviews - a.reviews; }).slice(0, 10);
    renderRow('bestGrid', best);
    /* the row needs enough slides for several pages: with only 5 the loop has two
       positions and the wrapper barely moves, which looks like a dead carousel */
    var fresh = all.filter(function (p) { return p.badge === 'new' || p.badge === 'express'; });
    var picked = {};
    fresh.forEach(function (p) { picked[p.id] = 1; });
    for (var i = 0; i < all.length && fresh.length < 12; i++) {
      if (!picked[all[i].id]) { fresh.push(all[i]); picked[all[i].id] = 1; }
    }
    renderRow('newGrid', fresh.slice(0, 12), 'pcarousel-sm');
  }

  /* hero slider */
  function slider() {
    var slides = Array.prototype.slice.call(document.querySelectorAll('.hero-slide'));
    var dots = document.getElementById('heroDots');
    if (!slides.length || !dots) return;
    var i = 0, timer = null;
    dots.innerHTML = slides.map(function (_, n) {
      return '<button type="button" data-slide="' + n + '" aria-label="' + (n + 1) + '"></button>';
    }).join('');
    function go(n) {
      i = (n + slides.length) % slides.length;
      slides.forEach(function (s, k) { s.classList.toggle('is-on', k === i); });
      dots.querySelectorAll('button').forEach(function (b, k) { b.classList.toggle('is-on', k === i); });
    }
    function play() { clearInterval(timer); timer = setInterval(function () { go(i + 1); }, 6500); }
    dots.addEventListener('click', function (e) {
      var b = e.target.closest('[data-slide]'); if (!b) return;
      go(+b.getAttribute('data-slide')); play();
    });
    var hero = document.querySelector('.hero');
    if (hero) {
      hero.addEventListener('mouseenter', function () { clearInterval(timer); });
      hero.addEventListener('mouseleave', play);
    }
    go(0); play();
  }

  /* countdown to midnight */
  function countdown() {
    var box = document.getElementById('countdown');
    if (!box) return;
    function tick() {
      var now = new Date(), end = new Date(now); end.setHours(24, 0, 0, 0);
      var s = Math.max(0, Math.floor((end - now) / 1000));
      var h = String(Math.floor(s / 3600)).padStart(2, '0');
      var m = String(Math.floor((s % 3600) / 60)).padStart(2, '0');
      var ss = String(s % 60).padStart(2, '0');
      box.innerHTML = '<i>' + h + '</i>:<i>' + m + '</i>:<i>' + ss + '</i>';
    }
    tick(); setInterval(tick, 1000);
  }

  document.addEventListener('langchange', render);
  document.addEventListener('cartchange', render);
  document.addEventListener('wishchange', render);
  render(); slider(); countdown();
})();
