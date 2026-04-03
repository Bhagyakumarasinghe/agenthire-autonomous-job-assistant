const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    job: { type: mongoose.Schema.Types.ObjectId, ref: 'Job', required: true },
    title: { type: String, required: true },
    company: { type: String, required: true },
    status: {
      type: String,
      enum: ['draft', 'ready', 'applied', 'follow-up-sent', 'rejected', 'accepted'],
      default: 'draft'
    },
    coverLetter: { type: String, default: '' },
    followUpEmail: { type: String, default: '' },
    expectedSalary: { type: String, default: '' },
    notes: { type: String, default: '' },
    appliedAt: { type: Date }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Application', applicationSchema);
