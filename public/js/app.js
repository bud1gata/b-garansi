(function () {
  var API_URL = '/api';
  var currentUser = null;

  function t(key, vars) {
    return window.WST_I18N ? window.WST_I18N.t(key, vars) : key;
  }

  function getLocale() {
    var lang = window.WST_I18N ? window.WST_I18N.getLang() : 'id';
    return lang === 'en' ? 'en-US' : 'id-ID';
  }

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
    var opts = options || {};
    var token = getToken();
    var headers = Object.assign({}, opts.headers || {});

    if (token) {
      headers['Authorization'] = 'Bearer ' + token;
    }

    if (!(opts.body instanceof FormData)) {
      headers['Content-Type'] = 'application/json';
    }

    var response = await fetch(API_URL + endpoint, Object.assign({}, opts, { headers: headers }));
    var data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || t('common.genericError'));
    }

    return data;
  }

  function getWarrantyInfo(purchaseDateStr, durationMonths) {
    var purchaseDate = new Date(purchaseDateStr);
    var expirationDate = new Date(purchaseDate);
    expirationDate.setMonth(expirationDate.getMonth() + Number(durationMonths || 0));

    var today = new Date();
    var diffTime = expirationDate.getTime() - today.getTime();
    var diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays > 30) {
      return {
        diffDays: diffDays,
        badgeClass: 'badge-green',
        bannerClass: 'banner-green',
        dotClass: 'dot-green',
        cardText: t('warranty.cardActive', { days: diffDays }),
        detailText: t('warranty.detailActive', { days: diffDays })
      };
    } else if (diffDays > 0) {
      return {
        diffDays: diffDays,
        badgeClass: 'badge-yellow',
        bannerClass: 'banner-yellow',
        dotClass: 'dot-yellow',
        cardText: t('warranty.cardExpiring', { days: diffDays }),
        detailText: t('warranty.detailExpiring', { days: diffDays })
      };
    }

    return {
      diffDays: diffDays,
      badgeClass: 'badge-red',
      bannerClass: 'banner-red',
      dotClass: 'dot-red',
      cardText: t('warranty.cardExpired'),
      detailText: t('warranty.detailExpired')
    };
  }

  function formatDate(dateStr, dateStyle) {
    return new Intl.DateTimeFormat(getLocale(), { dateStyle: dateStyle || 'medium' }).format(new Date(dateStr));
  }

  function formatCategory(category) {
    var key = 'cat.' + category;
    var translated = t(key);
    return translated === key ? category : translated;
  }

  function formatCurrency(amount, currency) {
    var cur = currency || 'IDR';
    var num = Number(amount || 0);
    if (cur === 'USD') {
      return '$' + num.toLocaleString('en-US');
    }
    return 'Rp ' + Math.round(num).toLocaleString('id-ID');
  }

  function renderNavbar(user) {
    currentUser = user;
    var navActions = document.getElementById('nav-actions');
    if (!navActions) return;

    if (user) {
      var adminHtml = user.role === 'admin'
        ? '<a href="/admin" class="nav-pill-admin">' + escapeHtml(t('nav.admin')) + '</a>'
        : '';

      navActions.innerHTML =
        adminHtml +
        '<a href="/items/new" class="nav-pill-add">' + escapeHtml(t('nav.addAsset')) + '</a>' +
        '<div class="nav-user-group">' +
          '<a href="/change-password" class="nav-pill-password" title="' + escapeHtml(t('nav.changePasswordTitle')) + '">' +
            '<span>🔑</span>' +
            '<span class="nav-username">' + escapeHtml(user.username) + '</span>' +
            '<span class="nav-password-mobile">' + escapeHtml(t('nav.passwordShort')) + '</span>' +
          '</a>' +
          '<button type="button" id="logout-btn" class="btn btn-danger-soft btn-sm">' + escapeHtml(t('nav.logout')) + '</button>' +
        '</div>';

      var logoutBtn = document.getElementById('logout-btn');
      if (logoutBtn) {
        logoutBtn.addEventListener('click', function () {
          clearToken();
          window.location.href = '/login';
        });
      }
    } else {
      navActions.innerHTML =
        '<a href="/login" class="nav-link">' + escapeHtml(t('nav.login')) + '</a>' +
        '<a href="/register" class="btn btn-dark btn-sm">' + escapeHtml(t('nav.signup')) + '</a>';
    }
  }

  async function requireAuth(options) {
    var opts = options || {};
    var token = getToken();
    if (!token) {
      renderNavbar(null);
      if (opts.redirectIfGuest !== false) {
        window.location.href = '/login';
      }
      return null;
    }

    try {
      var res = await fetchApi('/auth/me');
      if (res.success && res.data) {
        var user = {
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

  if (window.WST_I18N) {
    window.WST_I18N.initSwitcher();
    window.WST_I18N.onChange(function () {
      renderNavbar(currentUser);
    });
  }

  window.WST = {
    t: t,
    getToken: getToken,
    setToken: setToken,
    clearToken: clearToken,
    escapeHtml: escapeHtml,
    fetchApi: fetchApi,
    getWarrantyInfo: getWarrantyInfo,
    formatDate: formatDate,
    formatCategory: formatCategory,
    formatCurrency: formatCurrency,
    renderNavbar: renderNavbar,
    requireAuth: requireAuth
  };
})();
