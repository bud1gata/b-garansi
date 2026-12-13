const express = require('express');

const router = express.Router();

router.get('/', (req, res) => {
  res.render('pages/dashboard', {
    title: 'Aset Saya - Pelacak Garansi',
    titleKey: 'title.dashboard',
    pageScript: '/js/dashboard.js',
  });
});

router.get('/login', (req, res) => {
  res.render('pages/login', {
    title: 'Masuk - Pelacak Garansi',
    titleKey: 'title.login',
    pageScript: '/js/login.js',
  });
});

router.get('/register', (req, res) => {
  res.render('pages/register', {
    title: 'Buat Akun - Pelacak Garansi',
    titleKey: 'title.register',
    pageScript: '/js/register.js',
  });
});

router.get('/items/new', (req, res) => {
  res.render('pages/item-new', {
    title: 'Tambah Aset Baru - Pelacak Garansi',
    titleKey: 'title.itemNew',
    pageScript: '/js/item-new.js',
  });
});

router.get('/items/:id', (req, res) => {
  res.render('pages/item-detail', {
    title: 'Detail Aset - Pelacak Garansi',
    titleKey: 'title.itemDetail',
    itemId: req.params.id,
    pageScript: '/js/item-detail.js',
  });
});

router.get('/items/:id/edit', (req, res) => {
  res.render('pages/item-edit', {
    title: 'Ubah Aset - Pelacak Garansi',
    titleKey: 'title.itemEdit',
    itemId: req.params.id,
    pageScript: '/js/item-edit.js',
  });
});

router.get('/admin', (req, res) => {
  res.render('pages/admin', {
    title: 'Panel Admin - Pelacak Garansi',
    titleKey: 'title.admin',
    pageScript: '/js/admin.js',
  });
});

router.get('/change-password', (req, res) => {
  res.render('pages/change-password', {
    title: 'Ubah Kata Sandi - Pelacak Garansi',
    titleKey: 'title.changePassword',
    pageScript: '/js/change-password.js',
  });
});

module.exports = router;
