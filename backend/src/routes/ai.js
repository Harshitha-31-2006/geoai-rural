const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth.js');
const { requireGovernment } = require('../middleware/roleCheck.js');
const { getComplaintInsight, getCategoryInsights, askAIQuestion } = require('../controllers/aiController.js');

router.post('/complaint-insight', auth, requireGovernment, getComplaintInsight);
router.get('/insights', auth, requireGovernment, getCategoryInsights);
router.post('/ask', auth, requireGovernment, askAIQuestion);

module.exports = router;
