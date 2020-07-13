const InventoryLog = require('../models/InventoryLog');
const asyncHandler = require('../utils/asyncHandler');
const { adjustStock, getAlerts } = require('../services/inventoryService');

exports.adjust = asyncHandler(async (req, res) => {
  const result = await adjustStock({ ...req.body, user: req.user._id, type: 'adjustment' });
  res.json(result);
});
exports.alerts = asyncHandler(async (_req, res) => res.json(await getAlerts()));
exports.logs = asyncHandler(async (req, res) => {
  const logs = await InventoryLog.find(req.query.medicine ? { medicine: req.query.medicine } : {}).populate('medicine', 'name barcode').populate('user', 'name').sort('-createdAt').limit(200);
  res.json(logs);
});
