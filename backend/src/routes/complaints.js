const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth.js');
const { requireCitizen, requireGovernment } = require('../middleware/roleCheck.js');
const {
  createComplaint, getAllComplaints, getMyComplaints,
  getComplaintById, updateComplaintStatus, likeComplaint,
} = require('../controllers/complaintController.js');
const { addReply, getReplies } = require('../controllers/replyController.js');

router.post('/', auth, createComplaint);
router.get('/', auth, requireGovernment, getAllComplaints);
router.get('/my', auth, getMyComplaints);
router.get('/:id', auth, getComplaintById);
router.patch('/:id/status', auth, requireGovernment, updateComplaintStatus);
router.patch('/:id/like', auth, likeComplaint);
router.post('/:id/replies', auth, addReply);
router.get('/:id/replies', auth, getReplies);

module.exports = router;
