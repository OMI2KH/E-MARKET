// backend/src/middlewares/validation.middleware.js
const { validationResult } = require('express-validator');

/**
 * @param {Array} validations - Array of express-validator rules
 * Usage: router.post('/route', validationMiddleware([body('email').isEmail()]), controller)
 */
module.exports = (validations) => [
  ...validations,
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        status: 'fail',
        errors: errors.array().map(err => ({
          field: err.param,
          message: err.msg
        }))
      });
    }
    next();
  }
];
