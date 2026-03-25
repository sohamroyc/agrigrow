const router = require('express').Router();
const { getFeed, createPost, likePost, addComment } = require('../controllers/communityController');
const { protect } = require('../middleware/auth');

router.get('/feed', getFeed);
router.post('/post', protect, createPost);
router.post('/post/:id/like', protect, likePost);
router.post('/post/:id/comment', protect, addComment);

module.exports = router;
