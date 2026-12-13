(async function () {
  var user = await WST.requireAuth();
  if (!user) return;

  var spinner = document.getElementById('loading-spinner');
  var content = document.getElementById('change-password-content');
  var accountInfo = document.getElementById('password-account-info');
  var form = document.getElementById('change-password-form');
  var errorBox = document.getElementById('error-box');
  var successBox = document.getElementById('success-box');
  var submitBtn = document.getElementById('submit-btn');

  function updateAccountInfo() {
    accountInfo.textContent = WST.t('password.subtitleFor', {
      username: user.username,
      email: user.email
    });
  }

  updateAccountInfo();
  WST_I18N.onChange(updateAccountInfo);

  spinner.classList.add('hidden');
  content.classList.remove('hidden');

  form.addEventListener('submit', async function (e) {
    e.preventDefault();
    errorBox.classList.add('hidden');
    successBox.classList.add('hidden');

    var currentPassword = document.getElementById('currentPassword').value;
    var newPassword = document.getElementById('newPassword').value;
    var confirmPassword = document.getElementById('confirmPassword').value;

    if (newPassword.length < 6) {
      errorBox.textContent = WST.t('password.tooShort');
      errorBox.classList.remove('hidden');
      return;
    }

    if (newPassword !== confirmPassword) {
      errorBox.textContent = WST.t('password.mismatch');
      errorBox.classList.remove('hidden');
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = WST.t('password.submitting');

    try {
      var res = await WST.fetchApi('/auth/change-password', {
        method: 'PUT',
        body: JSON.stringify({
          currentPassword: currentPassword,
          newPassword: newPassword
        })
      });

      if (res.success) {
        successBox.textContent = WST.t('password.success');
        successBox.classList.remove('hidden');
        form.reset();
      }
    } catch (err) {
      errorBox.textContent = err.message || WST.t('password.error');
      errorBox.classList.remove('hidden');
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = WST.t('password.submit');
    }
  });
})();
