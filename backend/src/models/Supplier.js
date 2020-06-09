const mongoose = require('mongoose');

const supplierSchema = new mongoose.Schema(
  {
    companyName: { type: String, required: true, trim: true, index: true },
    contactPerson: { type: String, required: true, trim: true },
    phone: { type: String, required: true },
    email: { type: String, lowercase: true },
    address: { type: String, required: true },
    paymentBalance: { type: Number, default: 0 },
    purchaseHistory: [{ invoiceNo: String, amount: Number, paidAt: Date }],
  },
  { timestamps: true }
);
module.exports = mongoose.model('Supplier', supplierSchema);
