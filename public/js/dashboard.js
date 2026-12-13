(async function () {
  const user = await WST.requireAuth();
  if (!user) return;

  const spinner = document.getElementById('loading-spinner');
  const content = document.getElementById('dashboard-content');
  const grid = document.getElementById('items-grid');

  try {
    const res = await WST.fetchApi('/items');
    const items = res.success && Array.isArray(res.data) ? res.data : [];

    const cardsHtml = items.map(function (item) {
      const info = WST.getWarrantyInfo(item.purchaseDate, item.warrantyDurationMonths);
      const formattedDate = WST.formatDate(item.purchaseDate, 'medium');

      return (
        '<div class="card hover-lift item-card">' +
          '<a href="/items/' + WST.escapeHtml(item._id) + '" class="item-card-link">' +
            '<div class="item-card-top">' +
              '<div>' +
                '<span class="brand-label">' + WST.escapeHtml(item.brand) + '</span>' +
                '<h3 class="item-card-title">' + WST.escapeHtml(item.name) + '</h3>' +
              '</div>' +
              '<span class="status-badge ' + info.badgeClass + '">' + WST.escapeHtml(info.cardText) + '</span>' +
            '</div>' +
            '<div class="item-card-footer">' +
              '<div>' +
                '<p class="meta-label-xs">Category</p>' +
                '<p class="meta-val-sm">' + WST.escapeHtml(item.category) + '</p>' +
              '</div>' +
              '<div>' +
                '<p class="meta-label-xs">Purchased</p>' +
                '<p class="meta-val-sm">' + WST.escapeHtml(formattedDate) + '</p>' +
              '</div>' +
            '</div>' +
          '</a>' +
        '</div>'
      );
    }).join('');

    const emptyAddCard =
      '<a href="/items/new" class="add-card-empty">' +
        '<div class="add-card-icon">' +
          '<svg class="icon-md" fill="none" stroke="currentColor" viewBox="0 0 24 24">' +
            '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />' +
          '</svg>' +
        '</div>' +
        '<span class="text-sm"><strong>Add New Asset</strong></span>' +
      '</a>';

    grid.innerHTML = cardsHtml + emptyAddCard;
  } catch (err) {
    console.error('Failed to fetch items', err);
    grid.innerHTML = '<div class="alert alert-error">Failed to load assets: ' + WST.escapeHtml(err.message) + '</div>';
  } finally {
    spinner.classList.add('hidden');
    content.classList.remove('hidden');
  }
})();
