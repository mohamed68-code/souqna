/* shop.js */
(function () {
  var S = window.SOUQ, t = S.t, ui = S.ui;
  var params = new URLSearchParams(location.search);
  var q = (params.get('q') || '').trim();
  var state = {
    cats: params.get('cat') ? [params.get('cat')] : [],
    min: null, max: null, rating: 0, disc: false,
    sort: 'reco'
  };
  var all = window.PRODUCTS || [];

  function matches(p) {
    if (state.cats.length && state.cats.indexOf(p.cat) < 0) return false;
    if (state.min !== null && p.price < state.min) return false;
    if (state.max !== null && p.price > state.max) return false;
    if (state.rating && p.rating < state.rating) return false;
    if (state.disc && !p.old) return false;
    if (q) {
      var hay = (p.en + ' ' + p.ar + ' ' + p.brand + ' ' + p.cat).toLowerCase();
      if (hay.indexOf(q.toLowerCase()) < 0) return false;
    }
    return true;
  }

  function sortList(list) {
    var c = list.slice();
    if (state.sort === 'price-asc') c.sort(function (a, b) { return a.price - b.price; });
    else if (state.sort === 'price-desc') c.sort(function (a, b) { return b.price - a.price; });
    else if (state.sort === 'rating') c.sort(function (a, b) { return b.rating - a.rating; });
    else if (state.sort === 'new') c.sort(function (a, b) { return (b.badge === 'new' ? 1 : 0) - (a.badge === 'new' ? 1 : 0); });
    else c.sort(function (a, b) { return (ui.offPct(b) * 2 + b.rating) - (ui.offPct(a) * 2 + a.rating); });
    return c;
  }

  function filtersHtml() {
    var cats = (window.CATS || []).map(function (c) {
      var n = all.filter(function (p) { return p.cat === c.id; }).length;
      return '<label class="fopt"><input type="checkbox" data-f="cat" value="' + c.id + '"' +
        (state.cats.indexOf(c.id) > -1 ? ' checked' : '') + '><span>' + S.esc(S.L(c.name)) + '</span><span class="n num">' + n + '</span></label>';
    }).join('');
    var ratings = [4.5, 4, 3.5].map(function (r) {
      return '<label class="fopt"><input type="radio" name="rt" data-f="rating" value="' + r + '"' +
        (state.rating === r ? ' checked' : '') + '><span class="stars">' + S.ic('star', 12) + '<span class="rt num">' + r + '</span></span><span>' + t('and_up') + '</span></label>';
    }).join('');
    return '<div class="fgroup"><h3>' + t('category') + '</h3>' + cats + '</div>' +
      '<div class="fgroup"><h3>' + t('price') + '</h3><div class="price-row">' +
        '<input class="inp num" type="number" inputmode="numeric" min="0" placeholder="' + t('min') + '" data-f="min" value="' + (state.min === null ? '' : state.min) + '">' +
        '<span>-</span>' +
        '<input class="inp num" type="number" inputmode="numeric" min="0" placeholder="' + t('max') + '" data-f="max" value="' + (state.max === null ? '' : state.max) + '">' +
      '</div></div>' +
      '<div class="fgroup"><h3>' + t('rating') + '</h3>' + ratings +
        '<label class="fopt"><input type="radio" name="rt" data-f="rating0" value="0"' + (state.rating === 0 ? ' checked' : '') + '><span>' + t('any_rating') + '</span></label>' +
      '</div>' +
      '<div class="fgroup"><h3>' + t('only_discounts') + '</h3>' +
        '<label class="fopt"><input type="checkbox" data-f="disc"' + (state.disc ? ' checked' : '') + '><span>' + t('only_discounts') + '</span></label>' +
      '</div>';
  }

  function chipsHtml() {
    var out = [];
    state.cats.forEach(function (id) {
      var c = (window.CATS || []).find(function (x) { return x.id === id; });
      if (c) out.push('<span class="chip">' + S.esc(S.L(c.name)) + '<button data-chip="cat" data-v="' + id + '" aria-label="x">' + S.ic('x', 12) + '</button></span>');
    });
    if (state.min !== null || state.max !== null) {
      out.push('<span class="chip">' + t('price') + ': ' + (state.min || 0) + ' - ' + (state.max === null ? '∞' : state.max) +
        '<button data-chip="price" aria-label="x">' + S.ic('x', 12) + '</button></span>');
    }
    if (state.rating) out.push('<span class="chip">' + state.rating + '+ ' + (S.i18n.lang === 'ar' ? 'نجوم' : 'stars') + '<button data-chip="rating" aria-label="x">' + S.ic('x', 12) + '</button></span>');
    if (state.disc) out.push('<span class="chip">' + t('only_discounts') + '<button data-chip="disc" aria-label="x">' + S.ic('x', 12) + '</button></span>');
    if (q) out.push('<span class="chip">"' + S.esc(q) + '"<button data-chip="q" aria-label="x">' + S.ic('x', 12) + '</button></span>');
    return out.length ? '<div class="chips">' + out.join('') + '</div>' : '';
  }

  function head() {
    var h = document.getElementById('shopTitle');
    if (!h) return;
    var cat = state.cats.length === 1 ? (window.CATS || []).find(function (c) { return c.id === state.cats[0]; }) : null;
    var title = q ? '"' + q + '"' : (cat ? S.L(cat.name) : t('all_cats'));
    h.textContent = title;
    document.title = title + ' · ' + t('brand');
  }

  function render() {
    var list = sortList(all.filter(matches));
    head();
    var grid = document.getElementById('grid');
    var cnt = document.getElementById('resultCount');
    if (cnt) cnt.innerHTML = '<b class="num">' + list.length + '</b> ' + t('results');
    var cnt2 = document.getElementById('resultCountTop');
    if (cnt2) cnt2.innerHTML = '<b class="num">' + list.length + '</b> ' + t('results');
    var body = document.getElementById('filterBody');
    if (body) body.innerHTML = filtersHtml();
    var chips = document.getElementById('chips');
    if (chips) chips.innerHTML = chipsHtml();
    if (!grid) return;
    if (!list.length) {
      grid.innerHTML = '<div class="empty" style="grid-column:1/-1">' +
        '<img class="empty-art" src="img/empty-search.jpg" alt="" width="560" height="560">' +
        '<h3>' + t('no_results') + '</h3><p>' + t('no_results_sub') + '</p>' +
        '<button class="btn btn-primary" id="clearAll2">' + t('clear_all') + '</button></div>';
      var c2 = document.getElementById('clearAll2');
      if (c2) c2.addEventListener('click', clearAll);
    } else {
      grid.innerHTML = list.map(ui.card).join('');
    }
  }

  function clearAll() {
    state.cats = []; state.min = null; state.max = null; state.rating = 0; state.disc = false;
    q = '';
    var inp = document.getElementById('searchInput'); if (inp) inp.value = '';
    history.replaceState(null, '', 'shop.html');
    render();
  }

  document.addEventListener('change', function (e) {
    var el = e.target.closest('[data-f]');
    if (!el) return;
    var f = el.getAttribute('data-f');
    if (f === 'cat') {
      var v = el.value;
      if (el.checked) { if (state.cats.indexOf(v) < 0) state.cats.push(v); }
      else state.cats = state.cats.filter(function (x) { return x !== v; });
    } else if (f === 'min' || f === 'max') {
      var n = el.value === '' ? null : Math.max(0, +el.value);
      state[f] = (n === null || isNaN(n)) ? null : n;
    } else if (f === 'rating') {
      state.rating = +el.value;
    } else if (f === 'rating0') {
      state.rating = 0;
    } else if (f === 'disc') {
      state.disc = el.checked;
    }
    render();
  });

  document.addEventListener('input', function (e) {
    var el = e.target.closest('[data-f="min"],[data-f="max"]');
    if (!el) return;
    var f = el.getAttribute('data-f');
    var n = el.value === '' ? null : Math.max(0, +el.value);
    state[f] = (n === null || isNaN(n)) ? null : n;
    render();
  });

  document.addEventListener('click', function (e) {
    var chip = e.target.closest('[data-chip]');
    if (chip) {
      var k = chip.getAttribute('data-chip');
      if (k === 'cat') state.cats = state.cats.filter(function (x) { return x !== chip.getAttribute('data-v'); });
      if (k === 'price') { state.min = null; state.max = null; }
      if (k === 'rating') state.rating = 0;
      if (k === 'disc') state.disc = false;
      if (k === 'q') q = '';
      render();
      return;
    }
    if (e.target.closest('#clearAll')) { clearAll(); return; }
    if (e.target.closest('#filterToggle')) {
      document.getElementById('filters').classList.add('is-open');
      return;
    }
    if (e.target.closest('#filterClose') || e.target.closest('#filterApply')) {
      document.getElementById('filters').classList.remove('is-open');
    }
  });

  var sortEl = document.getElementById('sort');
  if (sortEl) sortEl.addEventListener('change', function () { state.sort = sortEl.value; render(); });

  document.addEventListener('langchange', render);
  document.addEventListener('cartchange', render);
  document.addEventListener('wishchange', render);
  render();
})();
