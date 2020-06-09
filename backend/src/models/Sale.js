const mongoose = require('mongoose');

const saleItemSchema = new mongoose.Schema(
  {
    medicine: { type: mongoose.Schema.Types.ObjectId, ref: 'Medicine', required: true },
    name: String,
    barcode: String,
    quantity: { type: Number, required: true, min: 1 },
    unitPrice: { type: Number, required: true },
    discount: { type: Number, default: 0 },
    subtotal: { type: Number, required: true },
  },
  { _id: false }
);
const saleSchema = new mongoose.Schema(
  {
    invoiceNumber: { type: String, required: true, unique: true, index: true },
    branch: { type: String, default: 'main', index: true },
    cashier: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    customerName: String,
    items: [saleItemSchema],
    subtotal: Number,
    tax: Number,
    discount: Number,
    total: Number,
    paymentMethod: { type: String, enum: ['cash', 'card', 'mobile', 'insurance'], default: 'cash' },
    status: { type: String, enum: ['draft', 'paid', 'void'], default: 'paid', index: true },
  },
  { timestamps: true }
);
saleSchema.index({ createdAt: -1, branch: 1 });
module.exports = mongoose.model('Sale', saleSchema);
