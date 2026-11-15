const mongoose = require('mongoose');

/**
 * Scheme Model — supports multilingual display fields.
 * Each localizable field can be stored as:
 *   - A plain string (legacy English-only)
 *   - An object { en: "...", te: "...", hi: "..." }
 *
 * The "category" field uses a fixed English enum key for backend filtering logic,
 * with translations handled on the frontend via the i18n system.
 */

const LocalizedStringSchema = {
  type: mongoose.Schema.Types.Mixed,
};

const SchemeSchema = new mongoose.Schema({
  name: {
    ...LocalizedStringSchema,
    required: [true, 'Scheme name is required'],
  },
  description: LocalizedStringSchema,
  category: {
    type: String,
    enum: [
      'Agriculture',
      'Education',
      'Health',
      'Healthcare',
      'Housing',
      'Employment and Unemployment Assistance',
      'Employment',
      'Social Welfare',
      'Women Empowerment',
      'Financial Assistance',
      'Rural Development',
      'Pension',
      'Skill Development',
      'Transport and Travel Assistance',
      'Other'
    ],
    default: 'Other',
  },
  schemeType: {
    type: String,
    enum: ['Central', 'State'],
    default: 'State',
    index: true,
  },
  state: {
    type: String,
    default: 'Andhra Pradesh',
  },
  eligibilityRules: {
    minAge: { type: Number },
    maxAge: { type: Number },
    gender: { type: String, enum: ['any', 'male', 'female'], default: 'any' },
    occupation: [{ type: String }],
    incomeLimit: { type: Number },
    educationLevel: { type: String },
    districts: [{ type: String }],
    beneficiaryCategory: [{ type: String }],
    studentStatus: { type: String, enum: ['any', 'student', 'non-student'], default: 'any' },
    employmentStatus: { type: String, enum: ['any', 'employed', 'unemployed', 'self-employed'], default: 'any' },
    otherCriteria: LocalizedStringSchema,
  },
  benefits: LocalizedStringSchema,
  benefitsDetails: {
    intendedFor: String,
    benefitAmount: String,
    deliveryMode: String,
    rejectionReasons: [String],
    nextSteps: [String],
  },
  documents: {
    type: mongoose.Schema.Types.Mixed,
    // Stored as { en: [...], te: [...], hi: [...] } OR legacy flat array
  },
  documentsList: [
    {
      name: { type: String, required: true },
      isOptional: { type: Boolean, default: false },
      condition: { type: String, default: '' },
    }
  ],
  howToApply: {
    mode: { type: String, enum: ['Online', 'Offline', 'Both'], default: 'Online' },
    portalUrl: { type: String, default: '' },
    office: { type: String, default: '' },
    steps: [{ type: String }],
    trackingInfo: { type: String, default: '' },
    helpContact: { type: String, default: '' },
  },
  applicationInfo: LocalizedStringSchema,
  officialSource: {
    type: String,
    trim: true,
  },
  verificationStatus: {
    type: String,
    enum: ['Verified', 'Verification Required'],
    default: 'Verified',
  },
  lastVerified: {
    type: String,
    default: 'October 2026',
  },
  active: {
    type: Boolean,
    default: true,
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

module.exports = mongoose.model('Scheme', SchemeSchema);
