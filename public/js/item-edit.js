(async function () {
  const user = await WST.requireAuth();
  if (!user) return;

  const spinner = document.getElementById('loading-spinner');
  const errorState = document.getElementById('error-state');
  const errorStateMsg = document.getElementById('error-state-msg');
  const content = document.getElementById('edit-item-content');
  const itemId = content.getAttribute('data-item-id');

  const form = document.getElementById('edit-item-form');
  const errorBox = document.getElementById('error-box');
  const submitBtn = document.getElementById('submit-btn');
  const fileInput = document.getElementById('edit-receipt-file');
  const fileLabel = document.getElementById('edit-file-label');

  fileInput.addEventListener('change', function () {
    if (fileInput.files && fileInput.files[0]) {
      fileLabel.textContent = 'Selected: ' + fileInput.files[0].name;
    }
  });

  try {
    const res = await WST.fetchApi('/items/' + itemId);
    if (!res.success || !res.data) {
      throw new Error('Item not found');
    }

    const item = res.data;
    document.getElementById('edit-subtitle').textContent = 'Update information for ' + item.name;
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
    errorStateMsg.textContent = err.message || 'Failed to load item specifics';
    errorState.classList.remove('hidden');
  } finally {
    spinner.classList.add('hidden');
  }

  form.addEventListener('submit', async function (e) {
    e.preventDefault();
    errorBox.classList.add('hidden');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Updating...';

    const fd = new FormData(form);
    if (fileInput.files.length === 0) {
      fd.delete('receiptImage');
    }

    try {
      const res = await WST.fetchApi('/items/' + itemId, {
        method: 'PUT',
        body: fd
      });

      if (res.success) {
        window.location.href = '/items/' + itemId;
      }
    } catch (err) {
      errorBox.textContent = err.message || 'Failed to update asset.';
      errorBox.classList.remove('hidden');
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Update Asset';
    }
  });
})();
