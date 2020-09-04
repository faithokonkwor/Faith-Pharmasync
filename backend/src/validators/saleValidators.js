const { body } = require('express-validator');
exports.create = [body('items').isArray({ min: 1 }), body('items.*.medicine').isMongoId(), body('items.*.quantity').isInt({ min: 1 }), body('discount').optional().isNumeric()];
