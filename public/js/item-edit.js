(async function () {
  var user = await WST.requireAuth();
  if (!user) return;

  var spinner = document.getElementById('loading-spinner');
  var errorState = document.getElementById('error-state');
  var errorStateMsg = document.getElementById('error-state-msg');
  var content = document.getElementById('edit-item-content');
  var itemId = content.getAttribute('data-item-id');

  var form = document.getElementById('edit-item-form');
  var errorBox = document.getElementById('error-box');
  var submitBtn = document.getElementById('submit-btn');
  var fileInput = document.getElementById('edit-receipt-file');
  var fileLabel = document.getElementById('edit-file-label');
  var loadedItemName = '';

  function updateFileLabel() {
    if (fileInput.files && fileInput.files[0]) {
      fileLabel.textContent = WST.t('itemForm.selected') + ' ' + fileInput.files[0].name;
    } else {
      fileLabel.textContent = WST.t('itemEdit.uploadOptional');
    }
  }

  fileInput.addEventListener('change', updateFileLabel);
  WST_I18N.onChange(function () {
    updateFileLabel();
    if (loadedItemName) {
      document.getElementById('edit-subtitle').textContent = WST.t('itemEdit.subtitleFor', { name: loadedItemName });
    }
  });

  try {
    var res = await WST.fetchApi('/items/' + itemId);
    if (!res.success || !res.data) {
      throw new Error(WST.t('common.itemNotFound'));
    }

    var item = res.data;
    loadedItemName = item.name || '';
    document.getElementById('edit-subtitle').textContent = WST.t('itemEdit.subtitleFor', { name: loadedItemName });
    document.getElementById('name').value = item.name || '';
    document.getElementById('brand').value = item.brand || '';
    document.getElementById('category').value = item.category || 'Other';
    document.getElementById('purchaseDate').value = new Date(item.purchaseDate).toISOString().split('T')[0];
    document.getElementById('warrantyDurationMonths').value = item.warrantyDurationMonths;

    if (item.receiptImage && item.receiptImage !== 'no-photo.jpg' && !item.receiptImage.toLowerCase().endsWith('.pdf')) {
      document.getElementById('current-receipt-thumb').innerHTML =
        '<img src="' + WST.escapeHtml(item.receiptImage) + '" alt="Current Receipt" />';
    }

    content.classList.remove('hidden');
  } catch (err) {
    errorStateMsg.textContent = err.message || WST.t('itemEdit.loadError');
    errorState.classList.remove('hidden');
  } finally {
    spinner.classList.add('hidden');
  }

  form.addEventListener('submit', async function (e) {
    e.preventDefault();
    errorBox.classList.add('hidden');
    submitBtn.disabled = true;
    submitBtn.textContent = WST.t('itemEdit.submitting');

    var fd = new FormData(form);
    if (fileInput.files.length === 0) {
      fd.delete('receiptImage');
    }

    try {
      var res = await WST.fetchApi('/items/' + itemId, {
        method: 'PUT',
        body: fd
      });

      if (res.success) {
        window.location.href = '/items/' + itemId;
      }
    } catch (err) {
      errorBox.textContent = err.message || WST.t('itemEdit.error');
      errorBox.classList.remove('hidden');
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = WST.t('itemEdit.submit');
    }
  });
})();
