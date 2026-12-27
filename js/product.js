/* product.js */
(function () {
  var S = window.SOUQ, t = S.t, ui = S.ui;
  var id = new URLSearchParams(location.search).get('id');
  var p = S.productById(id) || (window.PRODUCTS || [])[0];
  if (!p) return;
  var qty = 1, size = p.sizes && p.sizes.length ? p.sizes[Math.min(1, p.sizes.length - 1)] : '';
  var imgs = [p.id, p.id + '-2', p.id + '-3', p.id + '-4'];

  function render() {
    document.title = S.L(p) + ' · ' + t('brand');
    var cat = (window.CATS || []).find(function (c) { return c.id === p.cat; });
    var off = ui.offPct(p);
    var save = p.old ? p.old - p.price : 0;

    var crumb = document.getElementById('crumbs');
    if (crumb) crumb.innerHTML =
      '<a href="index.html">' + t('home') + '</a><span class="sep">/</span>' +
      (cat ? '<a href="shop.html?cat=' + cat.id + '">' + S.esc(S.L(cat.name)) + '</a><span class="sep">/</span>' : '') +
      '<span>' + S.esc(S.L(p)) + '</span>';

    var g = document.getElementById('galMain');
    if (g) g.innerHTML = '<img src="img/' + p.id + '.jpg" alt="' + S.esc(S.L(p)) + '" width="400" height="400">';
    var th = document.getElementById('galThumbs');
    if (th) {
      th.innerHTML = imgs.map(function (n, i) {
        return '<button data-img="' + n + '" class="' + (i === 0 ? 'is-on' : '') + '" aria-label="' + (i + 1) + '">' +
          '<img src="img/' + n + '.jpg" alt=""></button>';
      }).join('');
    }

    var info = document.getElementById('pdpInfo');
    if (!info) return;
    info.innerHTML =
      '<span class="pdp-brand">' + S.esc(p.brand) + '</span>' +
      '<h1>' + S.esc(S.L(p)) + '</h1>' +
      '<div class="pdp-meta">' + ui.stars(p.rating, p.reviews) +
        '<span class="pill">' + (p.stock > 0 ? S.ic('check', 13) + ' ' + t('in_stock') : t('out_of_stock')) + '</span>' +
        (p.badge === 'express' ? '<span class="badge badge-express">' + t('express') + '</span>' : '') +
        (p.badge === 'bestseller' ? '<span class="badge badge-best">' + t('bestseller') + '</span>' : '') +
      '</div>' +
      '<div class="pdp-price"><span class="now num">' + S.money(p.price) + '</span>' +
        (p.old ? '<span class="was num">' + S.money(p.old) + '</span><span class="save">' + t('save') + ' ' + S.money(save) + ' · ' + off + '%</span>' : '') +
      '</div>' +
      (p.sizes && p.sizes.length ? '<div class="opt-group"><span>' + t('size') + '</span><div class="chips-row" id="sizeRow">' +
        p.sizes.map(function (s) { return '<button class="size-chip' + (s === size ? ' is-on' : '') + '" data-size="' + s + '">' + s + '</button>'; }).join('') +
        '</div></div>' : '') +
      '<div class="opt-group"><span>' + t('quantity') + '</span>' +
        '<div class="qty"><button type="button" id="qMinus" aria-label="-">' + S.ic('minus', 15) + '</button>' +
        '<span id="qVal" class="num">' + qty + '</span>' +
        '<button type="button" id="qPlus" aria-label="+">' + S.ic('plus', 15) + '</button></div></div>' +
      '<div class="buy-row">' +
        '<button class="btn btn-primary" id="addBtn">' + S.ic('cart', 18) + ' ' + t('add_to_cart') + '</button>' +
        '<button class="btn btn-dark" id="buyBtn">' + t('buy_now') + '</button>' +
        '<button class="btn btn-line" id="cmpBtn" type="button">' + t('compare') + '</button>' +
      '</div>' +
      '<div class="pdp-perks">' +
        '<div class="perk"><span class="p-ico">' + S.ic('truck', 18) + '</span><div><b>' + t('delivery_info') + '</b><span>' + t('delivery_body') + '</span></div></div>' +
        '<div class="perk"><span class="p-ico">' + S.ic('return', 18) + '</span><div><b>' + t('returns') + '</b><span>' + t('returns_body') + '</span></div></div>' +
        '<div class="perk"><span class="p-ico">' + S.ic('shield', 18) + '</span><div><b>' + t('seller') + '</b><span>' + t('brand') + ' ' + S.esc(p.brand) + '</span></div></div>' +
      '</div>';

    var specs = document.getElementById('specsTable');
    if (specs) specs.innerHTML = '<table class="spec-table"><tbody>' + p.specs.map(function (s) {
      var lg = S.i18n.lang;
      return '<tr><td>' + S.esc(lg === 'ar' ? s[1] : s[0]) + '</td><td>' + S.esc(lg === 'ar' ? s[3] : s[2]) + '</td></tr>';
    }).join('') + '</tbody></table>';
    var desc = document.getElementById('descBody');
    if (desc) desc.textContent = S.i18n.lang === 'ar' ? p.dar : p.den;

    var rel = document.getElementById('relatedGrid');
    if (rel) {
      var list = (window.PRODUCTS || []).filter(function (x) { return x.cat === p.cat && x.id !== p.id; }).slice(0, 5);
      rel.innerHTML = list.map(ui.card).join('');
    }
    var titleEl = document.getElementById('pdpTitle');
    if (titleEl) titleEl.textContent = t('specs');
  }

  document.addEventListener('click', function (e) {
    var s = e.target.closest('[data-size]');
    if (s) {
      size = s.getAttribute('data-size');
      document.querySelectorAll('[data-size]').forEach(function (b) { b.classList.toggle('is-on', b === s); });
      return;
    }
    var im = e.target.closest('[data-img]');
    if (im) {
      document.getElementById('galMain').innerHTML = '<img src="img/' + im.getAttribute('data-img') + '.jpg" alt="' + S.esc(S.L(p)) + '">';
      document.querySelectorAll('[data-img]').forEach(function (b) { b.classList.toggle('is-on', b === im); });
      return;
    }
    if (e.target.closest('#qPlus')) { qty = Math.min(99, qty + 1); document.getElementById('qVal').textContent = qty; return; }
    if (e.target.closest('#qMinus')) { qty = Math.max(1, qty - 1); document.getElementById('qVal').textContent = qty; return; }
    if (e.target.closest('#addBtn')) { S.cart.add(p.id, qty, size); ui.toast(t('added')); return; }
    if (e.target.closest('#buyBtn')) { S.cart.add(p.id, qty, size); location.href = 'cart.html'; return; }
    var tab = e.target.closest('[data-tab]');
    if (tab) {
      var k = tab.getAttribute('data-tab');
      document.querySelectorAll('[data-tab]').forEach(function (b) { b.classList.toggle('is-on', b === tab); });
      document.getElementById('tabSpecs').hidden = k !== 'specs';
      document.getElementById('tabDesc').hidden = k !== 'desc';
    }
  });

  document.addEventListener('click', function (e) {
    if (!e.target.closest('#cmpBtn')) return;
    var KEY = 'lakta.compare';
    var list = [];
    try { list = JSON.parse(localStorage.getItem(KEY) || '[]') || []; } catch (err) { list = []; }
    if (list.indexOf(p.id) < 0 && list.length < 4) list.push(p.id);
    try { localStorage.setItem(KEY, JSON.stringify(list)); } catch (err) {}
    location.href = 'compare.html';
  });

  document.addEventListener('langchange', render);
  document.addEventListener('cartchange', function () { });
  document.addEventListener('wishchange', function () {
    document.querySelectorAll('.pcard').forEach(function () { });
  });
  render();
})();
