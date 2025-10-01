const { body, validationResult } = require('express-validator');

// Common validation rules
const emailValidation = body('email')
  .isEmail()
  .withMessage('Please provide a valid email address')
  .normalizeEmail()
  .custom((email) => {
    const allowedDomain = process.env.ALLOWED_EMAIL_DOMAIN || 'swin.edu.au';
    if (!email.endsWith(`@${allowedDomain}`)) {
      throw new Error(`Please use your ${allowedDomain} email address`);
    }
    return true;
  });

const passwordValidation = body('password')
  .isLength({ min: 8 })
  .withMessage('Password must be at least 8 characters long')
  .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/)
  .withMessage('Password must contain at least one uppercase letter, one lowercase letter, and one number');

const firstNameValidation = body('firstName')
  .trim()
  .isLength({ min: 1, max: 50 })
  .withMessage('First name is required and must be less than 50 characters')
  .matches(/^[a-zA-Z\s'-]+$/)
  .withMessage('First name can only contain letters, spaces, hyphens, and apostrophes');

const teamValidation = body('team')
  .isIn(['Data Engineering', 'Business Intelligence', 'Data Governance', 'Artificial Intelligence', 'Project Management'])
  .withMessage('Please select a valid team');

// Leave validation rules
const leaveTypeValidation = body('leaveType')
  .isIn(['Annual Leave', 'Sick Leave'])
  .withMessage('Leave type must be either "Annual Leave" or "Sick Leave"');

const startDateValidation = body('startDate')
  .isISO8601()
  .withMessage('Start date must be a valid date')
  .custom((startDate) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const start = new Date(startDate);

    if (start < today) {
      throw new Error('Start date cannot be in the past');
    }
    return true;
  });

const endDateValidation = body('endDate')
  .isISO8601()
  .withMessage('End date must be a valid date')
  .custom((endDate, { req }) => {
    const start = new Date(req.body.startDate);
    const end = new Date(endDate);

    if (end < start) {
      throw new Error('End date must be after start date');
    }
    return true;
  });

const durationValidation = body('duration')
  .isFloat({ min: 0.5 })
  .withMessage('Duration must be at least 0.5 days')
  .custom((duration) => {
    // Duration should be in increments of 0.5
    if (duration % 0.5 !== 0) {
      throw new Error('Duration must be in increments of 0.5 days');
    }
    return true;
  });

const reasonValidation = body('reason')
  .optional()
  .trim()
  .isLength({ max: 500 })
  .withMessage('Reason must be less than 500 characters');

// Validation middleware
const validateRequest = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      error: 'Validation failed',
      details: errors.array().map(error => ({
        field: error.param,
        message: error.msg,
        value: error.value
      }))
    });
  }

  next();
};

// Validation rule sets
const registerValidation = [
  emailValidation,
  passwordValidation,
  firstNameValidation,
  teamValidation,
  validateRequest
];

const loginValidation = [
  body('email').isEmail().withMessage('Please provide a valid email').normalizeEmail(),
  body('password').notEmpty().withMessage('Password is required'),
  validateRequest
];

const leaveValidation = [
  leaveTypeValidation,
  startDateValidation,
  endDateValidation,
  durationValidation,
  reasonValidation,
  validateRequest
];

const updateLeaveValidation = [
  leaveTypeValidation.optional(),
  body('startDate').optional().isISO8601().withMessage('Start date must be a valid date'),
  body('endDate').optional().isISO8601().withMessage('End date must be a valid date'),
  durationValidation.optional(),
  reasonValidation,
  validateRequest
];

module.exports = {
  registerValidation,
  loginValidation,
  leaveValidation,
  updateLeaveValidation,
  validateRequest
};