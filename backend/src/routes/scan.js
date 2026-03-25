const router = require('express').Router();
const { analyzeImage, getHistory } = require('../controllers/scanController');
const { protect } = require('../middleware/auth');

router.post('/analyze', protect, analyzeImage);
router.get('/history', protect, getHistory);

module.exports = router;
