const requireCitizen = (req, res, next) => {
  if (!req.user || req.user.role !== 'citizen') {
    return res.status(403).json({
      success: false,
      message: 'Access denied. Citizen access required.',
    });
  }
  next();
};

const requireGovernment = (req, res, next) => {
  if (!req.user || req.user.role !== 'government') {
    return res.status(403).json({
      success: false,
      message: 'Access denied. Government officer access required.',
    });
  }
  next();
};

const requireAny = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({
      success: false,
      message: 'Authentication required.',
    });
  }
  next();
};

module.exports = { requireCitizen, requireGovernment, requireAny };
