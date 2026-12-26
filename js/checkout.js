/* checkout.js */
(function () {
  var S = window.SOUQ, t = S.t, ui = S.ui;
  var speed = 'standard', pay = 'cod';

  if (!S.cart.count()) { location.replace('cart.html'); return; }

  function summary() {
    var lines = S.cart.lines(), tot = S.totals(speed);
    var box = document.getElementById('coItems');
    if (box) box.innerHTML = lines.map(function (l) {
      return '<div class="co-item"><img src="img/' + l.p.id + '.svg" alt="">' +
        '<span class="n">' + S.esc(S.L(l.p)) + ' × ' + l.qty + '</span>' +
        '<span class="p num">' + S.money(l.line) + '</span></div>';
    }).join('');
    var tt = document.getElementById('coTotals');
    if (tt) tt.innerHTML =
      '<div class="sumrow"><span>' + t('subtotal') + '</span><span class="v num">' + S.money(tot.subtotal) + '</span></div>' +
      '<div class="sumrow"><span>' + t('shipping') + '</span><span class="v num ' + (tot.shipping === 0 ? 'free' : '') + '">' + (tot.shipping === 0 ? t('free') : S.money(tot.shipping)) + '</span></div>' +
      (tot.discount ? '<div class="sumrow"><span>' + t('discount') + '</span><span class="v num" style="color:var(--green)">-' + S.money(tot.discount) + '</span></div>' : '') +
      '<div class="sumrow total"><span>' + t('total') + '</span><span class="v num">' + S.money(tot.total) + '</span></div>';
    var btn = document.getElementById('placeBtn');
    if (btn) btn.textContent = t('place_order') + ' · ' + S.money(tot.total);
  }

  function setErr(name, on, msg) {
    var f = document.querySelector('[name="' + name + '"]');
    var e = document.querySelector('[data-err="' + name + '"]');
    if (f) f.setAttribute('aria-invalid', on ? 'true' : 'false');
    if (e) { e.textContent = msg || ''; e.classList.toggle('is-on', !!on); }
    return !on;
  }

  function validate() {
    var ok = true;
    var g = function (n) { var el = document.querySelector('[name="' + n + '"]'); return el ? el.value.trim() : ''; };
    ok = setErr('fullname', g('fullname').length < 3, t('err_required')) && ok;
    ok = setErr('phone', !/^01[0125][0-9]{8}$/.test(g('phone').replace(/\s/g, '')), t('err_phone')) && ok;
    var em = g('email');
    ok = setErr('email', em !== '' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em), t('err_email')) && ok;
    ok = setErr('gov', g('gov') === '', t('err_required')) && ok;
    ok = setErr('address', g('address').length < 8, t('err_required')) && ok;
    if (pay === 'card') {
      var num = g('cardnum').replace(/\s/g, '');
      ok = setErr('cardnum', !/^[0-9]{16}$/.test(num), t('err_card')) && ok;
      var exp = g('cardexp');
      var m = /^([0-9]{2})\/([0-9]{2})$/.exec(exp);
      var expOk = false;
      if (m) {
        var mm = +m[1], yy = 2000 + +m[2], now = new Date();
        expOk = mm >= 1 && mm <= 12 && (yy > now.getFullYear() || (yy === now.getFullYear() && mm >= now.getMonth() + 1));
      }
      ok = setErr('cardexp', !expOk, t('err_exp')) && ok;
      ok = setErr('cardcvv', !/^[0-9]{3,4}$/.test(g('cardcvv')), t('err_cvv')) && ok;
    }
    if (pay === 'wallet') {
      ok = setErr('wallet', !/^01[0125][0-9]{8}$/.test(g('wallet').replace(/\s/g, '')), t('err_phone')) && ok;
    }
    return ok;
  }

  function place(e) {
    e.preventDefault();
    if (!validate()) {
      var bad = document.querySelector('[aria-invalid="true"]');
      if (bad) { bad.focus(); bad.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
      return;
    }
    var g = function (n) { var el = document.querySelector('[name="' + n + '"]'); return el ? el.value.trim() : ''; };
    var s = S.session.get();
    var tot = S.totals(speed);
    var order = {
      id: S.orders.nextId(),
      email: s ? s.email : 'guest@souqna.local',
      date: new Date().toISOString(),
      items: S.cart.items.map(function (it) {
        var p = S.productById(it.id);
        return { id: it.id, qty: it.qty, price: p ? p.price : 0, size: it.size || '' };
      }),
      totals: { subtotal: tot.subtotal, discount: tot.discount, shipping: tot.shipping, total: tot.total },
      address: { name: g('fullname'), phone: g('phone'), gov: g('gov'), line: g('address'), notes: g('notes') },
      payment: pay, speed: speed, status: 'placed'
    };
    S.orders.add(order);
    S.cart.clear();
    S.promo.clear();
    location.href = 'order.html?id=' + encodeURIComponent(order.id);
  }

  document.addEventListener('change', function (e) {
    var r = e.target.closest('input[name="speed"]');
    if (r) {
      speed = r.value;
      document.querySelectorAll('input[name="speed"]').forEach(function (x) {
        x.closest('.pay-opt').classList.toggle('is-on', x.checked);
      });
      summary(); return;
    }
    var p = e.target.closest('input[name="pay"]');
    if (p) {
      pay = p.value;
      document.querySelectorAll('input[name="pay"]').forEach(function (x) {
        x.closest('.pay-opt').classList.toggle('is-on', x.checked);
        var ex = document.querySelector('[data-pay-extra="' + x.value + '"]');
        if (ex) ex.classList.toggle('is-on', x.checked);
      });
    }
  });

  var form = document.getElementById('coForm');
  if (form) form.addEventListener('submit', place);

  document.addEventListener('langchange', function () {
    S.applyI18n(document); summary();
  });
  summary();
})();
