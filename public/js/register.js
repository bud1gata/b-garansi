(async function () {
  await WST.requireAuth({ redirectIfGuest: false });

  const form = document.getElementById('register-form');
  const errorBox = document.getElementById('error-box');
  const successBox = document.getElementById('success-box');
  const submitBtn = document.getElementById('submit-btn');

  form.addEventListener('submit', async function (e) {
    e.preventDefault();
    errorBox.classList.add('hidden');
    successBox.classList.add('hidden');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Creating Account...';

    const username = document.getElementById('username').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;

    try {
      const res = await WST.fetchApi('/auth/register', {
        method: 'POST',
        body: JSON.stringify({ username: username, email: email, password: password })
      });

      if (res.success) {
        if (res.token) {
          WST.setToken(res.token);
          window.location.href = '/';
        } else {
          successBox.textContent = res.message || 'Registration successful! Your account is pending admin approval.';
          successBox.classList.remove('hidden');
          form.reset();
          setTimeout(function () {
            window.location.href = '/login';
          }, 2200);
        }
      }
    } catch (err) {
      errorBox.textContent = err.message || 'Failed to register.';
      errorBox.classList.remove('hidden');
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Create Account';
    }
  });
})();
