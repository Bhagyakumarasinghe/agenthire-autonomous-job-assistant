const mongoose = require('mongoose');

const cvSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    fileName: { type: String, required: true },
    fileType: { type: String, required: true },
    filePath: { type: String, required: true },
    rawText: { type: String, default: '' },
    analysis: {
      summary: { type: String, default: '' },
      skills: [{ type: String }],
      experience: [{ type: String }],
      strengths: [{ type: String }],
      keywords: [{ type: String }]
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('CV', cvSchema);
