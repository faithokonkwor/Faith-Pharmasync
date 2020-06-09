const mongoose = require('mongoose');
const invoiceSchema = new mongoose.Schema(
  {
    sale: { type: mongoose.Schema.Types.ObjectId, ref: 'Sale', required: true, unique: true },
    invoiceNumber: { type: String, required: true, unique: true },
    pdfPath: String,
    qrCode: String,
    printedAt: Date,
    emailedAt: Date,
  },
  { timestamps: true }
);
module.exports = mongoose.model('Invoice', invoiceSchema);
