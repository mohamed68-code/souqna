/* order.js */
(function () {
  var S = window.SOUQ, t = S.t;
  var id = new URLSearchParams(location.search).get('id');
  var order = id ? S.orders.byId(id) : null;
  if (!order) { var mine = S.orders.mine(); order = mine[0] || S.orders.all().slice(-1)[0]; }
  var wrap = document.getElementById('orderWrap');
  if (!order || !wrap) {
    if (wrap) wrap.innerHTML = '<div class="empty"><div class="empty-ico">' + S.ic('package', 28) + '</div><h3>' + t('no_orders') + '</h3>' +
      '<p>' + t('no_orders_sub') + '</p><a class="btn btn-primary" href="shop.html">' + t('continue_shopping') + '</a></div>';
    return;
  }

  function govLabel(v) {
    var g = window.GOVS || {}, list = g[S.i18n.lang] || g.en || [];
    return list[+v] || v;
  }

  function fmtDate(iso) {
    var d = new Date(iso);
    return d.toLocaleDateString(S.i18n.lang === 'ar' ? 'ar-EG' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  }
  function eta(iso, speed) {
    var d = new Date(iso);
    d.setDate(d.getDate() + (speed === 'express' ? 1 : 3));
    return fmtDate(d.toISOString());
  }

  function render() {
    var payLabel = { cod: t('pay_cod'), card: t('pay_card'), wallet: t('pay_wallet') }[order.payment] || order.payment;
    var items = order.items.map(function (it) {
      var p = S.productById(it.id);
      if (!p) return '';
      return '<div class="co-item"><img src="img/' + p.id + '.svg" alt="">' +
        '<span class="n">' + S.esc(S.L(p)) + (it.size ? ' · ' + it.size : '') + ' × ' + it.qty + '</span>' +
        '<span class="p num">' + S.money(it.price * it.qty) + '</span></div>';
    }).join('');

    wrap.innerHTML =
      '<div class="done-hero"><div class="done-ico">' + S.ic('check', 30) + '</div>' +
        '<h1>' + t('order_done') + '</h1><p>' + t('order_done_sub') + '</p>' +
        '<div class="order-no">' + S.ic('package', 17) + '<span>' + order.id + '</span></div>' +
      '</div>' +
      '<div class="order-grid"><div>' +
        '<div class="info-block"><h2>' + t('order_items') + '</h2>' + items +
          '<div class="sumrow"><span>' + t('subtotal') + '</span><span class="v num">' + S.money(order.totals.subtotal) + '</span></div>' +
          (order.totals.discount ? '<div class="sumrow"><span>' + t('discount') + '</span><span class="v num" style="color:var(--green)">-' + S.money(order.totals.discount) + '</span></div>' : '') +
          '<div class="sumrow"><span>' + t('shipping') + '</span><span class="v num">' + (order.totals.shipping === 0 ? t('free') : S.money(order.totals.shipping)) + '</span></div>' +
          '<div class="sumrow total"><span>' + t('total') + '</span><span class="v num">' + S.money(order.totals.total) + '</span></div>' +
        '</div>' +
        '<div class="info-block"><h2>' + t('order_address') + '</h2>' +
          '<div class="kv"><span>' + t('name') + '</span><span>' + S.esc(order.address.name) + '</span></div>' +
          '<div class="kv"><span>' + t('phone') + '</span><span class="num" dir="ltr">' + S.esc(order.address.phone) + '</span></div>' +
          '<div class="kv"><span>' + t('governorate') + '</span><span>' + S.esc(govLabel(order.address.gov)) + '</span></div>' +
          '<div class="kv"><span>' + t('address') + '</span><span>' + S.esc(order.address.line) + '</span></div>' +
          (order.address.notes ? '<div class="kv"><span>' + t('notes') + '</span><span>' + S.esc(order.address.notes) + '</span></div>' : '') +
        '</div></div>' +
        '<div><div class="info-block"><h2>' + t('delivery_info') + '</h2>' +
          '<div class="eta">' + S.ic('truck', 18) + '<span>' + t('order_eta') + ' ' + eta(order.date, order.speed) + '</span></div>' +
          '<div class="kv"><span>' + t('order_date') + '</span><span>' + fmtDate(order.date) + '</span></div>' +
          '<div class="kv"><span>' + t('order_payment') + '</span><span>' + payLabel + '</span></div>' +
          '<div class="kv"><span>' + t('order_no') + '</span><span class="num">' + order.id + '</span></div>' +
        '</div>' +
        '<a class="btn btn-primary btn-block" href="shop.html">' + t('continue_shopping') + '</a>' +
        '<a class="btn btn-ghost btn-block" href="index.html" style="margin-block-start:8px">' + t('back_home') + '</a>' +
      '</div></div>';
  }

  document.addEventListener('langchange', render);
  render();
})();
