const mongoose = require('mongoose');
const notificationSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    message: { type: String, required: true },
    type: { type: String, enum: ['low_stock', 'expiry', 'sale', 'system'], index: true },
    recipientRole: { type: String, default: 'Admin' },
    isRead: { type: Boolean, default: false, index: true },
    metadata: Object,
  },
  { timestamps: true }
);
module.exports = mongoose.model('Notification', notificationSchema);
