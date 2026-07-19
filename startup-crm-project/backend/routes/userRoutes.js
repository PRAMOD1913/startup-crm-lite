import express from 'express';
import { body } from 'express-validator';
import { getProfile, updateProfile, changePassword } from '../controllers/userController.js';
import { protect } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';

const router = express.Router();

// Protect all user routes
router.use(protect);

// Validation rules for changing password
const passwordValidation = [
  body('currentPassword')
    .notEmpty().withMessage('Current password is required'),
  body('newPassword')
    .notEmpty().withMessage('New password is required')
    .isLength({ min: 8 }).withMessage('New password must be at least 8 characters long')
    .matches(/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/)
    .withMessage('New password must contain at least one uppercase letter, one lowercase letter, and one number'),
];

const updateProfileValidation = [
  body('phoneNumber')
    .optional()
    .trim()
];

router.get('/profile', getProfile);
router.put('/profile', validate(updateProfileValidation), updateProfile);
router.put('/change-password', validate(passwordValidation), changePassword);

export default router;
