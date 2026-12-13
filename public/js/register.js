(async function () {
  await WST.requireAuth({ redirectIfGuest: false });

  var form = document.getElementById('register-form');
  var errorBox = document.getElementById('error-box');
  var successBox = document.getElementById('success-box');
  var submitBtn = document.getElementById('submit-btn');

  form.addEventListener('submit', async function (e) {
    e.preventDefault();
    errorBox.classList.add('hidden');
    successBox.classList.add('hidden');
    submitBtn.disabled = true;
    submitBtn.textContent = WST.t('register.submitting');

    var username = document.getElementById('username').value.trim();
    var email = document.getElementById('email').value.trim();
    var password = document.getElementById('password').value;

    try {
      var res = await WST.fetchApi('/auth/register', {
        method: 'POST',
        body: JSON.stringify({ username: username, email: email, password: password })
      });

      if (res.success) {
        if (res.token) {
          WST.setToken(res.token);
          window.location.href = '/';
        } else {
          successBox.textContent = WST.t('register.pendingSuccess');
          successBox.classList.remove('hidden');
          form.reset();
          setTimeout(function () {
            window.location.href = '/login';
          }, 2200);
        }
      }
    } catch (err) {
      errorBox.textContent = err.message || WST.t('register.error');
      errorBox.classList.remove('hidden');
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = WST.t('register.submit');
    }
  });
})();
