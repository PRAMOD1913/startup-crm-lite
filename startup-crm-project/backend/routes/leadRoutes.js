import express from 'express';
import { body } from 'express-validator';
import { protect } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import {
  getLeads,
  createLead,
  getLeadById,
  updateLead,
  updateLeadStatus,
  deleteLead,
  getLeadStats,
  getMonthlyStats,
  searchLeads
} from '../controllers/leadController.js';

const router = express.Router();

const validStatuses = ['New', 'Contacted', 'Meeting Scheduled', 'Proposal Sent', 'Won', 'Lost'];
const validSources = ['Website', 'Referral', 'LinkedIn', 'Cold Call', 'Email Campaign', 'Other'];

// Define validation rules for creating/updating a lead
const leadValidation = [
  body('name').notEmpty().withMessage('Name is required').isLength({ min: 2 }).withMessage('Name must be at least 2 characters'),
  body('company').notEmpty().withMessage('Company is required'),
  body('email').isEmail().withMessage('Must be a valid email format'),
  body('status').optional().isIn(validStatuses).withMessage('Status must be one of the valid values'),
  body('source').optional().isIn(validSources).withMessage('Source must be one of the valid values')
];

// Apply protect middleware to ALL routes in this file
router.use(protect);

// Wire up endpoints as requested
router.get('/stats', getLeadStats);
router.get('/monthly-stats', getMonthlyStats);
router.get('/search', searchLeads);

router.route('/')
  .get(getLeads)
  .post(validate(leadValidation), createLead);

router.route('/:id')
  .get(getLeadById)
  .put(validate(leadValidation), updateLead)
  .delete(deleteLead);

router.patch('/:id/status', updateLeadStatus);

export default router;
