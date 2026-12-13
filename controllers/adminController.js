const fs = require('fs');
const path = require('path');
const User = require('../models/User');
const Item = require('../models/Item');
const Service = require('../models/Service');

// @desc      Get all standard users
// @route     GET /api/admin/users
// @access    Private/Admin
exports.getUsers = async (req, res) => {
  try {
    const users = await User.find({ role: 'user' }).select('-password').sort('-createdAt');
    res.status(200).json({
      success: true,
      count: users.length,
      data: users
    });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Server error' });
  }
};

// @desc      Approve a user
// @route     PUT /api/admin/users/:id/approve
// @access    Private/Admin
exports.approveUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ success: false, error: 'User not found' });
    }

    user.isApproved = true;
    await user.save();

    res.status(200).json({
      success: true,
      data: user
    });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Server error' });
  }
};

// @desc      Delete a user and their items/services/receipts
// @route     DELETE /api/admin/users/:id
// @access    Private/Admin
exports.deleteUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ success: false, error: 'User not found' });
    }

    if (user.role === 'admin' || user._id.toString() === req.user.id) {
      return res.status(400).json({ success: false, error: 'Cannot delete an admin user' });
    }

    const items = await Item.find({ user: user._id });
    const itemIds = items.map(item => item._id);

    if (itemIds.length > 0) {
      await Service.deleteMany({ item: { $in: itemIds } });
    }

    // Remove uploaded receipt files for deleted user's items
    for (const item of items) {
      if (item.receiptImage && item.receiptImage.startsWith('/uploads/')) {
        const filename = path.basename(item.receiptImage);
        const filePath = path.join(__dirname, '../uploads', filename);
        fs.unlink(filePath, () => {});
      }
    }

    await Item.deleteMany({ user: user._id });
    await user.deleteOne();

    res.status(200).json({
      success: true,
      data: {}
    });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Server error' });
  }
};
