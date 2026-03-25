const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

// ─── In-memory store (used when MongoDB is offline) ─────────────────────────
const memUsers = new Map(); // email → user object

const generateToken = (user) =>
  jwt.sign(
    { id: user._id || user.id, email: user.email, name: user.name },
    process.env.JWT_SECRET || 'agrigrow_dev_secret_2024',
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
  );

// Check if mongoose is connected
const isDBConnected = () => {
  try {
    const mongoose = require('mongoose');
    return mongoose.connection.readyState === 1; // 1 = connected
  } catch {
    return false;
  }
};

// ─── REGISTER ────────────────────────────────────────────────────────────────
const register = async (req, res) => {
  try {
    const { name, email, password, phone, location, cropTypes, soilType, preferredLanguage } = req.body;

    if (!name || !email || !password)
      return res.status(400).json({ success: false, message: 'Name, email and password are required' });

    if (password.length < 6)
      return res.status(400).json({ success: false, message: 'Password must be at least 6 characters' });

    if (isDBConnected()) {
      // ── MongoDB path ──
      const User = require('../models/User');
      const exists = await User.findOne({ email });
      if (exists) return res.status(400).json({ success: false, message: 'Email already registered' });

      const user = await User.create({
        name, email, password, phone,
        location: location || {},
        cropTypes: cropTypes || [],
        soilType: soilType || 'Loamy',
        preferredLanguage: preferredLanguage || 'en',
      });
      const token = generateToken(user);
      return res.status(201).json({ success: true, token, user });

    } else {
      // ── In-memory fallback path ──
      if (memUsers.has(email))
        return res.status(400).json({ success: false, message: 'Email already registered' });

      const salt = await bcrypt.genSalt(10);
      const hashed = await bcrypt.hash(password, salt);
      const id = `mem_${Date.now()}`;
      const user = {
        _id: id, id,
        name, email, password: hashed, phone: phone || '',
        location: location || { state: '', district: '' },
        cropTypes: cropTypes || [],
        soilType: soilType || 'Loamy',
        preferredLanguage: preferredLanguage || 'en',
        farmSizeAcres: 0,
        createdAt: new Date().toISOString(),
      };
      memUsers.set(email, user);

      const safeUser = { ...user };
      delete safeUser.password;
      const token = generateToken({ _id: id, email, name });
      return res.status(201).json({ success: true, token, user: safeUser, note: 'Running in demo mode (no database)' });
    }
  } catch (err) {
    console.error('Register error:', err.message);
    res.status(500).json({ success: false, message: err.message });
  }
};

// ─── LOGIN ───────────────────────────────────────────────────────────────────
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password)
      return res.status(400).json({ success: false, message: 'Email and password are required' });

    if (isDBConnected()) {
      // ── MongoDB path ──
      const User = require('../models/User');
      const user = await User.findOne({ email });
      if (!user || !(await user.comparePassword(password)))
        return res.status(401).json({ success: false, message: 'Invalid email or password' });

      const token = generateToken(user);
      return res.json({ success: true, token, user });

    } else {
      // ── In-memory fallback path ──
      const user = memUsers.get(email);
      if (!user) {
        // Auto-register demo account on first login attempt if DB is offline and no account exists
        return res.status(401).json({ success: false, message: 'Account not found. Please register first.' });
      }

      const match = await bcrypt.compare(password, user.password);
      if (!match)
        return res.status(401).json({ success: false, message: 'Invalid email or password' });

      const safeUser = { ...user };
      delete safeUser.password;
      const token = generateToken({ _id: user._id, email: user.email, name: user.name });
      return res.json({ success: true, token, user: safeUser, note: 'Running in demo mode (no database)' });
    }
  } catch (err) {
    console.error('Login error:', err.message);
    res.status(500).json({ success: false, message: err.message });
  }
};

// ─── GET ME ──────────────────────────────────────────────────────────────────
const getMe = async (req, res) => {
  res.json({ success: true, user: req.user });
};

// ─── UPDATE PROFILE ──────────────────────────────────────────────────────────
const updateProfile = async (req, res) => {
  try {
    if (isDBConnected()) {
      const User = require('../models/User');
      const allowed = ['name', 'phone', 'location', 'cropTypes', 'soilType', 'farmSizeAcres', 'preferredLanguage'];
      const updates = {};
      allowed.forEach(k => { if (req.body[k] !== undefined) updates[k] = req.body[k]; });
      const user = await User.findByIdAndUpdate(req.user._id, updates, { new: true, runValidators: true });
      return res.json({ success: true, user });
    } else {
      // In-memory update
      const email = req.user.email;
      const existing = memUsers.get(email);
      if (!existing) return res.status(404).json({ success: false, message: 'User not found' });

      const allowed = ['name', 'phone', 'location', 'cropTypes', 'soilType', 'farmSizeAcres', 'preferredLanguage'];
      allowed.forEach(k => { if (req.body[k] !== undefined) existing[k] = req.body[k]; });
      memUsers.set(email, existing);

      const safeUser = { ...existing };
      delete safeUser.password;
      return res.json({ success: true, user: safeUser });
    }
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = { register, login, getMe, updateProfile };
