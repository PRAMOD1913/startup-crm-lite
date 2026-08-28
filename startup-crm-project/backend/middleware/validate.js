import { validationResult } from 'express-validator';

/**
 * Middleware to run express-validator checks and format errors
 * @param {Array} validations - Array of express-validator validation chains
 */
export const validate = (validations) => {
  return async (req, res, next) => {
    // Run all validations
    await Promise.all(validations.map((validation) => validation.run(req)));

    const errors = validationResult(req);
    
    // If no errors, proceed to next middleware/controller
    if (errors.isEmpty()) {
      return next();
    }

    // Format errors: [{ field, message }]
    const formattedErrors = errors.array().map((err) => ({
      field: err.path || err.param,
      message: err.msg,
    }));

    // If errors exist: return 400
    return res.status(400).json({
      success: false,
      errors: formattedErrors,
    });
  };
};
