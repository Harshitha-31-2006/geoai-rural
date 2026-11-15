const GovernmentTeam = require('../models/GovernmentTeam');

// GET /api/government-teams
const getTeams = async (req, res) => {
  try {
    const { district, status } = req.query;
    const filter = {};
    if (district) filter.district = { $regex: district, $options: 'i' };
    if (status) filter.status = status;
    const teams = await GovernmentTeam.find(filter).sort({ createdAt: -1 });
    res.json({ success: true, teams, total: teams.length });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch teams.' });
  }
};

// POST /api/government-teams (government)
const createTeam = async (req, res) => {
  try {
    const team = await GovernmentTeam.create(req.body);
    res.status(201).json({ success: true, message: 'Team created.', team });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to create team.' });
  }
};

// GET /api/government-teams/:id
const getTeamById = async (req, res) => {
  try {
    const team = await GovernmentTeam.findById(req.params.id);
    if (!team) return res.status(404).json({ success: false, message: 'Team not found.' });
    res.json({ success: true, team });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch team.' });
  }
};

// PUT /api/government-teams/:id (government)
const updateTeam = async (req, res) => {
  try {
    const team = await GovernmentTeam.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!team) return res.status(404).json({ success: false, message: 'Team not found.' });
    res.json({ success: true, message: 'Team updated.', team });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to update team.' });
  }
};

module.exports = { getTeams, createTeam, getTeamById, updateTeam };
