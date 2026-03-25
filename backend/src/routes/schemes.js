const router = require('express').Router();
const { getSchemes, checkEligibility } = require('../controllers/schemesController');
const { protect } = require('../middleware/auth');

router.get('/', getSchemes);
router.post('/check-eligibility', protect, checkEligibility);

module.exports = router;
