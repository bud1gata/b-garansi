(async function () {
  const user = await WST.requireAuth();
  if (!user) return;

  const form = document.getElementById('create-item-form');
  const errorBox = document.getElementById('error-box');
  const submitBtn = document.getElementById('submit-btn');
  const fileInput = document.getElementById('dropzone-file');
  const fileLabelText = document.getElementById('file-label-text');
  const dropzoneLabel = document.getElementById('dropzone-label');

  fileInput.addEventListener('change', function () {
    if (fileInput.files && fileInput.files[0]) {
      fileLabelText.innerHTML = '<strong>Selected:</strong> ' + WST.escapeHtml(fileInput.files[0].name);
    }
  });

  ['dragenter', 'dragover'].forEach(function (evt) {
    dropzoneLabel.addEventListener(evt, function (e) {
      e.preventDefault();
      dropzoneLabel.classList.add('dragover');
    });
  });

  ['dragleave', 'drop'].forEach(function (evt) {
    dropzoneLabel.addEventListener(evt, function (e) {
      e.preventDefault();
      dropzoneLabel.classList.remove('dragover');
    });
  });

  dropzoneLabel.addEventListener('drop', function (e) {
    if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0]) {
      fileInput.files = e.dataTransfer.files;
      fileLabelText.innerHTML = '<strong>Selected:</strong> ' + WST.escapeHtml(e.dataTransfer.files[0].name);
    }
  });

  form.addEventListener('submit', async function (e) {
    e.preventDefault();
    errorBox.classList.add('hidden');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Saving...';

    const fd = new FormData(form);
    if (fileInput.files.length === 0) {
      fd.delete('receiptImage');
    }

    try {
      const res = await WST.fetchApi('/items', {
        method: 'POST',
        body: fd
      });

      if (res.success) {
        window.location.href = '/';
      }
    } catch (err) {
      errorBox.textContent = err.message || 'Failed to create asset.';
      errorBox.classList.remove('hidden');
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Save Asset';
    }
  });
})();
