const User = require('../models/User');
const jwt = require('jsonwebtoken');

const sendTokenResponse = (user, statusCode, res) => {
  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
    expiresIn: '30d',
  });

  res.status(statusCode).json({
    success: true,
    token,
    user: {
      id: user._id,
      username: user.username,
      email: user.email,
      role: user.role,
      isApproved: user.isApproved,
    }
  });
};

// @desc      Register user
// @route     POST /api/auth/register
// @access    Public
exports.register = async (req, res) => {
  try {
    const { username, email, password } = req.body;
    const normalizedEmail = (email || '').toLowerCase().trim();

    // Automatically make admin@wst.com the admin user and approve them
    const role = normalizedEmail === 'admin@wst.com' ? 'admin' : 'user';
    const isApproved = normalizedEmail === 'admin@wst.com';

    const user = await User.create({
      username,
      email: normalizedEmail,
      password,
      role,
      isApproved
    });

    if (user.isApproved) {
      sendTokenResponse(user, 201, res);
    } else {
      res.status(201).json({
        success: true,
        message: 'Registration successful! Your account is pending admin approval before you can log in.'
      });
    }
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
};

// @desc      Login user
// @route     POST /api/auth/login
// @access    Public
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ success: false, error: 'Please provide an email and password' });
    }

    const user = await User.findOne({ email: email.toLowerCase().trim() }).select('+password');

    if (!user) {
      return res.status(401).json({ success: false, error: 'Invalid credentials' });
    }

    const isMatch = await user.matchPassword(password);

    if (!isMatch) {
      return res.status(401).json({ success: false, error: 'Invalid credentials' });
    }

    if (!user.isApproved) {
      return res.status(403).json({ success: false, error: 'Your account is pending approval by the administrator.' });
    }

    sendTokenResponse(user, 200, res);
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
};

// @desc      Get current logged in user
// @route     GET /api/auth/me
// @access    Private
exports.getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    res.status(200).json({
      success: true,
      data: user
    });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
};

// @desc      Change password for logged in user
// @route     PUT /api/auth/change-password
// @access    Private
exports.changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;

    if (!currentPassword || !newPassword) {
      return res.status(400).json({
        success: false,
        error: 'Please provide your current password and a new password'
      });
    }

    if (String(newPassword).length < 6) {
      return res.status(400).json({
        success: false,
        error: 'New password must be at least 6 characters'
      });
    }

    const user = await User.findById(req.user.id).select('+password');
    if (!user) {
      return res.status(404).json({ success: false, error: 'User not found' });
    }

    const isMatch = await user.matchPassword(currentPassword);
    if (!isMatch) {
      return res.status(401).json({ success: false, error: 'Current password is incorrect' });
    }

    user.password = newPassword;
    await user.save();

    res.status(200).json({
      success: true,
      message: 'Password updated successfully'
    });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
};
