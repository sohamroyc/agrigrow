const Post = require('../models/Post');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

// In-memory posts (fallback when MongoDB is offline)
const memPosts = [
  {
    _id: 'mock1',
    author: { name: 'Suresh Patil', profileImage: '', location: { state: 'Maharashtra' } },
    text: 'Is this wheat rust? Seeing orange spots on my crop. Should I spray something?',
    imageUrl: 'https://images.unsplash.com/photo-1598132915720-3376e3cc7fa7?auto=format&fit=crop&w=800&q=80',
    likes: ['a', 'b', 'c', 'd'],
    comments: [{ author: { name: 'AgriHelper' }, text: 'Yes, looks like leaf rust. Spray Propiconazole immediately!' }],
    aiTags: ['Disease Alert'],
    aiInsight: 'Image analysis suggests Leaf Rust (Puccinia triticina). Recommend Propiconazole 25 EC at 200ml/acre.',
    createdAt: new Date(Date.now() - 3600000 * 2).toISOString(),
  },
  {
    _id: 'mock2', 
    author: { name: 'Kamla Devi', profileImage: '', location: { state: 'Uttar Pradesh' } },
    text: 'PM-KISAN installment received today! Very happy. Applied through the app — so easy.',
    imageUrl: null,
    likes: ['a', 'b', 'c', 'd', 'e', 'f'],
    comments: [],
    aiTags: ['Government Scheme'],
    aiInsight: null,
    createdAt: new Date(Date.now() - 3600000 * 5).toISOString(),
  },
];

const isDBConnected = () => {
  try {
    const mongoose = require('mongoose');
    return mongoose.connection.readyState === 1;
  } catch { return false; }
};

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = path.join(__dirname, '../../uploads/community');
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    cb(null, dir);
  },
  filename: (req, file, cb) => cb(null, `${Date.now()}-${file.originalname.replace(/\s/g, '_')}`),
});
const upload = multer({ storage, limits: { fileSize: 5 * 1024 * 1024 } }).single('image');

// Simple AI tag generator
const generateAITags = (text) => {
  const tags = [];
  const lower = text.toLowerCase();
  if (/disease|blast|rust|blight|wilt|spot/.test(lower)) tags.push('Disease Alert');
  if (/water|irrigation|rain|flood/.test(lower)) tags.push('Irrigation');
  if (/fertilizer|urea|npk|nutrient/.test(lower)) tags.push('Fertilizer');
  if (/price|market|msp|sell/.test(lower)) tags.push('Market Price');
  if (/weather|forecast|heat|cold/.test(lower)) tags.push('Weather');
  if (/government|scheme|subsidy|kisan/.test(lower)) tags.push('Government Scheme');
  return tags.length > 0 ? tags : ['General'];
};

// GET /api/community/feed
const getFeed = async (req, res) => {
  try {
    if (isDBConnected()) {
      const page = parseInt(req.query.page) || 1;
      const limit = 10;
      const posts = await Post.find()
        .populate('author', 'name profileImage location')
        .populate('comments.author', 'name profileImage')
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit);
      return res.json({ success: true, posts, page });
    }
    // In-memory fallback
    res.json({ success: true, posts: memPosts, page: 1 });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// POST /api/community/post
const createPost = async (req, res) => {
  upload(req, res, async (err) => {
    if (err) return res.status(400).json({ success: false, message: err.message });

    try {
      const { text } = req.body;
      if (!text && !req.file) return res.status(400).json({ success: false, message: 'Post must have text or image' });

      const aiTags = text ? generateAITags(text) : ['Photo'];
      const imageUrl = req.file ? `/uploads/community/${req.file.filename}` : null;

      if (isDBConnected()) {
        const post = await Post.create({ author: req.user._id, text, imageUrl, aiTags });
        await post.populate('author', 'name profileImage location');
        return res.status(201).json({ success: true, post });
      }

      // In-memory fallback
      const post = {
        _id: `post_${Date.now()}`,
        author: { name: req.user.name || 'You', profileImage: '', location: { state: '' } },
        text, imageUrl, likes: [], comments: [], aiTags,
        createdAt: new Date().toISOString(),
      };
      memPosts.unshift(post);
      res.status(201).json({ success: true, post });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  });
};

// POST /api/community/post/:id/like
const likePost = async (req, res) => {
  try {
    if (isDBConnected()) {
      const post = await Post.findById(req.params.id);
      if (!post) return res.status(404).json({ success: false, message: 'Post not found' });
      const idx = post.likes.indexOf(req.user._id);
      if (idx === -1) post.likes.push(req.user._id);
      else post.likes.splice(idx, 1);
      await post.save();
      return res.json({ success: true, likes: post.likes.length, liked: idx === -1 });
    }
    // In-memory
    const post = memPosts.find(p => p._id === req.params.id);
    if (!post) return res.status(404).json({ success: false, message: 'Post not found' });
    const uid = req.user._id || req.user.id;
    const idx = post.likes.indexOf(uid);
    if (idx === -1) post.likes.push(uid);
    else post.likes.splice(idx, 1);
    res.json({ success: true, likes: post.likes.length, liked: idx === -1 });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// POST /api/community/post/:id/comment
const addComment = async (req, res) => {
  try {
    const { text } = req.body;
    if (isDBConnected()) {
      const post = await Post.findById(req.params.id);
      if (!post) return res.status(404).json({ success: false, message: 'Post not found' });
      post.comments.push({ author: req.user._id, text });
      await post.save();
      await post.populate('comments.author', 'name profileImage');
      return res.status(201).json({ success: true, comment: post.comments[post.comments.length - 1] });
    }
    // In-memory
    const post = memPosts.find(p => p._id === req.params.id);
    if (!post) return res.status(404).json({ success: false, message: 'Post not found' });
    const comment = { author: { name: req.user.name || 'You' }, text, createdAt: new Date().toISOString() };
    post.comments.push(comment);
    res.status(201).json({ success: true, comment });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = { getFeed, createPost, likePost, addComment };
