const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    jobId: { type: String, required: true },
    title: { type: String, required: true },
    company: { type: String, required: true },
    location: { type: String, default: 'Remote' },
    description: { type: String, required: true },
    source: { type: String, default: 'simulated-linkedin' },
    matchScore: { type: Number, default: 0 },
    expectedSalary: { type: String, default: '' },
    status: { type: String, enum: ['saved', 'applied', 'archived'], default: 'saved' }
  },
  { timestamps: true }
);

jobSchema.index({ user: 1, jobId: 1 }, { unique: true });

module.exports = mongoose.model('Job', jobSchema);
