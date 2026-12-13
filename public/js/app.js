(function () {
  const API_URL = '/api';

  function getToken() {
    return localStorage.getItem('token');
  }

  function setToken(token) {
    localStorage.setItem('token', token);
  }

  function clearToken() {
    localStorage.removeItem('token');
  }

  function escapeHtml(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  async function fetchApi(endpoint, options) {
    const opts = options || {};
    const token = getToken();
    const headers = Object.assign({}, opts.headers || {});

    if (token) {
      headers['Authorization'] = 'Bearer ' + token;
    }

    if (!(opts.body instanceof FormData)) {
      headers['Content-Type'] = 'application/json';
    }

    const response = await fetch(API_URL + endpoint, Object.assign({}, opts, { headers: headers }));
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'Something went wrong');
    }

    return data;
  }

  function getWarrantyInfo(purchaseDateStr, durationMonths) {
    const purchaseDate = new Date(purchaseDateStr);
    const expirationDate = new Date(purchaseDate);
    expirationDate.setMonth(expirationDate.getMonth() + Number(durationMonths || 0));

    const today = new Date();
    const diffTime = expirationDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays > 30) {
      return {
        diffDays: diffDays,
        badgeClass: 'badge-green',
        bannerClass: 'banner-green',
        dotClass: 'dot-green',
        cardText: diffDays + ' Days Left',
        detailText: 'Active warranty (' + diffDays + ' Days Left)'
      };
    } else if (diffDays > 0) {
      return {
        diffDays: diffDays,
        badgeClass: 'badge-yellow',
        bannerClass: 'banner-yellow',
        dotClass: 'dot-yellow',
        cardText: 'Exp in ' + diffDays + 'd',
        detailText: 'Expiring soon (' + diffDays + ' Days Left)'
      };
    }

    return {
      diffDays: diffDays,
      badgeClass: 'badge-red',
      bannerClass: 'banner-red',
      dotClass: 'dot-red',
      cardText: 'Expired',
      detailText: 'Warranty Expired'
    };
  }

  function formatDate(dateStr, dateStyle) {
    return new Intl.DateTimeFormat('en-US', { dateStyle: dateStyle || 'medium' }).format(new Date(dateStr));
  }

  function renderNavbar(user) {
    const navActions = document.getElementById('nav-actions');
    if (!navActions) return;

    if (user) {
      const adminHtml = user.role === 'admin'
        ? '<a href="/admin" class="nav-pill-admin">🛡️ Admin Panel</a>'
        : '';

      navActions.innerHTML =
        adminHtml +
        '<a href="/items/new" class="nav-pill-add">+ Add Asset</a>' +
        '<div class="nav-user-group">' +
          '<span class="nav-username">' + escapeHtml(user.username) + '</span>' +
          '<button type="button" id="logout-btn" class="btn btn-danger-soft btn-sm">Logout</button>' +
        '</div>';

      const logoutBtn = document.getElementById('logout-btn');
      if (logoutBtn) {
        logoutBtn.addEventListener('click', function () {
          clearToken();
          window.location.href = '/login';
        });
      }
    } else {
      navActions.innerHTML =
        '<a href="/login" class="nav-link">Login</a>' +
        '<a href="/register" class="btn btn-dark btn-sm">Sign Up</a>';
    }
  }

  async function requireAuth(options) {
    const opts = options || {};
    const token = getToken();
    if (!token) {
      renderNavbar(null);
      if (opts.redirectIfGuest !== false) {
        window.location.href = '/login';
      }
      return null;
    }

    try {
      const res = await fetchApi('/auth/me');
      if (res.success && res.data) {
        const user = {
          id: res.data._id,
          username: res.data.username,
          email: res.data.email,
          role: res.data.role,
          isApproved: res.data.isApproved
        };
        renderNavbar(user);
        if (opts.requireAdmin && user.role !== 'admin') {
          window.location.href = '/';
          return null;
        }
        return user;
      }
    } catch (err) {
      clearToken();
    }

    renderNavbar(null);
    if (opts.redirectIfGuest !== false) {
      window.location.href = '/login';
    }
    return null;
  }

  window.WST = {
    getToken: getToken,
    setToken: setToken,
    clearToken: clearToken,
    escapeHtml: escapeHtml,
    fetchApi: fetchApi,
    getWarrantyInfo: getWarrantyInfo,
    formatDate: formatDate,
    renderNavbar: renderNavbar,
    requireAuth: requireAuth
  };
})();
