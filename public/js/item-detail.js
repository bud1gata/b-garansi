(async function () {
  const user = await WST.requireAuth();
  if (!user) return;

  const spinner = document.getElementById('loading-spinner');
  const errorState = document.getElementById('error-state');
  const errorMessage = document.getElementById('error-message');
  const content = document.getElementById('item-detail-content');
  const itemId = content.getAttribute('data-item-id');

  const toggleServiceBtn = document.getElementById('toggle-service-btn');
  const serviceForm = document.getElementById('service-form');
  const serviceError = document.getElementById('service-error');
  const deleteBtn = document.getElementById('delete-btn');

  const lightbox = document.getElementById('lightbox');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxBody = document.getElementById('lightbox-body');
  const lightboxOriginal = document.getElementById('lightbox-original');
  const lightboxClose = document.getElementById('lightbox-close');

  let currentReceiptUrl = null;
  let currentItemName = '';

  function openLightbox() {
    if (!currentReceiptUrl) return;
    lightboxTitle.textContent = 'Receipt - ' + currentItemName;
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

  toggleServiceBtn.addEventListener('click', function () {
    const isHidden = serviceForm.classList.toggle('hidden');
    toggleServiceBtn.textContent = isHidden ? '+ Add Record' : 'Cancel';
  });

  deleteBtn.addEventListener('click', async function () {
    if (!confirm('Are you sure you want to delete this asset?')) return;
    try {
      await WST.fetchApi('/items/' + itemId, { method: 'DELETE' });
      window.location.href = '/';
    } catch (err) {
      alert(err.message || 'Failed to delete asset');
    }
  });

  serviceForm.addEventListener('submit', async function (e) {
    e.preventDefault();
    serviceError.classList.add('hidden');

    const date = document.getElementById('service-date').value;
    const cost = Number(document.getElementById('service-cost').value);
    const description = document.getElementById('service-desc').value.trim();

    try {
      const res = await WST.fetchApi('/items/' + itemId + '/services', {
        method: 'POST',
        body: JSON.stringify({ date: date, cost: cost, description: description })
      });

      if (res.success) {
        serviceForm.reset();
        serviceForm.classList.add('hidden');
        toggleServiceBtn.textContent = '+ Add Record';
        await loadItem();
      }
    } catch (err) {
      serviceError.textContent = err.message || 'Failed to add service record';
      serviceError.classList.remove('hidden');
    }
  });

  function renderServices(logs) {
    const serviceList = document.getElementById('service-list');
    const totalCostEl = document.getElementById('total-cost');
    const totalCost = logs.reduce(function (acc, log) {
      return acc + Number(log.cost || 0);
    }, 0);

    totalCostEl.textContent = '$' + totalCost.toLocaleString();

    if (logs.length === 0) {
      serviceList.innerHTML =
        '<div class="service-empty">' +
          '<p>No service records found.</p>' +
          '<p class="text-sm">Keep track of your device repairs and maintenance costs here.</p>' +
        '</div>';
      return;
    }

    serviceList.innerHTML = '<div class="service-items">' + logs.map(function (log) {
      const costText = Number(log.cost) === 0 ? 'Covered' : '$' + Number(log.cost).toLocaleString();
      const costClass = Number(log.cost) === 0 ? 'service-cost service-covered' : 'service-cost';
      return (
        '<div class="service-row">' +
          '<div>' +
            '<h4 class="service-desc">' + WST.escapeHtml(log.description) + '</h4>' +
            '<p class="service-date">' + WST.escapeHtml(WST.formatDate(log.date, 'medium')) + '</p>' +
          '</div>' +
          '<div class="service-cost-actions">' +
            '<span class="' + costClass + '">' + WST.escapeHtml(costText) + '</span>' +
            '<button type="button" class="btn btn-ghost btn-sm delete-service-btn" data-service-id="' + WST.escapeHtml(log._id) + '" title="Delete record">✕</button>' +
          '</div>' +
        '</div>'
      );
    }).join('') + '</div>';

    document.querySelectorAll('.delete-service-btn').forEach(function (btn) {
      btn.addEventListener('click', async function () {
        if (!confirm('Delete this service record?')) return;
        const sid = btn.getAttribute('data-service-id');
        try {
          await WST.fetchApi('/services/' + sid, { method: 'DELETE' });
          await loadItem();
        } catch (err) {
          alert(err.message || 'Failed to delete service record');
        }
      });
    });
  }

  async function loadItem() {
    try {
      const res = await WST.fetchApi('/items/' + itemId);
      if (!res.success || !res.data) {
        throw new Error('Item not found');
      }

      const item = res.data;
      currentItemName = item.name;
      const info = WST.getWarrantyInfo(item.purchaseDate, item.warrantyDurationMonths);

      document.getElementById('item-category').textContent = item.category;
      document.getElementById('item-brand').textContent = item.brand;
      document.getElementById('item-name').textContent = item.name;
      document.getElementById('item-purchase-date').textContent = WST.formatDate(item.purchaseDate, 'long');
      document.getElementById('item-warranty-months').textContent = item.warrantyDurationMonths + ' Months';

      const banner = document.getElementById('status-banner');
      banner.className = 'status-banner ' + info.bannerClass;

      const dot = document.getElementById('status-dot');
      dot.className = 'status-dot ' + info.dotClass;

      document.getElementById('status-text').textContent = info.detailText;

      renderServices(item.services || []);

      const preview = document.getElementById('receipt-preview');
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
              '<span>PDF Receipt Uploaded</span>' +
            '</div>' +
            '<div class="receipt-overlay"><span class="receipt-zoom-pill">View PDF</span></div>';
        } else {
          preview.style.backgroundImage = 'url("' + currentReceiptUrl + '")';
          preview.innerHTML = '<div class="receipt-overlay"><span class="receipt-zoom-pill">View Full Screen</span></div>';
        }
        preview.onclick = openLightbox;
      } else {
        currentReceiptUrl = null;
        preview.classList.remove('clickable');
        preview.style.backgroundImage = '';
        preview.onclick = null;
      }

      content.classList.remove('hidden');
    } catch (err) {
      errorMessage.textContent = err.message || 'Failed to load item details';
      errorState.classList.remove('hidden');
      content.classList.add('hidden');
    } finally {
      spinner.classList.add('hidden');
    }
  }

  await loadItem();
})();
