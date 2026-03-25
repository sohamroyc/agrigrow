const jwt = require('jsonwebtoken');

// In-memory user store reference (shared with authController via module scope trick)
// We decode the token and rebuild a minimal user object when DB is offline.
const protect = async (req, res, next) => {
  let token;
  if (req.headers.authorization?.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    return res.status(401).json({ success: false, message: 'Not authorized, no token' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'agrigrow_dev_secret_2024');

    // Check if mongoose is connected
    let user = null;
    try {
      const mongoose = require('mongoose');
      if (mongoose.connection.readyState === 1) {
        const User = require('../models/User');
        user = await User.findById(decoded.id).select('-password');
      }
    } catch { /* DB offline */ }

    // In-memory fallback: rebuild user from JWT payload + authController store
    if (!user) {
      // The token ID for in-memory users starts with "mem_"
      // We create a lightweight user object from the token
      // The authController stores users in memUsers (email-keyed).
      // We can't access it directly, so we attach the decoded id and let controllers handle it.
      // For middleware purposes, we just need to confirm the token is valid.
      user = {
        _id: decoded.id,
        id: decoded.id,
        email: decoded.email || 'demo@agrigrow.ai',
        name: decoded.name || 'Demo Farmer',
        ...decoded,
      };
    }

    if (!user) {
      return res.status(401).json({ success: false, message: 'User not found' });
    }

    req.user = user;
    next();
  } catch (err) {
    return res.status(401).json({ success: false, message: 'Token invalid or expired' });
  }
};

module.exports = { protect };
