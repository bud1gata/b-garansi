(async function () {
  const user = await WST.requireAuth({ requireAdmin: true });
  if (!user) return;

  const spinner = document.getElementById('loading-spinner');
  const content = document.getElementById('admin-content');
  const errorBox = document.getElementById('error-box');
  const tbody = document.getElementById('users-tbody');

  let users = [];

  function renderTable() {
    if (users.length === 0) {
      tbody.innerHTML = '<tr><td colspan="5" class="table-empty">No standard users found.</td></tr>';
      return;
    }

    tbody.innerHTML = users.map(function (u) {
      const statusBadge = u.isApproved
        ? '<span class="status-badge badge-green">Approved</span>'
        : '<span class="status-badge badge-yellow">Pending</span>';

      const actionBtn = u.isApproved
        ? ''
        : '<button type="button" class="btn btn-primary btn-sm approve-btn" data-user-id="' + WST.escapeHtml(u._id) + '" data-username="' + WST.escapeHtml(u.username) + '">Approve</button>';

      return (
        '<tr>' +
          '<td><strong>' + WST.escapeHtml(u.username) + '</strong></td>' +
          '<td>' + WST.escapeHtml(u.email) + '</td>' +
          '<td>' + WST.escapeHtml(WST.formatDate(u.createdAt, 'medium')) + '</td>' +
          '<td>' + statusBadge + '</td>' +
          '<td class="text-right">' + actionBtn + '</td>' +
        '</tr>'
      );
    }).join('');

    document.querySelectorAll('.approve-btn').forEach(function (btn) {
      btn.addEventListener('click', async function () {
        const id = btn.getAttribute('data-user-id');
        const username = btn.getAttribute('data-username');
        if (!confirm('Are you sure you want to approve ' + username + ' for platform access?')) {
          return;
        }
        try {
          const res = await WST.fetchApi('/admin/users/' + id + '/approve', { method: 'PUT' });
          if (res.success) {
            users = users.map(function (u) {
              return u._id === id ? Object.assign({}, u, { isApproved: true }) : u;
            });
            renderTable();
          }
        } catch (err) {
          alert(err.message || 'Failed to approve user.');
        }
      });
    });
  }

  try {
    const res = await WST.fetchApi('/admin/users');
    if (res.success) {
      users = res.data || [];
      renderTable();
    }
  } catch (err) {
    errorBox.textContent = err.message || 'Failed to fetch users';
    errorBox.classList.remove('hidden');
  } finally {
    spinner.classList.add('hidden');
    content.classList.remove('hidden');
  }
})();
