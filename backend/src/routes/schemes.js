const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const auth = require('../middleware/auth.js');
const { requireGovernment } = require('../middleware/roleCheck.js');
const { getSchemes, getSchemeById, createScheme, updateScheme, deleteScheme, checkEligibility } = require('../controllers/schemeController.js');
const User = require('../models/User.js');

// Optional authentication middleware for citizen assessment
const optionalAuth = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith('Bearer ')) {
      const token = authHeader.split(' ')[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'fallback_secret');
      const user = await User.findById(decoded.id).select('-passwordHash');
      if (user && user.isActive) {
        req.user = user;
      }
    }
  } catch (err) {
    // Non-blocking: continue without authenticated user context
  }
  next();
};

// Public / Citizen routes
router.get('/', getSchemes);
router.get('/:id', getSchemeById);
router.post('/check-eligibility', optionalAuth, checkEligibility);

// Government officer administrative routes
router.post('/', auth, requireGovernment, createScheme);
router.put('/:id', auth, requireGovernment, updateScheme);
router.delete('/:id', auth, requireGovernment, deleteScheme);

module.exports = router;
