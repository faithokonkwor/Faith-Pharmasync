const { validationResult } = require('express-validator');
const ApiError = require('../utils/apiError');

module.exports = (req, _res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) throw new ApiError(422, 'Validation failed', errors.array());
  next();
};
