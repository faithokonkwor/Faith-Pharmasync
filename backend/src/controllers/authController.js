const jwt = require('jsonwebtoken');
const User = require('../models/User');
const ApiError = require('../utils/apiError');
const asyncHandler = require('../utils/asyncHandler');

const signToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '1d' });
const publicUser = (user) => ({ id: user._id, name: user.name, email: user.email, role: user.role, permissions: user.permissions });

exports.register = asyncHandler(async (req, res) => {
  const user = await User.create(req.body);
  res.status(201).json({ token: signToken(user._id), user: publicUser(user) });
});
exports.login = asyncHandler(async (req, res) => {
  const user = await User.findOne({ email: req.body.email }).select('+password');
  if (!user || !(await user.matchPassword(req.body.password))) throw new ApiError(401, 'Invalid credentials');
  user.lastLogin = new Date();
  await user.save();
  res.json({ token: signToken(user._id), user: publicUser(user) });
});
exports.me = asyncHandler(async (req, res) => res.json({ user: publicUser(req.user) }));
exports.logout = (_req, res) => res.json({ message: 'Logged out. Remove token on client.' });
