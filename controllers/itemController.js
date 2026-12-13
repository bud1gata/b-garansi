const Item = require('../models/Item');
const Service = require('../models/Service');

// @desc      Get all items for logged in user
// @route     GET /api/items
// @access    Private
exports.getItems = async (req, res) => {
  try {
    const items = await Item.find({ user: req.user.id }).sort('-createdAt');
    res.status(200).json({ success: true, count: items.length, data: items });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
};

// @desc      Get single item
// @route     GET /api/items/:id
// @access    Private
exports.getItem = async (req, res) => {
  try {
    const item = await Item.findOne({ _id: req.params.id, user: req.user.id }).populate({
      path: 'services',
      options: { sort: { date: -1 } }
    });

    if (!item) {
      return res.status(404).json({ success: false, error: 'Item not found' });
    }

    res.status(200).json({ success: true, data: item });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
};

// @desc      Create new item
// @route     POST /api/items
// @access    Private
exports.createItem = async (req, res) => {
  try {
    const itemData = {
      user: req.user.id,
      name: req.body.name,
      brand: req.body.brand,
      category: req.body.category,
      purchaseDate: req.body.purchaseDate,
      warrantyDurationMonths: req.body.warrantyDurationMonths,
    };

    if (req.file) {
      itemData.receiptImage = `/uploads/${req.file.filename}`;
    }

    const item = await Item.create(itemData);
    res.status(201).json({ success: true, data: item });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
};

// @desc      Update item
// @route     PUT /api/items/:id
// @access    Private
exports.updateItem = async (req, res) => {
  try {
    let item = await Item.findById(req.params.id);

    if (!item) {
      return res.status(404).json({ success: false, error: 'Item not found' });
    }

    if (item.user.toString() !== req.user.id) {
      return res.status(401).json({ success: false, error: 'Not authorized to update this item' });
    }

    const updateData = {
      name: req.body.name,
      brand: req.body.brand,
      category: req.body.category,
      purchaseDate: req.body.purchaseDate,
      warrantyDurationMonths: req.body.warrantyDurationMonths,
    };

    if (req.file) {
      updateData.receiptImage = `/uploads/${req.file.filename}`;
    }

    item = await Item.findByIdAndUpdate(req.params.id, updateData, {
      new: true,
      runValidators: true
    });

    res.status(200).json({ success: true, data: item });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
};

// @desc      Delete item
// @route     DELETE /api/items/:id
// @access    Private
exports.deleteItem = async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);

    if (!item) {
      return res.status(404).json({ success: false, error: 'Item not found' });
    }

    if (item.user.toString() !== req.user.id) {
      return res.status(401).json({ success: false, error: 'Not authorized to delete this item' });
    }

    await Service.deleteMany({ item: item._id });
    await item.deleteOne();
    res.status(200).json({ success: true, data: {} });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
};
