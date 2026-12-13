(function () {
  var STORAGE_KEY = 'wst_lang';
  var listeners = [];

  var translations = {
    id: {
      // Brand & Nav
      'brand.name': 'Pelacak Garansi',
      'nav.admin': '🛡️ Panel Admin',
      'nav.addAsset': '+ Tambah Aset',
      'nav.changePasswordTitle': 'Ubah Kata Sandi',
      'nav.passwordShort': 'Sandi',
      'nav.logout': 'Keluar',
      'nav.login': 'Masuk',
      'nav.signup': 'Daftar',

      // Common
      'common.backDashboard': 'Kembali ke Dasbor',
      'common.cancel': 'Batal',
      'common.error': 'Kesalahan',
      'common.notice': 'Pemberitahuan',
      'common.notFoundMsg': 'Halaman yang Anda cari tidak ditemukan.',
      'common.itemNotFound': 'Aset tidak ditemukan',
      'common.genericError': 'Terjadi kesalahan',
      'common.months': 'Bulan',

      // Page Titles
      'title.dashboard': 'Aset Saya - Pelacak Garansi',
      'title.login': 'Masuk - Pelacak Garansi',
      'title.register': 'Buat Akun - Pelacak Garansi',
      'title.itemNew': 'Tambah Aset Baru - Pelacak Garansi',
      'title.itemDetail': 'Detail Aset - Pelacak Garansi',
      'title.itemEdit': 'Ubah Aset - Pelacak Garansi',
      'title.admin': 'Panel Admin - Pelacak Garansi',
      'title.changePassword': 'Ubah Kata Sandi - Pelacak Garansi',

      // Categories
      'cat.Laptop': 'Laptop / PC',
      'cat.Smartphone': 'Smartphone',
      'cat.Camera': 'Kamera & Lensa',
      'cat.Audio': 'Peralatan Audio',
      'cat.Vehicle': 'Kendaraan',
      'cat.Other': 'Elektronik Lainnya',

      // Warranty status
      'warranty.cardActive': '{days} Hari Tersisa',
      'warranty.cardExpiring': 'Sisa {days}h',
      'warranty.cardExpired': 'Kedaluwarsa',
      'warranty.detailActive': 'Garansi aktif ({days} Hari Tersisa)',
      'warranty.detailExpiring': 'Segera berakhir ({days} Hari Tersisa)',
      'warranty.detailExpired': 'Garansi Kedaluwarsa',

      // Dashboard
      'dashboard.title': 'Aset Saya',
      'dashboard.subtitle': 'Kelola perangkat dan status garansi Anda',
      'dashboard.addNew': 'Tambah Aset Baru',
      'dashboard.category': 'Kategori',
      'dashboard.purchased': 'Dibeli',
      'dashboard.loadError': 'Gagal memuat aset: {msg}',

      // Login
      'login.title': 'Selamat Datang Kembali',
      'login.subtitle': 'Masuk untuk mengakses aset dan garansi Anda',
      'login.email': 'Alamat Email',
      'login.password': 'Kata Sandi',
      'login.remember': 'Ingat saya',
      'login.submit': 'Masuk',
      'login.submitting': 'Sedang masuk...',
      'login.noAccount': 'Belum punya akun?',
      'login.createAccount': 'Buat akun',
      'login.error': 'Gagal masuk. Silakan periksa email dan kata sandi Anda.',

      // Register
      'register.title': 'Buat Akun',
      'register.subtitle': 'Mulai catat garansi dan riwayat servis Anda',
      'register.username': 'Nama Pengguna',
      'register.email': 'Alamat Email',
      'register.password': 'Kata Sandi',
      'register.passwordPlaceholder': 'Buat kata sandi yang kuat (min. 6 karakter)',
      'register.submit': 'Buat Akun',
      'register.submitting': 'Membuat Akun...',
      'register.hasAccount': 'Sudah punya akun?',
      'register.signInLink': 'Masuk di sini',
      'register.pendingSuccess': 'Pendaftaran berhasil! Akun Anda menunggu persetujuan admin sebelum dapat masuk.',
      'register.error': 'Gagal mendaftar.',

      // Item Form (New & Edit)
      'itemNew.title': 'Tambah Aset Baru',
      'itemNew.subtitle': 'Daftarkan perangkat baru untuk melacak garansinya',
      'itemNew.submit': 'Simpan Aset',
      'itemNew.submitting': 'Menyimpan...',
      'itemNew.error': 'Gagal membuat aset.',
      'itemEdit.title': 'Ubah Aset',
      'itemEdit.subtitleDefault': 'Perbarui informasi aset',
      'itemEdit.subtitleFor': 'Perbarui informasi untuk {name}',
      'itemEdit.submit': 'Perbarui Aset',
      'itemEdit.submitting': 'Memperbarui...',
      'itemEdit.error': 'Gagal memperbarui aset.',
      'itemEdit.loadError': 'Gagal memuat detail aset',
      'itemEdit.updateReceipt': 'Perbarui Nota Digital',
      'itemEdit.uploadOptional': 'Klik untuk unggah nota baru (opsional)',
      'itemForm.name': 'Nama Barang',
      'itemForm.namePlaceholder': 'mis. MacBook Pro M3',
      'itemForm.brand': 'Merek / Brand',
      'itemForm.brandPlaceholder': 'mis. Apple',
      'itemForm.category': 'Kategori',
      'itemForm.purchaseDate': 'Tanggal Pembelian',
      'itemForm.warrantyMonths': 'Durasi Garansi (Bulan)',
      'itemForm.receipt': 'Nota / Bukti Pembelian Digital',
      'itemForm.dropzoneHtml': '<strong>Klik untuk unggah</strong> atau seret dan lepas',
      'itemForm.dropzoneHint': 'PNG, JPG atau PDF (MAKS. 5MB)',
      'itemForm.selected': 'Dipilih:',

      // Item Detail
      'detail.edit': 'Ubah',
      'detail.delete': 'Hapus',
      'detail.purchaseDate': 'Tanggal Pembelian',
      'detail.warrantyLength': 'Durasi Garansi',
      'detail.currentStatus': 'Status Saat Ini',
      'detail.serviceHistory': 'Riwayat Servis',
      'detail.totalSpent': 'Total biaya:',
      'detail.addRecord': '+ Tambah Catatan',
      'detail.serviceDate': 'Tanggal Servis',
      'detail.serviceCost': 'Biaya (IDR)',
      'detail.serviceCostPlaceholder': '0 jika ditanggung garansi',
      'detail.serviceDesc': 'Deskripsi Masalah / Perbaikan',
      'detail.serviceDescPlaceholder': 'mis. Ganti layar pecah',
      'detail.saveService': 'Simpan Catatan Servis',
      'detail.noServices': 'Belum ada catatan servis.',
      'detail.noServicesHint': 'Catat riwayat perbaikan dan biaya perawatan perangkat Anda di sini.',
      'detail.covered': 'Ditanggung',
      'detail.receiptTitle': 'Nota Digital',
      'detail.noReceipt': 'Belum Ada Nota',
      'detail.pdfUploaded': 'Nota PDF Terunggah',
      'detail.viewFull': 'Lihat Layar Penuh',
      'detail.viewPdf': 'Lihat PDF',
      'detail.openOriginal': 'Buka Asli',
      'detail.receiptPrefix': 'Nota - ',
      'detail.confirmDeleteItem': 'Apakah Anda yakin ingin menghapus aset ini?',
      'detail.deleteItemError': 'Gagal menghapus aset',
      'detail.confirmDeleteService': 'Hapus catatan servis ini?',
      'detail.deleteServiceError': 'Gagal menghapus catatan servis',
      'detail.addServiceError': 'Gagal menambahkan catatan servis',
      'detail.loadError': 'Gagal memuat detail aset',

      // Admin
      'admin.title': 'Panel Admin',
      'admin.subtitle': 'Kelola akses pengguna dan persetujuan platform.',
      'admin.colUsername': 'Nama Pengguna',
      'admin.colEmail': 'Email',
      'admin.colRegistered': 'Tanggal Daftar',
      'admin.colStatus': 'Status',
      'admin.colAction': 'Aksi',
      'admin.noUsers': 'Belum ada pengguna standar.',
      'admin.approved': 'Disetujui',
      'admin.pending': 'Menunggu',
      'admin.approveBtn': 'Setujui',
      'admin.deleteBtn': 'Hapus',
      'admin.confirmApprove': 'Apakah Anda yakin ingin menyetujui {username} untuk akses platform?',
      'admin.approveError': 'Gagal menyetujui pengguna.',
      'admin.confirmDelete': 'Apakah Anda yakin ingin menghapus pengguna "{username}" beserta semua aset dan catatan servisnya? Tindakan ini tidak dapat dibatalkan.',
      'admin.deleteError': 'Gagal menghapus pengguna.',
      'admin.loadError': 'Gagal mengambil daftar pengguna',

      // Change Password
      'password.title': 'Ubah Kata Sandi',
      'password.subtitle': 'Perbarui kata sandi akun Anda',
      'password.subtitleFor': 'Akun: {username} ({email})',
      'password.current': 'Kata Sandi Saat Ini',
      'password.new': 'Kata Sandi Baru',
      'password.newPlaceholder': 'Minimal 6 karakter',
      'password.confirm': 'Konfirmasi Kata Sandi Baru',
      'password.confirmPlaceholder': 'Ulangi kata sandi baru',
      'password.submit': 'Simpan Kata Sandi',
      'password.submitting': 'Menyimpan...',
      'password.tooShort': 'Kata sandi baru minimal 6 karakter.',
      'password.mismatch': 'Konfirmasi kata sandi baru tidak cocok.',
      'password.success': 'Kata sandi berhasil diperbarui!',
      'password.error': 'Gagal mengubah kata sandi.'
    },
    en: {
      // Brand & Nav
      'brand.name': 'Warranty Tracker',
      'nav.admin': '🛡️ Admin Panel',
      'nav.addAsset': '+ Add Asset',
      'nav.changePasswordTitle': 'Change Password',
      'nav.passwordShort': 'Password',
      'nav.logout': 'Logout',
      'nav.login': 'Login',
      'nav.signup': 'Sign Up',

      // Common
      'common.backDashboard': 'Back to Dashboard',
      'common.cancel': 'Cancel',
      'common.error': 'Error',
      'common.notice': 'Notice',
      'common.notFoundMsg': 'The page you are looking for does not exist.',
      'common.itemNotFound': 'Item not found',
      'common.genericError': 'Something went wrong',
      'common.months': 'Months',

      // Page Titles
      'title.dashboard': 'My Assets - Warranty & Service Tracker',
      'title.login': 'Login - Warranty & Service Tracker',
      'title.register': 'Create an Account - Warranty & Service Tracker',
      'title.itemNew': 'Add New Asset - Warranty & Service Tracker',
      'title.itemDetail': 'Asset Detail - Warranty & Service Tracker',
      'title.itemEdit': 'Edit Asset - Warranty & Service Tracker',
      'title.admin': 'Admin Panel - Warranty & Service Tracker',
      'title.changePassword': 'Change Password - Warranty & Service Tracker',

      // Categories
      'cat.Laptop': 'Laptop / PC',
      'cat.Smartphone': 'Smartphone',
      'cat.Camera': 'Camera & Lens',
      'cat.Audio': 'Audio Equipment',
      'cat.Vehicle': 'Vehicle',
      'cat.Other': 'Other Electronics',

      // Warranty status
      'warranty.cardActive': '{days} Days Left',
      'warranty.cardExpiring': 'Exp in {days}d',
      'warranty.cardExpired': 'Expired',
      'warranty.detailActive': 'Active warranty ({days} Days Left)',
      'warranty.detailExpiring': 'Expiring soon ({days} Days Left)',
      'warranty.detailExpired': 'Warranty Expired',

      // Dashboard
      'dashboard.title': 'My Assets',
      'dashboard.subtitle': 'Manage your devices and warranty status',
      'dashboard.addNew': 'Add New Asset',
      'dashboard.category': 'Category',
      'dashboard.purchased': 'Purchased',
      'dashboard.loadError': 'Failed to fetch items: {msg}',

      // Login
      'login.title': 'Welcome Back',
      'login.subtitle': 'Sign in to access your assets and warranties',
      'login.email': 'Email Address',
      'login.password': 'Password',
      'login.remember': 'Remember me',
      'login.submit': 'Sign In',
      'login.submitting': 'Signing in...',
      'login.noAccount': "Don't have an account?",
      'login.createAccount': 'Create an account',
      'login.error': 'Failed to login. Please check your credentials.',

      // Register
      'register.title': 'Create an Account',
      'register.subtitle': 'Start tracking your warranties and service logs',
      'register.username': 'Username',
      'register.email': 'Email Address',
      'register.password': 'Password',
      'register.passwordPlaceholder': 'Create a strong password (min. 6 chars)',
      'register.submit': 'Create Account',
      'register.submitting': 'Creating Account...',
      'register.hasAccount': 'Already have an account?',
      'register.signInLink': 'Sign in instead',
      'register.pendingSuccess': 'Registration successful! Your account is pending admin approval.',
      'register.error': 'Failed to register.',

      // Item Form (New & Edit)
      'itemNew.title': 'Add New Asset',
      'itemNew.subtitle': 'Register a new device to track its warranty',
      'itemNew.submit': 'Save Asset',
      'itemNew.submitting': 'Saving...',
      'itemNew.error': 'Failed to create asset.',
      'itemEdit.title': 'Edit Asset',
      'itemEdit.subtitleDefault': 'Update asset information',
      'itemEdit.subtitleFor': 'Update information for {name}',
      'itemEdit.submit': 'Update Asset',
      'itemEdit.submitting': 'Updating...',
      'itemEdit.error': 'Failed to update asset.',
      'itemEdit.loadError': 'Failed to load item specifics',
      'itemEdit.updateReceipt': 'Update Digital Receipt',
      'itemEdit.uploadOptional': 'Click to upload new receipt (optional)',
      'itemForm.name': 'Item Name',
      'itemForm.namePlaceholder': 'e.g. MacBook Pro M3',
      'itemForm.brand': 'Brand / Merk',
      'itemForm.brandPlaceholder': 'e.g. Apple',
      'itemForm.category': 'Category',
      'itemForm.purchaseDate': 'Purchase Date',
      'itemForm.warrantyMonths': 'Warranty Duration (Months)',
      'itemForm.receipt': 'Digital Receipt (Nota)',
      'itemForm.dropzoneHtml': '<strong>Click to upload</strong> or drag and drop',
      'itemForm.dropzoneHint': 'PNG, JPG or PDF (MAX. 5MB)',
      'itemForm.selected': 'Selected:',

      // Item Detail
      'detail.edit': 'Edit',
      'detail.delete': 'Delete',
      'detail.purchaseDate': 'Purchase Date',
      'detail.warrantyLength': 'Warranty Length',
      'detail.currentStatus': 'Current Status',
      'detail.serviceHistory': 'Service History',
      'detail.totalSpent': 'Total spent:',
      'detail.addRecord': '+ Add Record',
      'detail.serviceDate': 'Date of Service',
      'detail.serviceCost': 'Cost (IDR)',
      'detail.serviceCostPlaceholder': '0 if covered by warranty',
      'detail.serviceDesc': 'Description of Issue / Fix',
      'detail.serviceDescPlaceholder': 'e.g. Broken screen replaced',
      'detail.saveService': 'Save Service Record',
      'detail.noServices': 'No service records found.',
      'detail.noServicesHint': 'Keep track of your device repairs and maintenance costs here.',
      'detail.covered': 'Covered',
      'detail.receiptTitle': 'Digital Receipt',
      'detail.noReceipt': 'No Receipt Uploaded',
      'detail.pdfUploaded': 'PDF Receipt Uploaded',
      'detail.viewFull': 'View Full Screen',
      'detail.viewPdf': 'View PDF',
      'detail.openOriginal': 'Open Original',
      'detail.receiptPrefix': 'Receipt - ',
      'detail.confirmDeleteItem': 'Are you sure you want to delete this asset?',
      'detail.deleteItemError': 'Failed to delete asset',
      'detail.confirmDeleteService': 'Delete this service record?',
      'detail.deleteServiceError': 'Failed to delete service record',
      'detail.addServiceError': 'Failed to add service record',
      'detail.loadError': 'Failed to load item details',

      // Admin
      'admin.title': 'Admin Panel',
      'admin.subtitle': 'Manage user access and platform approvals.',
      'admin.colUsername': 'Username',
      'admin.colEmail': 'Email',
      'admin.colRegistered': 'Registered On',
      'admin.colStatus': 'Status',
      'admin.colAction': 'Action',
      'admin.noUsers': 'No standard users found.',
      'admin.approved': 'Approved',
      'admin.pending': 'Pending',
      'admin.approveBtn': 'Approve',
      'admin.deleteBtn': 'Delete',
      'admin.confirmApprove': 'Are you sure you want to approve {username} for platform access?',
      'admin.approveError': 'Failed to approve user.',
      'admin.confirmDelete': 'Are you sure you want to delete user "{username}" and all their assets and service logs? This cannot be undone.',
      'admin.deleteError': 'Failed to delete user.',
      'admin.loadError': 'Failed to fetch users',

      // Change Password
      'password.title': 'Change Password',
      'password.subtitle': 'Update your account password',
      'password.subtitleFor': 'Account: {username} ({email})',
      'password.current': 'Current Password',
      'password.new': 'New Password',
      'password.newPlaceholder': 'At least 6 characters',
      'password.confirm': 'Confirm New Password',
      'password.confirmPlaceholder': 'Re-enter new password',
      'password.submit': 'Save Password',
      'password.submitting': 'Saving...',
      'password.tooShort': 'New password must be at least 6 characters.',
      'password.mismatch': 'New password confirmation does not match.',
      'password.success': 'Password updated successfully!',
      'password.error': 'Failed to change password.'
    }
  };

  function getLang() {
    var saved = localStorage.getItem(STORAGE_KEY);
    return saved === 'en' ? 'en' : 'id';
  }

  function t(key, vars) {
    var lang = getLang();
    var dict = translations[lang] || translations.id;
    var text = dict[key];
    if (text === undefined) {
      text = translations.id[key] !== undefined ? translations.id[key] : key;
    }
    if (vars) {
      Object.keys(vars).forEach(function (k) {
        text = text.replace(new RegExp('\\{' + k + '\\}', 'g'), String(vars[k]));
      });
    }
    return text;
  }

  function updateSwitcherUI() {
    var lang = getLang();
    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      var btnLang = btn.getAttribute('data-lang');
      if (btnLang === lang) {
        btn.classList.add('active');
        btn.setAttribute('aria-pressed', 'true');
      } else {
        btn.classList.remove('active');
        btn.setAttribute('aria-pressed', 'false');
      }
    });
  }

  function applyTranslations() {
    var lang = getLang();
    document.documentElement.lang = lang;

    var titleKey = document.body.getAttribute('data-title-key');
    if (titleKey) {
      document.title = t(titleKey);
    }

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      el.textContent = t(key);
    });

    document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-html');
      el.innerHTML = t(key);
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-placeholder');
      el.setAttribute('placeholder', t(key));
    });

    updateSwitcherUI();
  }

  function setLang(lang) {
    var normalized = lang === 'en' ? 'en' : 'id';
    localStorage.setItem(STORAGE_KEY, normalized);
    applyTranslations();
    listeners.forEach(function (fn) {
      try {
        fn(normalized);
      } catch (e) {
        console.error(e);
      }
    });
  }

  function onChange(fn) {
    if (typeof fn === 'function') {
      listeners.push(fn);
    }
  }

  function initSwitcher() {
    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        setLang(btn.getAttribute('data-lang'));
      });
    });
    applyTranslations();
  }

  window.WST_I18N = {
    getLang: getLang,
    setLang: setLang,
    t: t,
    applyTranslations: applyTranslations,
    onChange: onChange,
    initSwitcher: initSwitcher
  };
})();
