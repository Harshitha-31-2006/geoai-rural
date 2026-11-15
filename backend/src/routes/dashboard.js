const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth.js');
const { requireCitizen, requireGovernment } = require('../middleware/roleCheck.js');
const { getGovernmentDashboard, getCitizenDashboard, getPlatformStats } = require('../controllers/dashboardController.js');

router.get('/government', auth, requireGovernment, getGovernmentDashboard);
router.get('/citizen', auth, requireCitizen, getCitizenDashboard);
router.get('/stats', getPlatformStats);

module.exports = router;
