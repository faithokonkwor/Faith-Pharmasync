const mongoose = require('mongoose');
const PDFDocument = require('pdfkit');
const QRCode = require('qrcode');
const fs = require('fs');
const path = require('path');
const Medicine = require('../models/Medicine');
const Sale = require('../models/Sale');
const Invoice = require('../models/Invoice');
const InventoryLog = require('../models/InventoryLog');
const ApiError = require('../utils/apiError');
const { emitInventory, emitToAdmins } = require('../sockets/socket');

const createInvoicePdf = async (sale) => {
  const dir = path.join(process.cwd(), 'uploads', 'invoices');
  fs.mkdirSync(dir, { recursive: true });
  const pdfPath = path.join(dir, `${sale.invoiceNumber}.pdf`);
  const doc = new PDFDocument();
  doc.pipe(fs.createWriteStream(pdfPath));
  doc.fontSize(20).text('Pharmasync Invoice');
  doc.text(`Invoice: ${sale.invoiceNumber}`);
  doc.text(`Total: $${sale.total.toFixed(2)}`);
  sale.items.forEach((item) => doc.text(`${item.name} x ${item.quantity} - $${item.subtotal.toFixed(2)}`));
  doc.end();
  const qrCode = await QRCode.toDataURL(sale.invoiceNumber);
  return { pdfPath, qrCode };
};

const createSale = async ({ items, cashier, customerName, discount = 0, paymentMethod, branch = 'main' }) => {
  const session = await mongoose.startSession();
  let savedSale;
  await session.withTransaction(async () => {
    const medicineIds = items.map((i) => i.medicine);
    const medicines = await Medicine.find({ _id: { $in: medicineIds } }).session(session);
    const byId = new Map(medicines.map((m) => [m._id.toString(), m]));
    const saleItems = [];
    let subtotal = 0;
    for (const item of items) {
      const med = byId.get(item.medicine);
      if (!med) throw new ApiError(404, 'Medicine not found in sale item');
      if (med.quantity < item.quantity) throw new ApiError(400, `Insufficient stock for ${med.name}`);
      const itemSubtotal = med.sellingPrice * item.quantity - (item.discount || 0);
      subtotal += itemSubtotal;
      const before = med.quantity;
      med.quantity -= item.quantity;
      await med.save({ session });
      await InventoryLog.create([{ medicine: med._id, user: cashier, branch: med.branch, type: 'sale', quantityBefore: before, quantityAfter: med.quantity, delta: -item.quantity, reference: 'POS sale' }], { session });
      saleItems.push({ medicine: med._id, name: med.name, barcode: med.barcode, quantity: item.quantity, unitPrice: med.sellingPrice, discount: item.discount || 0, subtotal: itemSubtotal });
      emitInventory(med.branch, { medicineId: med._id, quantity: med.quantity });
    }
    const tax = subtotal * Number(process.env.TAX_RATE || 0.07);
    const total = subtotal + tax - Number(discount);
    const invoiceNumber = `INV-${Date.now()}`;
    [savedSale] = await Sale.create([{ invoiceNumber, cashier, customerName, items: saleItems, subtotal, tax, discount, total, paymentMethod, branch }], { session });
  });
  session.endSession();
  const invoiceMeta = await createInvoicePdf(savedSale);
  await Invoice.create({ sale: savedSale._id, invoiceNumber: savedSale.invoiceNumber, ...invoiceMeta });
  emitToAdmins('sale:new', savedSale);
  return savedSale;
};

module.exports = { createSale };
