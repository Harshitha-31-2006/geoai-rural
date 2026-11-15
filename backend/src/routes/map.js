const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth.js');
const { requireGovernment } = require('../middleware/roleCheck.js');
const { getMapComplaints, getDistrictComplaints } = require('../controllers/mapController.js');

router.get('/complaints', auth, requireGovernment, getMapComplaints);
router.get('/district/:district', auth, requireGovernment, getDistrictComplaints);

module.exports = router;
