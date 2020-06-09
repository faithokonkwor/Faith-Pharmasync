const mongoose = require('mongoose');
const inventoryLogSchema = new mongoose.Schema(
  {
    medicine: { type: mongoose.Schema.Types.ObjectId, ref: 'Medicine', required: true, index: true },
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    branch: { type: String, default: 'main', index: true },
    type: { type: String, enum: ['purchase', 'sale', 'adjustment', 'return', 'expired'], required: true, index: true },
    quantityBefore: Number,
    quantityAfter: Number,
    delta: Number,
    reason: String,
    reference: String,
  },
  { timestamps: true }
);
module.exports = mongoose.model('InventoryLog', inventoryLogSchema);
