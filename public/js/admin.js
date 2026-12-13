(async function () {
  var user = await WST.requireAuth({ requireAdmin: true });
  if (!user) return;

  var spinner = document.getElementById('loading-spinner');
  var content = document.getElementById('admin-content');
  var errorBox = document.getElementById('error-box');
  var tbody = document.getElementById('users-tbody');

  var users = [];

  function renderTable() {
    if (users.length === 0) {
      tbody.innerHTML = '<tr><td colspan="5" class="table-empty">' + WST.escapeHtml(WST.t('admin.noUsers')) + '</td></tr>';
      return;
    }

    tbody.innerHTML = users.map(function (u) {
      var statusBadge = u.isApproved
        ? '<span class="status-badge badge-green">' + WST.escapeHtml(WST.t('admin.approved')) + '</span>'
        : '<span class="status-badge badge-yellow">' + WST.escapeHtml(WST.t('admin.pending')) + '</span>';

      var approveBtn = u.isApproved
        ? ''
        : '<button type="button" class="btn btn-primary btn-sm approve-btn" data-user-id="' + WST.escapeHtml(u._id) + '" data-username="' + WST.escapeHtml(u.username) + '">' + WST.escapeHtml(WST.t('admin.approveBtn')) + '</button>';

      var deleteBtn =
        '<button type="button" class="btn btn-danger-soft btn-sm delete-user-btn" data-user-id="' + WST.escapeHtml(u._id) + '" data-username="' + WST.escapeHtml(u.username) + '">' + WST.escapeHtml(WST.t('admin.deleteBtn')) + '</button>';

      return (
        '<tr>' +
          '<td><strong>' + WST.escapeHtml(u.username) + '</strong></td>' +
          '<td>' + WST.escapeHtml(u.email) + '</td>' +
          '<td>' + WST.escapeHtml(WST.formatDate(u.createdAt, 'medium')) + '</td>' +
          '<td>' + statusBadge + '</td>' +
          '<td class="text-right"><div class="table-actions">' + approveBtn + deleteBtn + '</div></td>' +
        '</tr>'
      );
    }).join('');

    document.querySelectorAll('.approve-btn').forEach(function (btn) {
      btn.addEventListener('click', async function () {
        var id = btn.getAttribute('data-user-id');
        var username = btn.getAttribute('data-username');
        if (!confirm(WST.t('admin.confirmApprove', { username: username }))) {
          return;
        }
        try {
          var res = await WST.fetchApi('/admin/users/' + id + '/approve', { method: 'PUT' });
          if (res.success) {
            users = users.map(function (u) {
              return u._id === id ? Object.assign({}, u, { isApproved: true }) : u;
            });
            renderTable();
          }
        } catch (err) {
          alert(err.message || WST.t('admin.approveError'));
        }
      });
    });

    document.querySelectorAll('.delete-user-btn').forEach(function (btn) {
      btn.addEventListener('click', async function () {
        var id = btn.getAttribute('data-user-id');
        var username = btn.getAttribute('data-username');
        if (!confirm(WST.t('admin.confirmDelete', { username: username }))) {
          return;
        }
        try {
          var res = await WST.fetchApi('/admin/users/' + id, { method: 'DELETE' });
          if (res.success) {
            users = users.filter(function (u) {
              return u._id !== id;
            });
            renderTable();
          }
        } catch (err) {
          alert(err.message || WST.t('admin.deleteError'));
        }
      });
    });
  }

  WST_I18N.onChange(renderTable);

  try {
    var res = await WST.fetchApi('/admin/users');
    if (res.success) {
      users = res.data || [];
      renderTable();
    }
  } catch (err) {
    errorBox.textContent = err.message || WST.t('admin.loadError');
    errorBox.classList.remove('hidden');
  } finally {
    spinner.classList.add('hidden');
    content.classList.remove('hidden');
  }
})();
