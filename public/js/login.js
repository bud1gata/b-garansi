(async function () {
  await WST.requireAuth({ redirectIfGuest: false });

  var form = document.getElementById('login-form');
  var errorBox = document.getElementById('error-box');
  var submitBtn = document.getElementById('submit-btn');

  form.addEventListener('submit', async function (e) {
    e.preventDefault();
    errorBox.classList.add('hidden');
    submitBtn.disabled = true;
    submitBtn.textContent = WST.t('login.submitting');

    var email = document.getElementById('email').value.trim();
    var password = document.getElementById('password').value;

    try {
      var res = await WST.fetchApi('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email: email, password: password })
      });

      if (res.success && res.token) {
        WST.setToken(res.token);
        window.location.href = '/';
      }
    } catch (err) {
      errorBox.textContent = err.message || WST.t('login.error');
      errorBox.classList.remove('hidden');
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = WST.t('login.submit');
    }
  });
})();
