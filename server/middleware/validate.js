/**
 * Request validation middleware.
 * Validates that required body fields are present.
 *
 * Usage: validate('email', 'name')
 */
export const validateBody = (...fields) => (req, res, next) => {
  const missing = fields.filter((f) => !req.body[f]);
  if (missing.length > 0) {
    return res.status(400).json({
      success: false,
      error: `Missing required fields: ${missing.join(', ')}`,
    });
  }
  next();
};

/**
 * Validates that required query params are present.
 *
 * Usage: validateQuery('section')
 */
export const validateQuery = (...fields) => (req, res, next) => {
  const missing = fields.filter((f) => !req.query[f]);
  if (missing.length > 0) {
    return res.status(400).json({
      success: false,
      error: `Missing required query parameters: ${missing.join(', ')}`,
    });
  }
  next();
};

/**
 * Validates that required URL params are present.
 */
export const validateParams = (...fields) => (req, res, next) => {
  const missing = fields.filter((f) => !req.params[f]);
  if (missing.length > 0) {
    return res.status(400).json({
      success: false,
      error: `Missing required parameters: ${missing.join(', ')}`,
    });
  }
  next();
};
