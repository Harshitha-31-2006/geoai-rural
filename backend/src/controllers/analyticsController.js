const Complaint = require('../models/Complaint');

// GET /api/analytics/categories
const getCategoryAnalytics = async (req, res) => {
  try {
    const { district } = req.query;
    const match = {};
    if (district) match.district = { $regex: district, $options: 'i' };

    const data = await Complaint.aggregate([
      { $match: match },
      { $group: { _id: '$category', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
    ]);
    res.json({ success: true, data: data.map((d) => ({ category: d._id || 'Unknown', count: d.count })) });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch category analytics.' });
  }
};

// GET /api/analytics/districts
const getDistrictAnalytics = async (req, res) => {
  try {
    const { category, status } = req.query;
    const match = {};
    if (category) match.category = category;
    if (status) match.status = status;

    const data = await Complaint.aggregate([
      { $match: match },
      { $group: { _id: '$district', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 20 },
    ]);
    res.json({ success: true, data: data.map((d) => ({ district: d._id || 'Unknown', count: d.count })) });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch district analytics.' });
  }
};

// GET /api/analytics/trends
const getTrendAnalytics = async (req, res) => {
  try {
    const { months = 12 } = req.query;
    const startDate = new Date();
    startDate.setMonth(startDate.getMonth() - parseInt(months));

    const data = await Complaint.aggregate([
      { $match: { createdAt: { $gte: startDate } } },
      {
        $group: {
          _id: { year: { $year: '$createdAt' }, month: { $month: '$createdAt' } },
          count: { $sum: 1 },
          pending: { $sum: { $cond: [{ $eq: ['$status', 'Pending'] }, 1, 0] } },
          inProgress: { $sum: { $cond: [{ $eq: ['$status', 'In Progress'] }, 1, 0] } },
          resolved: { $sum: { $cond: [{ $eq: ['$status', 'Resolved'] }, 1, 0] } },
        },
      },
      { $sort: { '_id.year': 1, '_id.month': 1 } },
    ]);

    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const formatted = data.map((m) => ({
      month: `${monthNames[m._id.month - 1]} ${m._id.year}`,
      total: m.count,
      pending: m.pending,
      inProgress: m.inProgress,
      resolved: m.resolved,
    }));

    res.json({ success: true, data: formatted });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch trend analytics.' });
  }
};

module.exports = { getCategoryAnalytics, getDistrictAnalytics, getTrendAnalytics };
