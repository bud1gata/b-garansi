const express = require('express');

const router = express.Router();

router.get('/', (req, res) => {
  res.render('pages/dashboard', {
    title: 'My Assets - Warranty & Service Tracker',
    pageScript: '/js/dashboard.js',
  });
});

router.get('/login', (req, res) => {
  res.render('pages/login', {
    title: 'Login - Warranty & Service Tracker',
    pageScript: '/js/login.js',
  });
});

router.get('/register', (req, res) => {
  res.render('pages/register', {
    title: 'Create an Account - Warranty & Service Tracker',
    pageScript: '/js/register.js',
  });
});

router.get('/items/new', (req, res) => {
  res.render('pages/item-new', {
    title: 'Add New Asset - Warranty & Service Tracker',
    pageScript: '/js/item-new.js',
  });
});

router.get('/items/:id', (req, res) => {
  res.render('pages/item-detail', {
    title: 'Asset Detail - Warranty & Service Tracker',
    itemId: req.params.id,
    pageScript: '/js/item-detail.js',
  });
});

router.get('/items/:id/edit', (req, res) => {
  res.render('pages/item-edit', {
    title: 'Edit Asset - Warranty & Service Tracker',
    itemId: req.params.id,
    pageScript: '/js/item-edit.js',
  });
});

router.get('/admin', (req, res) => {
  res.render('pages/admin', {
    title: 'Admin Panel - Warranty & Service Tracker',
    pageScript: '/js/admin.js',
  });
});

module.exports = router;
