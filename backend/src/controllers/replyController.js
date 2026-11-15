const Reply = require('../models/Reply');
const Complaint = require('../models/Complaint');

// POST /api/complaints/:id/replies
const addReply = async (req, res) => {
  try {
    const { message } = req.body;
    if (!message || message.trim().length === 0) {
      return res.status(400).json({ success: false, message: 'Reply message is required.' });
    }

    const complaint = await Complaint.findById(req.params.id);
    if (!complaint) return res.status(404).json({ success: false, message: 'Complaint not found.' });

    // Citizens can only reply to their own complaints
    if (req.user.role === 'citizen' && complaint.citizenId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Access denied.' });
    }

    const reply = await Reply.create({
      complaintId: complaint._id,
      userId: req.user._id,
      userName: req.user.name,
      userRole: req.user.role,
      message: message.trim(),
    });

    res.status(201).json({ success: true, message: 'Reply posted.', reply });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to post reply.' });
  }
};

// GET /api/complaints/:id/replies
const getReplies = async (req, res) => {
  try {
    const complaint = await Complaint.findById(req.params.id);
    if (!complaint) return res.status(404).json({ success: false, message: 'Complaint not found.' });

    const replies = await Reply.find({ complaintId: complaint._id }).sort({ createdAt: 1 });
    res.json({ success: true, replies });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch replies.' });
  }
};

module.exports = { addReply, getReplies };
