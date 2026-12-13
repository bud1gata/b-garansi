(async function () {
  var user = await WST.requireAuth();
  if (!user) return;

  var form = document.getElementById('create-item-form');
  var errorBox = document.getElementById('error-box');
  var submitBtn = document.getElementById('submit-btn');
  var fileInput = document.getElementById('dropzone-file');
  var fileLabelText = document.getElementById('file-label-text');
  var dropzoneLabel = document.getElementById('dropzone-label');

  function updateFileLabel() {
    if (fileInput.files && fileInput.files[0]) {
      fileLabelText.innerHTML = '<strong>' + WST.escapeHtml(WST.t('itemForm.selected')) + '</strong> ' + WST.escapeHtml(fileInput.files[0].name);
    } else {
      fileLabelText.innerHTML = WST.t('itemForm.dropzoneHtml');
    }
  }

  fileInput.addEventListener('change', updateFileLabel);
  WST_I18N.onChange(updateFileLabel);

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
      updateFileLabel();
    }
  });

  form.addEventListener('submit', async function (e) {
    e.preventDefault();
    errorBox.classList.add('hidden');
    submitBtn.disabled = true;
    submitBtn.textContent = WST.t('itemNew.submitting');

    var fd = new FormData(form);
    if (fileInput.files.length === 0) {
      fd.delete('receiptImage');
    }

    try {
      var res = await WST.fetchApi('/items', {
        method: 'POST',
        body: fd
      });

      if (res.success) {
        window.location.href = '/';
      }
    } catch (err) {
      errorBox.textContent = err.message || WST.t('itemNew.error');
      errorBox.classList.remove('hidden');
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = WST.t('itemNew.submit');
    }
  });
})();
