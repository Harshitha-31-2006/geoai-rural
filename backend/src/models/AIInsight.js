const mongoose = require('mongoose');

const AIInsightSchema = new mongoose.Schema({
  complaintId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Complaint',
  },
  complaintCode: {
    type: String,
    trim: true,
  },
  category: {
    type: String,
    required: true,
  },
  district: { type: String, trim: true },
  mandal: { type: String, trim: true },
  village: { type: String, trim: true },
  affectedLocation: { type: String, trim: true },

  // Key AI Analysis fields
  problemIdentified: { type: String, trim: true },
  analysis: { type: String, trim: true },
  recommendedSolution: { type: String, trim: true },
  immediateAction: { type: String, trim: true },
  suggestedDepartment: { type: String, trim: true },
  priority: { type: String, default: 'Medium' },
  estimatedResolution: { type: String, trim: true },
  possibleCauses: [{ type: String }],
  resolutionSteps: [{ type: String }],

  // Backward compatibility fields for legacy views
  problemSummary: { type: String, trim: true },
  recommendedAction: { type: String, trim: true },
  suggestedAction: { type: String, trim: true },
  pattern: { type: String, trim: true },
  recommendation: { type: String, trim: true },
  complaintCount: { type: Number, default: 1 },
  affectedAreas: [{ type: String }],

  // Supporting complaint data
  supportingData: {
    complaintId: String,
    category: String,
    description: String,
    citizenName: String,
    district: String,
    mandal: String,
    village: String,
    date: Date,
    status: String,
    coordinates: String,
  },

  isAIGenerated: { type: Boolean, default: false },
  aiModel: { type: String, default: 'GeoAI Rural Intelligence Engine' },
  generatedAt: { type: Date, default: Date.now },
});

AIInsightSchema.index({ complaintId: 1 });
AIInsightSchema.index({ category: 1, generatedAt: -1 });

module.exports = mongoose.model('AIInsight', AIInsightSchema);
