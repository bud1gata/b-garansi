const express = require('express');
const { getUsers, approveUser, deleteUser } = require('../controllers/adminController');
const { protect } = require('../middleware/auth');
const { adminAuth } = require('../middleware/adminAuth');

const router = express.Router();

router.use(protect);
router.use(adminAuth);

router.route('/users')
  .get(getUsers);

router.route('/users/:id/approve')
  .put(approveUser);

router.route('/users/:id')
  .delete(deleteUser);

module.exports = router;
