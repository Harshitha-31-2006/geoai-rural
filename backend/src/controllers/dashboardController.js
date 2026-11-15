const Complaint = require('../models/Complaint');
const GovernmentTeam = require('../models/GovernmentTeam');

// GET /api/dashboard/government
const getGovernmentDashboard = async (req, res) => {
  try {
    const [total, pending, inProgress, resolved] = await Promise.all([
      Complaint.countDocuments(),
      Complaint.countDocuments({ status: 'Pending' }),
      Complaint.countDocuments({ status: 'In Progress' }),
      Complaint.countDocuments({ status: 'Resolved' }),
    ]);

    // Category statistics
    const categoryStats = await Complaint.aggregate([
      { $group: { _id: '$category', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
    ]);

    // District statistics
    const districtStats = await Complaint.aggregate([
      { $group: { _id: '$district', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 15 },
    ]);

    // Recent complaints
    const recentComplaints = await Complaint.find()
      .sort({ createdAt: -1 })
      .limit(10)
      .select('complaintId category description district mandal village date time status createdAt');

    // Monthly trends (last 6 months)
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

    const monthlyTrends = await Complaint.aggregate([
      { $match: { createdAt: { $gte: sixMonthsAgo } } },
      {
        $group: {
          _id: { year: { $year: '$createdAt' }, month: { $month: '$createdAt' } },
          count: { $sum: 1 },
        },
      },
      { $sort: { '_id.year': 1, '_id.month': 1 } },
    ]);

    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const formattedTrends = monthlyTrends.map((m) => ({
      month: `${monthNames[m._id.month - 1]} ${m._id.year}`,
      count: m.count,
    }));

    res.json({
      success: true,
      stats: { total, pending, inProgress, resolved },
      categoryStats: categoryStats.map((c) => ({ category: c._id, count: c.count })),
      districtStats: districtStats.map((d) => ({ district: d._id, count: d.count })),
      recentComplaints,
      monthlyTrends: formattedTrends,
    });
  } catch (error) {
    console.error('Government dashboard error:', error);
    res.status(500).json({ success: false, message: 'Failed to load dashboard.' });
  }
};

// GET /api/dashboard/citizen
const getCitizenDashboard = async (req, res) => {
  try {
    const citizenId = req.user._id;
    const [total, pending, inProgress, resolved] = await Promise.all([
      Complaint.countDocuments({ citizenId }),
      Complaint.countDocuments({ citizenId, status: 'Pending' }),
      Complaint.countDocuments({ citizenId, status: 'In Progress' }),
      Complaint.countDocuments({ citizenId, status: 'Resolved' }),
    ]);

    const recentComplaints = await Complaint.find({ citizenId })
      .sort({ createdAt: -1 })
      .limit(5)
      .select('complaintId category description district mandal village date time status createdAt');

    res.json({
      success: true,
      myCounts: { total, pending, inProgress, resolved },
      recentComplaints,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to load dashboard.' });
  }
};

// GET /api/dashboard/stats (public)
const getPlatformStats = async (req, res) => {
  try {
    const [totalComplaints, pendingComplaints, resolvedComplaints, governmentTeams] = await Promise.all([
      Complaint.countDocuments(),
      Complaint.countDocuments({ status: 'Pending' }),
      Complaint.countDocuments({ status: 'Resolved' }),
      GovernmentTeam.countDocuments({ status: 'Active' }),
    ]);

    // Count unique villages
    const villagesResult = await Complaint.aggregate([
      { $match: { village: { $ne: '' } } },
      { $group: { _id: '$village' } },
      { $count: 'total' },
    ]);
    const villagesCovered = villagesResult[0]?.total || 0;

    res.json({
      success: true,
      stats: {
        totalComplaints,
        pendingComplaints,
        resolvedComplaints,
        villagesCovered,
        governmentTeams,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch stats.' });
  }
};

module.exports = { getGovernmentDashboard, getCitizenDashboard, getPlatformStats };
