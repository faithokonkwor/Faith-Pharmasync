const Supplier = require('../models/Supplier');
const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/apiError');
exports.list = asyncHandler(async (_req, res) => res.json(await Supplier.find().sort('companyName')));
exports.create = asyncHandler(async (req, res) => res.status(201).json(await Supplier.create(req.body)));
exports.update = asyncHandler(async (req, res) => {
  const supplier = await Supplier.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  if (!supplier) throw new ApiError(404, 'Supplier not found');
  res.json(supplier);
});
exports.remove = asyncHandler(async (req, res) => { await Supplier.findByIdAndDelete(req.params.id); res.json({ message: 'Supplier deleted' }); });
