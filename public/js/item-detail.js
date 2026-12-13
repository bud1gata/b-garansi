(async function () {
  var user = await WST.requireAuth();
  if (!user) return;

  var spinner = document.getElementById('loading-spinner');
  var errorState = document.getElementById('error-state');
  var errorMessage = document.getElementById('error-message');
  var content = document.getElementById('item-detail-content');
  var itemId = content.getAttribute('data-item-id');

  var toggleServiceBtn = document.getElementById('toggle-service-btn');
  var serviceForm = document.getElementById('service-form');
  var serviceError = document.getElementById('service-error');
  var deleteBtn = document.getElementById('delete-btn');

  var lightbox = document.getElementById('lightbox');
  var lightboxTitle = document.getElementById('lightbox-title');
  var lightboxBody = document.getElementById('lightbox-body');
  var lightboxOriginal = document.getElementById('lightbox-original');
  var lightboxClose = document.getElementById('lightbox-close');

  var currentItem = null;
  var currentReceiptUrl = null;
  var currentItemName = '';

  function openLightbox() {
    if (!currentReceiptUrl) return;
    lightboxTitle.textContent = WST.t('detail.receiptPrefix') + currentItemName;
    lightboxOriginal.href = currentReceiptUrl;

    if (currentReceiptUrl.toLowerCase().endsWith('.pdf')) {
      lightboxBody.innerHTML = '<iframe src="' + WST.escapeHtml(currentReceiptUrl) + '"></iframe>';
    } else {
      lightboxBody.innerHTML = '<img src="' + WST.escapeHtml(currentReceiptUrl) + '" alt="Receipt" />';
    }

    lightbox.classList.remove('hidden');
  }

  function closeLightbox() {
    lightbox.classList.add('hidden');
    lightboxBody.innerHTML = '';
  }

  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', function (e) {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });

  function updateToggleBtnText() {
    var isHidden = serviceForm.classList.contains('hidden');
    toggleServiceBtn.textContent = isHidden ? WST.t('detail.addRecord') : WST.t('common.cancel');
  }

  toggleServiceBtn.addEventListener('click', function () {
    serviceForm.classList.toggle('hidden');
    updateToggleBtnText();
  });

  deleteBtn.addEventListener('click', async function () {
    if (!confirm(WST.t('detail.confirmDeleteItem'))) return;
    try {
      await WST.fetchApi('/items/' + itemId, { method: 'DELETE' });
      window.location.href = '/';
    } catch (err) {
      alert(err.message || WST.t('detail.deleteItemError'));
    }
  });

  serviceForm.addEventListener('submit', async function (e) {
    e.preventDefault();
    serviceError.classList.add('hidden');

    var date = document.getElementById('service-date').value;
    var cost = Number(document.getElementById('service-cost').value);
    var description = document.getElementById('service-desc').value.trim();

    try {
      var res = await WST.fetchApi('/items/' + itemId + '/services', {
        method: 'POST',
        body: JSON.stringify({ date: date, cost: cost, currency: 'IDR', description: description })
      });

      if (res.success) {
        serviceForm.reset();
        serviceForm.classList.add('hidden');
        updateToggleBtnText();
        await loadItem();
      }
    } catch (err) {
      serviceError.textContent = err.message || WST.t('detail.addServiceError');
      serviceError.classList.remove('hidden');
    }
  });

  function renderServices(logs) {
    var serviceList = document.getElementById('service-list');
    var totalCostEl = document.getElementById('total-cost');
    var totalCost = logs.reduce(function (acc, log) {
      return acc + Number(log.cost || 0);
    }, 0);

    totalCostEl.textContent = WST.formatCurrency(totalCost, 'IDR');

    if (logs.length === 0) {
      serviceList.innerHTML =
        '<div class="service-empty">' +
          '<p>' + WST.escapeHtml(WST.t('detail.noServices')) + '</p>' +
          '<p class="text-sm">' + WST.escapeHtml(WST.t('detail.noServicesHint')) + '</p>' +
        '</div>';
      return;
    }

    serviceList.innerHTML = '<div class="service-items">' + logs.map(function (log) {
      var costText = Number(log.cost) === 0 ? WST.t('detail.covered') : WST.formatCurrency(log.cost, log.currency || 'IDR');
      var costClass = Number(log.cost) === 0 ? 'service-cost service-covered' : 'service-cost';
      return (
        '<div class="service-row">' +
          '<div>' +
            '<h4 class="service-desc">' + WST.escapeHtml(log.description) + '</h4>' +
            '<p class="service-date">' + WST.escapeHtml(WST.formatDate(log.date, 'medium')) + '</p>' +
          '</div>' +
          '<div class="service-cost-actions">' +
            '<span class="' + costClass + '">' + WST.escapeHtml(costText) + '</span>' +
            '<button type="button" class="btn btn-ghost btn-sm delete-service-btn" data-service-id="' + WST.escapeHtml(log._id) + '" title="' + WST.escapeHtml(WST.t('detail.delete')) + '">✕</button>' +
          '</div>' +
        '</div>'
      );
    }).join('') + '</div>';

    document.querySelectorAll('.delete-service-btn').forEach(function (btn) {
      btn.addEventListener('click', async function () {
        if (!confirm(WST.t('detail.confirmDeleteService'))) return;
        var sid = btn.getAttribute('data-service-id');
        try {
          await WST.fetchApi('/services/' + sid, { method: 'DELETE' });
          await loadItem();
        } catch (err) {
          alert(err.message || WST.t('detail.deleteServiceError'));
        }
      });
    });
  }

  function renderItem() {
    if (!currentItem) return;
    var item = currentItem;
    currentItemName = item.name;
    var info = WST.getWarrantyInfo(item.purchaseDate, item.warrantyDurationMonths);

    document.getElementById('item-category').textContent = WST.formatCategory(item.category);
    document.getElementById('item-brand').textContent = item.brand;
    document.getElementById('item-name').textContent = item.name;
    document.getElementById('item-purchase-date').textContent = WST.formatDate(item.purchaseDate, 'long');
    document.getElementById('item-warranty-months').textContent = item.warrantyDurationMonths + ' ' + WST.t('common.months');

    var banner = document.getElementById('status-banner');
    banner.className = 'status-banner ' + info.bannerClass;

    var dot = document.getElementById('status-dot');
    dot.className = 'status-dot ' + info.dotClass;

    document.getElementById('status-text').textContent = info.detailText;

    renderServices(item.services || []);
    updateToggleBtnText();

    var preview = document.getElementById('receipt-preview');
    if (item.receiptImage && item.receiptImage !== 'no-photo.jpg') {
      currentReceiptUrl = item.receiptImage;
      preview.classList.add('clickable');
      if (currentReceiptUrl.toLowerCase().endsWith('.pdf')) {
        preview.style.backgroundImage = '';
        preview.innerHTML =
          '<div class="receipt-empty">' +
            '<svg class="icon-lg" fill="none" stroke="currentColor" viewBox="0 0 24 24">' +
              '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />' +
            '</svg>' +
            '<span>' + WST.escapeHtml(WST.t('detail.pdfUploaded')) + '</span>' +
          '</div>' +
          '<div class="receipt-overlay"><span class="receipt-zoom-pill">' + WST.escapeHtml(WST.t('detail.viewPdf')) + '</span></div>';
      } else {
        preview.style.backgroundImage = 'url("' + currentReceiptUrl + '")';
        preview.innerHTML = '<div class="receipt-overlay"><span class="receipt-zoom-pill">' + WST.escapeHtml(WST.t('detail.viewFull')) + '</span></div>';
      }
      preview.onclick = openLightbox;
    } else {
      currentReceiptUrl = null;
      preview.classList.remove('clickable');
      preview.style.backgroundImage = '';
      preview.innerHTML =
        '<div class="receipt-empty">' +
          '<svg class="icon-lg" fill="none" stroke="currentColor" viewBox="0 0 24 24">' +
            '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />' +
          '</svg>' +
          '<span>' + WST.escapeHtml(WST.t('detail.noReceipt')) + '</span>' +
        '</div>';
      preview.onclick = null;
    }
  }

  WST_I18N.onChange(function () {
    renderItem();
    if (!lightbox.classList.contains('hidden')) {
      lightboxTitle.textContent = WST.t('detail.receiptPrefix') + currentItemName;
    }
  });

  async function loadItem() {
    try {
      var res = await WST.fetchApi('/items/' + itemId);
      if (!res.success || !res.data) {
        throw new Error(WST.t('common.itemNotFound'));
      }

      currentItem = res.data;
      renderItem();
      content.classList.remove('hidden');
    } catch (err) {
      errorMessage.textContent = err.message || WST.t('detail.loadError');
      errorState.classList.remove('hidden');
      content.classList.add('hidden');
    } finally {
      spinner.classList.add('hidden');
    }
  }

  await loadItem();
})();
