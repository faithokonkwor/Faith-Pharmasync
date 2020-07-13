const Sale = require('../models/Sale');
const asyncHandler = require('../utils/asyncHandler');
const { createSale } = require('../services/saleService');
exports.create = asyncHandler(async (req, res) => res.status(201).json(await createSale({ ...req.body, cashier: req.user._id })));
exports.history = asyncHandler(async (req, res) => {
  const { from, to } = req.query;
  const createdAt = {};
  if (from) createdAt.$gte = new Date(from);
  if (to) createdAt.$lte = new Date(to);
  res.json(await Sale.find(Object.keys(createdAt).length ? { createdAt } : {}).populate('cashier', 'name').sort('-createdAt').limit(300));
});
exports.daily = asyncHandler(async (_req, res) => {
  const start = new Date(); start.setHours(0,0,0,0);
  res.json(await Sale.find({ createdAt: { $gte: start }, status: 'paid' }).sort('-createdAt'));
});
