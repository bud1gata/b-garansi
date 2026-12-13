(async function () {
  await WST.requireAuth({ redirectIfGuest: false });

  const form = document.getElementById('login-form');
  const errorBox = document.getElementById('error-box');
  const submitBtn = document.getElementById('submit-btn');

  form.addEventListener('submit', async function (e) {
    e.preventDefault();
    errorBox.classList.add('hidden');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Signing in...';

    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;

    try {
      const res = await WST.fetchApi('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email: email, password: password })
      });

      if (res.success && res.token) {
        WST.setToken(res.token);
        window.location.href = '/';
      }
    } catch (err) {
      errorBox.textContent = err.message || 'Failed to login. Please check your credentials.';
      errorBox.classList.remove('hidden');
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Sign In';
    }
  });
})();
