const mongoose = require('mongoose');

const medicineSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, index: 'text' },
    genericName: { type: String, required: true, trim: true, index: 'text' },
    barcode: { type: String, required: true, unique: true, index: true },
    category: { type: String, required: true, index: true },
    batchNumber: { type: String, required: true, index: true },
    supplier: { type: mongoose.Schema.Types.ObjectId, ref: 'Supplier', required: true, index: true },
    branch: { type: String, default: 'main', index: true },
    quantity: { type: Number, required: true, min: 0, index: true },
    reorderLevel: { type: Number, default: 10 },
    unitPrice: { type: Number, required: true, min: 0 },
    sellingPrice: { type: Number, required: true, min: 0 },
    expiryDate: { type: Date, required: true, index: true },
    manufactureDate: { type: Date, required: true },
    dosage: { type: String, required: true },
    storageInformation: { type: String, required: true },
    prescriptionRequired: { type: Boolean, default: false },
    imageUrl: String,
    qrCodeUrl: String,
    isActive: { type: Boolean, default: true, index: true },
  },
  { timestamps: true }
);
medicineSchema.index({ name: 'text', genericName: 'text', barcode: 'text' });
module.exports = mongoose.model('Medicine', medicineSchema);
