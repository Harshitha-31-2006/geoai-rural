const mongoose = require('mongoose');

const ComplaintSchema = new mongoose.Schema({
  complaintId: {
    type: String,
    unique: true,
  },
  citizenId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  citizenName: {
    type: String,
    trim: true,
  },
  category: {
    type: String,
    enum: ['Water Supply', 'Road Problems', 'Sanitation & Drainage', 'Electricity', 'Healthcare', 'Education', 'Public Issues', 'Other'],
    required: [true, 'Category is required'],
  },
  customCategory: {
    type: String,
    trim: true,
  },
  description: {
    type: String,
    required: [true, 'Description is required'],
    minlength: [20, 'Description must be at least 20 characters'],
  },
  state: {
    type: String,
    default: 'Andhra Pradesh',
  },
  district: {
    type: String,
    required: [true, 'District is required'],
    trim: true,
  },
  mandal: {
    type: String,
    trim: true,
  },
  city: {
    type: String,
    trim: true,
  },
  village: {
    type: String,
    trim: true,
  },
  area: {
    type: String,
    trim: true,
  },
  pinCode: {
    type: String,
    trim: true,
    match: [/^\d{6}$/, 'PIN code must be 6 digits'],
  },
  latitude: {
    type: Number,
  },
  longitude: {
    type: Number,
  },
  geocodeStatus: {
    type: String,
    enum: ['pending', 'success', 'failed'],
    default: 'pending',
  },
  date: {
    type: Date,
    default: Date.now,
  },
  time: {
    type: String,
  },
  status: {
    type: String,
    enum: ['Pending', 'In Progress', 'Resolved'],
    default: 'Pending',
  },
  officerNotes: {
    type: String,
    trim: true,
  },
  assignedTeam: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'GovernmentTeam',
  },
  lastUpdatedAt: {
    type: Date,
  },
  lastUpdatedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  },
  resolvedAt: {
    type: Date,
  },
  likes: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
  ],
  likeCount: {
    type: Number,
    default: 0,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  aiInsight: {
    problemIdentified: { type: String, trim: true },
    analysis: { type: String, trim: true },
    recommendedSolution: { type: String, trim: true },
    immediateAction: { type: String, trim: true },
    suggestedDepartment: { type: String, trim: true },
    priority: { type: String, default: 'Medium' },
    estimatedResolution: { type: String, trim: true },
    possibleCauses: [{ type: String }],
    resolutionSteps: [{ type: String }],
    affectedLocation: { type: String },
    isAIGenerated: { type: Boolean, default: false },
    generatedAt: { type: Date, default: Date.now },
  },
});

// Auto-generate complaintId before saving
ComplaintSchema.pre('save', function (next) {
  if (!this.complaintId) {
    const timestamp = Date.now().toString(36).toUpperCase();
    const random = Math.random().toString(36).substring(2, 6).toUpperCase();
    this.complaintId = `CMP-${timestamp}-${random}`;
  }
  next();
});

// Index for common queries
ComplaintSchema.index({ status: 1, district: 1, category: 1, createdAt: -1 });
ComplaintSchema.index({ citizenId: 1 });
ComplaintSchema.index({ geocodeStatus: 1, latitude: 1, longitude: 1 });

module.exports = mongoose.model('Complaint', ComplaintSchema);
