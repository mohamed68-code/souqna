/* cart.js */
(function () {
  var S = window.SOUQ, t = S.t, ui = S.ui;

  function render() {
    var lines = S.cart.lines(), tot = S.totals();
    var main = document.getElementById('cartMain');
    var side = document.getElementById('cartSide');
    if (!main) return;

    if (!lines.length) {
      main.innerHTML = '<div class="empty">' +
        '<img class="empty-art" src="img/empty-cart.jpg" alt="" width="560" height="560">' +
        '<h3>' + t('cart_empty') + '</h3><p>' + t('cart_empty_sub') + '</p>' +
        '<a class="btn btn-primary" href="shop.html">' + t('continue_shopping') + '</a></div>';
      if (side) side.hidden = true;
      return;
    }
    if (side) side.hidden = false;

    main.innerHTML = '<div class="cart-lines"><div class="cart-lines-head">' +
      '<h1>' + t('cart_title') + '</h1><span class="pill">' + S.cart.count() + ' ' + t('items') + '</span></div>' +
      lines.map(function (l) {
        return '<div class="cline">' +
          '<a class="cline-img" href="product.html?id=' + l.p.id + '"><img src="img/' + l.p.id + '.jpg" alt=""></a>' +
          '<div><a class="cline-t" href="product.html?id=' + l.p.id + '">' + S.esc(S.L(l.p)) + '</a>' +
            '<div class="cline-meta">' + S.esc(l.p.brand) + (l.size ? ' · ' + t('size') + ' ' + S.esc(l.size) : '') + '</div>' +
            '<div class="cline-actions"><div class="qty">' +
              '<button data-q="-" data-i="' + l.idx + '" aria-label="-">' + S.ic('minus', 14) + '</button>' +
              '<span class="num">' + l.qty + '</span>' +
              '<button data-q="+" data-i="' + l.idx + '" aria-label="+">' + S.ic('plus', 14) + '</button>' +
            '</div>' +
            '<button data-rm="' + l.idx + '">' + t('remove') + '</button>' +
            '<button data-mv="' + l.idx + '">' + t('move_wishlist') + '</button></div>' +
          '</div>' +
          '<div class="cline-price"><span class="num">' + S.money(l.line) + '</span>' +
            (l.qty > 1 ? '<small class="num">' + S.money(l.p.price) + '</small>' : '') + '</div>' +
        '</div>';
      }).join('') + '</div>';

    var promo = tot.promo;
    var note = '';
    if (!tot.freeShip && tot.subtotal > 0) {
      note = '<div class="ship-note">' + (S.i18n.lang === 'ar'
        ? 'أضف ' + S.money(S.FREE_SHIP_AT - tot.subtotal) + ' كمان وتحصل على توصيل مجاني.'
        : 'Add ' + S.money(S.FREE_SHIP_AT - tot.subtotal) + ' more for free delivery.') + '</div>';
    }
    var s = document.getElementById('summaryBox');
    if (!s) return;
    s.innerHTML = '<h2>' + t('order_summary') + '</h2>' +
      '<div class="sumrow"><span>' + t('subtotal') + '</span><span class="v num">' + S.money(tot.subtotal) + '</span></div>' +
      '<div class="sumrow"><span>' + t('shipping') + '</span><span class="v num ' + (tot.shipping === 0 ? 'free' : '') + '">' +
        (tot.shipping === 0 ? t('free') : S.money(tot.shipping)) + '</span></div>' +
      (tot.discount ? '<div class="sumrow"><span>' + t('discount') + ' (' + tot.promo.code + ')</span><span class="v num" style="color:var(--green)">-' + S.money(tot.discount) + '</span></div>' : '') +
      note +
      '<div class="sumrow total"><span>' + t('total') + '</span><span class="v num">' + S.money(tot.total) + '</span></div>' +
      '<form class="promo" id="promoForm"><input class="inp" id="promoInput" placeholder="' + t('promo_code') + '" value="' + (promo ? promo.code : '') + '" aria-label="' + t('promo_code') + '">' +
        '<button class="btn btn-ghost" type="submit">' + t('promo_apply') + '</button></form>' +
      '<div class="promo-hint">' + t('promo_hint') + '</div>' +
      '<a class="btn btn-primary btn-block" href="checkout.html" style="margin-block-start:14px">' + t('checkout') + '</a>' +
      '<a class="btn btn-ghost btn-block" href="shop.html" style="margin-block-start:8px">' + t('continue_shopping') + '</a>';

    var pf = document.getElementById('promoForm');
    if (pf) pf.addEventListener('submit', function (e) {
      e.preventDefault();
      var code = document.getElementById('promoInput').value;
      var ok = S.promo.apply(code);
      ui.toast(ok ? t('promo_ok') : t('promo_bad'));
      render();
    });
  }

  document.addEventListener('click', function (e) {
    var q = e.target.closest('[data-q]');
    if (q) {
      var i = +q.getAttribute('data-i');
      var cur = S.cart.items[i] ? S.cart.items[i].qty : 1;
      S.cart.setQty(i, q.getAttribute('data-q') === '+' ? cur + 1 : cur - 1);
      return;
    }
    var rm = e.target.closest('[data-rm]');
    if (rm) { S.cart.remove(+rm.getAttribute('data-rm')); return; }
    var mv = e.target.closest('[data-mv]');
    if (mv) {
      var idx = +mv.getAttribute('data-mv');
      var it = S.cart.items[idx];
      if (it) { if (!S.wish.has(it.id)) S.wish.toggle(it.id); S.cart.remove(idx); ui.toast(t('sr_added_wish')); }
    }
  });

  document.addEventListener('langchange', render);
  document.addEventListener('cartchange', render);
  render();
})();
