const mongoose = require('mongoose');

const ReplySchema = new mongoose.Schema({
  complaintId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Complaint',
    required: true,
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  userName: {
    type: String,
    trim: true,
  },
  userRole: {
    type: String,
    enum: ['citizen', 'government'],
  },
  message: {
    type: String,
    required: [true, 'Reply message is required'],
    maxlength: [500, 'Reply cannot exceed 500 characters'],
    trim: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

ReplySchema.index({ complaintId: 1, createdAt: 1 });

module.exports = mongoose.model('Reply', ReplySchema);
