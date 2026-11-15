const mongoose = require('mongoose');

const GovernmentTeamSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Team name is required'],
    trim: true,
  },
  department: {
    type: String,
    required: [true, 'Department is required'],
    trim: true,
  },
  district: {
    type: String,
    required: [true, 'District is required'],
    trim: true,
  },
  area: {
    type: String,
    trim: true,
  },
  officer: {
    type: String,
    trim: true,
  },
  contact: {
    type: String,
    trim: true,
  },
  email: {
    type: String,
    trim: true,
    lowercase: true,
  },
  status: {
    type: String,
    enum: ['Active', 'Inactive'],
    default: 'Active',
  },
  assignedComplaintsCount: {
    type: Number,
    default: 0,
  },
  resolvedComplaintsCount: {
    type: Number,
    default: 0,
  },
  isDemoData: {
    type: Boolean,
    default: false,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('GovernmentTeam', GovernmentTeamSchema);
