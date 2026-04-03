const fs = require('fs');
const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/ApiError');
const upload = require('../middleware/uploadMiddleware');
const { logInfo } = require('../utils/logger');
const CV = require('../models/CV');
const { extractTextFromFile, createCvRecord, updateCvAnalysis, getCvById } = require('../services/cvService');
const { analyzeCvText } = require('../agents/cvAnalyzerAgent');

const uploadCv = [
  upload.single('cv'),
  asyncHandler(async (req, res) => {
    if (!req.file) {
      throw new ApiError(400, 'Please upload a CV file');
    }

    const rawText = await extractTextFromFile(req.file);
    const cv = await createCvRecord({ userId: req.user.id, file: req.file, rawText });

    logInfo('CV uploaded', { cvId: cv._id.toString(), userId: req.user.id });

    res.status(201).json({
      message: 'CV uploaded successfully',
      cv: {
        id: cv._id,
        fileName: cv.fileName,
        fileType: cv.fileType,
        rawText
      }
    });
  })
];

const analyzeCv = asyncHandler(async (req, res) => {
  const { cvId, text } = req.body;

  let rawText = text || '';
  let cv = null;

  if (cvId) {
    cv = await getCvById(cvId, req.user.id);
    if (!cv) {
      throw new ApiError(404, 'CV not found');
    }
    rawText = cv.rawText;
  } else if (!rawText) {
    cv = await CV.findOne({ user: req.user.id }).sort({ createdAt: -1 });
    if (!cv) {
      throw new ApiError(404, 'No CV available for analysis');
    }
    rawText = cv.rawText;
  }

  const analysis = await analyzeCvText(rawText);

  if (cv) {
    await updateCvAnalysis(cv._id, analysis);
  }

  res.json({
    message: 'CV analysis complete',
    analysis
  });
});

module.exports = { uploadCv, analyzeCv };
