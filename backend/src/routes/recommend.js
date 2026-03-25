const router = require('express').Router();
const { getRecommendation } = require('../controllers/recommendController');
const { protect } = require('../middleware/auth');

router.post('/', protect, getRecommendation);

module.exports = router;
