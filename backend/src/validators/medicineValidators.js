const { body } = require('express-validator');
exports.create = [
  body('name').notEmpty(), body('genericName').notEmpty(), body('barcode').notEmpty(), body('category').notEmpty(), body('batchNumber').notEmpty(), body('supplier').isMongoId(),
  body('quantity').isNumeric(), body('unitPrice').isNumeric(), body('sellingPrice').isNumeric(), body('expiryDate').isISO8601(), body('manufactureDate').isISO8601(), body('dosage').notEmpty(), body('storageInformation').notEmpty(),
];
