/* ui.js - icons, product card, toast, header state, shared wiring */
(function () {
  var S = window.SOUQ;
  var I = window.ICONS || {};
  function ic(name, size) {
    var b = I[name] || '';
    return '<svg width="' + (size || 20) + '" height="' + (size || 20) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + b + '</svg>';
  }
  function esc(s) {
    return String(s === undefined || s === null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function stars(r, n) {
    return '<span class="stars">' + ic('star', 13) + '<span class="rt num">' + r.toFixed(1) + '</span>' +
      (n ? '<span class="rc num">(' + n.toLocaleString('en-US') + ')</span>' : '') + '</span>';
  }
  function offPct(p) { return p.old && p.old > p.price ? Math.round((1 - p.price / p.old) * 100) : 0; }

  function card(p) {
    var t = S.t, off = offPct(p), flags = '';
    if (off) flags += '<span class="badge badge-sale">-' + off + '%</span>';
    if (p.badge === 'bestseller') flags += '<span class="badge badge-best">' + t('bestseller') + '</span>';
    if (p.badge === 'new') flags += '<span class="badge badge-new">' + t('new') + '</span>';
    if (p.badge === 'express') flags += '<span class="badge badge-express">' + t('express') + '</span>';
    var saved = S.wish.has(p.id);
    var href = 'product.html?id=' + p.id;
    return '<article class="pcard" data-id="' + p.id + '">' +
      '<a class="pcard-media" href="' + href + '" aria-label="' + esc(S.L(p)) + '">' +
        '<img src="img/' + p.id + '.jpg" alt="' + esc(S.L(p)) + '" loading="lazy" width="400" height="400">' +
        (flags ? '<span class="pcard-flags">' + flags + '</span>' : '') +
      '</a>' +
      '<button class="pcard-wish' + (saved ? ' is-on' : '') + '" data-wish="' + p.id + '" aria-label="' + t('wishlist') + '" aria-pressed="' + saved + '">' + ic('heart', 17) + '</button>' +
      '<div class="pcard-body">' +
        '<span class="pcard-brand">' + esc(p.brand) + '</span>' +
        '<a class="pcard-title" href="' + href + '">' + esc(S.L(p)) + '</a>' +
        stars(p.rating, p.reviews) +
        '<div class="pcard-foot">' +
          '<div class="price"><span class="now num">' + S.money(p.price) + '</span>' +
            (p.old ? '<span class="was num">' + S.money(p.old) + '</span>' : '') + '</div>' +
          '<button class="add" data-add="' + p.id + '" aria-label="' + t('add_to_cart') + '">' + ic('plus', 18) + '</button>' +
        '</div>' +
      '</div></article>';
  }

  var toastTimer = null;
  function toast(msg) {
    var wrap = document.querySelector('.toast-wrap');
    if (!wrap) {
      wrap = document.createElement('div');
      wrap.className = 'toast-wrap';
      document.body.appendChild(wrap);
    }
    wrap.innerHTML = '<div class="toast">' + ic('check', 17) + '<span>' + esc(msg) + '</span></div>';
    var el = wrap.firstChild;
    requestAnimationFrame(function () { el.classList.add('is-on'); });
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('is-on'); }, 2100);
  }

  function syncHeader() {
    var c = S.cart.count(), w = S.wish.count(), s = S.session.get();
    document.querySelectorAll('[data-cart-count]').forEach(function (el) {
      el.textContent = c; el.hidden = c === 0;
    });
    document.querySelectorAll('[data-wish-count]').forEach(function (el) {
      el.textContent = w; el.hidden = w === 0;
    });
    document.querySelectorAll('[data-cart-total]').forEach(function (el) {
      el.textContent = c ? S.money(S.cart.subtotal()) : S.t('cart');
    });
    document.querySelectorAll('[data-auth-name]').forEach(function (el) {
      el.removeAttribute('data-i18n');
      el.textContent = s ? s.name.split(' ')[0] : S.t('sign_in');
    });
    document.querySelectorAll('[data-auth-href]').forEach(function (el) {
      el.setAttribute('href', s ? 'account.html' : 'auth.html');
    });
  }

  function labelCats() {
    var byId = {};
    (window.CATS || []).forEach(function (c) { byId[c.id] = c; });
    var lg = S.i18n.lang;
    document.querySelectorAll('.cats a[data-cat]').forEach(function (a) {
      var c = byId[a.getAttribute('data-cat')];
      if (c) a.textContent = c.name[lg] || c.name.en;
    });
    document.querySelectorAll('#searchCat option[data-catid]').forEach(function (o) {
      var c = byId[o.getAttribute('data-catid')];
      if (c) o.textContent = c.name[lg] || c.name.en;
    });
  }

  function labelGovs() {
    var g = window.GOVS || {}, lg = S.i18n.lang;
    var list = g[lg] || g.en || [];
    document.querySelectorAll('#gov option[data-govid]').forEach(function (o) {
      var i = +o.getAttribute('data-govid');
      if (list[i]) o.textContent = list[i];
    });
  }

  function markActive() {
    var page = document.body.getAttribute('data-page');
    document.querySelectorAll('.cats a[data-cat]').forEach(function (a) {
      a.classList.toggle('is-on', page === 'shop' && a.getAttribute('data-cat') === (new URLSearchParams(location.search).get('cat') || ''));
    });
    if (page === 'shop') {
      var all = document.querySelector('.cats a.all-link');
      if (all && !new URLSearchParams(location.search).get('cat')) all.classList.add('is-on');
    }
  }

  function bind() {
    var lb = document.getElementById('langBtn');
    if (lb) lb.addEventListener('click', function () {
      S.setLang(S.i18n.lang === 'ar' ? 'en' : 'ar');
    });

    var f = document.getElementById('searchForm');
    if (f) f.addEventListener('submit', function (e) {
      e.preventDefault();
      var q = (document.getElementById('searchInput') || {}).value || '';
      var c = (document.getElementById('searchCat') || {}).value || '';
      var params = new URLSearchParams();
      if (q.trim()) params.set('q', q.trim());
      if (c) params.set('cat', c);
      location.href = 'shop.html' + (params.toString() ? '?' + params.toString() : '');
    });

    document.addEventListener('click', function (e) {
      var add = e.target.closest('[data-add]');
      if (add) {
        e.preventDefault();
        S.cart.add(add.getAttribute('data-add'), 1);
        toast(S.t('added'));
        return;
      }
      var w = e.target.closest('[data-wish]');
      if (w) {
        e.preventDefault();
        var on = S.wish.toggle(w.getAttribute('data-wish'));
        document.querySelectorAll('[data-wish="' + w.getAttribute('data-wish') + '"]').forEach(function (b) {
          b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', on);
        });
        toast(on ? S.t('sr_added_wish') : S.t('sr_removed_wish'));
        return;
      }
    });

    document.addEventListener('cartchange', syncHeader);
    document.addEventListener('wishchange', syncHeader);
    document.addEventListener('sessionchange', syncHeader);
    document.addEventListener('langchange', function () {
      S.applyI18n(document);
      syncHeader();
      markActive();
      labelCats();
      labelGovs();
    });

    S.applyI18n(document);
    labelCats();
    labelGovs();
    syncHeader();
    markActive();
  }

  S.ui = { ic: ic, esc: esc, stars: stars, card: card, toast: toast, syncHeader: syncHeader, offPct: offPct };
  S.ic = ic; S.esc = esc;

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bind);
  else bind();
})();
