const User = require('../models/User');
const asyncHandler = require('../utils/asyncHandler');
exports.list = asyncHandler(async (_req, res) => res.json(await User.find().select('-password').sort('name')));
exports.update = asyncHandler(async (req, res) => res.json(await User.findByIdAndUpdate(req.params.id, req.body, { new: true }).select('-password')));
