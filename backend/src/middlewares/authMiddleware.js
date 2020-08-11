const jwt = require('jsonwebtoken');
const User = require('../models/User');
const ApiError = require('../utils/apiError');
const asyncHandler = require('../utils/asyncHandler');

const protect = asyncHandler(async (req, _res, next) => {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.split(' ')[1] : null;
  if (!token) throw new ApiError(401, 'Authentication token is required');
  const decoded = jwt.verify(token, process.env.JWT_SECRET);
  const user = await User.findById(decoded.id).select('-password');
  if (!user || !user.isActive) throw new ApiError(401, 'User is not authorized');
  req.user = user;
  next();
});

const authorize = (...roles) => (req, _res, next) => {
  if (!roles.includes(req.user.role)) throw new ApiError(403, 'Insufficient permissions');
  next();
};

const requirePermission = (permission) => (req, _res, next) => {
  if (!req.user.permissions.includes(permission) && req.user.role !== 'Admin') {
    throw new ApiError(403, `Missing permission: ${permission}`);
  }
  next();
};

module.exports = { protect, authorize, requirePermission };
