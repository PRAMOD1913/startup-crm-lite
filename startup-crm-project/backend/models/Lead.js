import mongoose from 'mongoose';

/**
 * @typedef {Object} ILead
 * @property {string} name - The lead's full name.
 * @property {string} company - The company the lead works for.
 * @property {string} email - The lead's email address.
 * @property {string} [phone] - The lead's phone number.
 * @property {string} status - The current status of the lead in the pipeline.
 * @property {string} source - How the lead was acquired.
 * @property {string} [notes] - Additional notes about the lead.
 * @property {mongoose.Types.ObjectId} owner - The user who owns this lead.
 * @property {Date} createdAt - The date the lead was created.
 * @property {Date} updatedAt - The date the lead was last updated.
 * @property {number} age - The number of days since the lead was created.
 */

const leadSchema = new mongoose.Schema(
  {
    /**
     * The lead's full name.
     */
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      minLength: [2, 'Name must be at least 2 characters long'],
      maxLength: [100, 'Name cannot exceed 100 characters'],
    },
    /**
     * The company the lead works for.
     */
    company: {
      type: String,
      required: [true, 'Company name is required'],
      trim: true,
    },
    /**
     * The lead's email address.
     */
    email: {
      type: String,
      required: [true, 'Email is required'],
      trim: true,
      validate: {
        validator: function (v) {
          return /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(v);
        },
        message: 'Email must be a valid email address',
      },
    },
    /**
     * The lead's phone number.
     */
    phone: {
      type: String,
      trim: true,
    },
    /**
     * The current status of the lead in the pipeline.
     */
    status: {
      type: String,
      enum: {
        values: ['New', 'Contacted', 'Meeting Scheduled', 'Proposal Sent', 'Won', 'Lost'],
        message: '{VALUE} is not a valid status',
      },
      default: 'New',
    },
    /**
     * How the lead was acquired.
     */
    source: {
      type: String,
      enum: {
        values: ['Website', 'Referral', 'LinkedIn', 'Cold Call', 'Email Campaign', 'Other'],
        message: '{VALUE} is not a valid source',
      },
      default: 'Website',
    },
    /**
     * Additional notes about the lead.
     */
    notes: {
      type: String,
      maxLength: [1000, 'Notes cannot exceed 1000 characters'],
    },
    /**
     * The user who owns this lead.
     */
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Owner is required'],
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// Virtual field for age in days
leadSchema.virtual('age').get(function () {
  if (!this.createdAt) return 0;
  const now = new Date();
  const diffTime = Math.abs(now - this.createdAt);
  return Math.floor(diffTime / (1000 * 60 * 60 * 24));
});

// Indexes
leadSchema.index({ owner: 1, createdAt: -1 });
leadSchema.index({ owner: 1, status: 1 });
leadSchema.index({ owner: 1, source: 1 });
leadSchema.index({ email: 1 });

const Lead = mongoose.model('Lead', leadSchema);

export { leadSchema };
export default Lead;
