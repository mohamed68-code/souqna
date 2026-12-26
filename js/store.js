/* store.js - cart, wishlist, session, orders (localStorage) */
(function () {
  var S = window.SOUQ;
  var K = {
    cart: 'souqna.cart', wish: 'souqna.wish', session: 'souqna.session',
    orders: 'souqna.orders', users: 'souqna.users', promo: 'souqna.promo'
  };
  S.KEYS = K;

  function jget(k, d) { var v = S.lsGet(k, null); if (!v) return d; try { return JSON.parse(v); } catch (e) { return d; } }
  function jset(k, v) { S.lsSet(k, JSON.stringify(v)); }
  function byId(id) { var a = window.PRODUCTS || []; for (var i = 0; i < a.length; i++) if (a[i].id === id) return a[i]; return null; }
  function fire(name, detail) { document.dispatchEvent(new CustomEvent(name, { detail: detail || {} })); }

  /* ---------- seed demo account + one past order ---------- */
  if (!jget(K.users, null)) {
    jset(K.users, [{ name: 'Demo User', email: 'demo@souqna.com', pass: '123456' }]);
  }
  if (!jget(K.orders, null)) {
    var ago = new Date(); ago.setDate(ago.getDate() - 12);
    jset(K.orders, [{
      id: 'SQ-2401', email: 'demo@souqna.com', date: ago.toISOString(),
      items: [{ id: 'p16', qty: 1, price: 2899 }, { id: 'p22', qty: 2, price: 320 }],
      totals: { subtotal: 3539, discount: 0, shipping: 0, total: 3539 },
      address: { name: 'Demo User', phone: '01012345678', gov: 'Cairo', line: '12 El Nasr St, Nasr City', notes: '' },
      payment: 'cod', speed: 'standard', status: 'delivered'
    }]);
  }

  /* ---------- cart ---------- */
  var items = jget(K.cart, []);
  if (!Array.isArray(items)) items = [];

  var cart = {
    items: items,
    add: function (id, qty, size) {
      qty = qty || 1; size = size || '';
      var p = byId(id); if (!p) return;
      var i = items.findIndex(function (x) { return x.id === id && (x.size || '') === size; });
      if (i > -1) items[i].qty = Math.min(99, items[i].qty + qty);
      else items.push({ id: id, qty: Math.min(99, qty), size: size });
      jset(K.cart, items); fire('cartchange');
    },
    setQty: function (idx, qty) {
      if (!items[idx]) return;
      qty = Math.max(1, Math.min(99, qty | 0 || 1));
      items[idx].qty = qty; jset(K.cart, items); fire('cartchange');
    },
    remove: function (idx) { items.splice(idx, 1); jset(K.cart, items); fire('cartchange'); },
    clear: function () { items.length = 0; jset(K.cart, items); fire('cartchange'); },
    count: function () { return items.reduce(function (n, x) { return n + x.qty; }, 0); },
    lines: function () {
      return items.map(function (x, idx) {
        var p = byId(x.id); if (!p) return null;
        return { idx: idx, p: p, qty: x.qty, size: x.size || '', line: p.price * x.qty };
      }).filter(Boolean);
    },
    subtotal: function () {
      return this.lines().reduce(function (n, l) { return n + l.line; }, 0);
    }
  };
  S.cart = cart;

  /* ---------- wishlist ---------- */
  var wish = jget(K.wish, []); if (!Array.isArray(wish)) wish = [];
  S.wish = {
    ids: wish,
    has: function (id) { return wish.indexOf(id) > -1; },
    toggle: function (id) {
      var i = wish.indexOf(id);
      if (i > -1) wish.splice(i, 1); else wish.push(id);
      jset(K.wish, wish); fire('wishchange'); return i === -1;
    },
    count: function () { return wish.length; },
    list: function () { return wish.map(byId).filter(Boolean); }
  };

  /* ---------- promo ---------- */
  S.promo = {
    get: function () { return jget(K.promo, null); },
    apply: function (code) {
      code = String(code || '').trim().toUpperCase();
      var p = null;
      if (code === 'SOUQ10') p = { code: 'SOUQ10', pct: 10 };
      else if (code === 'FREESHIP') p = { code: 'FREESHIP', pct: 0, freeShip: true };
      if (p) jset(K.promo, p); else S.lsSet(K.promo, '');
      fire('promochange', p); return p;
    },
    clear: function () { S.lsSet(K.promo, ''); fire('promochange', null); }
  };

  /* ---------- totals ---------- */
  S.totals = function (speed) {
    var sub = cart.subtotal();
    var promo = S.promo.get();
    var disc = promo && promo.pct ? Math.round(sub * promo.pct) / 100 : 0;
    var freeShip = sub >= 500 || (promo && promo.freeShip);
    var shipping = 0;
    if (sub > 0) {
      if (speed === 'express') shipping = 60;
      else shipping = freeShip ? 0 : 30;
    }
    var total = Math.max(0, sub - disc + shipping);
    return { subtotal: sub, discount: disc, shipping: shipping, total: total, freeShip: !!freeShip, promo: promo };
  };
  S.FREE_SHIP_AT = 500;

  /* ---------- session ---------- */
  S.session = {
    get: function () { return jget(K.session, null); },
    signIn: function (email, pass) {
      var users = jget(K.users, []);
      var u = users.find(function (x) { return x.email.toLowerCase() === String(email).toLowerCase() && x.pass === pass; });
      if (!u) return null;
      jset(K.session, { name: u.name, email: u.email });
      fire('sessionchange'); return u;
    },
    signUp: function (name, email, pass) {
      var users = jget(K.users, []);
      if (users.some(function (x) { return x.email.toLowerCase() === String(email).toLowerCase(); })) return { error: 'exists' };
      var u = { name: name, email: email, pass: pass };
      users.push(u); jset(K.users, users);
      jset(K.session, { name: u.name, email: u.email });
      fire('sessionchange'); return { user: u };
    },
    out: function () { S.lsSet(K.session, ''); fire('sessionchange'); }
  };

  /* ---------- orders ---------- */
  S.orders = {
    all: function () { return jget(K.orders, []); },
    mine: function () {
      var s = S.session.get(); if (!s) return [];
      return this.all().filter(function (o) { return o.email === s.email; }).sort(function (a, b) { return a.date < b.date ? 1 : -1; });
    },
    byId: function (id) { return this.all().find(function (o) { return o.id === id; }) || null; },
    add: function (order) {
      var all = this.all(); all.push(order); jset(K.orders, all); return order;
    },
    nextId: function () {
      var n = 2401 + this.all().length;
      return 'SQ-' + n;
    }
  };

  S.productById = byId;
  window.SOUQ = S;
})();
