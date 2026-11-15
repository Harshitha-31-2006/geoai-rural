const Complaint = require('../models/Complaint');

// GET /api/map/complaints
const getMapComplaints = async (req, res) => {
  try {
    const { district, status, category } = req.query;
    const filter = { geocodeStatus: 'success' };
    if (district) filter.district = { $regex: district, $options: 'i' };
    if (status && status !== 'All') filter.status = status;
    if (category) filter.category = category;

    const complaints = await Complaint.find(filter)
      .select('complaintId category status latitude longitude district mandal city village area description date time createdAt resolvedAt officerNotes likeCount pinCode')
      .sort({ createdAt: -1 })
      .limit(500);

    res.json({ success: true, complaints, total: complaints.length });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch map data.' });
  }
};

// GET /api/map/district/:district
const getDistrictComplaints = async (req, res) => {
  try {
    const { district } = req.params;
    const complaints = await Complaint.find({ district: { $regex: district, $options: 'i' } })
      .select('complaintId category status latitude longitude district mandal village area description date time createdAt')
      .sort({ createdAt: -1 });

    res.json({ success: true, complaints, total: complaints.length, district });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch district complaints.' });
  }
};

module.exports = { getMapComplaints, getDistrictComplaints };
