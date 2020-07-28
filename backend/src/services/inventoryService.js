const Medicine = require('../models/Medicine');
const InventoryLog = require('../models/InventoryLog');
const ApiError = require('../utils/apiError');
const { emitInventory } = require('../sockets/socket');
const { createNotification } = require('./notificationService');

const adjustStock = async ({ medicineId, delta, type, reason, reference, user }) => {
  const medicine = await Medicine.findById(medicineId);
  if (!medicine) throw new ApiError(404, 'Medicine not found');
  const before = medicine.quantity;
  const after = before + Number(delta);
  if (after < 0) throw new ApiError(400, `Insufficient stock for ${medicine.name}`);
  medicine.quantity = after;
  await medicine.save();
  const log = await InventoryLog.create({ medicine: medicine._id, user, branch: medicine.branch, type, quantityBefore: before, quantityAfter: after, delta, reason, reference });
  emitInventory(medicine.branch, { medicineId: medicine._id, quantity: after, log });
  if (after <= medicine.reorderLevel) {
    await createNotification({ title: 'Low stock alert', message: `${medicine.name} has ${after} units left`, type: 'low_stock', metadata: { medicine: medicine._id } });
  }
  return { medicine, log };
};

const getAlerts = async () => {
  const now = new Date();
  const near = new Date(Date.now() + 1000 * 60 * 60 * 24 * 60);
  const [lowStock, expired, nearExpiry] = await Promise.all([
    Medicine.find({ $expr: { $lte: ['$quantity', '$reorderLevel'] }, isActive: true }).limit(50),
    Medicine.find({ expiryDate: { $lt: now }, isActive: true }).limit(50),
    Medicine.find({ expiryDate: { $gte: now, $lte: near }, isActive: true }).limit(50),
  ]);
  return { lowStock, expired, nearExpiry };
};

module.exports = { adjustStock, getAlerts };
