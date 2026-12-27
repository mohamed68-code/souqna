/* compare.js - pick products, line their specs up in one table */
(function () {
  var S = window.SOUQ, t = S.t;
  var KEY = 'lakta.compare', MAX = 4;

  function ids() {
    try { var v = JSON.parse(localStorage.getItem(KEY) || '[]'); return Array.isArray(v) ? v : []; }
    catch (e) { return []; }
  }
  function save(a) { try { localStorage.setItem(KEY, JSON.stringify(a)); } catch (e) {} }

  function toggle(id) {
    var a = ids(), i = a.indexOf(id), note = document.getElementById('cmpNote');
    if (i >= 0) a.splice(i, 1);
    else {
      if (a.length >= MAX) { if (note) { note.hidden = false; note.textContent = t('compare_max'); } return; }
      a.push(id);
    }
    if (note) note.hidden = true;
    save(a); render();
  }

  function picker() {
    var el = document.getElementById('cmpPicker');
    if (!el) return;
    var sel = ids();
    el.innerHTML = (window.PRODUCTS || []).map(function (p) {
      var on = sel.indexOf(p.id) >= 0;
      return '<button class="cmp-pick' + (on ? ' is-on' : '') + '" data-pick="' + p.id + '" aria-pressed="' + on + '">' +
        '<img src="img/' + p.id + '.jpg" alt="" loading="lazy" width="120" height="120">' +
        '<span class="cmp-pick-t">' + S.esc(S.L(p)) + '</span>' +
        '<span class="cmp-pick-p num">' + S.money(p.price) + '</span>' +
        '<span class="cmp-tick">' + (on ? S.ic('check', 14) : '') + '</span></button>';
    }).join('');
  }

  function cell(p, s) {
    if (!s) return '<td class="cmp-na">-</td>';
    var lg = S.i18n.lang;
    return '<td>' + S.esc(lg === 'ar' ? s[3] : s[2]) + '</td>';
  }

  function table() {
    var box = document.getElementById('cmpTable');
    var empty = document.getElementById('cmpEmpty');
    if (!box) return;
    var sel = ids().map(function (id) {
      return (window.PRODUCTS || []).filter(function (p) { return p.id === id; })[0];
    }).filter(Boolean);
    var wrapEl = document.getElementById('cmpTableWrap');
    if (sel.length < 2) {
      box.innerHTML = '';
      if (empty) empty.hidden = false;
      if (wrapEl) wrapEl.hidden = true;
      return;
    }
    if (wrapEl) wrapEl.hidden = false;
    if (empty) empty.hidden = true;
    var lg = S.i18n.lang;
    var head = '<thead><tr><th class="cmp-attr" scope="col">' + t('compare_attr') + '</th>' +
      sel.map(function (p) {
        return '<th class="cmp-prod" scope="col">' +
          '<button class="cmp-del" type="button" data-del="' + p.id + '" aria-label="' + t('remove') + '">' + S.ic('x', 13) + '</button>' +
          '<a href="product.html?id=' + p.id + '"><img src="img/' + p.id + '.jpg" alt="" width="150" height="150">' +
          '<b>' + S.esc(S.L(p)) + '</b></a>' +
          '<span class="cmp-price num">' + S.money(p.price) + '</span></th>';
      }).join('') + '</tr></thead>';

    function row(label, vals, cls) {
      var blank = vals.every(function (v) { return v.indexOf('cmp-na') >= 0; });
      if (blank) return '';
      return '<tr' + (cls ? ' class="' + cls + '"' : '') + '><th scope="row">' + label + '</th>' + vals.join('') + '</tr>';
    }
    var body = '<tbody>';
    body += row(t('row_price'), sel.map(function (p) { return '<td class="num">' + S.money(p.price) + '</td>'; }));
    body += row(t('row_brand'), sel.map(function (p) { return '<td>' + S.esc(p.brand) + '</td>'; }));
    body += row(t('row_cat'), sel.map(function (p) {
      var c = (window.CATS || []).filter(function (x) { return x.id === p.cat; })[0];
      return '<td>' + S.esc(c ? S.L(c.name) : p.cat) + '</td>';
    }));
    body += row(t('row_rating'), sel.map(function (p) { return '<td class="num">' + p.rating + ' (' + p.reviews + ')</td>'; }));
    body += row(t('row_stock'), sel.map(function (p) { return '<td>' + (p.stock > 0 ? t('yes') : t('no')) + '</td>'; }));
    body += row(t('row_size'), sel.map(function (p) { return (p.sizes && p.sizes.length) ? '<td>' + p.sizes.join(', ') + '</td>' : '<td class="cmp-na">-</td>'; }));

    var labels = [], seen = {};
    sel.forEach(function (p) {
      (p.specs || []).forEach(function (s) {
        if (!seen[s[0]]) { seen[s[0]] = 1; labels.push(s[0]); }
      });
    });
    labels.forEach(function (key) {
      var label = key;
      sel.forEach(function (p) {
        (p.specs || []).forEach(function (s) { if (s[0] === key) label = lg === 'ar' ? s[1] : s[0]; });
      });
      body += row(S.esc(label), sel.map(function (p) {
        var found = null;
        (p.specs || []).forEach(function (s) { if (s[0] === key) found = s; });
        return cell(p, found);
      }));
    });
    body += '</tbody>';
    box.innerHTML = head + body;
  }

  function render() { picker(); table(); }

  document.addEventListener('click', function (e) {
    var p = e.target.closest('[data-pick]');
    if (p) { toggle(p.getAttribute('data-pick')); return; }
    var d = e.target.closest('[data-del]');
    if (d) { toggle(d.getAttribute('data-del')); return; }
    var c = e.target.closest('#cmpClear');
    if (c) { save([]); render(); }
  });
  document.addEventListener('langchange', render);
  render();
})();
