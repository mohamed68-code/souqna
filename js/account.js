/* account.js */
(function () {
  var S = window.SOUQ, t = S.t, ui = S.ui;
  var session = S.session.get();
  if (!session) { location.replace('auth.html?next=account.html'); return; }

  var tab = (location.hash || '#orders').replace('#', '');
  if (['orders', 'wishlist', 'profile', 'addresses'].indexOf(tab) < 0) tab = 'orders';

  function ordersPanel() {
    var list = S.orders.mine();
    if (!list.length) {
      return '<div class="empty"><div class="empty-ico">' + S.ic('package', 26) + '</div>' +
        '<h3>' + t('no_orders') + '</h3><p>' + t('no_orders_sub') + '</p>' +
        '<a class="btn btn-primary" href="shop.html">' + t('continue_shopping') + '</a></div>';
    }
    return list.map(function (o) {
      var d = new Date(o.date).toLocaleDateString(S.i18n.lang === 'ar' ? 'ar-EG' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
      var n = o.items.reduce(function (a, b) { return a + b.qty; }, 0);
      var st = o.status === 'delivered' ? 'status_delivered' : (o.status === 'shipped' ? 'status_shipped' : 'status_placed');
      return '<div class="ord"><div><div class="o-no">' + o.id + '</div>' +
        '<div class="o-meta">' + d + ' · ' + n + ' ' + t('items') + '</div></div>' +
        '<span class="badge badge-express">' + t(st) + '</span>' +
        '<span class="o-total num">' + S.money(o.totals.total) + '</span>' +
        '<a class="btn btn-ghost btn-sm" href="order.html?id=' + encodeURIComponent(o.id) + '">' + t('track') + '</a></div>';
    }).join('');
  }

  function wishPanel() {
    var list = S.wish.list();
    if (!list.length) {
      return '<div class="empty"><div class="empty-ico">' + S.ic('heart', 26) + '</div>' +
        '<h3>' + t('empty_wishlist') + '</h3><p>' + t('cart_empty_sub') + '</p>' +
        '<a class="btn btn-primary" href="shop.html">' + t('continue_shopping') + '</a></div>';
    }
    return '<div class="wl-grid">' + list.map(ui.card).join('') + '</div>';
  }

  function profilePanel() {
    return '<div class="panel-sec"><div class="prof-row"><span>' + t('name') + '</span><b>' + S.esc(session.name) + '</b></div>' +
      '<div class="prof-row"><span>' + t('email') + '</span><b dir="ltr">' + S.esc(session.email) + '</b></div>' +
      '<div class="prof-row"><span>' + t('my_orders') + '</span><b class="num">' + S.orders.mine().length + '</b></div>' +
      '<div class="prof-row"><span>' + t('saved_items') + '</span><b class="num">' + S.wish.count() + '</b></div></div>' +
      '<p class="promo-hint" style="margin-block-start:14px">' + t('demo_note') + '</p>';
  }

  function govLbl(v) {
    var g = window.GOVS || {}, list = g[S.i18n.lang] || g.en || [];
    return list[+v] || v;
  }

  function addressPanel() {
    var o = S.orders.mine()[0];
    if (!o) return '<div class="empty"><div class="empty-ico">' + S.ic('pin', 26) + '</div><h3>' + t('addresses') + '</h3><p>' + t('no_orders_sub') + '</p></div>';
    var a = o.address;
    return '<div class="info-block" style="margin:0"><div class="kv"><span>' + t('name') + '</span><span>' + S.esc(a.name) + '</span></div>' +
      '<div class="kv"><span>' + t('phone') + '</span><span class="num" dir="ltr">' + S.esc(a.phone) + '</span></div>' +
      '<div class="kv"><span>' + t('governorate') + '</span><span>' + S.esc(govLbl(a.gov)) + '</span></div>' +
      '<div class="kv"><span>' + t('address') + '</span><span>' + S.esc(a.line) + '</span></div>' +
      '<div class="kv"><span>' + t('default_address') + '</span><span class="badge badge-express">' + t('default_address') + '</span></div></div>';
  }

  function render() {
    var titles = { orders: 'my_orders', wishlist: 'saved_items', profile: 'profile', addresses: 'addresses' };
    document.querySelectorAll('.acct-nav a[data-tab]').forEach(function (a) {
      a.classList.toggle('is-on', a.getAttribute('data-tab') === tab);
    });
    var panel = document.getElementById('acctPanel');
    if (!panel) return;
    var body = tab === 'orders' ? ordersPanel() : tab === 'wishlist' ? wishPanel() : tab === 'profile' ? profilePanel() : addressPanel();
    panel.innerHTML = '<h1>' + t(titles[tab]) + '</h1>' + body;
    var u = document.getElementById('acctUser');
    if (u) u.innerHTML = '<div class="avatar">' + S.esc(session.name.trim().charAt(0).toUpperCase()) + '</div>' +
      '<div><b>' + S.esc(session.name) + '</b><span>' + S.esc(session.email) + '</span></div>';
    document.title = t(titles[tab]) + ' · ' + t('brand');
  }

  document.addEventListener('click', function (e) {
    var a = e.target.closest('.acct-nav a[data-tab]');
    if (a) { e.preventDefault(); tab = a.getAttribute('data-tab'); history.replaceState(null, '', '#' + tab); render(); return; }
    if (e.target.closest('#signOut')) { S.session.out(); location.href = 'index.html'; }
  });

  document.addEventListener('langchange', render);
  document.addEventListener('wishchange', render);
  document.addEventListener('cartchange', function () { });
  render();
})();
