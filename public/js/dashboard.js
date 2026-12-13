(async function () {
  var user = await WST.requireAuth();
  if (!user) return;

  var spinner = document.getElementById('loading-spinner');
  var content = document.getElementById('dashboard-content');
  var grid = document.getElementById('items-grid');
  var loadedItems = [];
  var loadError = null;

  function renderGrid() {
    if (loadError) {
      grid.innerHTML = '<div class="alert alert-error">' + WST.escapeHtml(WST.t('dashboard.loadError', { msg: loadError })) + '</div>';
      return;
    }

    var cardsHtml = loadedItems.map(function (item) {
      var info = WST.getWarrantyInfo(item.purchaseDate, item.warrantyDurationMonths);
      var formattedDate = WST.formatDate(item.purchaseDate, 'medium');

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
                '<p class="meta-label-xs">' + WST.escapeHtml(WST.t('dashboard.category')) + '</p>' +
                '<p class="meta-val-sm">' + WST.escapeHtml(WST.formatCategory(item.category)) + '</p>' +
              '</div>' +
              '<div>' +
                '<p class="meta-label-xs">' + WST.escapeHtml(WST.t('dashboard.purchased')) + '</p>' +
                '<p class="meta-val-sm">' + WST.escapeHtml(formattedDate) + '</p>' +
              '</div>' +
            '</div>' +
          '</a>' +
        '</div>'
      );
    }).join('');

    var emptyAddCard =
      '<a href="/items/new" class="add-card-empty">' +
        '<div class="add-card-icon">' +
          '<svg class="icon-md" fill="none" stroke="currentColor" viewBox="0 0 24 24">' +
            '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />' +
          '</svg>' +
        '</div>' +
        '<span class="text-sm"><strong>' + WST.escapeHtml(WST.t('dashboard.addNew')) + '</strong></span>' +
      '</a>';

    grid.innerHTML = cardsHtml + emptyAddCard;
  }

  WST_I18N.onChange(renderGrid);

  try {
    var res = await WST.fetchApi('/items');
    loadedItems = res.success && Array.isArray(res.data) ? res.data : [];
  } catch (err) {
    console.error('Failed to fetch items', err);
    loadError = err.message;
  } finally {
    renderGrid();
    spinner.classList.add('hidden');
    content.classList.remove('hidden');
  }
})();
