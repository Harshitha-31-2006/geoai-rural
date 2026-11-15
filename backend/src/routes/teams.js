const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth.js');
const { requireGovernment } = require('../middleware/roleCheck.js');
const { getTeams, createTeam, getTeamById, updateTeam } = require('../controllers/teamController.js');

router.get('/', auth, getTeams);
router.post('/', auth, requireGovernment, createTeam);
router.get('/:id', auth, getTeamById);
router.put('/:id', auth, requireGovernment, updateTeam);

module.exports = router;
