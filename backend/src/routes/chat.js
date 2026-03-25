const router = require('express').Router();
const { chatMessage, greet } = require('../controllers/chatController');
const { protect } = require('../middleware/auth');

router.get('/greet', greet);
router.post('/message', protect, chatMessage);

module.exports = router;
