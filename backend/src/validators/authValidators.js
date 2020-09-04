const { body } = require('express-validator');
exports.login = [body('email').isEmail(), body('password').notEmpty()];
exports.register = [body('name').notEmpty(), body('email').isEmail(), body('password').isLength({ min: 8 }), body('role').optional().isIn(['Admin', 'Pharmacist', 'Cashier', 'Inventory Manager'])];
