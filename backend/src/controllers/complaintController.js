const Complaint = require('../models/Complaint');
const { geocodeLocation } = require('../services/geocodeService');
const { generateComplaintInsight } = require('../services/aiService');

// Async geocoding that updates complaint after creation
const geocodeAndUpdate = async (complaintId, village, mandal, district, pinCode) => {
  try {
    const coords = await geocodeLocation(village, mandal, district, 'Andhra Pradesh', pinCode);
    if (coords) {
      await Complaint.findOneAndUpdate(
        { complaintId },
        { latitude: coords.latitude, longitude: coords.longitude, geocodeStatus: 'success' }
      );
    } else {
      await Complaint.findOneAndUpdate({ complaintId }, { geocodeStatus: 'failed' });
    }
  } catch (err) {
    console.error('Geocoding update failed:', err.message);
    await Complaint.findOneAndUpdate({ complaintId }, { geocodeStatus: 'failed' });
  }
};

// POST /api/complaints
const createComplaint = async (req, res) => {
  try {
    const {
      category, customCategory, description, district, mandal, city,
      village, area, pinCode, date,
    } = req.body;

    if (!category) return res.status(400).json({ success: false, message: 'Category is required.' });
    if (!description || description.length < 20) {
      return res.status(400).json({ success: false, message: 'Description must be at least 20 characters.' });
    }
    if (!district) return res.status(400).json({ success: false, message: 'District is required.' });

    const now = new Date();
    const timeStr = now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true });

    const complaint = await Complaint.create({
      citizenId: req.user._id,
      citizenName: req.user.name,
      category,
      customCategory: category === 'Other' ? customCategory : undefined,
      description,
      state: 'Andhra Pradesh',
      district,
      mandal: mandal || '',
      city: city || '',
      village: village || '',
      area: area || '',
      pinCode: pinCode || '',
      date: date ? new Date(date) : now,
      time: timeStr,
      status: 'Pending',
    });

    // Trigger geocoding asynchronously (non-blocking)
    geocodeAndUpdate(complaint.complaintId, village, mandal, district, pinCode).catch(console.error);

    // Trigger AI insight generation asynchronously (non-blocking)
    generateComplaintInsight(complaint)
      .then(async (insight) => {
        if (insight) {
          await Complaint.findByIdAndUpdate(complaint._id, { aiInsight: insight });
        }
      })
      .catch((err) => console.error('Auto AI insight generation failed:', err.message));

    res.status(201).json({
      success: true,
      message: 'Complaint submitted successfully.',
      complaint: {
        id: complaint._id,
        complaintId: complaint.complaintId,
        category: complaint.category,
        status: complaint.status,
        district: complaint.district,
        createdAt: complaint.createdAt,
      },
    });
  } catch (error) {
    console.error('Create complaint error:', error);
    res.status(500).json({ success: false, message: 'Failed to submit complaint.' });
  }
};

// GET /api/complaints (government)
const getAllComplaints = async (req, res) => {
  try {
    const { status, category, district, search, page = 1, limit = 10 } = req.query;
    const filter = {};
    if (status && status !== 'All') filter.status = status;
    if (category) filter.category = category;
    if (district) filter.district = { $regex: district, $options: 'i' };
    if (search) {
      filter.$or = [
        { complaintId: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { district: { $regex: search, $options: 'i' } },
        { mandal: { $regex: search, $options: 'i' } },
        { village: { $regex: search, $options: 'i' } },
        { category: { $regex: search, $options: 'i' } },
      ];
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);
    const [complaints, total] = await Promise.all([
      Complaint.find(filter).sort({ createdAt: -1 }).skip(skip).limit(parseInt(limit)).populate('citizenId', 'name email mobile'),
      Complaint.countDocuments(filter),
    ]);

    res.json({
      success: true,
      complaints,
      pagination: { page: parseInt(page), limit: parseInt(limit), total, pages: Math.ceil(total / parseInt(limit)) },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch complaints.' });
  }
};

// GET /api/complaints/my (citizen)
const getMyComplaints = async (req, res) => {
  try {
    const { status } = req.query;
    const filter = { citizenId: req.user._id };
    if (status && status !== 'All') filter.status = status;

    const complaints = await Complaint.find(filter).sort({ createdAt: -1 });
    res.json({ success: true, complaints });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch your complaints.' });
  }
};

// GET /api/complaints/:id
const getComplaintById = async (req, res) => {
  try {
    const complaint = await Complaint.findById(req.params.id).populate('citizenId', 'name email mobile').populate('lastUpdatedBy', 'name role');
    if (!complaint) return res.status(404).json({ success: false, message: 'Complaint not found.' });

    // Citizens can only see their own complaints
    if (req.user.role === 'citizen' && complaint.citizenId._id.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Access denied.' });
    }

    res.json({ success: true, complaint });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch complaint.' });
  }
};

// PATCH /api/complaints/:id/status (government)
const updateComplaintStatus = async (req, res) => {
  try {
    const { status, officerNotes } = req.body;
    if (!status || !['Pending', 'In Progress', 'Resolved'].includes(status)) {
      return res.status(400).json({ success: false, message: 'Valid status is required.' });
    }

    const update = {
      status,
      officerNotes: officerNotes || '',
      lastUpdatedAt: new Date(),
      lastUpdatedBy: req.user._id,
    };
    if (status === 'Resolved') update.resolvedAt = new Date();

    const complaint = await Complaint.findByIdAndUpdate(req.params.id, update, { new: true });
    if (!complaint) return res.status(404).json({ success: false, message: 'Complaint not found.' });

    res.json({ success: true, message: `Complaint status updated to ${status}.`, complaint });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to update status.' });
  }
};

// PATCH /api/complaints/:id/like
const likeComplaint = async (req, res) => {
  try {
    const complaint = await Complaint.findById(req.params.id);
    if (!complaint) return res.status(404).json({ success: false, message: 'Complaint not found.' });

    const userId = req.user._id.toString();
    const liked = complaint.likes.map((l) => l.toString()).includes(userId);

    if (liked) {
      complaint.likes = complaint.likes.filter((l) => l.toString() !== userId);
    } else {
      complaint.likes.push(req.user._id);
    }
    complaint.likeCount = complaint.likes.length;
    await complaint.save();

    res.json({ success: true, liked: !liked, likeCount: complaint.likeCount });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to like complaint.' });
  }
};

module.exports = { createComplaint, getAllComplaints, getMyComplaints, getComplaintById, updateComplaintStatus, likeComplaint };
