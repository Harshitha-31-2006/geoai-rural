const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth.js');
const { getCategoryAnalytics, getDistrictAnalytics, getTrendAnalytics } = require('../controllers/analyticsController.js');

router.get('/categories', auth, getCategoryAnalytics);
router.get('/districts', auth, getDistrictAnalytics);
router.get('/trends', auth, getTrendAnalytics);

module.exports = router;
