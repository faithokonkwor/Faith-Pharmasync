const QRCode = require('qrcode');
const Medicine = require('../models/Medicine');
const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/apiError');
const { writeAudit } = require('../services/auditService');

exports.listMedicines = asyncHandler(async (req, res) => {
  const { search, category, expiry, page = 1, limit = 20, barcode } = req.query;
  const filter = { isActive: true };
  if (search) filter.$text = { $search: search };
  if (barcode) filter.barcode = barcode;
  if (category) filter.category = category;
  if (expiry === 'expired') filter.expiryDate = { $lt: new Date() };
  if (expiry === 'near') filter.expiryDate = { $gte: new Date(), $lte: new Date(Date.now() + 1000 * 60 * 60 * 24 * 60) };
  const skip = (Number(page) - 1) * Number(limit);
  const [items, total] = await Promise.all([Medicine.find(filter).populate('supplier', 'companyName').sort('-createdAt').skip(skip).limit(Number(limit)), Medicine.countDocuments(filter)]);
  res.json({ items, total, page: Number(page), pages: Math.ceil(total / Number(limit)) });
});
exports.createMedicine = asyncHandler(async (req, res) => {
  const payload = { ...req.body, imageUrl: req.file ? `/uploads/${req.file.filename}` : undefined };
  payload.qrCodeUrl = await QRCode.toDataURL(payload.barcode);
  const medicine = await Medicine.create(payload);
  await writeAudit(req, 'create', 'Medicine', medicine._id, null, medicine.toObject());
  res.status(201).json(medicine);
});
exports.getMedicine = asyncHandler(async (req, res) => {
  const medicine = await Medicine.findById(req.params.id).populate('supplier');
  if (!medicine) throw new ApiError(404, 'Medicine not found');
  res.json(medicine);
});
exports.updateMedicine = asyncHandler(async (req, res) => {
  const before = await Medicine.findById(req.params.id);
  if (!before) throw new ApiError(404, 'Medicine not found');
  const medicine = await Medicine.findByIdAndUpdate(req.params.id, { ...req.body, imageUrl: req.file ? `/uploads/${req.file.filename}` : before.imageUrl }, { new: true, runValidators: true });
  await writeAudit(req, 'update', 'Medicine', medicine._id, before.toObject(), medicine.toObject());
  res.json(medicine);
});
exports.deleteMedicine = asyncHandler(async (req, res) => {
  const medicine = await Medicine.findByIdAndUpdate(req.params.id, { isActive: false }, { new: true });
  if (!medicine) throw new ApiError(404, 'Medicine not found');
  await writeAudit(req, 'delete', 'Medicine', medicine._id, medicine.toObject(), { isActive: false });
  res.json({ message: 'Medicine deleted' });
});
