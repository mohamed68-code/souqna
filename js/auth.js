/* auth.js */
(function () {
  var S = window.SOUQ, t = S.t;
  var params = new URLSearchParams(location.search);
  var next = params.get('next') || 'account.html';
  var mode = params.get('mode') === 'signup' ? 'signup' : 'login';

  if (S.session.get()) { location.replace(next); return; }

  function showMode() {
    document.querySelectorAll('[data-mode]').forEach(function (b) {
      b.classList.toggle('is-on', b.getAttribute('data-mode') === mode);
    });
    document.getElementById('loginForm').hidden = mode !== 'login';
    document.getElementById('signupForm').hidden = mode !== 'signup';
    document.getElementById('authTitle').textContent = mode === 'login' ? t('login') : t('signup');
    document.getElementById('authSub').textContent = mode === 'login' ? t('login_sub') : t('signup_sub');
    document.title = (mode === 'login' ? t('login') : t('signup')) + ' · ' + t('brand');
  }

  function err(form, name, msg) {
    var el = form.querySelector('[data-err="' + name + '"]');
    var f = form.querySelector('[name="' + name + '"]');
    if (f) f.setAttribute('aria-invalid', msg ? 'true' : 'false');
    if (el) { el.textContent = msg || ''; el.classList.toggle('is-on', !!msg); }
    return !msg;
  }

  var lf = document.getElementById('loginForm');
  if (lf) lf.addEventListener('submit', function (e) {
    e.preventDefault();
    var email = lf.querySelector('[name="email"]').value.trim();
    var pass = lf.querySelector('[name="pass"]').value;
    var ok = err(lf, 'email', /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) ? '' : t('err_email'));
    ok = err(lf, 'pass', pass.length ? '' : t('err_required')) && ok;
    if (!ok) return;
    var u = S.session.signIn(email, pass);
    if (!u) { err(lf, 'pass', t('err_login')); return; }
    location.href = next;
  });

  var sf = document.getElementById('signupForm');
  if (sf) sf.addEventListener('submit', function (e) {
    e.preventDefault();
    var name = sf.querySelector('[name="name"]').value.trim();
    var email = sf.querySelector('[name="email"]').value.trim();
    var pass = sf.querySelector('[name="pass"]').value;
    var pass2 = sf.querySelector('[name="pass2"]').value;
    var ok = err(sf, 'name', name.length >= 3 ? '' : t('err_required'));
    ok = err(sf, 'email', /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) ? '' : t('err_email')) && ok;
    ok = err(sf, 'pass', pass.length >= 6 ? '' : t('err_pass_short')) && ok;
    ok = err(sf, 'pass2', pass === pass2 ? '' : t('err_pass_match')) && ok;
    if (!ok) return;
    var r = S.session.signUp(name, email, pass);
    if (r.error === 'exists') { err(sf, 'email', t('err_exists')); return; }
    location.href = next;
  });

  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-mode]');
    if (!b) return;
    mode = b.getAttribute('data-mode');
    showMode();
  });

  document.addEventListener('langchange', showMode);
  showMode();
})();
