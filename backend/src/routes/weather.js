const router = require('express').Router();
const { getWeather } = require('../controllers/weatherController');

router.get('/:lat/:lon', getWeather);
router.get('/demo', (req, res) => res.redirect('/api/weather/20.5937/78.9629'));

module.exports = router;
